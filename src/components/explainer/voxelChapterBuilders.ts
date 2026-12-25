import * as THREE from "three";
import type { ChapterDioramaConfig } from "../../utils/voxelDioramaSpec";

export interface BuiltChapterActors {
  flags: THREE.Mesh[];
  spinners: THREE.Object3D[];
  movingVessel?: THREE.Group;
  glidingSwans?: THREE.Group[];
  floatingBeacon?: THREE.Object3D;
}

export function buildChapterDioramaWorld(
  group: THREE.Group,
  config: ChapterDioramaConfig,
  castShadow: boolean
): BuiltChapterActors {
  const { variant, palette, archetype } = config;

  const stoneMat = new THREE.MeshStandardMaterial({
    color: palette.stonePrimaryHex,
    roughness: 0.78,
    metalness: 0.05,
  });
  const darkStoneMat = new THREE.MeshStandardMaterial({
    color: palette.stoneDarkHex,
    roughness: 0.85,
    metalness: 0.08,
  });
  const highlightMat = new THREE.MeshStandardMaterial({
    color: palette.stoneHighlightHex,
    emissive: palette.accentAmberHex,
    emissiveIntensity: 0.3,
    roughness: 0.32,
    metalness: 0.38,
  });
  const waterMat = new THREE.MeshStandardMaterial({
    color: palette.waterHex,
    roughness: 0.16,
    metalness: 0.25,
  });
  const foliageMat = new THREE.MeshStandardMaterial({
    color: palette.foliageHex,
    roughness: 0.85,
    metalness: 0.02,
  });
  const flagMat = new THREE.MeshStandardMaterial({
    color: palette.flagHex,
    emissive: palette.flagHex,
    emissiveIntensity: 0.2,
    roughness: 0.5,
    side: THREE.DoubleSide,
  });
  const poleMat = new THREE.MeshStandardMaterial({
    color: "#3F2A1D",
    roughness: 0.6,
    metalness: 0.35,
  });
  const whiteMat = new THREE.MeshStandardMaterial({
    color: "#F3EFE4",
    roughness: 0.68,
    metalness: 0.06,
  });
  const accentBlueMat = new THREE.MeshStandardMaterial({
    color: palette.settlementHex,
    roughness: 0.62,
    metalness: 0.15,
  });

  const addBox = (
    w: number,
    h: number,
    d: number,
    x: number,
    yBottom: number,
    z: number,
    mat: THREE.Material,
    parent: THREE.Object3D = group
  ) => {
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
    m.position.set(x, yBottom + h / 2, z);
    m.castShadow = castShadow;
    m.receiveShadow = true;
    parent.add(m);
    return m;
  };

  const addCyl = (
    rt: number,
    rb: number,
    h: number,
    x: number,
    yBottom: number,
    z: number,
    mat: THREE.Material,
    seg = 12,
    parent: THREE.Object3D = group
  ) => {
    const m = new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, h, seg), mat);
    m.position.set(x, yBottom + h / 2, z);
    m.castShadow = castShadow;
    m.receiveShadow = true;
    parent.add(m);
    return m;
  };

  const flags: THREE.Mesh[] = [];
  const spinners: THREE.Object3D[] = [];
  const glidingSwans: THREE.Group[] = [];
  let movingVessel: THREE.Group | undefined;
  let floatingBeacon: THREE.Object3D | undefined;

  const addFlag = (x: number, yBase: number, z: number, height = 1.6, customMat?: THREE.Material) => {
    const fg = new THREE.Group();
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.05, height, 6), poleMat);
    pole.position.y = height / 2;
    fg.add(pole);
    const cloth = new THREE.Mesh(new THREE.BoxGeometry(0.75, 0.38, 0.04), customMat ?? flagMat);
    cloth.position.set(0.38, height - 0.22, 0);
    fg.add(cloth);
    fg.position.set(x, yBase, z);
    group.add(fg);
    flags.push(cloth);
  };

  const addWindTurbine = (x: number, yBase: number, z: number, towerH = 3.8) => {
    addCyl(0.14, 0.22, towerH, x, yBase, z, whiteMat, 10);
    const hub = new THREE.Group();
    hub.position.set(x, yBase + towerH, z + 0.2);
    for (let b = 0; b < 3; b += 1) {
      const blade = new THREE.Mesh(new THREE.BoxGeometry(0.22, 1.45, 0.06), whiteMat);
      const wrap = new THREE.Group();
      blade.position.y = 0.72;
      wrap.add(blade);
      wrap.rotation.z = (b * Math.PI * 2) / 3;
      hub.add(wrap);
    }
    group.add(hub);
    spinners.push(hub);
  };

  // ── SPECIALIZED CHAPTER MODELS ────────────────────────────────────────────────
  switch (variant) {
    // ── HISTORY ──────────────────────────────────────────────────────────────────
    case "harappa-citadel": {
      addBox(9.2, 1.3, 6.2, 0, 2.4, 0, stoneMat);
      addBox(6.6, 1.4, 4.4, -0.4, 3.6, -0.2, darkStoneMat);
      // Iconic Great Bath recessed turquoise pool inside Citadel!
      addBox(3.6, 0.3, 2.4, -0.4, 4.88, -0.2, waterMat);
      addBox(1.2, 0.55, 1.2, 2.3, 3.6, 1.2, highlightMat);
      // Kilns & granary blocks
      for (let bx = -4; bx <= 4; bx += 2) {
        addBox(0.9, 1.0, 0.9, bx, 3.6, 2.75, darkStoneMat);
      }
      addFlag(-2.4, 5.0, -1.2, 1.6);
      addFlag(2.3, 4.15, 1.2, 1.4);
      break;
    }

    case "ashokan-pillar": {
      // Mauryan terraced palace base + Towering polished Sandstone Ashoka Pillar + Lion Capital
      addBox(8.8, 1.2, 6.0, 0, 2.4, 0, stoneMat);
      addBox(5.2, 1.0, 4.2, -1.2, 3.6, -0.4, darkStoneMat);
      // Towering Lion Capital Pillar
      addBox(1.8, 0.5, 1.8, 1.8, 3.6, 0.8, darkStoneMat);
      addCyl(0.32, 0.42, 4.2, 1.8, 4.1, 0.8, highlightMat, 14);
      // Bell-shaped Lotus Abacus & Golden Dharma Chakra
      addCyl(0.55, 0.34, 0.45, 1.8, 8.3, 0.8, darkStoneMat, 12);
      const lionCap = addBox(0.7, 0.65, 0.7, 1.8, 8.75, 0.8, highlightMat);
      spinners.push(lionCap);
      // Inscribed Rock Edict stone on left
      addBox(1.5, 1.2, 0.9, -2.5, 4.6, 0.8, stoneMat);
      addFlag(-1.2, 4.6, -0.4, 1.5);
      break;
    }

    case "sanchi-stupa": {
      // Hemispherical Sanchi Mahastupa (Anda dome + Harmika + Chhatri umbrella + 4 Torana gateways)
      addBox(9.2, 0.9, 9.2, 0, 2.4, 0, stoneMat);
      addCyl(3.4, 3.6, 1.1, 0, 3.3, 0, darkStoneMat, 20);
      const dome = new THREE.Mesh(
        new THREE.SphereGeometry(3.15, 20, 12, 0, Math.PI * 2, 0, Math.PI / 2),
        stoneMat
      );
      dome.position.set(0, 4.4, 0);
      dome.castShadow = castShadow;
      dome.receiveShadow = true;
      group.add(dome);
      // Square Harmika railing + Triple Chhatri spire
      addBox(1.2, 0.55, 1.2, 0, 7.35, 0, highlightMat);
      addCyl(0.08, 0.08, 1.1, 0, 7.9, 0, darkStoneMat, 8);
      addCyl(0.7, 0.7, 0.14, 0, 8.45, 0, highlightMat, 12);
      addCyl(0.5, 0.5, 0.12, 0, 8.72, 0, highlightMat, 12);
      // Sculpted North & South Torana Gateways
      for (const gz of [4.2, -4.2]) {
        addBox(0.35, 2.1, 0.35, -0.9, 3.3, gz, darkStoneMat);
        addBox(0.35, 2.1, 0.35, 0.9, 3.3, gz, darkStoneMat);
        addBox(2.5, 0.25, 0.35, 0, 4.85, gz, highlightMat);
        addBox(2.7, 0.22, 0.3, 0, 5.25, gz, darkStoneMat);
      }
      // Bodhi Grove corner cluster
      addBox(1.6, 1.2, 1.6, -3.5, 3.3, -3.5, foliageMat);
      addFlag(0, 8.85, 0, 1.1);
      break;
    }

    case "caravanserai-route": {
      // Fortified Desert Caravanserai Courtyard + Blue Stepwell + Moving Caravan Camel Train
      addBox(9.0, 1.4, 1.2, 0, 2.7, -3.2, stoneMat);
      addBox(9.0, 1.4, 1.2, 0, 2.7, 3.2, stoneMat);
      addBox(1.2, 1.4, 6.4, -3.9, 2.7, 0, darkStoneMat);
      addBox(1.2, 1.4, 2.2, 3.9, 2.7, -2.1, darkStoneMat);
      addBox(1.2, 1.4, 2.2, 3.9, 2.7, 2.1, darkStoneMat);
      addBox(2.6, 0.25, 2.4, 0, 2.65, 0, waterMat);
      // Watch domes
      for (const sx of [-3.9, 3.9]) {
        const dome = new THREE.Mesh(
          new THREE.SphereGeometry(0.85, 12, 8, 0, Math.PI * 2, 0, Math.PI / 2),
          highlightMat
        );
        dome.position.set(sx, 4.1, -3.0);
        group.add(dome);
      }
      // Animated Desert Caravan drifting slowly past front gate
      const caravan = new THREE.Group();
      for (let c = 0; c < 3; c += 1) {
        addBox(0.95, 0.65, 0.55, c * 1.45 - 1.45, 0.35, 0, darkStoneMat, caravan);
        addBox(0.55, 0.45, 0.45, c * 1.45 - 1.45, 1.0, 0, highlightMat, caravan);
      }
      caravan.position.set(0, 1.15, 5.2);
      group.add(caravan);
      movingVessel = caravan;
      addFlag(-3.9, 4.1, 3.2, 1.5);
      break;
    }

    case "bhakti-dargah": {
      // Twin-tradition Marble Sufi Dargah Dome + Carved Bhakti Temple Sikhara + Reflective Kund
      addBox(9.0, 0.9, 6.4, 0, 2.7, 0, whiteMat);
      // Left Dargah Dome
      addBox(3.0, 1.5, 3.0, -2.2, 3.6, -0.3, whiteMat);
      const dargahDome = new THREE.Mesh(
        new THREE.SphereGeometry(1.45, 16, 10, 0, Math.PI * 2, 0, Math.PI / 2),
        highlightMat
      );
      dargahDome.position.set(-2.2, 5.1, -0.3);
      group.add(dargahDome);
      // Right Bhakti Stepped Sikhara
      addBox(2.6, 1.2, 2.6, 2.2, 3.6, -0.3, stoneMat);
      addBox(1.8, 1.1, 1.8, 2.2, 4.8, -0.3, darkStoneMat);
      addBox(1.0, 1.1, 1.0, 2.2, 5.9, -0.3, highlightMat);
      // Sacred Lotus Pool in Courtyard front
      addBox(3.2, 0.25, 1.8, 0, 2.65, 2.1, waterMat);
      addFlag(2.2, 7.0, -0.3, 1.3);
      break;
    }

    case "vijayanagara-gopuram": {
      // Towering Stepped Vittala Temple Gopuram + Iconic Stone Chariot + Boulder Outcrops
      addBox(9.4, 1.2, 6.4, 0, 2.4, 0, stoneMat);
      // 4-tier Gopuram Gateway Tower
      addBox(3.4, 1.5, 2.4, -2.0, 3.6, -0.8, stoneMat);
      addBox(2.7, 1.3, 1.9, -2.0, 5.1, -0.8, darkStoneMat);
      addBox(2.0, 1.1, 1.4, -2.0, 6.4, -0.8, stoneMat);
      addBox(1.4, 0.65, 0.9, -2.0, 7.5, -0.8, highlightMat);
      // Vittala Stone Chariot with stone wheels!
      addBox(2.1, 0.95, 1.6, 2.2, 3.9, 1.1, highlightMat);
      addBox(1.4, 0.85, 1.1, 2.2, 4.85, 1.1, stoneMat);
      for (const wz of [0.25, 1.95]) {
        const wheel = addCyl(0.45, 0.45, 0.18, 2.2, 3.7, wz, darkStoneMat, 12);
        wheel.rotation.x = Math.PI / 2;
      }
      // Tungabhadra river strip
      addBox(18, 0.25, 2.4, 0, 0.45, 6.2, waterMat);
      addFlag(-2.0, 8.15, -0.8, 1.3);
      break;
    }

    case "dandi-ashram": {
      // White Sabarmati Ashram Pavilion + Spinning Charkha Monument + Coastal Salt Flats
      addBox(8.6, 0.85, 5.8, 0, 2.7, -0.4, whiteMat);
      addBox(4.8, 1.2, 3.2, -1.6, 3.55, -0.8, whiteMat);
      addBox(5.4, 0.35, 3.8, -1.6, 4.75, -0.8, darkStoneMat);
      // Giant Golden Spinning Charkha Wheel on plinth
      addBox(1.8, 0.5, 1.2, 2.2, 3.55, 0.5, darkStoneMat);
      const wheelRing = new THREE.Mesh(
        new THREE.TorusGeometry(0.95, 0.12, 8, 20),
        highlightMat
      );
      wheelRing.position.set(2.2, 5.05, 0.5);
      group.add(wheelRing);
      spinners.push(wheelRing);
      // Shimmering Dandi ocean bay
      addBox(18.0, 0.25, 4.2, 0, 0.45, 5.6, waterMat);
      addFlag(-1.6, 5.1, -0.8, 1.5);
      break;
    }

    // ── POLITICAL SCIENCE ────────────────────────────────────────────────────────
    case "bipolar-wall": {
      // Twin Cold War Blocs separated by crumbling Berlin Wall Masonry right down the center!
      addBox(10.0, 1.0, 6.6, 0, 2.4, 0, darkStoneMat);
      // Left Western Tower (Blue) vs Right Soviet Tower (Crimson/Brick)
      addBox(2.6, 4.2, 2.6, -3.5, 3.4, -0.2, accentBlueMat);
      addBox(2.6, 4.2, 2.6, 3.5, 3.4, -0.2, flagMat);
      // Divided Berlin Wall across center with fallen gap blocks
      for (let bz = -2.8; bz <= 2.8; bz += 1.4) {
        if (Math.abs(bz) < 0.8) {
          addBox(0.55, 0.45, 0.9, 0.3, 3.4, bz, highlightMat); // breached blocks!
        } else {
          addBox(0.55, 1.85, 1.25, 0, 3.4, bz, whiteMat);
        }
      }
      addFlag(-3.5, 7.6, -0.2, 1.4, accentBlueMat);
      addFlag(3.5, 7.6, -0.2, 1.4, flagMat);
      break;
    }

    case "un-plaza": {
      // Tall UN Glass Secretariat Slab + Low Domed General Assembly + Sky-Blue Plaza
      addBox(10.2, 0.9, 6.8, 0, 2.4, 0, whiteMat);
      // Iconic tall slab
      addBox(1.8, 5.2, 3.6, -2.4, 3.3, -0.4, accentBlueMat);
      // Horizontal floor grid accent ribs
      for (let y = 4.2; y <= 7.8; y += 1.1) {
        addBox(1.9, 0.12, 3.7, -2.4, y, -0.4, whiteMat);
      }
      // Curved General Assembly Hall + Dome
      addBox(4.2, 1.6, 4.4, 1.8, 3.3, 0.3, darkStoneMat);
      const gaDome = new THREE.Mesh(
        new THREE.SphereGeometry(1.5, 16, 10, 0, Math.PI * 2, 0, Math.PI / 2),
        highlightMat
      );
      gaDome.position.set(1.8, 4.9, 0.3);
      group.add(gaDome);
      addBox(3.8, 0.25, 2.2, 0, 2.38, 4.6, waterMat);
      addFlag(-2.4, 8.5, -0.4, 1.4, accentBlueMat);
      addFlag(1.8, 6.4, 0.3, 1.2);
      break;
    }

    case "eco-commons": {
      // Split Green Forest Commons + Melting Arctic Iceberg + Rotating Wind Turbines
      addBox(10.0, 0.9, 6.4, 0, 2.2, 0, foliageMat);
      addBox(18.0, 0.3, 4.4, 0, 0.3, 0, waterMat);
      // White Polar Ice Shelf on right
      addBox(4.2, 1.7, 3.8, 4.0, 0.6, -4.0, whiteMat);
      addBox(2.4, 2.5, 2.2, 4.2, 1.5, -4.2, whiteMat);
      // Lush Forest Terraces on left
      addBox(4.8, 1.5, 4.0, -4.2, 1.3, -4.2, foliageMat);
      addWindTurbine(-3.8, 2.8, -4.0, 3.6);
      addWindTurbine(-1.2, 2.2, 4.0, 3.2);
      addFlag(-4.2, 2.8, -4.2, 1.5);
      break;
    }

    case "planned-dam-steel": {
      // Five-Year Plan: Massive Bhakra Gravity Dam + Blast Furnace Steel Plant
      addBox(20.0, 0.35, 3.8, 0, 0.25, 0, waterMat);
      // Giant Dam Wall across river valley
      addBox(2.2, 3.6, 5.4, -0.5, 0.4, 0, stoneMat);
      addBox(2.5, 0.5, 5.6, -0.5, 4.0, 0, highlightMat);
      // Twin Blast Furnaces & Smoke Stacks on north bank
      addCyl(0.8, 1.0, 3.4, -4.4, 2.2, -4.2, darkStoneMat, 12);
      addCyl(0.45, 0.6, 4.5, -2.6, 2.2, -4.2, stoneMat, 10);
      addBox(4.6, 1.6, 3.4, 4.2, 2.2, 4.2, highlightMat);
      addFlag(-0.5, 4.5, 0, 1.4);
      break;
    }

    // ── GEOGRAPHY ────────────────────────────────────────────────────────────────
    case "canal-railway-hub":
    case "desert-canal-oasis": {
      // Shipping Canal + Elevated Steel Bridge + Moving Cargo Ship
      addBox(22.0, 0.35, 3.8, 0, 0.25, 0, waterMat);
      addBox(7.2, 1.8, 4.4, -4.4, 1.3, -4.5, variant === "desert-canal-oasis" ? foliageMat : stoneMat);
      addBox(6.8, 1.6, 4.2, 3.8, 1.3, 4.4, stoneMat);
      // Bridge piers + gold span
      addBox(0.9, 2.5, 1.0, -1.6, 0.3, -1.7, darkStoneMat);
      addBox(0.9, 2.5, 1.0, -1.6, 0.3, 1.7, darkStoneMat);
      addBox(1.5, 0.42, 5.6, -1.6, 2.6, 0, highlightMat);
      // Animated Cargo Ship gliding down canal
      const ship = new THREE.Group();
      addBox(2.2, 0.48, 0.95, 0, 0, 0, darkStoneMat, ship);
      addBox(0.65, 0.45, 0.65, -0.35, 0.48, 0, highlightMat, ship);
      addBox(0.6, 0.55, 0.65, 0.42, 0.48, 0, accentBlueMat, ship);
      ship.position.set(2.0, 0.55, 0);
      group.add(ship);
      movingVessel = ship;
      addFlag(-4.4, 3.1, -4.5, 1.5);
      break;
    }

    case "container-port":
    case "harbor-lighthouse": {
      // Deepwater Container Terminal + Tall Red/White Gantry Cranes + Moving Freighter
      addBox(22.0, 0.35, 5.4, 0, 0.25, 2.2, waterMat);
      addBox(14.0, 1.6, 4.4, 0, 1.2, -3.2, darkStoneMat);
      // Stacked multicolored Cargo Containers
      const boxMats = [flagMat, accentBlueMat, highlightMat, foliageMat];
      for (let c = 0; c < 6; c += 1) {
        addBox(1.5, 0.65, 0.75, -4.5 + c * 1.8, 2.8, -3.6, boxMats[c % boxMats.length]);
        if (c % 2 === 0) addBox(1.5, 0.65, 0.75, -4.5 + c * 1.8, 3.45, -3.6, highlightMat);
      }
      // Tall Gantry Crane
      addBox(0.45, 3.6, 0.45, 1.8, 2.8, -1.6, flagMat);
      addBox(0.45, 3.6, 0.45, 3.4, 2.8, -1.6, flagMat);
      addBox(2.4, 0.45, 4.2, 2.6, 6.2, -0.4, highlightMat);
      // Freighter gliding past pier
      const freighter = new THREE.Group();
      addBox(3.1, 0.6, 1.2, 0, 0, 0, darkStoneMat, freighter);
      addBox(0.8, 0.85, 0.9, -0.8, 0.6, 0, whiteMat, freighter);
      addBox(0.9, 0.55, 0.8, 0.45, 0.6, 0, highlightMat, freighter);
      freighter.position.set(0, 0.55, 2.6);
      group.add(freighter);
      movingVessel = freighter;
      addFlag(2.6, 6.65, -0.4, 1.3);
      break;
    }

    case "four-pillars-hdi": {
      // 4 Towering Gold-Capped Pillars (Equity, Sustainability, Productivity, Empowerment)
      addBox(9.2, 1.0, 6.6, 0, 2.4, 0, stoneMat);
      const pillarCoords: [number, number][] = [
        [-2.8, -1.8],
        [2.8, -1.8],
        [-2.8, 1.8],
        [2.8, 1.8],
      ];
      pillarCoords.forEach(([px, pz]) => {
        addCyl(0.55, 0.65, 3.2, px, 3.4, pz, darkStoneMat, 12);
        addBox(1.4, 0.4, 1.4, px, 6.6, pz, highlightMat);
      });
      // Supported Golden HDI Terrace Roof!
      addBox(7.2, 0.55, 4.8, 0, 7.0, 0, highlightMat);
      addFlag(0, 7.55, 0, 1.5);
      break;
    }

    case "mineral-energy-park": {
      // Open-Cast Terraced Mine + Spinning Wind Farm + Blue Solar Array
      addBox(9.0, 1.4, 6.2, 0, 2.4, 0, stoneMat);
      // Terraced sunken mine pit on left
      addBox(4.0, 0.4, 3.6, -2.1, 3.4, 0.3, darkStoneMat);
      // Solar panel grid on right
      for (let sx = 1.4; sx <= 3.8; sx += 1.2) {
        addBox(0.95, 0.25, 1.6, sx, 3.85, 1.0, accentBlueMat);
      }
      addWindTurbine(-2.2, 3.8, -1.6, 3.8);
      addWindTurbine(2.4, 3.8, -1.8, 3.8);
      addFlag(0, 3.8, 2.2, 1.5);
      break;
    }

    // ── ENGLISH ELECTIVE ─────────────────────────────────────────────────────────
    case "malecon-storm": {
      // Havana Oceanfront Seawall + Storm Lagoon + Vintage Coral Car perched in Balustrade!
      addBox(20.0, 0.35, 5.2, 0, 0.25, 2.8, waterMat);
      addBox(12.0, 1.8, 4.4, 0, 1.0, -2.6, stoneMat);
      // Grand Hotel facade with colonnade
      addBox(6.8, 3.0, 3.2, -1.0, 2.8, -3.2, whiteMat);
      // Perched Vintage Car jammed into seawall cornice (signature Márquez image!)
      const car = new THREE.Group();
      addBox(1.8, 0.55, 0.95, 0, 0.3, 0, flagMat, car);
      addBox(1.0, 0.45, 0.85, -0.1, 0.85, 0, highlightMat, car);
      car.position.set(2.8, 2.75, -0.9);
      car.rotation.z = -0.22;
      car.rotation.y = 0.35;
      group.add(car);
      addFlag(-1.0, 5.8, -3.2, 1.5);
      break;
    }

    case "xanadu-pleasure-dome": {
      // Coleridge's Sacred Dome of Kubla Khan + Cascading Alph River Waterfall!
      addBox(9.2, 1.5, 6.4, 0, 2.4, 0, stoneMat);
      addBox(5.6, 1.2, 4.2, 0, 3.9, -0.6, darkStoneMat);
      const xDome = new THREE.Mesh(
        new THREE.SphereGeometry(2.1, 18, 12, 0, Math.PI * 2, 0, Math.PI / 2),
        highlightMat
      );
      xDome.position.set(0, 5.1, -0.6);
      group.add(xDome);
      // Cascading Turquoise Waterfall down front stepped cliffs
      addBox(2.2, 3.9, 1.1, 0, 0.4, 2.9, waterMat);
      addBox(5.8, 0.25, 3.2, 0, 0.35, 5.0, waterMat);
      addFlag(0, 7.2, -0.6, 1.4);
      break;
    }

    case "coole-swan-lake": {
      // Autumn Coole Park Golden Trees + Serene Lake + Gliding White Swans!
      addBox(18.0, 0.3, 6.6, 0, 0.3, 0.5, waterMat);
      addBox(7.2, 1.4, 4.2, -4.6, 1.1, -3.8, foliageMat);
      addBox(6.8, 1.3, 4.0, 4.4, 1.1, -3.6, stoneMat);
      for (let sw = 0; sw < 3; sw += 1) {
        const swan = new THREE.Group();
        addBox(0.7, 0.28, 0.42, 0, 0, 0, whiteMat, swan);
        addBox(0.18, 0.48, 0.18, 0.28, 0.22, 0, whiteMat, swan);
        swan.position.set(-2.5 + sw * 2.4, 0.62, 0.4 + (sw % 2) * 1.1);
        group.add(swan);
        glidingSwans.push(swan);
      }
      addFlag(-4.6, 2.5, -3.8, 1.3);
      break;
    }

    case "sundial-cloister": {
      // John Donne Noon Cloister + Towering Glowing Gold Sundial Obelisk casting Noon shadow
      addBox(9.0, 1.1, 6.4, 0, 2.7, 0, stoneMat);
      addBox(4.8, 0.6, 4.8, 0, 3.8, 0, whiteMat);
      addCyl(0.35, 0.65, 3.8, 0, 4.4, 0, highlightMat, 8);
      // Floating glowing sun orb rotating at zenith!
      const sunOrb = new THREE.Mesh(new THREE.OctahedronGeometry(0.65, 0), highlightMat);
      sunOrb.position.set(0, 8.9, 0);
      group.add(sunOrb);
      floatingBeacon = sunOrb;
      spinners.push(sunOrb);
      break;
    }

    case "living-book-monument": {
      // Giant Monumental Open Codex Book rising above literary courtyard!
      addBox(9.0, 1.1, 6.4, 0, 2.7, 0, darkStoneMat);
      const leftPage = new THREE.Mesh(new THREE.BoxGeometry(2.6, 3.2, 0.35), whiteMat);
      leftPage.position.set(-1.15, 5.4, 0);
      leftPage.rotation.y = 0.28;
      const rightPage = new THREE.Mesh(new THREE.BoxGeometry(2.6, 3.2, 0.35), whiteMat);
      rightPage.position.set(1.15, 5.4, 0);
      rightPage.rotation.y = -0.28;
      const spine = new THREE.Mesh(new THREE.BoxGeometry(0.45, 3.3, 0.5), highlightMat);
      spine.position.set(0, 5.4, -0.15);
      group.add(leftPage, rightPage, spine);
      addFlag(0, 7.1, -0.15, 1.2);
      break;
    }

    // ── PHYSICAL EDUCATION ───────────────────────────────────────────────────────
    case "yoga-mandapa": {
      // Serene Sandstone Yoga Mandapa + Concentric Mandala Rings + Lotus Lagoon
      addBox(8.8, 0.9, 6.2, 0, 2.7, 0, stoneMat);
      addCyl(3.0, 3.2, 0.35, 0, 3.6, 0, highlightMat, 16);
      addCyl(2.1, 2.3, 0.35, 0, 3.95, 0, whiteMat, 16);
      const lotusCenter = new THREE.Mesh(new THREE.OctahedronGeometry(0.75, 0), highlightMat);
      lotusCenter.position.set(0, 5.2, 0);
      group.add(lotusCenter);
      floatingBeacon = lotusCenter;
      spinners.push(lotusCenter);
      addBox(5.6, 0.25, 3.4, 0, 2.65, 3.8, waterMat);
      addFlag(-3.4, 3.6, -2.2, 1.4);
      addFlag(3.4, 3.6, -2.2, 1.4);
      break;
    }

    case "nutrition-pyramid": {
      // Monumental 5-Tier Balanced Nutrition Pyramid!
      const tierColors = [stoneMat, foliageMat, accentBlueMat, flagMat, highlightMat];
      for (let t = 0; t < 5; t += 1) {
        const size = 6.8 - t * 1.15;
        addBox(size, 0.92, size, 0, 2.4 + t * 0.92, 0, tierColors[t]);
      }
      addFlag(0, 7.0, 0, 1.4);
      break;
    }

    case "epic-courtyard": {
      // Hastinapura Palace Court + Chariot Gateway + Royal Archery Pillar
      addBox(9.2, 1.1, 6.4, 0, 2.4, 0, stoneMat);
      addBox(5.8, 1.5, 4.0, 0, 3.5, -0.6, darkStoneMat);
      addBox(2.8, 1.2, 2.2, 0, 5.0, -0.6, highlightMat);
      for (const px of [-3.4, -1.8, 1.8, 3.4]) {
        addCyl(0.28, 0.34, 2.2, px, 3.5, 2.2, whiteMat, 10);
      }
      addBox(7.6, 0.35, 0.9, 0, 5.7, 2.2, darkStoneMat);
      addBox(4.0, 0.25, 2.0, 0, 2.38, 4.2, waterMat);
      addFlag(0, 6.2, -0.6, 1.6);
      break;
    }

    case "mughal-agrarian": {
      // Charbagh Persian Garden + Mughal Haveli Pavilions + Irrigation Canals
      addBox(10.0, 0.85, 7.0, 0, 2.2, 0, foliageMat);
      addBox(9.8, 0.24, 1.1, 0, 2.95, 0, waterMat);
      addBox(1.1, 0.24, 6.8, 0, 2.95, 0, waterMat);
      addBox(3.4, 1.8, 2.8, -2.6, 3.05, -2.0, stoneMat);
      const chhatri = new THREE.Mesh(
        new THREE.SphereGeometry(1.15, 14, 10, 0, Math.PI * 2, 0, Math.PI / 2),
        highlightMat
      );
      chhatri.position.set(-2.6, 4.85, -2.0);
      group.add(chhatri);
      // Terraced crop quadrants
      addBox(2.6, 0.45, 2.0, 2.6, 3.05, 1.9, foliageMat);
      addBox(2.6, 0.45, 2.0, -2.6, 3.05, 1.9, foliageMat);
      addFlag(-2.6, 6.0, -2.0, 1.4);
      break;
    }

    case "colonial-estate": {
      // Zamindari / British Collectorate Estate + Santhal Forested Ridge
      addBox(9.4, 1.0, 6.4, 0, 2.4, 0, stoneMat);
      addBox(5.2, 2.0, 3.6, 1.4, 3.4, -0.4, whiteMat);
      addBox(5.8, 0.35, 4.2, 1.4, 5.4, -0.4, darkStoneMat);
      for (const px of [-0.4, 0.8, 2.0, 3.2]) {
        addCyl(0.18, 0.22, 2.0, px, 3.4, 1.7, whiteMat, 8);
      }
      // Santhal Rajmahal forested hills on left
      addBox(3.4, 1.9, 4.6, -3.6, 2.4, 0.2, foliageMat);
      addBox(2.2, 1.3, 2.8, -3.8, 4.3, 0, foliageMat);
      addFlag(1.4, 5.75, -0.4, 1.5);
      break;
    }

    case "rebellion-bastion": {
      // 1857 Awadh Red Brick Residency Bastion + Breach Ramparts + Cannon Plinth
      addBox(9.4, 1.3, 6.4, 0, 2.4, 0, stoneMat);
      addBox(5.8, 2.4, 4.2, -0.6, 3.7, -0.3, darkStoneMat);
      // Corner round watchtower turret
      addCyl(1.15, 1.25, 4.2, 3.2, 3.4, -1.8, stoneMat, 14);
      addCyl(1.3, 1.3, 0.45, 3.2, 7.6, -1.8, highlightMat, 14);
      for (let bx = -3.0; bx <= 1.8; bx += 1.2) {
        addBox(0.65, 0.75, 0.65, bx, 6.1, 1.5, darkStoneMat);
      }
      addFlag(3.2, 8.05, -1.8, 1.6);
      addFlag(-2.4, 6.1, -1.4, 1.4);
      break;
    }

    case "constituent-hall":
    case "one-party-parliament":
    case "coalition-columns":
    case "coalition-mosaic": {
      // Circular Sansad Bhavan / Constituent Assembly Sandstone Colonnade
      addBox(10.0, 0.95, 7.0, 0, 2.4, 0, stoneMat);
      addCyl(4.0, 4.2, 1.8, 0, 3.35, 0, darkStoneMat, 24);
      addCyl(3.3, 3.4, 2.1, 0, 3.35, 0, stoneMat, 24);
      const centralHallDome = new THREE.Mesh(
        new THREE.SphereGeometry(2.1, 18, 12, 0, Math.PI * 2, 0, Math.PI / 2),
        highlightMat
      );
      centralHallDome.position.set(0, 5.45, 0);
      group.add(centralHallDome);
      // Outer colonnade pillars around drum
      for (let i = 0; i < 12; i += 1) {
        const ang = (i * Math.PI * 2) / 12;
        addCyl(0.18, 0.22, 1.9, Math.cos(ang) * 3.85, 3.35, Math.sin(ang) * 3.85, whiteMat, 8);
      }
      addFlag(0, 7.55, 0, 1.5);
      break;
    }

    case "security-shield": {
      // Pentagon / Security Radar Bastion + Spinning Radar Dish
      addBox(9.0, 1.1, 6.6, 0, 2.4, 0, darkStoneMat);
      addCyl(3.8, 4.1, 1.5, 0, 3.5, 0, stoneMat, 5);
      addCyl(2.2, 2.4, 1.3, 0, 5.0, 0, darkStoneMat, 5);
      // Rotating radar dish on top
      const radar = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.45, 0.35), highlightMat);
      radar.position.set(0, 6.9, 0);
      group.add(radar);
      addCyl(0.18, 0.24, 0.7, 0, 6.3, 0, whiteMat, 8);
      spinners.push(radar);
      addFlag(-3.2, 3.5, 2.2, 1.3, accentBlueMat);
      break;
    }

    case "global-network":
    case "tech-quaternary": {
      // Interconnected Glass Skyscrapers + Elevated Skybridge + Glowing Data Beacon
      addBox(10.0, 0.9, 6.6, 0, 2.4, 0, darkStoneMat);
      addBox(2.2, 4.6, 2.2, -2.8, 3.3, -0.4, accentBlueMat);
      addBox(2.4, 5.6, 2.4, 0.3, 3.3, 0.2, whiteMat);
      addBox(2.0, 3.8, 2.0, 3.2, 3.3, -0.5, accentBlueMat);
      // Skybridge linking towers
      addBox(6.8, 0.45, 1.0, 0.2, 6.1, -0.2, highlightMat);
      const nodeOrb = new THREE.Mesh(new THREE.OctahedronGeometry(0.6, 0), highlightMat);
      nodeOrb.position.set(0.3, 9.7, 0.2);
      group.add(nodeOrb);
      floatingBeacon = nodeOrb;
      spinners.push(nodeOrb);
      break;
    }

    case "population-skyline":
    case "india-density-map": {
      // Stepped Urban Density Bar Towers along River Basin
      addBox(18.0, 0.3, 3.6, 0, 0.3, 3.4, waterMat);
      addBox(9.6, 1.1, 5.8, 0, 2.2, -1.0, stoneMat);
      const heights = [4.5, 2.8, 5.6, 3.6, 2.1, 4.2];
      heights.forEach((h, i) => {
        const bx = -3.6 + i * 1.45;
        addBox(0.95, h, 1.1, bx, 3.3, -1.0 + (i % 2) * 1.4, i % 2 === 0 ? accentBlueMat : highlightMat);
      });
      addFlag(0, 9.0, -1.0, 1.3);
      break;
    }

    case "industrial-foundry": {
      // Twin Blast Furnaces + Conveyor Bridge + Molten Smelter Hall
      addBox(10.0, 1.1, 6.4, 0, 1.9, 0, darkStoneMat);
      addBox(4.8, 2.4, 3.4, -1.6, 3.0, -0.4, stoneMat);
      addBox(2.2, 1.4, 2.6, 2.6, 3.0, 0.5, highlightMat);
      addCyl(0.55, 0.72, 4.6, -2.6, 3.0, -1.8, darkStoneMat, 12);
      addCyl(0.55, 0.72, 4.2, -0.8, 3.0, -1.8, darkStoneMat, 12);
      addBox(6.2, 0.35, 0.8, 0.6, 4.4, 0.2, highlightMat);
      addFlag(-2.6, 7.6, -1.8, 1.2);
      break;
    }

    case "agri-terraces":
    case "primary-fields":
    case "eco-remediation": {
      // Terraced Green Cropland Steps + Check-Dam Reservoir + Windmill
      addBox(9.6, 0.9, 6.4, 0, 1.8, 0, foliageMat);
      addBox(7.4, 0.9, 4.8, -0.6, 2.7, -0.5, foliageMat);
      addBox(5.0, 0.9, 3.2, -1.2, 3.6, -0.9, stoneMat);
      addBox(18.0, 0.32, 3.2, 0, 0.32, 2.2, waterMat);
      addWindTurbine(2.8, 2.7, -1.6, 3.5);
      addFlag(-1.2, 4.5, -0.9, 1.4);
      break;
    }

    case "hydro-dam-watershed": {
      // Massive Concrete Curved/Stepped Dam Wall + Spillway Reservoir
      addBox(20.0, 0.35, 4.2, 0, 0.25, 0, waterMat);
      addBox(2.4, 3.8, 5.6, -0.4, 0.4, 0, whiteMat);
      addBox(2.8, 0.5, 5.8, -0.4, 4.2, 0, highlightMat);
      addBox(4.8, 1.8, 3.8, -4.5, 2.0, -4.2, foliageMat);
      addBox(4.8, 1.6, 3.8, 4.2, 2.0, 4.2, stoneMat);
      addFlag(-0.4, 4.7, 0, 1.4);
      break;
    }

    case "golden-quad-transit": {
      // Multi-Level Expressway Flyover Interchange + Moving Transit Shuttle
      addBox(10.6, 0.85, 6.8, 0, 1.8, 0, darkStoneMat);
      addBox(12.0, 0.45, 2.0, 0, 3.2, 0, stoneMat);
      addBox(2.0, 0.45, 9.2, 0, 4.4, 0, highlightMat);
      addBox(0.7, 1.4, 0.7, -2.4, 2.65, 0, darkStoneMat);
      addBox(0.7, 1.4, 0.7, 2.4, 2.65, 0, darkStoneMat);
      const shuttle = new THREE.Group();
      addBox(1.8, 0.55, 0.85, 0, 0, 0, flagMat, shuttle);
      addBox(1.2, 0.35, 0.75, 0, 0.55, 0, whiteMat, shuttle);
      shuttle.position.set(0, 3.7, 0);
      group.add(shuttle);
      movingVessel = shuttle;
      addFlag(0, 4.85, -3.8, 1.4);
      break;
    }

    case "cinema-soundstage": {
      // 35mm Studio Soundstage + Twin Film Reels + Spotlight Tower
      addBox(9.6, 1.0, 6.6, 0, 1.9, 0, darkStoneMat);
      addBox(6.4, 2.8, 4.2, -0.8, 2.9, -0.4, stoneMat);
      // Giant Spinning 35mm Film Reels!
      for (const rx of [-1.8, 0.2]) {
        const reel = new THREE.Mesh(new THREE.TorusGeometry(0.95, 0.22, 8, 18), highlightMat);
        reel.position.set(rx, 6.5, -0.4);
        group.add(reel);
        spinners.push(reel);
      }
      addBox(1.2, 3.8, 1.2, 3.4, 2.9, 1.4, highlightMat);
      addFlag(3.4, 6.7, 1.4, 1.2);
      break;
    }

    case "temple-height-gate":
    case "nalukettu-ancestral":
    case "woolf-interior-cutaway": {
      // Sloped Timber-and-Stone Courtyard Villa / Temple Veranda + Beacon Lantern
      addBox(9.2, 1.1, 6.4, 0, 2.4, 0, stoneMat);
      addBox(5.6, 1.8, 4.2, 0, 3.5, -0.3, whiteMat);
      addBox(6.4, 0.55, 4.8, 0, 5.3, -0.3, darkStoneMat);
      addBox(4.2, 0.55, 3.2, 0, 5.85, -0.3, highlightMat);
      addBox(3.2, 0.22, 1.8, 0, 2.38, 3.4, waterMat);
      addFlag(0, 6.4, -0.3, 1.4);
      break;
    }

    case "gymnastics-hall":
    case "fitness-testing-track":
    case "biomechanics-lab":
    case "altitude-training-camp": {
      // Athletics Running Track + Hurdle/Archway + Olympic Torch Cauldron
      addBox(10.8, 0.65, 7.2, 0, 1.1, 0, stoneMat);
      addBox(7.8, 0.25, 4.6, 0, 1.75, 0, foliageMat);
      // Finish Archway + Torch
      addBox(0.55, 3.2, 0.55, -2.4, 1.75, 2.6, darkStoneMat);
      addBox(0.55, 3.2, 0.55, 2.4, 1.75, 2.6, darkStoneMat);
      addBox(5.5, 0.55, 0.7, 0, 4.95, 2.6, highlightMat);
      const torchOrb = new THREE.Mesh(new THREE.OctahedronGeometry(0.65, 0), flagMat);
      torchOrb.position.set(0, 6.4, -2.6);
      group.add(torchOrb);
      addCyl(0.45, 0.65, 3.6, 0, 1.75, -2.6, darkStoneMat, 12);
      floatingBeacon = torchOrb;
      spinners.push(torchOrb);
      addFlag(-4.6, 1.75, -2.8, 1.5);
      addFlag(4.6, 1.75, -2.8, 1.5);
      break;
    }

    // ── COMPREHENSIVE ARCHETYPE COMPOSITIONS FOR REMAINING SPECIALIZED CHAPTERS ──
    default: {
      if (archetype === "capitol") {
        addBox(10.0, 1.1, 6.6, 0, 2.4, 0, stoneMat);
        addCyl(2.1, 2.3, 1.7, 0, 3.5, 0, darkStoneMat, 16);
        const dome = new THREE.Mesh(
          new THREE.SphereGeometry(1.9, 16, 10, 0, Math.PI * 2, 0, Math.PI / 2),
          highlightMat
        );
        dome.position.set(0, 5.2, 0);
        dome.castShadow = castShadow;
        group.add(dome);
        for (let px = -3.6; px <= 3.6; px += 1.2) {
          addBox(0.38, 1.6, 0.38, px, 3.5, 2.9, stoneMat);
        }
        addBox(8.2, 0.4, 1.1, 0, 5.1, 2.9, darkStoneMat);
        addBox(3.8, 0.22, 2.4, 0, 1.28, 5.4, waterMat);
        addFlag(0, 7.05, 0, 1.4);
        addFlag(-5.4, 3.5, 0, 1.2);
        addFlag(5.4, 3.5, 0, 1.2);
      } else if (archetype === "basin") {
        addBox(22.0, 0.35, 3.8, 0, 0.25, 0, waterMat);
        addBox(7.2, 1.8, 4.6, -4.5, 1.3, -4.6, stoneMat);
        addBox(5.0, 1.6, 3.8, 4.2, 1.3, -4.4, darkStoneMat);
        addBox(6.8, 1.5, 4.2, 3.6, 1.3, 4.4, stoneMat);
        addBox(1.5, 0.4, 5.6, -1.6, 2.6, 0, highlightMat);
        addFlag(-4.5, 3.1, -4.6, 1.5);
        addFlag(3.6, 2.8, 4.4, 1.4);
      } else if (archetype === "courtyard") {
        addBox(8.6, 1.2, 6.2, 0, 2.4, 0, stoneMat);
        addBox(5.6, 0.9, 4.4, -0.5, 3.6, -0.4, darkStoneMat);
        addBox(1.2, 2.9, 1.2, -0.5, 4.5, -0.4, stoneMat);
        addBox(0.75, 0.65, 0.75, -0.5, 7.4, -0.4, highlightMat);
        addBox(6.8, 0.22, 4.2, 5.2, 0.45, 4.5, waterMat);
        addFlag(-0.5, 8.05, -0.4, 1.3);
      } else if (archetype === "arena") {
        addBox(7.2, 0.28, 5.2, 0, 0.85, 0, foliageMat);
        addBox(10.6, 1.2, 1.5, 0, 0.9, -3.6, stoneMat);
        addBox(10.6, 1.2, 1.5, 0, 0.9, 3.6, stoneMat);
        addBox(1.5, 1.2, 8.8, -5.2, 0.9, 0, darkStoneMat);
        addBox(1.5, 1.2, 8.8, 5.2, 0.9, 0, darkStoneMat);
        addBox(1.1, 0.75, 1.1, 0, 1.12, 0, highlightMat);
        addBox(0.45, 3.6, 0.45, -5.2, 2.1, -3.6, darkStoneMat);
        addBox(1.1, 0.4, 0.4, -5.2, 5.7, -3.6, highlightMat);
        addBox(0.45, 3.6, 0.45, 5.2, 2.1, -3.6, darkStoneMat);
        addBox(1.1, 0.4, 0.4, 5.2, 5.7, -3.6, highlightMat);
        addFlag(-5.2, 2.1, 3.6, 1.6);
        addFlag(5.2, 2.1, 3.6, 1.6);
      } else {
        // Citadel bastions
        addBox(9.2, 1.3, 6.2, 0, 2.4, 0, stoneMat);
        addBox(6.8, 1.5, 4.4, -0.3, 3.6, -0.2, darkStoneMat);
        addBox(4.8, 1.1, 3.2, -0.2, 5.0, -0.1, stoneMat);
        addBox(1.3, 0.55, 1.3, 2.2, 3.6, 1.3, highlightMat);
        addBox(4.2, 0.22, 2.8, 5.2, 0.48, 3.6, waterMat);
        addFlag(-2.4, 6.1, -1.2, 1.7);
        addFlag(1.6, 6.1, 0.8, 1.5);
      }
      break;
    }
  }

  return { flags, spinners, movingVessel, glidingSwans, floatingBeacon };
}
