import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";

const container = document.getElementById("three-world");
const loadingEl = document.getElementById("scene-loading");

if (container) {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0xd5e4de);
  scene.fog = new THREE.FogExp2(0xd5e4de, 0.015);

  const camera = new THREE.PerspectiveCamera(
    36,
    container.clientWidth / container.clientHeight,
    0.1,
    140
  );
  camera.position.set(0, 14.5, 22.5);

  const renderer = new THREE.WebGLRenderer({ antialias: true });
  renderer.setSize(container.clientWidth, container.clientHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  container.appendChild(renderer.domElement);

  const controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;
  controls.dampingFactor = 0.06;
  controls.target.set(0, 0.6, 0.4);
  controls.minDistance = 8.5;
  controls.maxDistance = 36;
  controls.maxPolarAngle = Math.PI * 0.46;
  controls.minPolarAngle = Math.PI * 0.14;

  // 光照（支援白晝／星夜／櫻吹雪氛圍切換）
  const hemiLight = new THREE.HemisphereLight(0xfffdf6, 0x799b8b, 1.35);
  scene.add(hemiLight);

  const sunLight = new THREE.DirectionalLight(0xfff1dc, 1.45);
  sunLight.position.set(12, 20, 11);
  sunLight.castShadow = true;
  sunLight.shadow.mapSize.set(2048, 2048);
  sunLight.shadow.camera.near = 2;
  sunLight.shadow.camera.far = 48;
  sunLight.shadow.camera.left = -16;
  sunLight.shadow.camera.right = 16;
  sunLight.shadow.camera.top = 16;
  sunLight.shadow.camera.bottom = -16;
  sunLight.shadow.bias = -0.0005;
  scene.add(sunLight);

  // 水面與水波光圈
  const waterGeo = new THREE.CircleGeometry(46, 64);
  const waterMat = new THREE.MeshStandardMaterial({
    color: 0xa6cbc6,
    roughness: 0.35,
    metalness: 0.08
  });
  const water = new THREE.Mesh(waterGeo, waterMat);
  water.rotation.x = -Math.PI / 2;
  water.position.y = -0.42;
  water.receiveShadow = true;
  scene.add(water);

  const rippleGroup = new THREE.Group();
  scene.add(rippleGroup);
  const ripples = [];
  for (let i = 0; i < 6; i++) {
    const ring = new THREE.Mesh(
      new THREE.RingGeometry(1.4, 1.55, 36),
      new THREE.MeshBasicMaterial({
        color: 0xffffff,
        transparent: true,
        opacity: 0.25,
        side: THREE.DoubleSide
      })
    );
    ring.rotation.x = -Math.PI / 2;
    ring.position.set(
      (Math.random() - 0.5) * 20,
      -0.39,
      (Math.random() - 0.5) * 16
    );
    ring.userData.phase = Math.random() * Math.PI * 2;
    rippleGroup.add(ring);
    ripples.push(ring);
  }

  // 環境粒子（螢火／櫻花花瓣）
  const particleCount = 70;
  const particleGeo = new THREE.BufferGeometry();
  const particlePos = new Float32Array(particleCount * 3);
  const particleSpeeds = [];
  for (let i = 0; i < particleCount; i++) {
    particlePos[i * 3] = (Math.random() - 0.5) * 24;
    particlePos[i * 3 + 1] = 0.8 + Math.random() * 8;
    particlePos[i * 3 + 2] = (Math.random() - 0.5) * 20;
    particleSpeeds.push(0.2 + Math.random() * 0.45);
  }
  particleGeo.setAttribute("position", new THREE.BufferAttribute(particlePos, 3));
  const particleMat = new THREE.PointsMaterial({
    color: 0xfff8dc,
    size: 0.16,
    transparent: true,
    opacity: 0.55
  });
  const ambientParticles = new THREE.Points(particleGeo, particleMat);
  scene.add(ambientParticles);

  // 懸浮文字圖層（島嶼名稱 + 只有小旅人自己的對話氣泡）
  const labelsLayer = document.createElement("div");
  labelsLayer.className = "island-labels-layer";
  container.appendChild(labelsLayer);

  const { islands } = window.get3DMapData();

  // 8 座島嶼座標（7 座外圍環繞 + 第 8 座中央殿堂地標）
  const islandPositions = [
    new THREE.Vector3(-8.2, 0, -4.4), // 0: 少女群像島
    new THREE.Vector3(0.0, 0, -7.2),  // 1: 異世界羈絆島
    new THREE.Vector3(8.2, 0, -4.4),  // 2: 怪談物語島
    new THREE.Vector3(-8.8, 0, 2.2),  // 3: 暗黑懸疑島
    new THREE.Vector3(8.8, 0, 2.2),   // 4: 熱血冒險戰鬥島
    new THREE.Vector3(-4.6, 0, 6.8),  // 5: 日常療癒休閒島
    new THREE.Vector3(4.6, 0, 6.8),   // 6: 童年回憶島
    new THREE.Vector3(0.0, 0, 0.0)    // 7: 殿堂熱門話題島（中央）
  ];

  // 連橋關係
  const bridgeEdges = [
    [0, 1],
    [1, 2],
    [0, 3],
    [2, 4],
    [3, 5],
    [4, 6],
    [5, 6],
    [0, 7],
    [1, 7],
    [2, 7],
    [3, 7],
    [4, 7],
    [5, 7],
    [6, 7]
  ];

  const islandMeshes = [];
  const islandGroups = [];
  const labelElements = [];
  const decorativeProps = [];
  const lanternBulbs = [];

  function createLowPolyTree(scale = 1, tint = 0x769f78) {
    const tree = new THREE.Group();
    const trunk = new THREE.Mesh(
      new THREE.CylinderGeometry(0.11 * scale, 0.16 * scale, 0.65 * scale, 7),
      new THREE.MeshStandardMaterial({ color: 0x8c684d, roughness: 0.9 })
    );
    trunk.position.y = 0.32 * scale;
    trunk.castShadow = true;
    tree.add(trunk);

    const leafMat = new THREE.MeshStandardMaterial({
      color: tint,
      roughness: 0.82
    });
    const c1 = new THREE.Mesh(new THREE.ConeGeometry(0.62 * scale, 1.05 * scale, 7), leafMat);
    c1.position.y = 0.92 * scale;
    c1.castShadow = true;

    const c2 = new THREE.Mesh(new THREE.ConeGeometry(0.45 * scale, 0.85 * scale, 7), leafMat);
    c2.position.y = 1.45 * scale;
    c2.castShadow = true;

    tree.add(c1, c2);
    return tree;
  }

  function createSignpost(accentColor) {
    const group = new THREE.Group();
    const post = new THREE.Mesh(
      new THREE.CylinderGeometry(0.05, 0.06, 0.9, 6),
      new THREE.MeshStandardMaterial({ color: 0x7d5d44, roughness: 0.9 })
    );
    post.position.y = 0.45;
    post.castShadow = true;

    const board = new THREE.Mesh(
      new THREE.BoxGeometry(0.56, 0.24, 0.08),
      new THREE.MeshStandardMaterial({ color: 0xf6efe2, roughness: 0.7 })
    );
    board.position.y = 0.74;
    board.rotation.y = 0.2;
    board.castShadow = true;

    const gem = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.1, 0),
      new THREE.MeshStandardMaterial({
        color: accentColor,
        emissive: accentColor,
        emissiveIntensity: 0.32,
        roughness: 0.3
      })
    );
    gem.position.y = 1.02;

    group.add(post, board, gem);
    return { group, gem };
  }

  // 建立 8 座小島與專屬迷你地標
  islands.forEach((island, index) => {
    const pos = islandPositions[index] || new THREE.Vector3(0, 0, 0);
    const group = new THREE.Group();
    group.position.copy(pos);
    group.userData = { islandId: island.id, baseY: 0, phase: index * 0.95 };

    const isCenter = index === 7;
    const topRadius = isCenter ? 2.45 : 2.15;

    const rock = new THREE.Mesh(
      new THREE.ConeGeometry(topRadius * 0.96, 1.45, 9),
      new THREE.MeshStandardMaterial({ color: 0x9b9288, roughness: 0.95 })
    );
    rock.rotation.x = Math.PI;
    rock.position.y = -0.68;
    group.add(rock);

    const grassTop = new THREE.Mesh(
      new THREE.CylinderGeometry(topRadius, topRadius * 0.94, 0.42, 16),
      new THREE.MeshStandardMaterial({ color: island.color, roughness: 0.85 })
    );
    grassTop.position.y = 0.16;
    grassTop.receiveShadow = true;
    grassTop.castShadow = true;
    grassTop.userData = { islandId: island.id };
    group.add(grassTop);
    islandMeshes.push(grassTop);

    const stoneRing = new THREE.Mesh(
      new THREE.TorusGeometry(topRadius * 0.96, 0.08, 6, 20),
      new THREE.MeshStandardMaterial({ color: 0xd9d2c5, roughness: 0.9 })
    );
    stoneRing.rotation.x = Math.PI / 2;
    stoneRing.position.y = 0.35;
    group.add(stoneRing);

    const { group: sign, gem } = createSignpost(island.color);
    sign.position.set(0.85, 0.36, 0.72);
    group.add(sign);
    decorativeProps.push({ mesh: gem, speed: 1.8, amp: 0.08, baseY: 1.02 });

    if (index === 0) {
      const stage = new THREE.Mesh(
        new THREE.CylinderGeometry(0.85, 0.95, 0.16, 12),
        new THREE.MeshStandardMaterial({ color: 0xf7eee3, roughness: 0.75 })
      );
      stage.position.set(-0.2, 0.44, -0.25);
      stage.castShadow = true;
      const arch = new THREE.Mesh(
        new THREE.TorusGeometry(0.72, 0.07, 8, 20, Math.PI),
        new THREE.MeshStandardMaterial({ color: 0xdca478, roughness: 0.6 })
      );
      arch.position.set(-0.2, 0.52, -0.45);
      group.add(stage, arch);
    } else if (index === 1) {
      const tower = new THREE.Mesh(
        new THREE.CylinderGeometry(0.32, 0.44, 1.35, 8),
        new THREE.MeshStandardMaterial({ color: 0xe6e4ec, roughness: 0.8 })
      );
      tower.position.set(-0.25, 1.02, -0.35);
      tower.castShadow = true;
      const roof = new THREE.Mesh(
        new THREE.ConeGeometry(0.5, 0.8, 8),
        new THREE.MeshStandardMaterial({ color: 0x6f85a8, roughness: 0.75 })
      );
      roof.position.set(-0.25, 2.02, -0.35);
      group.add(tower, roof);
    } else if (index === 2) {
      const toriiMat = new THREE.MeshStandardMaterial({ color: 0xc86455, roughness: 0.75 });
      const p1 = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.07, 1.2, 8), toriiMat);
      p1.position.set(-0.55, 0.95, -0.3);
      const p2 = p1.clone();
      p2.position.set(0.15, 0.95, -0.3);
      const beam = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.11, 0.16), toriiMat);
      beam.position.set(-0.2, 1.52, -0.3);
      group.add(p1, p2, beam);
    } else if (index === 3) {
      const obelisk = new THREE.Mesh(
        new THREE.ConeGeometry(0.4, 1.45, 4),
        new THREE.MeshStandardMaterial({ color: 0x5c5372, roughness: 0.7 })
      );
      obelisk.position.set(-0.2, 1.08, -0.35);
      obelisk.castShadow = true;
      const orb = new THREE.Mesh(
        new THREE.OctahedronGeometry(0.22, 0),
        new THREE.MeshStandardMaterial({
          color: 0xd9c6ff,
          emissive: 0x7c5fd3,
          emissiveIntensity: 0.45
        })
      );
      orb.position.set(-0.2, 2.1, -0.35);
      decorativeProps.push({ mesh: orb, speed: 2.2, amp: 0.12, baseY: 2.1 });
      group.add(obelisk, orb);
    } else if (index === 4) {
      const pole = new THREE.Mesh(
        new THREE.CylinderGeometry(0.04, 0.04, 1.5, 6),
        new THREE.MeshStandardMaterial({ color: 0x8f745c })
      );
      pole.position.set(-0.35, 1.1, -0.35);
      const flag = new THREE.Mesh(
        new THREE.BoxGeometry(0.65, 0.34, 0.04),
        new THREE.MeshStandardMaterial({ color: 0xd86f56, roughness: 0.65 })
      );
      flag.position.set(-0.02, 1.62, -0.35);
      group.add(pole, flag);
    } else if (index === 5) {
      const table = new THREE.Mesh(
        new THREE.CylinderGeometry(0.42, 0.42, 0.08, 12),
        new THREE.MeshStandardMaterial({ color: 0xf7f2e7 })
      );
      table.position.set(-0.25, 0.68, -0.25);
      const umbrella = new THREE.Mesh(
        new THREE.ConeGeometry(0.75, 0.35, 10),
        new THREE.MeshStandardMaterial({ color: 0x8fb5c9, roughness: 0.8 })
      );
      umbrella.position.set(-0.25, 1.38, -0.25);
      group.add(table, umbrella);
    } else if (index === 6) {
      const house = new THREE.Mesh(
        new THREE.BoxGeometry(0.85, 0.62, 0.72),
        new THREE.MeshStandardMaterial({ color: 0xf6ead6, roughness: 0.85 })
      );
      house.position.set(-0.25, 0.68, -0.28);
      house.castShadow = true;
      const roof = new THREE.Mesh(
        new THREE.ConeGeometry(0.72, 0.48, 4),
        new THREE.MeshStandardMaterial({ color: 0xd67c49, roughness: 0.75 })
      );
      roof.rotation.y = Math.PI / 4;
      roof.position.set(-0.25, 1.22, -0.28);
      group.add(house, roof);
    } else {
      const base = new THREE.Mesh(
        new THREE.CylinderGeometry(0.95, 1.15, 0.25, 16),
        new THREE.MeshStandardMaterial({ color: 0xf8f3e6, roughness: 0.65 })
      );
      base.position.set(0, 0.48, 0);
      const star = new THREE.Mesh(
        new THREE.OctahedronGeometry(0.35, 0),
        new THREE.MeshStandardMaterial({
          color: 0xffe484,
          emissive: 0xdba538,
          emissiveIntensity: 0.45,
          roughness: 0.25
        })
      );
      star.position.set(0, 1.25, 0);
      decorativeProps.push({ mesh: star, speed: 1.6, amp: 0.12, baseY: 1.25 });
      group.add(base, star);
    }

    const t1 = createLowPolyTree(0.82, 0x769f78);
    t1.position.set(-1.18, 0.35, 0.55);
    const t2 = createLowPolyTree(0.65, 0x8bb084);
    t2.position.set(0.98, 0.35, -0.78);
    group.add(t1, t2);

    const badge = document.createElement("button");
    badge.type = "button";
    badge.className = "floating-island-label";
    badge.textContent = island.name;
    badge.addEventListener("click", event => {
      event.stopPropagation();
      const rect = container.getBoundingClientRect();
      window.selectIslandFrom3D?.(island.id, {
        x: event.clientX - rect.left,
        y: event.clientY - rect.top
      });
    });
    labelsLayer.appendChild(badge);
    labelElements.push({ el: badge, islandId: island.id, group });

    scene.add(group);
    islandGroups.push(group);
  });

  // 島嶼間木橋與橋頭暖光小燈
  const woodMat = new THREE.MeshStandardMaterial({ color: 0xb78b62, roughness: 0.85 });
  const railMat = new THREE.MeshStandardMaterial({ color: 0x8c6443, roughness: 0.9 });

  bridgeEdges.forEach(([aIdx, bIdx]) => {
    const start = islandPositions[aIdx];
    const end = islandPositions[bIdx];
    const dir = new THREE.Vector3().subVectors(end, start);
    const fullLength = dir.length();
    const angle = Math.atan2(dir.x, dir.z);

    const bridgeGroup = new THREE.Group();
    const mid = new THREE.Vector3().addVectors(start, end).multiplyScalar(0.5);
    bridgeGroup.position.set(mid.x, 0.34, mid.z);
    bridgeGroup.rotation.y = angle;

    const span = Math.max(1.2, fullLength - 3.6);
    const plankCount = Math.max(6, Math.floor(span / 0.42));

    for (let i = 0; i < plankCount; i++) {
      const t = (i / (plankCount - 1)) - 0.5;
      const z = t * span;
      const archY = Math.cos(t * Math.PI) * 0.24;

      const plank = new THREE.Mesh(
        new THREE.BoxGeometry(0.92, 0.09, 0.32),
        woodMat
      );
      plank.position.set(0, archY, z);
      plank.castShadow = true;
      plank.receiveShadow = true;
      bridgeGroup.add(plank);
    }

    [-0.44, 0.44].forEach(sideX => {
      const rail = new THREE.Mesh(
        new THREE.BoxGeometry(0.06, 0.08, span + 0.1),
        railMat
      );
      rail.position.set(sideX, 0.36, 0);
      bridgeGroup.add(rail);

      [-span * 0.42, 0, span * 0.42].forEach(pz => {
        const post = new THREE.Mesh(
          new THREE.CylinderGeometry(0.04, 0.045, 0.42, 6),
          railMat
        );
        post.position.set(sideX, 0.18, pz);
        bridgeGroup.add(post);
      });
    });

    const bulb = new THREE.Mesh(
      new THREE.SphereGeometry(0.08, 8, 8),
      new THREE.MeshStandardMaterial({
        color: 0xffe6a3,
        emissive: 0xffb84d,
        emissiveIntensity: 0.45
      })
    );
    bulb.position.set(0.44, 0.48, 0);
    bridgeGroup.add(bulb);
    lanternBulbs.push(bulb);

    scene.add(bridgeGroup);
  });

  // =========================================================
  // 小旅人（支援 帽子 / 髮箍 / 長髮 三段造型切換）
  // =========================================================
  const walker = new THREE.Group();

  const bodyMesh = new THREE.Mesh(
    new THREE.ConeGeometry(0.28, 0.62, 12),
    new THREE.MeshStandardMaterial({ color: 0x4c6b5c, roughness: 0.75 })
  );
  bodyMesh.position.y = 0.36;
  bodyMesh.castShadow = true;

  const scarf = new THREE.Mesh(
    new THREE.TorusGeometry(0.16, 0.055, 8, 16),
    new THREE.MeshStandardMaterial({ color: 0xe29873, roughness: 0.7 })
  );
  scarf.rotation.x = Math.PI / 2;
  scarf.position.y = 0.62;

  const head = new THREE.Mesh(
    new THREE.SphereGeometry(0.22, 16, 16),
    new THREE.MeshStandardMaterial({ color: 0xfff3e4, roughness: 0.65 })
  );
  head.position.y = 0.8;
  head.castShadow = true;

  // 造型 1：紳士小禮帽＋羽毛
  const hatGroup = new THREE.Group();
  const hatBrim = new THREE.Mesh(
    new THREE.CylinderGeometry(0.32, 0.32, 0.04, 16),
    new THREE.MeshStandardMaterial({ color: 0xc89a64, roughness: 0.75 })
  );
  hatBrim.position.y = 0.96;
  const hatCrown = new THREE.Mesh(
    new THREE.CylinderGeometry(0.18, 0.21, 0.2, 16),
    new THREE.MeshStandardMaterial({ color: 0x8f6b48, roughness: 0.75 })
  );
  hatCrown.position.y = 1.07;
  const feather = new THREE.Mesh(
    new THREE.BoxGeometry(0.05, 0.24, 0.02),
    new THREE.MeshStandardMaterial({ color: 0xf46d6d, roughness: 0.5 })
  );
  feather.position.set(0.16, 1.12, 0.04);
  feather.rotation.z = -0.35;
  hatGroup.add(hatBrim, hatCrown, feather);

  // 造型 2：可愛貓耳髮箍
  const headbandGroup = new THREE.Group();
  const bandArc = new THREE.Mesh(
    new THREE.TorusGeometry(0.225, 0.026, 8, 20, Math.PI),
    new THREE.MeshStandardMaterial({ color: 0xd97c8f, roughness: 0.55 })
  );
  bandArc.position.y = 0.82;
  const earMat = new THREE.MeshStandardMaterial({ color: 0x35443e, roughness: 0.65 });
  const earInnerMat = new THREE.MeshStandardMaterial({ color: 0xf2b5c4, roughness: 0.6 });
  [-0.13, 0.13].forEach((ex, idx) => {
    const ear = new THREE.Mesh(new THREE.ConeGeometry(0.075, 0.16, 4), earMat);
    ear.position.set(ex, 1.05, 0);
    ear.rotation.z = idx === 0 ? 0.25 : -0.25;
    const inner = new THREE.Mesh(new THREE.ConeGeometry(0.04, 0.09, 4), earInnerMat);
    inner.position.set(ex, 1.04, 0.02);
    inner.rotation.z = idx === 0 ? 0.25 : -0.25;
    headbandGroup.add(ear, inner);
  });
  headbandGroup.visible = false;

  // 造型 3：柔順飄逸長髮
  const longHairGroup = new THREE.Group();
  const hairMat = new THREE.MeshStandardMaterial({ color: 0x4a3b35, roughness: 0.72 });
  const hairCap = new THREE.Mesh(
    new THREE.SphereGeometry(0.232, 16, 16, 0, Math.PI * 2, 0, Math.PI * 0.58),
    hairMat
  );
  hairCap.position.y = 0.81;
  const backHair = new THREE.Mesh(
    new THREE.CylinderGeometry(0.22, 0.29, 0.54, 14, 1, false, Math.PI * 0.55, Math.PI * 0.9),
    hairMat
  );
  backHair.position.set(0, 0.58, -0.02);
  [-0.2, 0.2].forEach(sx => {
    const sideLock = new THREE.Mesh(
      new THREE.CylinderGeometry(0.045, 0.06, 0.42, 8),
      hairMat
    );
    sideLock.position.set(sx, 0.62, 0.08);
    longHairGroup.add(sideLock);
  });
  longHairGroup.visible = false;

  const backpack = new THREE.Mesh(
    new THREE.BoxGeometry(0.24, 0.26, 0.16),
    new THREE.MeshStandardMaterial({ color: 0x9b6d49, roughness: 0.8 })
  );
  backpack.position.set(0, 0.44, -0.2);

  const eyeMat = new THREE.MeshBasicMaterial({ color: 0x26312c });
  const leftEye = new THREE.Mesh(new THREE.SphereGeometry(0.024, 8, 8), eyeMat);
  leftEye.position.set(-0.07, 0.81, 0.2);
  const rightEye = leftEye.clone();
  rightEye.position.x = 0.07;

  const walkerHitbox = new THREE.Mesh(
    new THREE.CylinderGeometry(0.45, 0.45, 1.35, 10),
    new THREE.MeshBasicMaterial({ visible: false })
  );
  walkerHitbox.position.y = 0.65;

  walker.add(
    bodyMesh,
    scarf,
    head,
    hatGroup,
    headbandGroup,
    longHairGroup,
    backpack,
    leftEye,
    rightEye,
    walkerHitbox
  );
  walker.position.set(islandPositions[0].x, 0.37, islandPositions[0].z + 0.55);
  scene.add(walker);

  const headStyles = [
    { name: "紳士帽", group: hatGroup },
    { name: "貓耳髮箍", group: headbandGroup },
    { name: "飄逸長髮", group: longHairGroup }
  ];
  let headStyleIndex = 0;

  // 只有「自己（小旅人）」的柔和對話氣泡
  const travelerBubble = document.createElement("button");
  travelerBubble.type = "button";
  travelerBubble.className = "traveler-bubble";
  travelerBubble.textContent = "今天想逛哪座島呢？";
  labelsLayer.appendChild(travelerBubble);

  const quietThoughts = [
    "海風吹起來好舒服～",
    "這座島的氛圍真不錯",
    "點我一下，幫你挑部作品！",
    "慢慢逛，不用趕時間～",
    "下一站去哪座島好呢？"
  ];
  let thoughtIndex = 0;

  // =========================================================
  // 路徑規劃（BFS 跨橋步行）
  // =========================================================
  let currentIslandIndex = 0;
  let routeQueue = [];
  let currentTargetPoint = null;
  let isWalking = false;

  const adjacency = Array.from({ length: islands.length }, () => []);
  bridgeEdges.forEach(([a, b]) => {
    adjacency[a].push(b);
    adjacency[b].push(a);
  });

  function findIslandPath(fromIdx, toIdx) {
    if (fromIdx === toIdx) return [toIdx];
    const visited = new Array(islands.length).fill(false);
    const parent = new Array(islands.length).fill(-1);
    const queue = [fromIdx];
    visited[fromIdx] = true;

    while (queue.length) {
      const curr = queue.shift();
      if (curr === toIdx) {
        const path = [];
        for (let at = toIdx; at !== -1; at = parent[at]) path.push(at);
        return path.reverse();
      }
      for (const nxt of adjacency[curr]) {
        if (!visited[nxt]) {
          visited[nxt] = true;
          parent[nxt] = curr;
          queue.push(nxt);
        }
      }
    }
    return [toIdx];
  }

  function moveWalkerToIsland(targetId) {
    const targetIdx = islands.findIndex(i => i.id === targetId);
    if (targetIdx === -1) return;

    const path = findIslandPath(currentIslandIndex, targetIdx);
    const points = [];

    for (let i = 1; i < path.length; i++) {
      const a = islandPositions[path[i - 1]];
      const b = islandPositions[path[i]];
      const dir = new THREE.Vector3().subVectors(b, a).normalize();

      points.push(
        new THREE.Vector3(
          a.x + dir.x * 1.45,
          0.37,
          a.z + dir.z * 1.45
        )
      );
      points.push(
        new THREE.Vector3(
          (a.x + b.x) * 0.5,
          0.56,
          (a.z + b.z) * 0.5
        )
      );
      points.push(
        new THREE.Vector3(
          b.x - dir.x * 1.45,
          0.37,
          b.z - dir.z * 1.45
        )
      );
    }

    const dest = islandPositions[targetIdx];
    points.push(new THREE.Vector3(dest.x + 0.15, 0.37, dest.z + 0.58));

    routeQueue = points;
    currentTargetPoint = routeQueue.shift() || null;
    isWalking = Boolean(currentTargetPoint);
    currentIslandIndex = targetIdx;
    travelerBubble.textContent = `出發前往「${islands[targetIdx].name}」♪`;
  }

  window.moveWalkerToIsland = moveWalkerToIsland;

  // =========================================================
  // 氛圍切換：白晝 -> 星夜 -> 櫻吹雪
  // =========================================================
  const weatherModes = [
    {
      label: "☀️ 白晝",
      bg: 0xd5e4de,
      fog: 0xd5e4de,
      hemiSky: 0xfffdf6,
      hemiGround: 0x799b8b,
      hemiInt: 1.35,
      sunColor: 0xfff1dc,
      sunInt: 1.45,
      water: 0xa6cbc6,
      particleColor: 0xfff8dc,
      particleSize: 0.16,
      lanternInt: 0.35
    },
    {
      label: "🌙 星夜",
      bg: 0x263547,
      fog: 0x263547,
      hemiSky: 0x8ea9d6,
      hemiGround: 0x2c3b45,
      hemiInt: 0.9,
      sunColor: 0x9ec0ff,
      sunInt: 0.72,
      water: 0x39586b,
      particleColor: 0xffe885,
      particleSize: 0.24,
      lanternInt: 1.5
    },
    {
      label: "🌸 櫻吹雪",
      bg: 0xeedde2,
      fog: 0xeedde2,
      hemiSky: 0xfff6f9,
      hemiGround: 0x9c8892,
      hemiInt: 1.35,
      sunColor: 0xffe6ee,
      sunInt: 1.35,
      water: 0xbacbd6,
      particleColor: 0xffadc6,
      particleSize: 0.22,
      lanternInt: 0.5
    }
  ];
  let weatherIndex = 0;

  document.getElementById("weather-toggle-btn")?.addEventListener("click", event => {
    weatherIndex = (weatherIndex + 1) % weatherModes.length;
    const m = weatherModes[weatherIndex];
    event.currentTarget.textContent = m.label;

    scene.background.setHex(m.bg);
    scene.fog.color.setHex(m.fog);
    hemiLight.color.setHex(m.hemiSky);
    hemiLight.groundColor.setHex(m.hemiGround);
    hemiLight.intensity = m.hemiInt;
    sunLight.color.setHex(m.sunColor);
    sunLight.intensity = m.sunInt;
    waterMat.color.setHex(m.water);
    particleMat.color.setHex(m.particleColor);
    particleMat.size = m.particleSize;
    lanternBulbs.forEach(b => {
      b.material.emissiveIntensity = m.lanternInt;
    });
  });

  // 切換小旅人頭部造型（帽子 / 髮箍 / 長髮）
  document.getElementById("head-style-btn")?.addEventListener("click", () => {
    headStyleIndex = (headStyleIndex + 1) % headStyles.length;
    headStyles.forEach((style, idx) => {
      style.group.visible = idx === headStyleIndex;
    });
    const currentStyle = headStyles[headStyleIndex];
    window.showSceneToast?.(`🎀 已換上「${currentStyle.name}」造型！`);
  });

  // 瀏覽器全螢幕切換
  document.getElementById("fullscreen-btn")?.addEventListener("click", () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen?.().catch(() => {});
    } else {
      document.exitFullscreen?.().catch(() => {});
    }
  });

  // 互動與點擊偵測
  const raycaster = new THREE.Raycaster();
  const pointer = new THREE.Vector2();
  let hoveredIslandId = null;
  let pointerDownPos = { x: 0, y: 0 };

  function updatePointer(event) {
    const rect = renderer.domElement.getBoundingClientRect();
    pointer.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
    pointer.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;
  }

  function triggerWalkerSurprise() {
    const currentIsland = islands[currentIslandIndex];
    travelerBubble.textContent = "交給我來推薦一部！";
    window.recommendWorkFromIsland?.(currentIsland.id, "小旅人驚喜推坑");
  }

  travelerBubble.addEventListener("click", event => {
    event.stopPropagation();
    triggerWalkerSurprise();
  });

  renderer.domElement.addEventListener("pointerdown", event => {
    pointerDownPos = { x: event.clientX, y: event.clientY };
  });

  renderer.domElement.addEventListener("pointermove", event => {
    updatePointer(event);
    raycaster.setFromCamera(pointer, camera);

    const walkerHit = raycaster.intersectObject(walkerHitbox, false);
    if (walkerHit.length > 0) {
      hoveredIslandId = null;
      renderer.domElement.style.cursor = "pointer";
      return;
    }

    const hits = raycaster.intersectObjects(islandMeshes, false);
    hoveredIslandId = hits.length ? hits[0].object.userData.islandId : null;
    renderer.domElement.style.cursor = hoveredIslandId ? "pointer" : "grab";
  });

  renderer.domElement.addEventListener("pointerup", event => {
    const moved = Math.hypot(
      event.clientX - pointerDownPos.x,
      event.clientY - pointerDownPos.y
    );
    if (moved > 6) return;

    updatePointer(event);
    raycaster.setFromCamera(pointer, camera);

    const walkerHit = raycaster.intersectObject(walkerHitbox, false);
    if (walkerHit.length > 0) {
      triggerWalkerSurprise();
      return;
    }

    const hits = raycaster.intersectObjects(islandMeshes, false);
    if (hits.length) {
      const hitId = hits[0].object.userData.islandId;
      const rect = container.getBoundingClientRect();
      window.selectIslandFrom3D?.(hitId, {
        x: event.clientX - rect.left,
        y: event.clientY - rect.top
      });
    } else {
      // 點擊海面／空白處關閉環狀選單與說明卡
      window.clearIslandSelection?.();
    }
  });

  function refresh3DMap() {
    const { selectedIsland } = window.get3DMapData();

    islandMeshes.forEach(mesh => {
      const isSelected = mesh.userData.islandId === selectedIsland;
      mesh.material.emissive.setHex(isSelected ? 0x3b4d3e : 0x000000);
      mesh.material.emissiveIntensity = isSelected ? 0.38 : 0;
    });

    labelElements.forEach(item => {
      item.el.classList.toggle("is-selected", item.islandId === selectedIsland);
    });
  }

  window.refresh3DMap = refresh3DMap;

  document.getElementById("reset-camera")?.addEventListener("click", () => {
    camera.position.set(0, 14.5, 22.5);
    controls.target.set(0, 0.6, 0.4);
    controls.update();
  });

  function resize3DMap() {
    if (!container.clientWidth || !container.clientHeight) return;
    camera.aspect = container.clientWidth / container.clientHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(container.clientWidth, container.clientHeight);
  }

  window.resize3DMap = resize3DMap;
  window.addEventListener("resize", resize3DMap);

  const clock = new THREE.Clock();
  const tempProj = new THREE.Vector3();
  let thoughtTimer = 0;

  function animate() {
    requestAnimationFrame(animate);
    const dt = Math.min(clock.getDelta(), 0.05);
    const elapsed = clock.getElapsedTime();

    thoughtTimer += dt;
    if (thoughtTimer > 5.5 && !isWalking) {
      thoughtTimer = 0;
      thoughtIndex = (thoughtIndex + 1) % quietThoughts.length;
      travelerBubble.textContent = quietThoughts[thoughtIndex];
    }

    const { selectedIsland } = window.get3DMapData();

    islandGroups.forEach(group => {
      const id = group.userData.islandId;
      const active = id === selectedIsland || id === hoveredIslandId;
      const targetY = active ? 0.22 : Math.sin(elapsed * 1.4 + group.userData.phase) * 0.04;
      group.position.y += (targetY - group.position.y) * 0.1;
    });

    decorativeProps.forEach(prop => {
      prop.mesh.rotation.y += dt * prop.speed;
      prop.mesh.position.y = prop.baseY + Math.sin(elapsed * 2 + prop.baseY) * prop.amp;
    });

    ripples.forEach(r => {
      const t = (elapsed * 0.55 + r.userData.phase) % 1;
      const scale = 0.6 + t * 2.2;
      r.scale.set(scale, scale, 1);
      r.material.opacity = (1 - t) * 0.24;
    });

    const posAttr = ambientParticles.geometry.attributes.position;
    for (let i = 0; i < particleCount; i++) {
      let y = posAttr.getY(i);
      if (weatherIndex === 2) {
        y -= dt * particleSpeeds[i] * 1.4;
        if (y < 0.3) y = 8.5;
      } else {
        y += Math.sin(elapsed + i) * dt * 0.2;
      }
      posAttr.setY(i, y);
    }
    posAttr.needsUpdate = true;

    // 小旅人沿木橋移動
    if (isWalking && currentTargetPoint) {
      const toTarget = new THREE.Vector3().subVectors(currentTargetPoint, walker.position);
      const dist = toTarget.length();

      if (dist < 0.09) {
        walker.position.copy(currentTargetPoint);
        currentTargetPoint = routeQueue.shift() || null;
        if (!currentTargetPoint) {
          isWalking = false;
          travelerBubble.textContent = `抵達「${islands[currentIslandIndex].name}」囉！`;
        }
      } else {
        toTarget.normalize();
        walker.position.addScaledVector(toTarget, dt * 3.8);

        const targetRot = Math.atan2(toTarget.x, toTarget.z);
        walker.rotation.y += (targetRot - walker.rotation.y) * 0.18;
        walker.position.y = currentTargetPoint.y + Math.abs(Math.sin(elapsed * 12)) * 0.08;
      }
    } else {
      walker.position.y = 0.37 + Math.sin(elapsed * 2.6) * 0.025;
      walker.rotation.y += Math.sin(elapsed * 0.8) * 0.004;
    }

    // 同步島嶼名稱與小旅人對話氣泡的螢幕座標
    const width = container.clientWidth;
    const height = container.clientHeight;

    labelElements.forEach(item => {
      tempProj.set(item.group.position.x, item.group.position.y + 1.85, item.group.position.z);
      tempProj.project(camera);
      const x = (tempProj.x * 0.5 + 0.5) * width;
      const y = (-tempProj.y * 0.5 + 0.5) * height;
      item.el.style.transform = `translate(-50%, -50%) translate(${x}px, ${y}px)`;
    });

    tempProj.set(walker.position.x, walker.position.y + 1.38, walker.position.z);
    tempProj.project(camera);
    const wx = (tempProj.x * 0.5 + 0.5) * width;
    const wy = (-tempProj.y * 0.5 + 0.5) * height;
    travelerBubble.style.transform = `translate(-50%, -100%) translate(${wx}px, ${wy}px)`;

    controls.update();
    renderer.render(scene, camera);
  }

  refresh3DMap();
  loadingEl?.classList.add("hidden");
  animate();
}