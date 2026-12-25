import React, { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import { Loader2, Play, RotateCcw, Sparkles } from "lucide-react";
import type {
  AudioTierStatus,
  Chapter,
  Hotspot,
  NarrationCue,
  Topic,
} from "../../types/history";
import { getAudioTierBadgeLabel } from "../../utils/audioPackUtils";
import {
  buildKaraokeWordTokens,
  buildKineticHeadline,
  computeDioramaCameraPose,
  dioramaTerrainHeightAt,
  getChapterDioramaConfig,
  mapHotspotsToVoxelNodes,
  type VoxelHotspotNode3D,
} from "../../utils/voxelDioramaSpec";
import { buildChapterDioramaWorld } from "./voxelChapterBuilders";

// Reusable module-level math scratch objects (zero per-frame GC inside animation loop)
const _projVec = new THREE.Vector3();
const _targetPosVec = new THREE.Vector3();
const _targetLookVec = new THREE.Vector3();
const _dummyMatrix = new THREE.Matrix4();
const _dummyPos = new THREE.Vector3();
const _dummyScale = new THREE.Vector3();
const _dummyQuat = new THREE.Quaternion();
const _tintColor = new THREE.Color();

function seededNoise(i: number, seed: number): number {
  const x = Math.sin(i * 12.9898 + seed * 78.233) * 43758.5453;
  return x - Math.floor(x);
}

function createSoftParticleTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 32;
  canvas.height = 32;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    const grad = ctx.createRadialGradient(16, 16, 1, 16, 16, 15);
    grad.addColorStop(0, "rgba(255, 244, 210, 1)");
    grad.addColorStop(0.45, "rgba(255, 196, 102, 0.7)");
    grad.addColorStop(1, "rgba(255, 175, 64, 0)");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 32, 32);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

interface DynamicSceneActors {
  flags: THREE.Mesh[];
  spinners: THREE.Object3D[];
  movingVessel?: THREE.Group;
  glidingSwans?: THREE.Group[];
  floatingBeacon?: THREE.Object3D;
  pulseRing: THREE.Mesh;
  beaconStalk: THREE.Mesh;
  beaconHead: THREE.Mesh;
  dustPoints: THREE.Points;
  dustBasePositions: Float32Array;
  clickableTargets: THREE.Mesh[];
  hotspotMeshes: Map<string, { monument: THREE.Group; capMat: THREE.MeshStandardMaterial }>;
}

function disposeObjectTree(root: THREE.Object3D): void {
  root.traverse((obj) => {
    const mesh = obj as THREE.Mesh;
    if (mesh.geometry) {
      mesh.geometry.dispose();
    }
    const mat = (mesh as THREE.Mesh).material;
    if (Array.isArray(mat)) {
      mat.forEach((m) => m.dispose());
    } else if (mat && typeof (mat as THREE.Material).dispose === "function") {
      (mat as THREE.Material).dispose();
    }
  });
}



interface VoxelDioramaStageProps {
  chapter: Chapter;
  topic: Topic;
  activeHotspotId: string | null;
  syncedHotspotId: string | null;
  currentCue: NarrationCue | null;
  currentCueIndex: number;
  cueElapsedSeconds: number;
  cueDurationSeconds: number;
  isPlaying: boolean;
  isLoadingAudio: boolean;
  showCaptions: boolean;
  autoZoom: boolean;
  audioTierStatus: AudioTierStatus;
  interactiveExplore?: boolean;
  onTogglePlay: () => void;
  onSelectHotspot: (hotspot: Hotspot) => void;
}

export const VoxelDioramaStage: React.FC<VoxelDioramaStageProps> = ({
  chapter,
  topic,
  activeHotspotId,
  syncedHotspotId,
  currentCue,
  currentCueIndex,
  cueElapsedSeconds,
  cueDurationSeconds,
  isPlaying,
  isLoadingAudio,
  showCaptions,
  autoZoom,
  audioTierStatus,
  interactiveExplore = false,
  onTogglePlay,
  onSelectHotspot,
}) => {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const pinBadgeRef = useRef<HTMLButtonElement | null>(null);

  const chapterConfig = useMemo(() => getChapterDioramaConfig(chapter), [chapter]);
  const palette = chapterConfig.palette;
  const archetype = chapterConfig.archetype;
  const voxelNodes = useMemo(
    () => mapHotspotsToVoxelNodes(topic.hotspots, archetype),
    [topic.hotspots, archetype]
  );

  const targetHotspotId = activeHotspotId ?? syncedHotspotId ?? voxelNodes[0]?.hotspot.id ?? null;
  const activeNode = useMemo(
    () => voxelNodes.find((n) => n.hotspot.id === targetHotspotId) ?? voxelNodes[0] ?? null,
    [voxelNodes, targetHotspotId]
  );
  const activeHotspot = activeNode?.hotspot ?? null;

  const [hoveredNodeId, setHoveredNodeId] = useState<string | null>(null);

  // Refs for frame loop without tearing down WebGL on every cue tick
  const targetPoseRef = useRef(computeDioramaCameraPose(currentCueIndex, activeNode, autoZoom));
  const activeNodeRef = useRef<VoxelHotspotNode3D | null>(activeNode);
  const onSelectHotspotRef = useRef(onSelectHotspot);
  const userOrbitingRef = useRef<boolean>(false);
  const resetCameraTriggerRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    onSelectHotspotRef.current = onSelectHotspot;
  }, [onSelectHotspot]);

  useEffect(() => {
    activeNodeRef.current = activeNode;
    targetPoseRef.current = computeDioramaCameraPose(currentCueIndex, activeNode, autoZoom);
    // Resume cinematic camera glide whenever the narration cue changes
    userOrbitingRef.current = false;
  }, [currentCueIndex, activeNode, autoZoom]);

  // Kinetic 2-line Mehrangarh-style display title & karaoke subtitle words
  const headline = useMemo(
    () =>
      buildKineticHeadline(
        topic,
        currentCue,
        activeHotspot,
        chapter.chapterNumber,
        chapter.topics.length
      ),
    [topic, currentCue, activeHotspot, chapter.chapterNumber, chapter.topics.length]
  );

  const karaokeTokens = useMemo(() => {
    if (!currentCue) return [];
    const progress =
      cueDurationSeconds > 0 ? Math.min(1, cueElapsedSeconds / cueDurationSeconds) : 0.35;
    return buildKaraokeWordTokens(
      currentCue.hinglishText,
      isPlaying ? progress : 0.99,
      activeHotspot?.keywords ?? []
    );
  }, [currentCue, cueElapsedSeconds, cueDurationSeconds, isPlaying, activeHotspot]);

  // Main WebGL Diorama setup — rebuilds cleanly when chapter/subject/topic changes
  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const isSoftwareGl = (() => {
      try {
        const probe = document.createElement("canvas").getContext("webgl2");
        if (!probe) return true;
        const ext = probe.getExtension("WEBGL_debug_renderer_info");
        const param = ext ? ext.UNMASKED_RENDERER_WEBGL : probe.RENDERER;
        const gpu = String(probe.getParameter(param) ?? "");
        probe.getExtension("WEBGL_lose_context")?.loseContext();
        return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
      } catch {
        return true;
      }
    })();

    const width = Math.max(container.clientWidth, 320);
    const height = Math.max(container.clientHeight, 240);

    const renderer = new THREE.WebGLRenderer({
      antialias: !isSoftwareGl,
      powerPreference: "high-performance",
    });
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.domElement.style.display = "block";
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";

    container.innerHTML = "";
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(palette.skyHex);
    scene.fog = new THREE.FogExp2(palette.fogHex, 0.0155);

    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    scene.environment = pmremGenerator.fromScene(new RoomEnvironment(), 0.04).texture;
    pmremGenerator.dispose();

    const camera = new THREE.PerspectiveCamera(38, width / height, 0.5, 220);
    const initialPose = targetPoseRef.current;
    camera.position.set(...initialPose.position);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.06;
    controls.minDistance = 6.5;
    controls.maxDistance = 36;
    controls.maxPolarAngle = Math.PI / 2.15;
    controls.minPolarAngle = 0.28;
    controls.target.set(...initialPose.lookAt);
    controls.update();

    controls.addEventListener("start", () => {
      userOrbitingRef.current = true;
    });

    resetCameraTriggerRef.current = () => {
      userOrbitingRef.current = false;
    };

    // Warm/cool 3-point atmospheric lighting
    const hemiLight = new THREE.HemisphereLight(palette.hemiSkyHex, palette.hemiGroundHex, 0.85);
    hemiLight.position.set(0, 35, 0);
    scene.add(hemiLight);

    const sunLight = new THREE.DirectionalLight(palette.sunLightHex, 2.25);
    sunLight.position.set(16, 24, 14);
    sunLight.castShadow = !isSoftwareGl;
    if (!isSoftwareGl) {
      sunLight.shadow.mapSize.set(1024, 1024);
      sunLight.shadow.camera.left = -20;
      sunLight.shadow.camera.right = 20;
      sunLight.shadow.camera.top = 20;
      sunLight.shadow.camera.bottom = -20;
      sunLight.shadow.camera.near = 2;
      sunLight.shadow.camera.far = 65;
      sunLight.shadow.bias = -0.0005;
      sunLight.shadow.normalBias = 0.02;
    }
    scene.add(sunLight);

    const rimLight = new THREE.DirectionalLight("#FFD29D", 0.55);
    rimLight.position.set(-14, 10, -14);
    scene.add(rimLight);

    // Vast Ground Desert/Land Horizon Plane (never a cut-off box floating in void)
    const groundGeo = new THREE.PlaneGeometry(180, 180);
    const groundMat = new THREE.MeshStandardMaterial({
      color: palette.sandBaseHex,
      roughness: 0.94,
      metalness: 0.02,
    });
    const groundPlane = new THREE.Mesh(groundGeo, groundMat);
    groundPlane.rotation.x = -Math.PI / 2;
    groundPlane.receiveShadow = true;
    scene.add(groundPlane);

    // Subtle soft contact shadow pad under hero monument plateau
    const contactCanvas = document.createElement("canvas");
    contactCanvas.width = 128;
    contactCanvas.height = 128;
    const cctx = contactCanvas.getContext("2d");
    if (cctx) {
      const grad = cctx.createRadialGradient(64, 64, 14, 64, 64, 62);
      grad.addColorStop(0, "rgba(32, 18, 8, 0.42)");
      grad.addColorStop(1, "rgba(32, 18, 8, 0)");
      cctx.fillStyle = grad;
      cctx.fillRect(0, 0, 128, 128);
    }
    const contactTex = new THREE.CanvasTexture(contactCanvas);
    contactTex.colorSpace = THREE.SRGBColorSpace;
    const contactPlane = new THREE.Mesh(
      new THREE.PlaneGeometry(25, 21),
      new THREE.MeshBasicMaterial({
        map: contactTex,
        transparent: true,
        depthWrite: false,
        polygonOffset: true,
        polygonOffsetFactor: -1,
        polygonOffsetUnits: -1,
      })
    );
    contactPlane.rotation.x = -Math.PI / 2;
    contactPlane.position.y = 0.02;
    scene.add(contactPlane);

    // Terraced Central Voxel Plateau (InstancedMesh)
    const terrainCells: Array<{ x: number; y: number; z: number; h: number }> = [];
    for (let gx = -11; gx <= 11; gx += 1.6) {
      for (let gz = -9; gz <= 9; gz += 1.6) {
        const h = dioramaTerrainHeightAt(gx, gz, archetype);
        terrainCells.push({ x: gx, y: h / 2, z: gz, h });
      }
    }
    const plateauGeo = new THREE.BoxGeometry(1.62, 1, 1.62);
    const plateauMat = new THREE.MeshStandardMaterial({
      color: palette.stonePrimaryHex,
      roughness: 0.84,
      metalness: 0.04,
    });
    const plateauMesh = new THREE.InstancedMesh(plateauGeo, plateauMat, terrainCells.length);
    plateauMesh.castShadow = !isSoftwareGl;
    plateauMesh.receiveShadow = true;
    terrainCells.forEach((cell, idx) => {
      _dummyPos.set(cell.x, cell.h / 2, cell.z);
      _dummyScale.set(1, cell.h, 1);
      _dummyMatrix.compose(_dummyPos, _dummyQuat, _dummyScale);
      plateauMesh.setMatrixAt(idx, _dummyMatrix);
      const toneShift = 0.92 + seededNoise(idx, 7) * 0.16;
      _tintColor.set(palette.stonePrimaryHex).multiplyScalar(toneShift);
      plateauMesh.setColorAt(idx, _tintColor);
    });
    plateauMesh.instanceMatrix.needsUpdate = true;
    if (plateauMesh.instanceColor) plateauMesh.instanceColor.needsUpdate = true;
    plateauMesh.computeBoundingSphere();
    scene.add(plateauMesh);

    // Surrounding Voxel Settlement (Blue City / Terracotta Neighborhood Cubes via InstancedMesh)
    const houseCoords: Array<{ x: number; z: number; w: number; h: number; d: number; blue: boolean }> = [];
    for (let i = 0; i < 230; i += 1) {
      const ang = seededNoise(i, 11) * Math.PI * 2;
      const dist = 12.2 + seededNoise(i, 23) * 26;
      const x = Math.cos(ang) * dist;
      const z = Math.sin(ang) * dist;
      const w = 0.75 + seededNoise(i, 31) * 0.9;
      const h = 0.55 + seededNoise(i, 41) * 1.15;
      const d = 0.75 + seededNoise(i, 53) * 0.9;
      const isBlue = seededNoise(i, 61) > 0.34;
      houseCoords.push({ x, z, w, h, d, blue: isBlue });
    }
    const houseGeo = new THREE.BoxGeometry(1, 1, 1);
    const houseMat = new THREE.MeshStandardMaterial({
      color: "#ffffff",
      roughness: 0.78,
      metalness: 0.05,
    });
    const housesMesh = new THREE.InstancedMesh(houseGeo, houseMat, houseCoords.length);
    housesMesh.castShadow = !isSoftwareGl;
    housesMesh.receiveShadow = true;
    houseCoords.forEach((hc, i) => {
      _dummyPos.set(hc.x, hc.h / 2, hc.z);
      _dummyScale.set(hc.w, hc.h, hc.d);
      _dummyMatrix.compose(_dummyPos, _dummyQuat, _dummyScale);
      housesMesh.setMatrixAt(i, _dummyMatrix);
      _tintColor.set(hc.blue ? palette.settlementHex : palette.stoneDarkHex);
      _tintColor.multiplyScalar(0.85 + seededNoise(i, 91) * 0.3);
      housesMesh.setColorAt(i, _tintColor);
    });
    housesMesh.instanceMatrix.needsUpdate = true;
    if (housesMesh.instanceColor) housesMesh.instanceColor.needsUpdate = true;
    housesMesh.computeBoundingSphere();
    scene.add(housesMesh);

    // Instanced Voxel Trees/Bushes scattered naturally across outer slopes
    const treeCount = 65;
    const bushGeo = new THREE.BoxGeometry(0.65, 0.55, 0.65);
    const bushMat = new THREE.MeshStandardMaterial({
      color: palette.foliageHex,
      roughness: 0.88,
      metalness: 0.02,
    });
    const bushMesh = new THREE.InstancedMesh(bushGeo, bushMat, treeCount);
    bushMesh.castShadow = !isSoftwareGl;
    bushMesh.receiveShadow = true;
    for (let i = 0; i < treeCount; i += 1) {
      const ang = seededNoise(i, 101) * Math.PI * 2;
      const dist = 10.6 + seededNoise(i, 113) * 18;
      const tx = Math.cos(ang) * dist;
      const tz = Math.sin(ang) * dist;
      const sc = 0.85 + seededNoise(i, 127) * 0.3;
      _dummyPos.set(tx, (0.55 * sc) / 2, tz);
      _dummyScale.set(sc, sc, sc);
      _dummyMatrix.compose(_dummyPos, _dummyQuat, _dummyScale);
      bushMesh.setMatrixAt(i, _dummyMatrix);
      _tintColor.set(palette.foliageHex).multiplyScalar(0.85 + seededNoise(i, 139) * 0.3);
      bushMesh.setColorAt(i, _tintColor);
    }
    bushMesh.instanceMatrix.needsUpdate = true;
    if (bushMesh.instanceColor) bushMesh.instanceColor.needsUpdate = true;
    bushMesh.computeBoundingSphere();
    scene.add(bushMesh);

    // Chapter-specific Hero Architecture Group
    const heroGroup = new THREE.Group();
    const { flags, spinners, movingVessel, glidingSwans, floatingBeacon } = buildChapterDioramaWorld(
      heroGroup,
      chapterConfig,
      !isSoftwareGl
    );
    scene.add(heroGroup);

    // Interactive Voxel Hotspot Monuments (one composite tower per topic hotspot)
    const clickableTargets: THREE.Mesh[] = [];
    const hotspotMeshes = new Map<
      string,
      { monument: THREE.Group; capMat: THREE.MeshStandardMaterial }
    >();

    voxelNodes.forEach((node) => {
      const groundY = dioramaTerrainHeightAt(node.worldX, node.worldZ, archetype);
      const mGroup = new THREE.Group();
      mGroup.position.set(node.worldX, groundY, node.worldZ);

      const baseMat = new THREE.MeshStandardMaterial({
        color: palette.stoneDarkHex,
        roughness: 0.8,
        metalness: 0.1,
      });
      const baseMesh = new THREE.Mesh(new THREE.BoxGeometry(1.15, node.towerHeight * 0.72, 1.15), baseMat);
      baseMesh.position.y = (node.towerHeight * 0.72) / 2;
      baseMesh.castShadow = !isSoftwareGl;
      baseMesh.receiveShadow = true;
      mGroup.add(baseMesh);

      const capMat = new THREE.MeshStandardMaterial({
        color: palette.stoneHighlightHex,
        emissive: palette.accentAmberHex,
        emissiveIntensity: 0.15,
        roughness: 0.32,
        metalness: 0.4,
      });
      const capH = node.towerHeight * 0.28;
      const capMesh = new THREE.Mesh(new THREE.BoxGeometry(1.28, capH, 1.28), capMat);
      capMesh.position.y = node.towerHeight * 0.72 + capH / 2;
      capMesh.castShadow = !isSoftwareGl;
      mGroup.add(capMesh);

      // Raycast hit proxy on layer 1
      const hitProxy = new THREE.Mesh(
        new THREE.BoxGeometry(1.8, node.towerHeight + 1.2, 1.8),
        new THREE.MeshBasicMaterial({ visible: false })
      );
      hitProxy.position.y = (node.towerHeight + 1.2) / 2;
      hitProxy.layers.set(1);
      hitProxy.userData = { hotspot: node.hotspot };
      mGroup.add(hitProxy);
      clickableTargets.push(hitProxy);

      scene.add(mGroup);
      hotspotMeshes.set(node.hotspot.id, { monument: mGroup, capMat });
    });

    // Active Spotlight Pulse Ring + Vertical Beacon Pin
    const ringGeo = new THREE.RingGeometry(0.75, 1.02, 32);
    const ringMat = new THREE.MeshBasicMaterial({
      color: "#FFD166",
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.88,
      depthWrite: false,
      polygonOffset: true,
      polygonOffsetFactor: -2,
      polygonOffsetUnits: -2,
    });
    const pulseRing = new THREE.Mesh(ringGeo, ringMat);
    pulseRing.rotation.x = -Math.PI / 2;
    scene.add(pulseRing);

    const stalkGeo = new THREE.CylinderGeometry(0.035, 0.035, 1.35, 8);
    const stalkMat = new THREE.MeshBasicMaterial({ color: "#FFF8EB" });
    const beaconStalk = new THREE.Mesh(stalkGeo, stalkMat);
    scene.add(beaconStalk);

    const headGeo = new THREE.SphereGeometry(0.18, 12, 12);
    const headMat = new THREE.MeshBasicMaterial({ color: "#FF9B26" });
    const beaconHead = new THREE.Mesh(headGeo, headMat);
    scene.add(beaconHead);

    // Floating Golden Dust Motes / Fireflies (Mehrangarh video atmosphere)
    const dustCount = 120;
    const dustPos = new Float32Array(dustCount * 3);
    const dustBasePositions = new Float32Array(dustCount * 3);
    for (let i = 0; i < dustCount; i += 1) {
      const dx = (seededNoise(i, 201) - 0.5) * 28;
      const dy = 0.8 + seededNoise(i, 211) * 9.5;
      const dz = (seededNoise(i, 223) - 0.5) * 24;
      dustPos[i * 3] = dx;
      dustPos[i * 3 + 1] = dy;
      dustPos[i * 3 + 2] = dz;
      dustBasePositions[i * 3] = dx;
      dustBasePositions[i * 3 + 1] = dy;
      dustBasePositions[i * 3 + 2] = dz;
    }
    const dustGeo = new THREE.BufferGeometry();
    dustGeo.setAttribute("position", new THREE.BufferAttribute(dustPos, 3));
    const particleTex = createSoftParticleTexture();
    const dustMat = new THREE.PointsMaterial({
      size: 0.42,
      map: particleTex,
      transparent: true,
      opacity: 0.82,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const dustPoints = new THREE.Points(dustGeo, dustMat);
    scene.add(dustPoints);

    const actors: DynamicSceneActors = {
      flags,
      spinners,
      movingVessel,
      glidingSwans,
      floatingBeacon,
      pulseRing,
      beaconStalk,
      beaconHead,
      dustPoints,
      dustBasePositions,
      clickableTargets,
      hotspotMeshes,
    };

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    // Raycasting for clicking / hovering 3D landmarks
    const raycaster = new THREE.Raycaster();
    raycaster.layers.set(1);
    const ndc = new THREE.Vector2();
    let pointerDownPos = { x: 0, y: 0 };

    const updateNdc = (clientX: number, clientY: number) => {
      const rect = renderer.domElement.getBoundingClientRect();
      ndc.x = ((clientX - rect.left) / rect.width) * 2 - 1;
      ndc.y = -((clientY - rect.top) / rect.height) * 2 + 1;
    };

    const handlePointerDown = (e: PointerEvent) => {
      pointerDownPos = { x: e.clientX, y: e.clientY };
    };

    const handlePointerUp = (e: PointerEvent) => {
      const moved = Math.hypot(e.clientX - pointerDownPos.x, e.clientY - pointerDownPos.y);
      if (moved > 8) return; // Dragged camera, not a tap
      updateNdc(e.clientX, e.clientY);
      raycaster.setFromCamera(ndc, camera);
      const hits = raycaster.intersectObjects(actors.clickableTargets, false);
      if (hits.length > 0) {
        const hs = hits[0].object.userData?.hotspot as Hotspot | undefined;
        if (hs) {
          onSelectHotspotRef.current(hs);
        }
      }
    };

    let lastHoverCheck = 0;
    const handlePointerMove = (e: PointerEvent) => {
      const now = performance.now();
      if (now - lastHoverCheck < 60) return;
      lastHoverCheck = now;
      updateNdc(e.clientX, e.clientY);
      raycaster.setFromCamera(ndc, camera);
      const hits = raycaster.intersectObjects(actors.clickableTargets, false);
      const hitHs = hits[0]?.object.userData?.hotspot as Hotspot | undefined;
      renderer.domElement.style.cursor = hitHs ? "pointer" : "grab";
      setHoveredNodeId(hitHs?.id ?? null);
    };

    renderer.domElement.addEventListener("pointerdown", handlePointerDown);
    renderer.domElement.addEventListener("pointerup", handlePointerUp);
    renderer.domElement.addEventListener("pointermove", handlePointerMove);

    // Resize observer — immediately re-render on resize so initial layout changes never show empty canvas
    const handleResize = () => {
      if (!container) return;
      const w = Math.max(container.clientWidth, 320);
      const h = Math.max(container.clientHeight, 240);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      renderer.render(scene, camera);
    };
    const ro = new ResizeObserver(handleResize);
    ro.observe(container);

    // Animation loop using high-res performance.now() (zero THREE.Clock deprecation warning)
    let disposed = false;
    let frameId = 0;
    const startTime = performance.now();
    let lastTime = startTime;

    const afterDraw = (cb: () => void) => {
      try {
        const gl = renderer.getContext() as WebGL2RenderingContext;
        const sync = gl.fenceSync?.(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
        if (!sync) {
          frameId = window.setTimeout(cb, 80);
          return;
        }
        gl.flush();
        const poll = () => {
          if (disposed) return;
          const state = gl.getSyncParameter(sync, gl.SYNC_STATUS);
          if (state === gl.UNSIGNALED) {
            frameId = window.setTimeout(poll, 5);
          } else {
            gl.deleteSync(sync);
            frameId = window.setTimeout(cb, 80);
          }
        };
        frameId = window.setTimeout(poll, 5);
      } catch {
        frameId = window.setTimeout(cb, 80);
      }
    };

    const tick = () => {
      if (disposed) return;
      const now = performance.now();
      const delta = Math.min((now - lastTime) / 1000, 0.08);
      const elapsed = (now - startTime) / 1000;
      lastTime = now;

      // Gentle saffron flag flutter
      actors.flags.forEach((flag, idx) => {
        flag.rotation.y = Math.sin(elapsed * 4.2 + idx * 1.3) * 0.22;
      });

      // Chapter spinners (wind turbines, Dandi charkha wheel, film reels, beacons)
      actors.spinners.forEach((spinner, idx) => {
        if (spinner instanceof THREE.Group) {
          spinner.rotation.z = elapsed * 1.85 + idx * 0.7;
        } else if (
          spinner instanceof THREE.Mesh &&
          spinner.geometry instanceof THREE.TorusGeometry
        ) {
          spinner.rotation.z = elapsed * 1.6 + idx * 0.5;
        } else {
          spinner.rotation.y = elapsed * 1.15 + idx * 0.6;
        }
      });

      // Moving canal ship / desert caravan / expressway shuttle
      if (actors.movingVessel) {
        actors.movingVessel.position.x = Math.sin(elapsed * 0.45) * 5.6;
      }

      // Gliding swans across Coole lake
      actors.glidingSwans?.forEach((swan, idx) => {
        if (swan.userData.baseX === undefined) {
          swan.userData.baseX = swan.position.x;
        }
        const phase = elapsed * 0.5 + idx * 1.6;
        swan.position.x = (swan.userData.baseX as number) + Math.sin(phase) * 2.1;
        swan.rotation.y = Math.cos(phase) >= 0 ? 0 : Math.PI;
      });

      // Gentle vertical levitation for chapter beacon crystal / lotus / sun orb
      if (actors.floatingBeacon) {
        if (actors.floatingBeacon.userData.baseY === undefined) {
          actors.floatingBeacon.userData.baseY = actors.floatingBeacon.position.y;
        }
        actors.floatingBeacon.position.y =
          (actors.floatingBeacon.userData.baseY as number) + Math.sin(elapsed * 2.2) * 0.24;
      }

      // Floating golden dust motes
      const dAttr = actors.dustPoints.geometry.getAttribute("position") as THREE.BufferAttribute;
      for (let i = 0; i < dustCount; i += 1) {
        const bx = actors.dustBasePositions[i * 3];
        const by = actors.dustBasePositions[i * 3 + 1];
        const bz = actors.dustBasePositions[i * 3 + 2];
        dAttr.setXYZ(
          i,
          bx + Math.sin(elapsed * 0.55 + i) * 0.5,
          ((by + elapsed * 0.28) % 9.8) + 0.6,
          bz + Math.cos(elapsed * 0.45 + i * 0.7) * 0.45
        );
      }
      dAttr.needsUpdate = true;

      // Update active hotspot highlight + ground pulse ring + projected 2D callout pill
      const curNode = activeNodeRef.current;
      actors.hotspotMeshes.forEach((entry, hsId) => {
        const isSel = curNode?.hotspot.id === hsId;
        entry.capMat.emissiveIntensity = isSel ? 0.65 + Math.sin(elapsed * 4) * 0.2 : 0.12;
      });

      if (curNode) {
        const pulsePhase = (elapsed * 0.85) % 1;
        const ringScale = 0.85 + pulsePhase * 0.9;
        actors.pulseRing.visible = true;
        actors.pulseRing.position.set(curNode.worldX, curNode.worldY + 0.04, curNode.worldZ);
        actors.pulseRing.scale.set(ringScale, ringScale, 1);
        (actors.pulseRing.material as THREE.MeshBasicMaterial).opacity = (1 - pulsePhase) * 0.9;

        actors.beaconStalk.visible = true;
        actors.beaconStalk.position.set(curNode.worldX, curNode.worldY + 0.7, curNode.worldZ);
        actors.beaconHead.visible = true;
        actors.beaconHead.position.set(curNode.worldX, curNode.worldY + 1.4, curNode.worldZ);

        // Project top of stalk to 2D overlay element directly via ref, clamped safely below top headline
        if (pinBadgeRef.current) {
          _projVec.set(curNode.worldX, curNode.worldY + 1.55, curNode.worldZ).project(camera);
          const inFront = _projVec.z < 1;
          if (inFront) {
            const cw = container.clientWidth;
            const ch = container.clientHeight;
            const px = Math.max(96, Math.min(cw - 96, (_projVec.x * 0.5 + 0.5) * cw));
            const minPy = Math.min(ch * 0.36, 128);
            const maxPy = Math.max(minPy + 20, ch - 84);
            const rawPy = (-_projVec.y * 0.5 + 0.5) * ch;
            const py = Math.max(minPy, Math.min(maxPy, rawPy));
            pinBadgeRef.current.style.opacity = "1";
            pinBadgeRef.current.style.transform = `translate(${px.toFixed(1)}px, ${py.toFixed(1)}px) translate(-50%, -100%)`;
          } else {
            pinBadgeRef.current.style.opacity = "0";
          }
        }
      } else {
        actors.pulseRing.visible = false;
        actors.beaconStalk.visible = false;
        actors.beaconHead.visible = false;
        if (pinBadgeRef.current) pinBadgeRef.current.style.opacity = "0";
      }

      // Smooth exponential camera choreography when not manually dragging
      if (!userOrbitingRef.current) {
        const pose = targetPoseRef.current;
        _targetPosVec.set(pose.position[0], pose.position[1], pose.position[2]);
        _targetLookVec.set(pose.lookAt[0], pose.lookAt[1], pose.lookAt[2]);
        const dampRate = isSoftwareGl ? 7.5 : 2.8;
        camera.position.x = THREE.MathUtils.damp(camera.position.x, _targetPosVec.x, dampRate, delta);
        camera.position.y = THREE.MathUtils.damp(camera.position.y, _targetPosVec.y, dampRate, delta);
        camera.position.z = THREE.MathUtils.damp(camera.position.z, _targetPosVec.z, dampRate, delta);
        controls.target.x = THREE.MathUtils.damp(controls.target.x, _targetLookVec.x, dampRate, delta);
        controls.target.y = THREE.MathUtils.damp(controls.target.y, _targetLookVec.y, dampRate, delta);
        controls.target.z = THREE.MathUtils.damp(controls.target.z, _targetLookVec.z, dampRate, delta);
      }

      controls.update();
      renderer.render(scene, camera);

      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    };

    // Draw first synchronized frame immediately after RAF ensures flex layout dimensions are finalized
    frameId = requestAnimationFrame(() => {
      handleResize();
      tick();
    });

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      ro.disconnect();
      renderer.domElement.removeEventListener("pointerdown", handlePointerDown);
      renderer.domElement.removeEventListener("pointerup", handlePointerUp);
      renderer.domElement.removeEventListener("pointermove", handlePointerMove);
      controls.dispose();
      contactTex.dispose();
      particleTex.dispose();
      disposeObjectTree(scene);
      if (scene.environment) scene.environment.dispose();
      renderer.dispose();
      container.innerHTML = "";
    };
  }, [chapter.id, topic.id, chapterConfig, voxelNodes]);

  return (
    <div
      className="relative h-full w-full overflow-hidden select-none"
      style={{ backgroundColor: palette.skyHex }}
      data-testid="voxel-diorama-stage"
      data-chapter-variant={chapterConfig.variant}
    >
      {/* Isolated WebGL Mount Container */}
      <div ref={mountRef} className="absolute inset-0 h-full w-full" />

      {/* Warm Atmospheric Vignette for Video Text Contrast */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/65"
      />

      {/* Top-Left Reel Topic Badge + Top-Right Camera Reset */}
      <div className="pointer-events-none absolute inset-x-3 top-2.5 z-20 flex items-start justify-between gap-2 sm:inset-x-5 sm:top-3">
        <div className="inline-flex items-center gap-2 rounded-md border border-white/15 bg-[#14100C]/85 px-2.5 py-1 text-[11px] font-bold tracking-wider text-[#FAF6ED]">
          <span className="font-mono-data text-[#FF9B26]">{headline.badgeText}</span>
          <span aria-hidden="true" className="text-white/35 hidden sm:inline">·</span>
          <span className="hidden sm:inline max-w-[260px] truncate uppercase">
            {chapterConfig.sceneTag}
          </span>
        </div>

        <button
          type="button"
          onClick={() => resetCameraTriggerRef.current?.()}
          title="Recenter 3D Diorama Camera"
          className="pointer-events-auto inline-flex items-center gap-1 rounded-md border border-white/20 bg-[#14100C]/85 px-2.5 py-1 text-[11px] font-semibold text-[#FAF6ED] hover:border-[#FF9B26] hover:text-[#FF9B26] cursor-pointer whitespace-nowrap"
        >
          <RotateCcw className="h-3 w-3" aria-hidden="true" />
          <span className="hidden sm:inline">Re-center 3D</span>
        </button>
      </div>

      {/* Mehrangarh-Style Upper Kinetic 2-Line Stacked Display Title */}
      <div className="pointer-events-none absolute inset-x-4 top-8 sm:top-9 z-20 flex flex-col items-center text-center">
        <h2
          className="font-sans text-lg sm:text-3xl md:text-4xl font-black uppercase tracking-tight leading-[0.95] text-white"
          style={{ textShadow: "0 4px 16px rgba(18, 10, 4, 0.9)" }}
        >
          <span className="block">{headline.topLine}</span>
          <span
            className="mt-0.5 block text-[#FF9B26]"
            style={{ textShadow: "0 4px 18px rgba(18, 10, 4, 0.95)" }}
          >
            {headline.bottomLine}
          </span>
        </h2>
      </div>

      {/* Projected 3D Callout Badge Floating Above Active Monument Pin (Hidden on compact <640px stage so scene breathes) */}
      {activeNode && (
        <button
          ref={pinBadgeRef}
          type="button"
          onClick={() => onSelectHotspot(activeNode.hotspot)}
          aria-label={`Inspect ${activeNode.hotspot.label}`}
          className="hidden sm:inline-flex absolute left-0 top-0 z-20 -mt-2 flex-col items-center cursor-pointer transition-opacity duration-150"
          style={{ opacity: 0 }}
        >
          <span className="rounded border border-white/25 bg-[#1B130D]/90 px-2.5 py-0.5 text-[11px] font-extrabold uppercase tracking-wide text-white shadow-lg whitespace-nowrap">
            {activeNode.badgeTitlePrimary}{" "}
            <span className="text-[#FF9B26]">{activeNode.badgeTitleAccent}</span>
          </span>
          <span className="h-2.5 w-0.5 bg-white/85" aria-hidden="true" />
        </button>
      )}

      {/* Landmark Quick-Jump Pills Row (Interactive Drag / Tap Exploration) */}
      {interactiveExplore && voxelNodes.length > 0 && (
        <div className="pointer-events-none absolute inset-x-3 bottom-16 z-20 hidden md:flex justify-center">
          <div className="pointer-events-auto flex flex-wrap items-center justify-center gap-1.5 rounded-xl border border-white/15 bg-[#14100C]/88 px-2.5 py-1.5">
            {voxelNodes.map((node) => {
              const selected = activeNode?.hotspot.id === node.hotspot.id;
              const hovered = hoveredNodeId === node.hotspot.id;
              return (
                <button
                  key={node.hotspot.id}
                  type="button"
                  onClick={() => onSelectHotspot(node.hotspot)}
                  className={`rounded-md px-2.5 py-1 text-[11px] font-bold transition-colors cursor-pointer whitespace-nowrap ${
                    selected
                      ? "bg-[#FF9B26] text-[#14100C]"
                      : hovered
                        ? "bg-white/20 text-white"
                        : "bg-white/10 text-[#FAF6ED]/85 hover:bg-white/20"
                  }`}
                >
                  {node.index + 1}. {node.hotspot.label}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Play Button (Centered on desktop, crisp top-right/side pill on mobile so center diorama & subtitles stay clear) */}
      {!isPlaying && !interactiveExplore && (
        <div className="pointer-events-none absolute inset-x-3 bottom-16 sm:inset-0 z-20 flex items-center justify-end sm:justify-center">
          <button
            type="button"
            onClick={onTogglePlay}
            aria-label="Play 3D chapter explainer"
            className="pointer-events-auto inline-flex items-center gap-2 rounded-full border border-[#FF9B26]/70 bg-[#14100C]/90 px-3.5 py-1.5 sm:px-5 sm:py-2.5 text-xs sm:text-sm font-extrabold text-[#FAF6ED] shadow-2xl transition-transform hover:scale-105 hover:bg-[#FF9B26] hover:text-[#14100C] cursor-pointer"
          >
            {isLoadingAudio ? (
              <Loader2 className="h-3.5 w-3.5 sm:h-4 sm:w-4 animate-spin" aria-hidden="true" />
            ) : (
              <Play className="h-3.5 w-3.5 sm:h-4 sm:w-4 fill-current" aria-hidden="true" />
            )}
            <span>
              {currentCueIndex > 0 ? "Resume 3D" : "Play 3D Explainer"}
            </span>
          </button>
        </div>
      )}

      {/* Bottom Karaoke Hinglish Subtitle Bar */}
      {showCaptions && currentCue && (
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 px-3 pb-2.5 pt-4 sm:px-10 sm:pb-3.5 sm:pt-8">
          <div className="mx-auto max-w-3xl text-center">
            <p className="hidden sm:inline-flex mb-1 items-center gap-1.5 rounded bg-[#14100C]/85 px-2 py-0.5 text-[10px] font-bold tracking-wide text-[#FF9B26]">
              <Sparkles className="h-3 w-3" aria-hidden="true" />
              <span>{getAudioTierBadgeLabel(audioTierStatus)} · DRAG OR CLICK 3D PINS TO EXPLORE</span>
            </p>
            <div className="rounded-lg bg-[#14100C]/82 px-3 py-1.5 sm:px-4 sm:py-2 shadow-xl">
              <p className="text-[11px] sm:text-sm md:text-[15px] font-semibold leading-snug text-white line-clamp-2 sm:line-clamp-none">
                {karaokeTokens.map((tok, i) => (
                  <span
                    key={i}
                    className={
                      tok.isHighlighted
                        ? "text-[#FF9B26] transition-colors"
                        : "text-[#F8FAFC]"
                    }
                  >
                    {tok.word}
                    {i < karaokeTokens.length - 1 ? " " : ""}
                  </span>
                ))}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
