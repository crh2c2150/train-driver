import * as THREE from "three";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import { CameraMode, ROUTE_LENGTH, SPEED_ZONES, STATION_DISTANCE } from "./types";

const FORWARD = new THREE.Vector3(0, 0, -1);
const UP = new THREE.Vector3(0, 1, 0);

interface TrackPose {
  position: THREE.Vector3;
  tangent: THREE.Vector3;
  normal: THREE.Vector3;
}

function trackX(distance: number): number {
  return Math.sin(distance * 0.00135) * 32 + Math.sin(distance * 0.00037 + 0.6) * 70 - Math.sin(0.6) * 70;
}

function trackPose(distance: number, lateral = 0, height = 0): TrackPose {
  const before = new THREE.Vector3(trackX(distance - 1), 0, -(distance - 1));
  const after = new THREE.Vector3(trackX(distance + 1), 0, -(distance + 1));
  const tangent = after.sub(before).normalize();
  const normal = new THREE.Vector3(-tangent.z, 0, tangent.x).normalize();
  const position = new THREE.Vector3(trackX(distance), height, -distance).addScaledVector(normal, lateral);
  return { position, tangent, normal };
}

function terrainHeight(distance: number, lateral: number): number {
  const offset = Math.abs(lateral);
  if (offset < 20) return -0.34;
  const rise = Math.max(0, offset - 28) / 90;
  const ridge = Math.max(4, 13 + Math.sin(distance * 0.0031 + lateral * 0.017) * 8 + Math.sin(distance * 0.0077 - lateral * 0.026) * 4);
  return -0.34 + Math.min(105, Math.pow(rise, 1.32) * ridge);
}

function seededRandom(seed: number): () => number {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let value = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    value = (value + Math.imul(value ^ (value >>> 7), 61 | value)) ^ value;
    return ((value ^ (value >>> 14)) >>> 0) / 4294967296;
  };
}

function makeCanvasTexture(width: number, height: number, draw: (ctx: CanvasRenderingContext2D) => void): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const context = canvas.getContext("2d");
  if (!context) throw new Error("Canvas 2D is unavailable");
  draw(context);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  return texture;
}

function makeNoiseTexture(): THREE.CanvasTexture {
  const random = seededRandom(81);
  const texture = makeCanvasTexture(128, 128, (ctx) => {
    ctx.fillStyle = "#686a60";
    ctx.fillRect(0, 0, 128, 128);
    for (let i = 0; i < 5200; i += 1) {
      const shade = 62 + Math.floor(random() * 62);
      ctx.fillStyle = `rgb(${shade}, ${shade + 2}, ${shade})`;
      const size = 1 + random() * 2.4;
      ctx.fillRect(random() * 128, random() * 128, size, size);
    }
  });
  texture.wrapS = texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(2, 1);
  return texture;
}

function addBox(parent: THREE.Object3D, size: [number, number, number], position: [number, number, number], material: THREE.Material): THREE.Mesh {
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(...size), material);
  mesh.position.set(...position);
  parent.add(mesh);
  return mesh;
}

function usesSoftwareRendering(): boolean {
  const probe = document.createElement("canvas");
  const gl = probe.getContext("webgl2", { antialias: false });
  if (!gl) return false;
  const extension = gl.getExtension("WEBGL_debug_renderer_info");
  const renderer = extension ? String(gl.getParameter(extension.UNMASKED_RENDERER_WEBGL)) : "";
  gl.getExtension("WEBGL_lose_context")?.loseContext();
  return /swiftshader|llvmpipe|software/i.test(renderer);
}

export class RailwayWorld {
  readonly renderer: THREE.WebGLRenderer;
  readonly scene = new THREE.Scene();
  readonly camera = new THREE.PerspectiveCamera(66, 1, 0.1, 6500);
  private readonly locomotive = new THREE.Group();
  private readonly cab = new THREE.Group();
  private readonly wheels: THREE.Mesh[] = [];
  private readonly sky: THREE.Mesh;
  private readonly clouds = new THREE.Group();
  private readonly sun: THREE.DirectionalLight;
  private readonly sunTarget = new THREE.Object3D();
  private readonly headlight: THREE.SpotLight;
  private readonly headlightTarget = new THREE.Object3D();
  private readonly lowQuality: boolean;

  constructor(private readonly container: HTMLElement) {
    this.lowQuality = usesSoftwareRendering();
    this.renderer = new THREE.WebGLRenderer({ antialias: !this.lowQuality, powerPreference: "high-performance" });
    this.renderer.setPixelRatio(this.lowQuality ? 0.5 : Math.min(window.devicePixelRatio, 1.5));
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.08;
    this.renderer.shadowMap.enabled = !this.lowQuality;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.renderer.domElement.className = "game-canvas";
    this.renderer.domElement.setAttribute("aria-label", "实时三维列车驾驶场景");
    container.appendChild(this.renderer.domElement);

    this.camera.far = this.lowQuality ? 1500 : 6500;
    this.camera.updateProjectionMatrix();
    this.scene.background = new THREE.Color(0x9aaeb5);
    this.scene.fog = new THREE.FogExp2(0xaab6ae, this.lowQuality ? 0.0022 : 0.00135);
    this.scene.add(this.camera, this.locomotive);
    this.camera.add(this.cab);

    const hemisphere = new THREE.HemisphereLight(0xc9e3ef, 0x33412c, 2.1);
    this.scene.add(hemisphere);
    this.sun = new THREE.DirectionalLight(0xffdfac, 3.35);
    this.sun.castShadow = true;
    this.sun.shadow.mapSize.set(1024, 1024);
    this.sun.shadow.camera.left = -95;
    this.sun.shadow.camera.right = 95;
    this.sun.shadow.camera.top = 95;
    this.sun.shadow.camera.bottom = -95;
    this.sun.shadow.camera.near = 10;
    this.sun.shadow.camera.far = 520;
    this.sun.shadow.bias = -0.00015;
    this.sun.target = this.sunTarget;
    this.scene.add(this.sun, this.sunTarget);

    this.headlight = new THREE.SpotLight(0xfff0c5, 650, 210, 0.28, 0.65, 1.3);
    this.headlight.target = this.headlightTarget;
    this.scene.add(this.headlight, this.headlightTarget);

    this.sky = this.buildSky();
    this.buildTerrain();
    this.buildTrack();
    this.buildCatenary();
    this.buildScenery();
    this.buildLineside();
    this.buildStation();
    this.buildLocomotive();
    this.buildCab();
    this.batchStaticMeshes();
    this.resize();
    this.update(0, 0, "cab", true, 0, 0);
  }

  resize(): void {
    const width = Math.max(1, this.container.clientWidth);
    const height = Math.max(1, this.container.clientHeight);
    this.renderer.setSize(width, height, false);
    this.camera.aspect = width / height;
    this.camera.updateProjectionMatrix();
  }

  private batchStaticMeshes(): void {
    this.scene.updateMatrixWorld(true);
    const batches = new Map<string, THREE.Mesh[]>();
    this.scene.traverse((object) => {
      if (!(object instanceof THREE.Mesh) || object instanceof THREE.InstancedMesh || object === this.sky || Array.isArray(object.material)) return;
      let ancestor: THREE.Object3D | null = object;
      while (ancestor) {
        if (ancestor === this.cab || ancestor === this.locomotive) return;
        ancestor = ancestor.parent;
      }
      const meshes = batches.get(object.material.uuid) ?? [];
      meshes.push(object);
      batches.set(object.material.uuid, meshes);
    });
    batches.forEach((meshes) => {
      if (meshes.length < 2) return;
      const copies = meshes.map((mesh) => mesh.geometry.clone().applyMatrix4(mesh.matrixWorld));
      const geometry = mergeGeometries(copies, false);
      copies.forEach((copy) => copy.dispose());
      if (!geometry) return;
      const merged = new THREE.Mesh(geometry, meshes[0].material);
      merged.castShadow = meshes.some((mesh) => mesh.castShadow);
      merged.receiveShadow = meshes.some((mesh) => mesh.receiveShadow);
      this.scene.add(merged);
      meshes.forEach((mesh) => {
        mesh.removeFromParent();
        mesh.geometry.dispose();
      });
    });
  }

  private buildTrack(): void {
    const ballastPositions: number[] = [];
    const ballastUvs: number[] = [];
    const ballastIndices: number[] = [];
    const samples = Math.ceil((ROUTE_LENGTH + 450) / 4);
    for (let i = 0; i <= samples; i += 1) {
      const distance = -200 + i * 4;
      [-2.15, 2.15].forEach((lateral, side) => {
        const pose = trackPose(distance, lateral, 0.015);
        ballastPositions.push(pose.position.x, pose.position.y, pose.position.z);
        ballastUvs.push(side, distance / 7);
      });
      if (i < samples) {
        const a = i * 2;
        ballastIndices.push(a, a + 2, a + 1, a + 2, a + 3, a + 1);
      }
    }
    const ballastGeometry = new THREE.BufferGeometry();
    ballastGeometry.setAttribute("position", new THREE.Float32BufferAttribute(ballastPositions, 3));
    ballastGeometry.setAttribute("uv", new THREE.Float32BufferAttribute(ballastUvs, 2));
    ballastGeometry.setIndex(ballastIndices);
    ballastGeometry.computeVertexNormals();
    const ballast = new THREE.Mesh(ballastGeometry, new THREE.MeshLambertMaterial({ map: makeNoiseTexture(), color: 0xb5b4a6 }));
    ballast.receiveShadow = true;
    this.scene.add(ballast);

    const matrix = new THREE.Matrix4();
    const scale = new THREE.Vector3(1, 1, 1);
    const railSegments = Math.ceil((ROUTE_LENGTH + 400) / 5);
    const railMaterial = this.lowQuality
      ? new THREE.MeshPhongMaterial({ color: 0x9aa29f, shininess: 75, specular: 0xaeb9b4 })
      : new THREE.MeshStandardMaterial({ color: 0x9aa29f, metalness: 0.9, roughness: 0.27 });
    const rails = new THREE.InstancedMesh(
      new THREE.BoxGeometry(0.075, 0.16, 5.14),
      railMaterial,
      (railSegments + 1) * 2,
    );
    let railIndex = 0;
    for (let i = 0; i <= railSegments; i += 1) {
      const distance = -150 + i * 5;
      for (const lateral of [-0.7525, 0.7525]) {
        const pose = trackPose(distance, lateral, 0.225);
        const rotation = new THREE.Quaternion().setFromUnitVectors(FORWARD, pose.tangent);
        matrix.compose(pose.position, rotation, scale);
        rails.setMatrixAt(railIndex, matrix);
        railIndex += 1;
      }
    }
    rails.receiveShadow = true;
    this.scene.add(rails);

    const sleeperCount = Math.ceil((ROUTE_LENGTH + 400) / 1.85);
    const sleeperGeometry = this.lowQuality
      ? new THREE.PlaneGeometry(2.52, 0.25).rotateX(-Math.PI / 2)
      : new THREE.BoxGeometry(2.52, 0.16, 0.25);
    const sleeperMaterial = this.lowQuality
      ? new THREE.MeshLambertMaterial({ color: 0x494940 })
      : new THREE.MeshStandardMaterial({ color: 0x494940, roughness: 0.96 });
    const sleepers = new THREE.InstancedMesh(sleeperGeometry, sleeperMaterial, sleeperCount);
    for (let i = 0; i < sleeperCount; i += 1) {
      const pose = trackPose(-150 + i * 1.85, 0, 0.075);
      const rotation = new THREE.Quaternion().setFromUnitVectors(FORWARD, pose.tangent);
      matrix.compose(pose.position, rotation, scale);
      sleepers.setMatrixAt(i, matrix);
    }
    sleepers.receiveShadow = true;
    this.scene.add(sleepers);
  }

  private buildCatenary(): void {
    const matrix = new THREE.Matrix4();
    const scale = new THREE.Vector3(1, 1, 1);
    const poleCount = Math.floor((ROUTE_LENGTH + 300) / 48);
    const poleMaterial = new THREE.MeshStandardMaterial({ color: 0x525e5c, metalness: 0.72, roughness: 0.46 });
    const poles = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.09, 0.13, 6.3, 8), poleMaterial, poleCount);
    const arms = new THREE.InstancedMesh(new THREE.BoxGeometry(3.9, 0.09, 0.09), poleMaterial, poleCount);
    for (let i = 0; i < poleCount; i += 1) {
      const distance = -100 + i * 48;
      const polePose = trackPose(distance, 3.55, 2.8);
      matrix.compose(polePose.position, new THREE.Quaternion(), scale);
      poles.setMatrixAt(i, matrix);
      const armPose = trackPose(distance, 1.62, 5.82);
      const rotation = new THREE.Quaternion().setFromUnitVectors(FORWARD, polePose.tangent);
      matrix.compose(armPose.position, rotation, scale);
      arms.setMatrixAt(i, matrix);
    }
    this.scene.add(poles, arms);

    for (const wireHeight of [5.52, 6.12]) {
      const points: THREE.Vector3[] = [];
      for (let distance = -150; distance <= ROUTE_LENGTH + 250; distance += 4) {
        const sag = wireHeight > 6 ? Math.abs(Math.sin((distance / 48) * Math.PI)) * 0.18 : 0;
        points.push(trackPose(distance, 0, wireHeight + sag).position);
      }
      const geometry = new THREE.BufferGeometry().setFromPoints(points);
      const wire = new THREE.Line(geometry, new THREE.LineBasicMaterial({ color: 0x303c3c, transparent: true, opacity: 0.85 }));
      this.scene.add(wire);
    }
  }

  private buildScenery(): void {
    const random = seededRandom(2027);
    const treeCount = this.lowQuality ? 300 : 940;
    const trunks = new THREE.InstancedMesh(
      new THREE.CylinderGeometry(0.12, 0.2, 1, 6),
      new THREE.MeshLambertMaterial({ color: 0x4b3e2e }),
      treeCount,
    );
    const crowns = new THREE.InstancedMesh(
      new THREE.IcosahedronGeometry(1, this.lowQuality ? 0 : 1),
      new THREE.MeshLambertMaterial({ color: 0x486344 }),
      treeCount,
    );
    const matrix = new THREE.Matrix4();
    for (let i = 0; i < treeCount; i += 1) {
      const distance = -180 + random() * (ROUTE_LENGTH + 480);
      const side = random() > 0.5 ? 1 : -1;
      let lateral = side * (12 + random() * 270);
      if (Math.abs(distance - STATION_DISTANCE) < 170 && Math.abs(lateral) < 45) lateral *= 2.4;
      const ground = terrainHeight(distance, lateral);
      const height = 2.4 + random() * 3.4;
      const width = 1.05 + random() * 1.25;
      const position = trackPose(distance, lateral, ground + height * 0.5).position;
      matrix.compose(position, new THREE.Quaternion(), new THREE.Vector3(1, height, 1));
      trunks.setMatrixAt(i, matrix);
      position.y = ground + height + width * 0.48;
      const rotation = new THREE.Quaternion().setFromAxisAngle(UP, random() * Math.PI * 2);
      matrix.compose(position, rotation, new THREE.Vector3(width, width * (1.05 + random() * 0.4), width));
      crowns.setMatrixAt(i, matrix);
      crowns.setColorAt(i, new THREE.Color().setHSL(0.27 + random() * 0.055, 0.24 + random() * 0.18, 0.25 + random() * 0.11));
    }
    trunks.receiveShadow = true;
    crowns.receiveShadow = true;
    this.scene.add(trunks, crowns);

    const rockCount = 170;
    const rocks = new THREE.InstancedMesh(
      new THREE.DodecahedronGeometry(1, 0),
      new THREE.MeshLambertMaterial({ color: 0x777a6d }),
      rockCount,
    );
    for (let i = 0; i < rockCount; i += 1) {
      const distance = random() * ROUTE_LENGTH;
      const lateral = (random() > 0.5 ? 1 : -1) * (7 + random() * 180);
      const size = 0.25 + random() * 1.5;
      const position = trackPose(distance, lateral, terrainHeight(distance, lateral) + size * 0.3).position;
      const rotation = new THREE.Quaternion().setFromEuler(new THREE.Euler(random(), random() * Math.PI, random()));
      matrix.compose(position, rotation, new THREE.Vector3(size * 1.5, size * 0.7, size));
      rocks.setMatrixAt(i, matrix);
    }
    rocks.receiveShadow = true;
    this.scene.add(rocks);

    const wallMaterial = new THREE.MeshStandardMaterial({ color: 0xb9ae91, roughness: 0.96 });
    const roofMaterial = new THREE.MeshStandardMaterial({ color: 0x4e5149, roughness: 0.9 });
    const windowMaterial = new THREE.MeshStandardMaterial({ color: 0xffd493, emissive: 0xffbd63, emissiveIntensity: 0.7 });
    [380, 920, 1330, 1860, 2540, 2910, 3410].forEach((distance, index) => {
      for (let houseIndex = 0; houseIndex < 2; houseIndex += 1) {
        const lateral = (index % 2 === 0 ? 1 : -1) * (29 + houseIndex * 13 + random() * 10);
        const ground = terrainHeight(distance, lateral);
        const house = new THREE.Group();
        const pose = trackPose(distance + houseIndex * 16, lateral, ground);
        house.position.copy(pose.position);
        house.quaternion.setFromUnitVectors(FORWARD, pose.tangent);
        const walls = addBox(house, [6.4, 3.3, 8], [0, 1.65, 0], wallMaterial);
        walls.castShadow = true;
        const roof = new THREE.Mesh(new THREE.ConeGeometry(5.4, 2.1, 4), roofMaterial);
        roof.position.y = 4.25;
        roof.rotation.y = Math.PI / 4;
        roof.scale.z = 1.25;
        house.add(roof);
        addBox(house, [1.25, 1.25, 0.05], [-1.6, 1.8, -4.03], windowMaterial);
        addBox(house, [1.25, 1.25, 0.05], [1.6, 1.8, -4.03], windowMaterial);
        this.scene.add(house);
      }
    });
  }

  private buildLineside(): void {
    const poleMaterial = new THREE.MeshStandardMaterial({ color: 0x4b5451, metalness: 0.6, roughness: 0.5 });
    SPEED_ZONES.slice(1).forEach((zone) => {
      const texture = makeCanvasTexture(256, 256, (ctx) => {
        ctx.clearRect(0, 0, 256, 256);
        ctx.beginPath();
        ctx.arc(128, 128, 112, 0, Math.PI * 2);
        ctx.fillStyle = "#f3f0dc";
        ctx.fill();
        ctx.lineWidth = 20;
        ctx.strokeStyle = "#d74b3f";
        ctx.stroke();
        ctx.fillStyle = "#18201f";
        ctx.font = "bold 112px Arial";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(String(zone.limit), 128, 139);
      });
      const group = new THREE.Group();
      const pose = trackPose(zone.start, 3.25, 0);
      group.position.copy(pose.position);
      group.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), pose.tangent.clone().negate());
      addBox(group, [0.09, 2.8, 0.09], [0, 1.4, 0], poleMaterial);
      const sign = new THREE.Mesh(new THREE.PlaneGeometry(1.12, 1.12), new THREE.MeshStandardMaterial({ map: texture, transparent: true, roughness: 0.7 }));
      sign.position.set(0, 2.55, 0.06);
      group.add(sign);
      this.scene.add(group);
    });

    const signalMaterial = new THREE.MeshStandardMaterial({ color: 0x1d2928, metalness: 0.55, roughness: 0.55 });
    const greenMaterial = new THREE.MeshStandardMaterial({ color: 0x8fffc1, emissive: 0x35ff8a, emissiveIntensity: 3.2 });
    [690, 1450, 2200, 3110, 3590, 3860, 4150].forEach((distance) => {
      const signal = new THREE.Group();
      const pose = trackPose(distance, -3.1, 0);
      signal.position.copy(pose.position);
      signal.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), pose.tangent.clone().negate());
      addBox(signal, [0.12, 4.2, 0.12], [0, 2.1, 0], poleMaterial);
      addBox(signal, [0.62, 1.45, 0.32], [0, 4.05, 0], signalMaterial);
      const lamp = new THREE.Mesh(new THREE.SphereGeometry(0.16, 12, 8), greenMaterial);
      lamp.position.set(0, 4.27, 0.19);
      signal.add(lamp);
      const redLamp = new THREE.Mesh(new THREE.SphereGeometry(0.13, 12, 8), new THREE.MeshStandardMaterial({ color: 0x421d19, roughness: 0.6 }));
      redLamp.position.set(0, 3.83, 0.18);
      signal.add(redLamp);
      this.scene.add(signal);
    });
  }

  private buildStation(): void {
    const matrix = new THREE.Matrix4();
    const scale = new THREE.Vector3(1, 1, 1);
    const segmentCount = 46;
    const platforms = new THREE.InstancedMesh(
      new THREE.BoxGeometry(3.9, 0.9, 6.08),
      new THREE.MeshStandardMaterial({ color: 0x9a9b91, roughness: 0.9 }),
      segmentCount,
    );
    const safetyLines = new THREE.InstancedMesh(
      new THREE.BoxGeometry(0.13, 0.025, 6.08),
      new THREE.MeshStandardMaterial({ color: 0xf1bd43, roughness: 0.72 }),
      segmentCount,
    );
    for (let i = 0; i < segmentCount; i += 1) {
      const distance = 3900 + i * 6;
      const pose = trackPose(distance, 4.12, 0.36);
      const rotation = new THREE.Quaternion().setFromUnitVectors(FORWARD, pose.tangent);
      matrix.compose(pose.position, rotation, scale);
      platforms.setMatrixAt(i, matrix);
      const linePose = trackPose(distance, 2.23, 0.825);
      matrix.compose(linePose.position, rotation, scale);
      safetyLines.setMatrixAt(i, matrix);
    }
    platforms.receiveShadow = true;
    this.scene.add(platforms, safetyLines);

    const station = new THREE.Group();
    const stationPose = trackPose(4050, 11.5, 0);
    station.position.copy(stationPose.position);
    station.quaternion.setFromUnitVectors(FORWARD, stationPose.tangent);
    const wall = new THREE.MeshStandardMaterial({ color: 0xc0bda9, roughness: 0.88 });
    const trim = new THREE.MeshStandardMaterial({ color: 0x263c3c, metalness: 0.35, roughness: 0.6 });
    const glass = new THREE.MeshStandardMaterial({ color: 0x729291, metalness: 0.4, roughness: 0.18 });
    const building = addBox(station, [11, 4.2, 25], [0, 2.1, 0], wall);
    building.castShadow = true;
    addBox(station, [12, 0.35, 26], [0, 4.32, 0], trim);
    for (const z of [-8, -3, 3, 8]) addBox(station, [0.08, 1.65, 2.5], [-5.53, 2.2, z], glass);
    addBox(station, [0.1, 2.5, 2], [-5.55, 1.25, 0], trim);
    this.scene.add(station);

    const canopy = new THREE.Group();
    const canopyPose = trackPose(4045, 5.55, 0);
    canopy.position.copy(canopyPose.position);
    canopy.quaternion.setFromUnitVectors(FORWARD, canopyPose.tangent);
    addBox(canopy, [5.6, 0.18, 42], [0, 3.75, 0], trim);
    for (const z of [-18, -9, 0, 9, 18]) {
      addBox(canopy, [0.12, 3.7, 0.12], [1.8, 1.85, z], trim);
      addBox(canopy, [0.12, 3.7, 0.12], [-1.8, 1.85, z], trim);
    }
    this.scene.add(canopy);

    const stationTexture = makeCanvasTexture(768, 192, (ctx) => {
      ctx.fillStyle = "#173c48";
      ctx.fillRect(0, 0, 768, 192);
      ctx.strokeStyle = "#e6e2c9";
      ctx.lineWidth = 8;
      ctx.strokeRect(8, 8, 752, 176);
      ctx.fillStyle = "#f4f0db";
      ctx.font = "bold 86px sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText("云 溪 站", 384, 78);
      ctx.font = "28px monospace";
      ctx.fillText("YUNXI  RAILWAY  STATION", 384, 148);
    });
    for (const distance of [3975, 4095]) {
      const group = new THREE.Group();
      const pose = trackPose(distance, 3.1, 0);
      group.position.copy(pose.position);
      group.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), pose.tangent.clone().negate());
      addBox(group, [0.08, 3.3, 0.08], [-1.35, 1.65, 0], trim);
      addBox(group, [0.08, 3.3, 0.08], [1.35, 1.65, 0], trim);
      const sign = new THREE.Mesh(new THREE.PlaneGeometry(3.8, 0.95), new THREE.MeshStandardMaterial({ map: stationTexture, roughness: 0.6 }));
      sign.position.set(0, 2.8, 0.05);
      group.add(sign);
      this.scene.add(group);
    }
  }

  private buildLocomotive(): void {
    const red = new THREE.MeshStandardMaterial({ color: 0x8e2e27, metalness: 0.55, roughness: 0.36 });
    const dark = new THREE.MeshStandardMaterial({ color: 0x202b2c, metalness: 0.7, roughness: 0.34 });
    const cream = new THREE.MeshStandardMaterial({ color: 0xd7cfb4, metalness: 0.35, roughness: 0.48 });
    const glass = new THREE.MeshStandardMaterial({ color: 0x182f36, metalness: 0.65, roughness: 0.12 });
    const rubber = new THREE.MeshStandardMaterial({ color: 0x151918, roughness: 0.9 });
    addBox(this.locomotive, [3.15, 2.7, 15], [0, 2.45, 7.5], red);
    addBox(this.locomotive, [3.2, 0.48, 15.2], [0, 4.02, 7.5], dark);
    addBox(this.locomotive, [3.22, 0.32, 14.9], [0, 2.2, 7.45], cream);
    addBox(this.locomotive, [3.0, 0.75, 0.55], [0, 1.15, -0.12], dark);
    addBox(this.locomotive, [1.25, 0.9, 0.08], [-0.72, 3.22, -0.035], glass);
    addBox(this.locomotive, [1.25, 0.9, 0.08], [0.72, 3.22, -0.035], glass);
    addBox(this.locomotive, [0.12, 1.05, 0.12], [0, 3.22, -0.1], dark);
    addBox(this.locomotive, [2.4, 0.1, 0.1], [0, 2.58, -0.12], cream);
    for (const x of [-1.03, 1.03]) {
      const lamp = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.08, 20), new THREE.MeshStandardMaterial({ color: 0xfff4ce, emissive: 0xffd984, emissiveIntensity: 4 }));
      lamp.rotation.x = Math.PI / 2;
      lamp.position.set(x, 1.55, -0.34);
      this.locomotive.add(lamp);
    }
    for (const z of [3.1, 11.9]) {
      addBox(this.locomotive, [2.5, 0.48, 3.4], [0, 0.91, z], dark);
      for (const wheelZ of [z - 1.1, z, z + 1.1]) {
        for (const x of [-1.42, 1.42]) {
          const wheel = new THREE.Mesh(new THREE.CylinderGeometry(0.48, 0.48, 0.18, 20), rubber);
          wheel.rotation.z = Math.PI / 2;
          wheel.position.set(x, 0.78, wheelZ);
          this.locomotive.add(wheel);
          this.wheels.push(wheel);
        }
      }
    }
    const pantographMaterial = new THREE.MeshStandardMaterial({ color: 0x343c3b, metalness: 0.85, roughness: 0.35 });
    const addBar = (from: THREE.Vector3, to: THREE.Vector3) => {
      const direction = to.clone().sub(from);
      const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, direction.length(), 6), pantographMaterial);
      bar.position.copy(from).add(to).multiplyScalar(0.5);
      bar.quaternion.setFromUnitVectors(UP, direction.normalize());
      this.locomotive.add(bar);
    };
    addBar(new THREE.Vector3(-0.8, 4.28, 8.8), new THREE.Vector3(0, 5.25, 7.5));
    addBar(new THREE.Vector3(0.8, 4.28, 8.8), new THREE.Vector3(0, 5.25, 7.5));
    addBar(new THREE.Vector3(0, 5.25, 7.5), new THREE.Vector3(0, 5.52, 6.5));
    addBox(this.locomotive, [2.2, 0.07, 0.12], [0, 5.52, 6.5], pantographMaterial);
    this.locomotive.traverse((object) => {
      if (object instanceof THREE.Mesh) object.castShadow = true;
    });
  }

  private buildCab(): void {
    const dashboard = new THREE.MeshStandardMaterial({ color: 0x172322, metalness: 0.45, roughness: 0.56 });
    const frame = new THREE.MeshStandardMaterial({ color: 0x263230, metalness: 0.72, roughness: 0.35 });
    const black = new THREE.MeshStandardMaterial({ color: 0x080e0e, roughness: 0.7 });
    const glow = new THREE.MeshStandardMaterial({ color: 0xb4e5d4, emissive: 0x62bba4, emissiveIntensity: 1.4 });
    addBox(this.cab, [3.7, 0.5, 1.15], [0, -1.12, -1.5], dashboard);
    addBox(this.cab, [3.9, 0.28, 0.3], [0, 1.32, -1.8], frame);
    addBox(this.cab, [0.18, 3.1, 0.22], [-1.72, 0, -1.76], frame);
    addBox(this.cab, [0.18, 3.1, 0.22], [1.72, 0, -1.76], frame);
    addBox(this.cab, [3.55, 0.36, 2.1], [0, -1.42, -2.4], dashboard);
    addBox(this.cab, [0.72, 0.68, 0.7], [-1.28, -0.92, -1.22], black);
    addBox(this.cab, [0.72, 0.68, 0.7], [1.28, -0.92, -1.22], black);
    for (const x of [-0.46, 0.46]) {
      const gauge = new THREE.Mesh(new THREE.CircleGeometry(0.24, 32), black);
      gauge.position.set(x, -0.89, -0.91);
      gauge.rotation.x = -0.18;
      this.cab.add(gauge);
      const ring = new THREE.Mesh(new THREE.RingGeometry(0.225, 0.25, 32), glow);
      ring.position.copy(gauge.position);
      ring.position.z += 0.008;
      ring.rotation.copy(gauge.rotation);
      this.cab.add(ring);
    }
    for (let i = 0; i < 7; i += 1) {
      const light = new THREE.Mesh(new THREE.SphereGeometry(0.025, 8, 6), i < 4 ? glow : new THREE.MeshStandardMaterial({ color: 0xe3a64d, emissive: 0xb76a19, emissiveIntensity: 1.1 }));
      light.position.set(-0.36 + i * 0.12, -1.12, -0.87);
      this.cab.add(light);
    }
    const leftWiper = addBox(this.cab, [0.018, 0.92, 0.018], [-1.18, -0.62, -1.78], black);
    leftWiper.rotation.z = -0.18;
    const rightWiper = addBox(this.cab, [0.018, 0.92, 0.018], [1.18, -0.62, -1.78], black);
    rightWiper.rotation.z = 0.18;
    const cabLight = new THREE.PointLight(0x9fc8bb, 3.5, 5, 2);
    cabLight.position.set(0, 0.15, -0.5);
    cabLight.visible = !this.lowQuality;
    this.cab.add(cabLight);
  }

  private buildSky(): THREE.Mesh {
    const skyMaterial = new THREE.ShaderMaterial({
      side: THREE.BackSide,
      depthWrite: false,
      uniforms: {
        topColor: { value: new THREE.Color(0x557f98) },
        horizonColor: { value: new THREE.Color(0xe5c6a0) },
        sunColor: { value: new THREE.Color(0xffe1a3) },
        sunDirection: { value: new THREE.Vector3(-0.45, 0.42, 0.3).normalize() },
      },
      vertexShader: `varying vec3 vPosition; void main(){ vPosition = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
      fragmentShader: `
        varying vec3 vPosition;
        uniform vec3 topColor;
        uniform vec3 horizonColor;
        uniform vec3 sunColor;
        uniform vec3 sunDirection;
        void main(){
          vec3 direction = normalize(vPosition);
          float horizon = pow(max(direction.y, 0.0), 0.58);
          vec3 color = mix(horizonColor, topColor, horizon);
          float glow = pow(max(dot(direction, sunDirection), 0.0), 180.0);
          color += sunColor * glow * 1.6;
          gl_FragColor = vec4(color, 1.0);
        }`,
    });
    const sky = new THREE.Mesh(new THREE.SphereGeometry(this.lowQuality ? 1100 : 4200, this.lowQuality ? 24 : 36, this.lowQuality ? 14 : 20), skyMaterial);
    sky.frustumCulled = false;
    this.scene.add(sky);

    const random = seededRandom(914);
    const cloudTexture = makeCanvasTexture(256, 128, (ctx) => {
      for (let i = 0; i < 18; i += 1) {
        const x = 35 + random() * 185;
        const y = 42 + random() * 48;
        const radius = 24 + random() * 35;
        const gradient = ctx.createRadialGradient(x, y, 0, x, y, radius);
        gradient.addColorStop(0, "rgba(255,250,237,0.38)");
        gradient.addColorStop(1, "rgba(255,250,237,0)");
        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, 256, 128);
      }
    });
    for (let i = 0; i < (this.lowQuality ? 4 : 34); i += 1) {
      const material = new THREE.SpriteMaterial({ map: cloudTexture, transparent: true, opacity: 0.48, depthWrite: false, fog: true });
      const cloud = new THREE.Sprite(material);
      const distance = -400 + random() * (ROUTE_LENGTH + 900);
      cloud.position.set(trackX(distance) + (random() - 0.5) * 2100, 230 + random() * 260, -distance);
      cloud.scale.set(300 + random() * 330, 120 + random() * 120, 1);
      this.clouds.add(cloud);
    }
    this.scene.add(this.clouds);
    return sky;
  }

  private buildTerrain(): void {
    const distanceSegments = this.lowQuality ? 100 : 196;
    const widthSegments = this.lowQuality ? 28 : 52;
    const positions: number[] = [];
    const colors: number[] = [];
    const indices: number[] = [];
    const low = new THREE.Color(0x455c3d);
    const high = new THREE.Color(0x747a6b);
    for (let row = 0; row <= distanceSegments; row += 1) {
      const distance = -350 + (row / distanceSegments) * (ROUTE_LENGTH + 900);
      for (let column = 0; column <= widthSegments; column += 1) {
        const lateral = -650 + (column / widthSegments) * 1300;
        const height = terrainHeight(distance, lateral);
        positions.push(trackX(distance) + lateral, height, -distance);
        const mix = THREE.MathUtils.clamp(height / 95, 0, 1);
        const color = low.clone().lerp(high, mix).multiplyScalar(0.88 + Math.sin(distance * 0.19 + lateral) * 0.035);
        colors.push(color.r, color.g, color.b);
        if (row < distanceSegments && column < widthSegments) {
          const a = row * (widthSegments + 1) + column;
          const b = a + widthSegments + 1;
          indices.push(a, b, a + 1, b, b + 1, a + 1);
        }
      }
    }
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
    geometry.setAttribute("color", new THREE.Float32BufferAttribute(colors, 3));
    geometry.setIndex(indices);
    geometry.computeVertexNormals();
    const terrain = new THREE.Mesh(geometry, new THREE.MeshLambertMaterial({ vertexColors: true }));
    terrain.receiveShadow = true;
    this.scene.add(terrain);
  }

  update(distance: number, speed: number, mode: CameraMode, lights: boolean, elapsed: number, delta: number): void {
    const trainPose = trackPose(distance, 0, 0);
    this.locomotive.position.copy(trainPose.position);
    this.locomotive.quaternion.setFromUnitVectors(FORWARD, trainPose.tangent);
    this.locomotive.visible = mode === "chase";
    this.cab.visible = mode === "cab";

    if (mode === "cab") {
      const motion = Math.min(1, speed / 24);
      const cameraPose = trackPose(distance - 1.25, 0, 3.46 + Math.sin(elapsed * 13.2) * 0.009 * motion);
      cameraPose.position.addScaledVector(cameraPose.normal, Math.sin(elapsed * 3.7) * 0.018 * motion);
      this.camera.position.copy(cameraPose.position);
      this.camera.up.copy(UP);
      this.camera.lookAt(trackPose(distance + 135, 0, 3.12).position);
    } else {
      const chasePose = trackPose(distance + 15, 9.5, 6.2);
      this.camera.position.copy(chasePose.position);
      this.camera.up.copy(UP);
      this.camera.lookAt(trackPose(distance - 5.5, 0, 2.15).position);
    }

    this.sky.position.copy(this.camera.position);
    this.clouds.position.x = Math.sin(elapsed * 0.012) * 18;
    this.sun.position.copy(trainPose.position).add(new THREE.Vector3(-180, 240, 110));
    this.sunTarget.position.copy(trainPose.position);
    this.headlight.position.copy(trackPose(distance + 0.2, 0, 1.55).position);
    this.headlightTarget.position.copy(trackPose(distance + 110, 0, 0.4).position);
    this.headlight.visible = lights && !this.lowQuality;
    this.headlight.intensity = lights ? 650 : 0;
    this.wheels.forEach((wheel) => wheel.rotateY(-(speed * delta) / 0.48));
  }

  render(): void {
    this.renderer.render(this.scene, this.camera);
  }

  dispose(): void {
    const geometries = new Set<THREE.BufferGeometry>();
    const materials = new Set<THREE.Material>();
    const textures = new Set<THREE.Texture>();
    this.scene.traverse((object) => {
      if (object instanceof THREE.Mesh || object instanceof THREE.Line) geometries.add(object.geometry);
      if (object instanceof THREE.Mesh || object instanceof THREE.Line || object instanceof THREE.Sprite) {
        const objectMaterials = Array.isArray(object.material) ? object.material : [object.material];
        objectMaterials.forEach((material) => materials.add(material));
      }
    });
    materials.forEach((material) => {
      Object.values(material).forEach((value) => {
        if (value instanceof THREE.Texture) textures.add(value);
      });
      material.dispose();
    });
    textures.forEach((texture) => texture.dispose());
    geometries.forEach((geometry) => geometry.dispose());
    this.renderer.dispose();
    this.renderer.domElement.remove();
  }
}
