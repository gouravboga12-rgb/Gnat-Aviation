"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { Eye, Layers, RotateCcw, Play, Pause, Gauge } from "lucide-react";

export type EngineZoneId =
  | "all"
  | "fan"
  | "compressor"
  | "combustor"
  | "turbine"
  | "exhaust";
type PowerSetting = "idle" | "cruise" | "takeoff";

interface ZoneSpec {
  id: EngineZoneId;
  label: string;
  stageCode: string;
  description: string;
  gnatService: string;
  cameraAzimuth: number;
  cameraElevation: number;
  cameraDist: number;
}

const ENGINE_ZONES: ZoneSpec[] = [
  {
    id: "all",
    label: "Full Assembly",
    stageCode: "CFM56 / LEAP / GE90 ARCHITECTURE",
    description:
      "High-bypass commercial turbofan assembly. Orbit 360° or switch to Cutaway Mode to inspect internal rotating spools and gas-path stages.",
    gnatService:
      "End-to-end lifecycle consultancy, lease redelivery & workscope management",
    cameraAzimuth: 0.38,
    cameraElevation: 0.14,
    cameraDist: 6.2,
  },
  {
    id: "fan",
    label: "Fan & Spinner",
    stageCode: "STAGE 1 WIDE-CHORD FAN",
    description:
      "22 swept titanium/composite wide-chord fan blades, acoustic intake liner, and conical nose spinner generating ~80% of total thrust.",
    gnatService:
      "FOD inspection, fan blade moment-weight balancing & DER leading-edge repair",
    cameraAzimuth: 0.28,
    cameraElevation: 0.1,
    cameraDist: 5.1,
  },
  {
    id: "compressor",
    label: "LPC / HPC",
    stageCode: "AXIAL COMPRESSOR STAGES",
    description:
      "Multi-stage low- and high-pressure axial compressor rotors compressing core airflow up to 35:1–45:1 pressure ratios.",
    gnatService:
      "Video borescope (BSI) airfoil audits, blend limits & PMA/DER vane replacement",
    cameraAzimuth: 1.05,
    cameraElevation: 0.22,
    cameraDist: 5.4,
  },
  {
    id: "combustor",
    label: "Combustor",
    stageCode: "ANNULAR COMBUSTION SECTION",
    description:
      "High-intensity annular fuel-air mixing chamber operating under extreme thermal loads with precision swirl fuel nozzles.",
    gnatService:
      "Combustor liner thermal distress BSI, fuel nozzle overhaul & EGT margin tracking",
    cameraAzimuth: 1.5,
    cameraElevation: 0.18,
    cameraDist: 5.3,
  },
  {
    id: "turbine",
    label: "HPT / LPT",
    stageCode: "HIGH & LOW PRESSURE TURBINE",
    description:
      "Single-crystal cooled HPT stages driving the high-pressure core spool and multi-stage LPT driving the front fan shaft.",
    gnatService:
      "LLP back-to-birth stack verification, shroud clearance & hot-section workscoping",
    cameraAzimuth: 2.08,
    cameraElevation: 0.16,
    cameraDist: 5.4,
  },
  {
    id: "exhaust",
    label: "Exhaust",
    stageCode: "CORE EXHAUST NOZZLE & CONE",
    description:
      "Aerodynamic tailcone and core exhaust mixer optimizing acoustic attenuation and net jet thrust exit velocity.",
    gnatService:
      "Tailcone acoustic panel repair, thrust reverser QEC & lease handover checks",
    cameraAzimuth: 2.58,
    cameraElevation: 0.14,
    cameraDist: 5.5,
  },
];

const POWER_SPEEDS: Record<
  PowerSetting,
  { rpmMult: number; n1: string; egt: string }
> = {
  idle: { rpmMult: 0.48, n1: "21.4% N1", egt: "438°C EGT" },
  cruise: { rpmMult: 1.25, n1: "86.8% N1", egt: "812°C EGT" },
  takeoff: { rpmMult: 2.15, n1: "98.5% N1", egt: "945°C EGT" },
};

interface TurbofanEngine3DProps {
  compact?: boolean;
  defaultCutaway?: boolean;
  initialZone?: EngineZoneId;
  headerTitle?: string;
}

export default function TurbofanEngine3D({
  compact = false,
  defaultCutaway = false,
  initialZone = "all",
  headerTitle = "High-Bypass Turbofan Engineering Model",
}: TurbofanEngine3DProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [isReady, setIsReady] = useState(false);
  const [webglError, setWebglError] = useState(false);
  const [cutawayMode, setCutawayMode] = useState(defaultCutaway);
  const [autoSpin, setAutoSpin] = useState(true);
  const [activeZone, setActiveZone] = useState<EngineZoneId>(initialZone);
  const [power, setPower] = useState<PowerSetting>("cruise");

  const startZone =
    ENGINE_ZONES.find((z) => z.id === initialZone) || ENGINE_ZONES[0];

  const stateRef = useRef({
    cutawayMode: defaultCutaway,
    autoSpin: true,
    activeZone: initialZone,
    power: "cruise" as PowerSetting,
    targetAzimuth: startZone.cameraAzimuth,
    targetElevation: startZone.cameraElevation,
    targetDist: startZone.cameraDist,
    currentAzimuth: startZone.cameraAzimuth,
    currentElevation: startZone.cameraElevation,
    currentDist: startZone.cameraDist,
    isDragging: false,
    isVisible: true,
    lastPointerX: 0,
    lastPointerY: 0,
  });

  useEffect(() => {
    stateRef.current.cutawayMode = cutawayMode;
  }, [cutawayMode]);

  useEffect(() => {
    stateRef.current.autoSpin = autoSpin;
  }, [autoSpin]);

  useEffect(() => {
    stateRef.current.power = power;
  }, [power]);

  useEffect(() => {
    stateRef.current.activeZone = activeZone;
    const zone = ENGINE_ZONES.find((z) => z.id === activeZone);
    if (zone) {
      stateRef.current.targetAzimuth = zone.cameraAzimuth;
      stateRef.current.targetElevation = zone.cameraElevation;
      stateRef.current.targetDist = zone.cameraDist;
    }
  }, [activeZone]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    let cleanupFn: (() => void) | null = null;
    let cancelled = false;

    // Defer WebGL setup slightly so route navigation paints immediately without blocking
    const initTimer = setTimeout(() => {
      if (cancelled) return;

      let renderer: THREE.WebGLRenderer;
      try {
        renderer = new THREE.WebGLRenderer({
          antialias: true,
          alpha: true,
          powerPreference: "high-performance",
        });
      } catch {
        setWebglError(true);
        setIsReady(true);
        return;
      }

      const width = container.clientWidth || 320;
      const height = container.clientHeight || 270;
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
      renderer.setSize(width, height, false);
      renderer.domElement.style.width = "100%";
      renderer.domElement.style.height = "100%";
      renderer.domElement.style.display = "block";
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.15;
      container.innerHTML = "";
      container.appendChild(renderer.domElement);

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 100);

      // Studio Lighting
      scene.add(new THREE.AmbientLight(0xdce6f2, 0.9));
      const keyLight = new THREE.DirectionalLight(0xffffff, 2.1);
      keyLight.position.set(5, 6, 5);
      scene.add(keyLight);

      const rimLight = new THREE.DirectionalLight(0x7cc0ff, 1.4);
      rimLight.position.set(-6, 2.5, -4);
      scene.add(rimLight);

      const warmCoreLight = new THREE.PointLight(0xf0b000, 1.8, 6);
      warmCoreLight.position.set(0, 0, -0.35);
      scene.add(warmCoreLight);

      const engineGroup = new THREE.Group();
      scene.add(engineGroup);

      // Shared Materials
      const nacelleOuterMat = new THREE.MeshStandardMaterial({
        color: 0xedf2f8,
        metalness: 0.42,
        roughness: 0.24,
        transparent: true,
        opacity: 1,
        side: THREE.DoubleSide,
      });
      const nacelleLipMat = new THREE.MeshStandardMaterial({
        color: 0xdce5f0,
        metalness: 0.88,
        roughness: 0.15,
        transparent: true,
        opacity: 1,
      });
      const navyBandMat = new THREE.MeshStandardMaterial({
        color: 0x0b2545,
        metalness: 0.35,
        roughness: 0.32,
        transparent: true,
        opacity: 1,
      });
      const goldBandMat = new THREE.MeshStandardMaterial({
        color: 0xf0b000,
        metalness: 0.65,
        roughness: 0.22,
        transparent: true,
        opacity: 1,
      });
      const redBandMat = new THREE.MeshStandardMaterial({
        color: 0xe01020,
        metalness: 0.5,
        roughness: 0.28,
        transparent: true,
        opacity: 1,
      });
      const fanBladeMat = new THREE.MeshStandardMaterial({
        color: 0x243344,
        metalness: 0.82,
        roughness: 0.25,
      });
      const compressorMat = new THREE.MeshStandardMaterial({
        color: 0x95abc4,
        metalness: 0.85,
        roughness: 0.22,
      });
      const combustorMat = new THREE.MeshStandardMaterial({
        color: 0xf0b000,
        emissive: 0xe67e00,
        emissiveIntensity: 0.65,
        metalness: 0.4,
        roughness: 0.32,
      });
      const turbineMat = new THREE.MeshStandardMaterial({
        color: 0x6f839c,
        metalness: 0.86,
        roughness: 0.2,
      });
      const coreShaftMat = new THREE.MeshStandardMaterial({
        color: 0x3b4d63,
        metalness: 0.82,
        roughness: 0.28,
      });
      const cutawayWireMat = new THREE.MeshBasicMaterial({
        color: 0x56b4ff,
        wireframe: true,
        transparent: true,
        opacity: 0.22,
      });
      const cutawayHighlightMat = new THREE.MeshBasicMaterial({
        color: 0xf0b000,
        wireframe: true,
        transparent: true,
        opacity: 0.38,
      });

      // 1. OUTER NACELLE COWL
      const nacellePoints = [
        new THREE.Vector2(1.16, 1.55),
        new THREE.Vector2(1.25, 1.62),
        new THREE.Vector2(1.36, 1.4),
        new THREE.Vector2(1.42, 0.7),
        new THREE.Vector2(1.39, -0.35),
        new THREE.Vector2(1.24, -1.25),
        new THREE.Vector2(1.08, -1.45),
      ];
      const nacelleGeo = new THREE.LatheGeometry(nacellePoints, 42);
      nacelleGeo.rotateX(Math.PI / 2);
      engineGroup.add(new THREE.Mesh(nacelleGeo, nacelleOuterMat));
      engineGroup.add(new THREE.Mesh(nacelleGeo, cutawayWireMat));

      const lipMesh = new THREE.Mesh(
        new THREE.TorusGeometry(1.21, 0.07, 16, 42),
        nacelleLipMat
      );
      lipMesh.position.z = 1.58;
      engineGroup.add(lipMesh);

      const liveryNavy = new THREE.Mesh(
        new THREE.CylinderGeometry(1.425, 1.425, 0.18, 42, 1, true),
        navyBandMat
      );
      liveryNavy.rotation.x = Math.PI / 2;
      liveryNavy.position.z = 0.65;
      engineGroup.add(liveryNavy);

      const liveryGold = new THREE.Mesh(
        new THREE.CylinderGeometry(1.428, 1.428, 0.055, 42, 1, true),
        goldBandMat
      );
      liveryGold.rotation.x = Math.PI / 2;
      liveryGold.position.z = 0.52;
      engineGroup.add(liveryGold);

      const liveryRed = new THREE.Mesh(
        new THREE.CylinderGeometry(1.428, 1.428, 0.04, 42, 1, true),
        redBandMat
      );
      liveryRed.rotation.x = Math.PI / 2;
      liveryRed.position.z = 0.46;
      engineGroup.add(liveryRed);

      // 2. FAN & SPINNER (Instanced Fan Blades)
      const fanGroup = new THREE.Group();
      fanGroup.position.z = 1.15;
      engineGroup.add(fanGroup);

      const spinnerGeo = new THREE.ConeGeometry(0.36, 0.64, 28);
      spinnerGeo.rotateX(Math.PI / 2);
      const spinnerMesh = new THREE.Mesh(
        spinnerGeo,
        new THREE.MeshStandardMaterial({
          color: 0x0b1626,
          metalness: 0.45,
          roughness: 0.3,
        })
      );
      spinnerMesh.position.z = 0.34;
      fanGroup.add(spinnerMesh);

      const spiralPoints: THREE.Vector3[] = [];
      for (let i = 0; i <= 28; i++) {
        const t = i / 28;
        const angle = t * Math.PI * 3.2;
        const r = 0.04 + t * 0.29;
        const z = 0.63 - t * 0.56;
        spiralPoints.push(
          new THREE.Vector3(Math.cos(angle) * r, Math.sin(angle) * r, z)
        );
      }
      fanGroup.add(
        new THREE.Mesh(
          new THREE.TubeGeometry(
            new THREE.CatmullRomCurve3(spiralPoints),
            28,
            0.015,
            6,
            false
          ),
          new THREE.MeshBasicMaterial({ color: 0xffffff })
        )
      );

      const fanHub = new THREE.Mesh(
        new THREE.CylinderGeometry(0.36, 0.38, 0.24, 28),
        coreShaftMat
      );
      fanHub.rotation.x = Math.PI / 2;
      fanGroup.add(fanHub);

      const bladeShape = new THREE.Shape();
      bladeShape.moveTo(0, 0);
      bladeShape.quadraticCurveTo(0.14, 0.35, 0.11, 0.78);
      bladeShape.lineTo(-0.08, 0.79);
      bladeShape.quadraticCurveTo(-0.12, 0.36, -0.05, 0);
      bladeShape.closePath();

      const bladeGeo = new THREE.ExtrudeGeometry(bladeShape, {
        depth: 0.022,
        bevelEnabled: true,
        bevelThickness: 0.005,
        bevelSize: 0.005,
        bevelSegments: 1,
      });

      const fanCount = 22;
      const fanInstanced = new THREE.InstancedMesh(bladeGeo, fanBladeMat, fanCount);
      const dummy = new THREE.Object3D();
      for (let i = 0; i < fanCount; i++) {
        const angle = (i / fanCount) * Math.PI * 2;
        const mRot = new THREE.Matrix4().makeRotationZ(angle);
        const mPos = new THREE.Matrix4().makeTranslation(0, 0.34, 0);
        const mPitch = new THREE.Matrix4().makeRotationY(0.55);
        const mSweep = new THREE.Matrix4().makeRotationX(-0.08);
        const mat4 = mRot.multiply(mPos).multiply(mPitch).multiply(mSweep);
        fanInstanced.setMatrixAt(i, mat4);
      }
      fanInstanced.instanceMatrix.needsUpdate = true;
      fanGroup.add(fanInstanced);

      // 3. COMPRESSOR STAGES (Instanced Blades per Stage)
      const centralShaft = new THREE.Mesh(
        new THREE.CylinderGeometry(0.22, 0.24, 3.1, 24),
        coreShaftMat
      );
      centralShaft.rotation.x = Math.PI / 2;
      centralShaft.position.z = -0.25;
      engineGroup.add(centralShaft);

      const compRadii = [0.76, 0.7, 0.64, 0.58, 0.53, 0.49];
      const compZ = [0.65, 0.45, 0.26, 0.08, -0.08, -0.22];
      const compRotors: THREE.Group[] = [];

      compRadii.forEach((radius, idx) => {
        const stage = new THREE.Group();
        stage.position.z = compZ[idx];

        const disc = new THREE.Mesh(
          new THREE.CylinderGeometry(radius * 0.58, radius * 0.58, 0.09, 20),
          compressorMat
        );
        disc.rotation.x = Math.PI / 2;
        stage.add(disc);

        const stageBlades = 24 + idx * 2;
        const miniBladeGeo = new THREE.BoxGeometry(0.025, radius * 0.42, 0.065);
        const inst = new THREE.InstancedMesh(
          miniBladeGeo,
          compressorMat,
          stageBlades
        );
        for (let b = 0; b < stageBlades; b++) {
          const a = (b / stageBlades) * Math.PI * 2;
          dummy.position.set(
            Math.cos(a) * radius * 0.78,
            Math.sin(a) * radius * 0.78,
            0
          );
          dummy.rotation.set(0, 0.42, a + Math.PI / 2);
          dummy.updateMatrix();
          inst.setMatrixAt(b, dummy.matrix);
        }
        inst.instanceMatrix.needsUpdate = true;
        stage.add(inst);

        stage.add(
          new THREE.Mesh(
            new THREE.TorusGeometry(radius, 0.014, 6, 24),
            cutawayWireMat
          )
        );
        engineGroup.add(stage);
        compRotors.push(stage);
      });

      const coreCasingGeo = new THREE.CylinderGeometry(0.56, 0.8, 2.4, 24, 6, true);
      coreCasingGeo.rotateX(Math.PI / 2);
      const coreCasingWire = new THREE.Mesh(coreCasingGeo, cutawayWireMat);
      coreCasingWire.position.z = -0.35;
      engineGroup.add(coreCasingWire);

      // 4. ANNULAR COMBUSTOR + INSTANCED NOZZLES
      const combustorGroup = new THREE.Group();
      combustorGroup.position.z = -0.46;
      engineGroup.add(combustorGroup);

      combustorGroup.add(
        new THREE.Mesh(new THREE.TorusGeometry(0.45, 0.095, 12, 32), combustorMat)
      );
      combustorGroup.add(
        new THREE.Mesh(
          new THREE.TorusGeometry(0.48, 0.12, 8, 24),
          cutawayHighlightMat
        )
      );

      const nozzleGeo = new THREE.CylinderGeometry(0.018, 0.025, 0.14, 8);
      const nozzleInst = new THREE.InstancedMesh(nozzleGeo, goldBandMat, 16);
      for (let n = 0; n < 16; n++) {
        const a = (n / 16) * Math.PI * 2;
        dummy.position.set(Math.cos(a) * 0.54, Math.sin(a) * 0.54, 0.08);
        dummy.rotation.set(0, 0, a + Math.PI / 2);
        dummy.updateMatrix();
        nozzleInst.setMatrixAt(n, dummy.matrix);
      }
      nozzleInst.instanceMatrix.needsUpdate = true;
      combustorGroup.add(nozzleInst);

      // 5. TURBINE STAGES (Instanced Blades)
      const turbRadii = [0.52, 0.58, 0.65, 0.72];
      const turbZ = [-0.72, -0.9, -1.1, -1.3];
      const turbRotors: THREE.Group[] = [];

      turbRadii.forEach((radius, idx) => {
        const stage = new THREE.Group();
        stage.position.z = turbZ[idx];

        const disc = new THREE.Mesh(
          new THREE.CylinderGeometry(radius * 0.56, radius * 0.56, 0.09, 20),
          turbineMat
        );
        disc.rotation.x = Math.PI / 2;
        stage.add(disc);

        const tBladeGeo = new THREE.BoxGeometry(0.024, radius * 0.44, 0.07);
        const inst = new THREE.InstancedMesh(tBladeGeo, turbineMat, 28);
        for (let b = 0; b < 28; b++) {
          const a = (b / 28) * Math.PI * 2;
          dummy.position.set(
            Math.cos(a) * radius * 0.77,
            Math.sin(a) * radius * 0.77,
            0
          );
          dummy.rotation.set(0, -0.38, a + Math.PI / 2);
          dummy.updateMatrix();
          inst.setMatrixAt(b, dummy.matrix);
        }
        inst.instanceMatrix.needsUpdate = true;
        stage.add(inst);

        stage.add(
          new THREE.Mesh(
            new THREE.TorusGeometry(radius, 0.015, 6, 24),
            cutawayWireMat
          )
        );
        engineGroup.add(stage);
        turbRotors.push(stage);
      });

      // 6. EXHAUST NOZZLE & CONE
      const exhaustGroup = new THREE.Group();
      exhaustGroup.position.z = -1.68;
      engineGroup.add(exhaustGroup);

      const nozzleShroudGeo = new THREE.CylinderGeometry(0.76, 0.54, 0.62, 32, 1, true);
      nozzleShroudGeo.rotateX(Math.PI / 2);
      exhaustGroup.add(
        new THREE.Mesh(
          nozzleShroudGeo,
          new THREE.MeshStandardMaterial({
            color: 0x3f4e60,
            metalness: 0.82,
            roughness: 0.28,
            side: THREE.DoubleSide,
          })
        )
      );
      exhaustGroup.add(new THREE.Mesh(nozzleShroudGeo, cutawayWireMat));

      const tailConeGeo = new THREE.ConeGeometry(0.36, 0.9, 28);
      tailConeGeo.rotateX(-Math.PI / 2);
      const tailCone = new THREE.Mesh(
        tailConeGeo,
        new THREE.MeshStandardMaterial({
          color: 0x52657a,
          metalness: 0.75,
          roughness: 0.28,
        })
      );
      tailCone.position.z = -0.22;
      exhaustGroup.add(tailCone);

      // 7. AIRFLOW PULSE RINGS
      const airflowRings: {
        mesh: THREE.Mesh;
        mat: THREE.MeshBasicMaterial;
        phase: number;
      }[] = [];
      for (let i = 0; i < 3; i++) {
        const mat = new THREE.MeshBasicMaterial({
          color: 0x7cc0ff,
          transparent: true,
          opacity: 0.22,
        });
        const mesh = new THREE.Mesh(
          new THREE.TorusGeometry(1.05, 0.008, 6, 36),
          mat
        );
        engineGroup.add(mesh);
        airflowRings.push({ mesh, mat, phase: i / 3 });
      }

      const zoneRingMat = new THREE.MeshBasicMaterial({
        color: 0xf0b000,
        transparent: true,
        opacity: 0,
      });
      const zoneRing = new THREE.Mesh(
        new THREE.TorusGeometry(1.52, 0.018, 10, 48),
        zoneRingMat
      );
      engineGroup.add(zoneRing);

      // Pointer Orbit
      const dom = renderer.domElement;
      const onPointerDown = (e: PointerEvent) => {
        stateRef.current.isDragging = true;
        stateRef.current.lastPointerX = e.clientX;
        stateRef.current.lastPointerY = e.clientY;
        dom.setPointerCapture(e.pointerId);
      };
      const onPointerMove = (e: PointerEvent) => {
        if (!stateRef.current.isDragging) return;
        const dx = e.clientX - stateRef.current.lastPointerX;
        const dy = e.clientY - stateRef.current.lastPointerY;
        stateRef.current.lastPointerX = e.clientX;
        stateRef.current.lastPointerY = e.clientY;
        stateRef.current.targetAzimuth -= dx * 0.008;
        stateRef.current.targetElevation = Math.max(
          -0.65,
          Math.min(0.85, stateRef.current.targetElevation + dy * 0.006)
        );
      };
      const onPointerUp = (e: PointerEvent) => {
        stateRef.current.isDragging = false;
        try {
          dom.releasePointerCapture(e.pointerId);
        } catch {
          // ignore
        }
      };

      dom.addEventListener("pointerdown", onPointerDown);
      dom.addEventListener("pointermove", onPointerMove);
      dom.addEventListener("pointerup", onPointerUp);
      dom.addEventListener("pointerleave", onPointerUp);

      const resizeObs = new ResizeObserver(() => {
        if (!container) return;
        const w = container.clientWidth || 320;
        const h = container.clientHeight || 270;
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h, false);
      });
      resizeObs.observe(container);

      // Pause GPU loop automatically when scrolled off-screen
      const visObs = new IntersectionObserver(
        (entries) => {
          stateRef.current.isVisible = Boolean(entries[0]?.isIntersecting);
        },
        { threshold: 0.05 }
      );
      visObs.observe(container);

      let rafId = 0;
      let firstFrameRendered = false;
      const clock = new THREE.Clock();

      const zoneZPositions: Record<EngineZoneId, number> = {
        all: 0,
        fan: 1.15,
        compressor: 0.25,
        combustor: -0.46,
        turbine: -1.0,
        exhaust: -1.68,
      };

      const animate = () => {
        rafId = requestAnimationFrame(animate);
        if (!stateRef.current.isVisible) return;

        const dt = Math.min(clock.getDelta(), 0.05);
        const s = stateRef.current;
        const speedMult = POWER_SPEEDS[s.power].rpmMult;

        fanGroup.rotation.z -= dt * 3.8 * speedMult;
        compRotors.forEach((r, i) => {
          r.rotation.z -= dt * (5.2 + i * 0.4) * speedMult;
        });
        turbRotors.forEach((r, i) => {
          r.rotation.z -= dt * (6.2 - i * 0.45) * speedMult;
        });

        airflowRings.forEach((ring) => {
          ring.phase = (ring.phase + dt * 0.45 * speedMult) % 1;
          ring.mesh.position.z = 2.4 - ring.phase * 4.5;
          const scale =
            ring.phase < 0.35
              ? 1.12 - ring.phase * 0.25
              : 0.95 - (ring.phase - 0.35) * 0.45;
          ring.mesh.scale.setScalar(Math.max(0.45, scale));
          ring.mat.opacity = Math.sin(ring.phase * Math.PI) * 0.26;
        });

        combustorMat.emissiveIntensity =
          0.5 + 0.35 * speedMult + Math.sin(clock.elapsedTime * 6) * 0.08;
        warmCoreLight.intensity = 1.4 + 0.6 * speedMult;

        const targetOpacity = s.cutawayMode ? 0.14 : 1.0;
        nacelleOuterMat.opacity += (targetOpacity - nacelleOuterMat.opacity) * 0.12;
        nacelleLipMat.opacity += (targetOpacity - nacelleLipMat.opacity) * 0.12;
        navyBandMat.opacity += (targetOpacity - navyBandMat.opacity) * 0.12;
        goldBandMat.opacity += (targetOpacity - goldBandMat.opacity) * 0.12;
        redBandMat.opacity += (targetOpacity - redBandMat.opacity) * 0.12;
        cutawayWireMat.opacity +=
          ((s.cutawayMode ? 0.44 : 0.07) - cutawayWireMat.opacity) * 0.12;

        const targetRingOpacity = s.activeZone === "all" ? 0 : 0.85;
        zoneRingMat.opacity += (targetRingOpacity - zoneRingMat.opacity) * 0.12;
        zoneRing.position.z +=
          (zoneZPositions[s.activeZone] - zoneRing.position.z) * 0.12;
        zoneRing.rotation.z += dt * 0.8;

        if (s.autoSpin && !s.isDragging) {
          s.targetAzimuth += dt * 0.16;
        }

        s.currentAzimuth += (s.targetAzimuth - s.currentAzimuth) * 0.08;
        s.currentElevation += (s.targetElevation - s.currentElevation) * 0.08;
        s.currentDist += (s.targetDist - s.currentDist) * 0.08;

        // Scale distance gently on narrow mobile containers so engine never clips
        const aspectFactor = camera.aspect < 1.15 ? 1.18 / Math.max(0.78, camera.aspect) : 1;
        const effectiveDist = s.currentDist * Math.min(aspectFactor, 1.42);

        camera.position.x =
          Math.sin(s.currentAzimuth) * Math.cos(s.currentElevation) * effectiveDist;
        camera.position.y = Math.sin(s.currentElevation) * effectiveDist;
        camera.position.z =
          Math.cos(s.currentAzimuth) * Math.cos(s.currentElevation) * effectiveDist;
        camera.lookAt(0, 0, -0.1);

        renderer.render(scene, camera);

        if (!firstFrameRendered) {
          firstFrameRendered = true;
          setIsReady(true);
        }
      };

      animate();

      cleanupFn = () => {
        cancelAnimationFrame(rafId);
        resizeObs.disconnect();
        visObs.disconnect();
        dom.removeEventListener("pointerdown", onPointerDown);
        dom.removeEventListener("pointermove", onPointerMove);
        dom.removeEventListener("pointerup", onPointerUp);
        dom.removeEventListener("pointerleave", onPointerUp);
        scene.traverse((obj) => {
          if (obj instanceof THREE.Mesh || obj instanceof THREE.InstancedMesh) {
            obj.geometry?.dispose();
            if (Array.isArray(obj.material)) {
              obj.material.forEach((m) => m.dispose());
            } else {
              obj.material?.dispose();
            }
          }
        });
        renderer.dispose();
      };
    }, 60);

    return () => {
      cancelled = true;
      clearTimeout(initTimer);
      cleanupFn?.();
    };
  }, []);

  const currentZoneSpec =
    ENGINE_ZONES.find((z) => z.id === activeZone) || ENGINE_ZONES[0];
  const currentPower = POWER_SPEEDS[power];

  return (
    <div className="relative rounded-2xl border border-white/15 bg-[#07172D] studio-3d-bg shadow-[0_24px_60px_-15px_rgba(0,0,0,0.65)] overflow-hidden">
      {/* Top Engineering Telemetry Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-3.5 sm:px-4 py-2.5 bg-[#08192F] border-b border-white/10 text-[11px] sm:text-xs">
        <div className="flex items-center gap-2 text-[#DCE6F2] font-semibold tracking-wider uppercase min-w-0">
          <span className="inline-block w-2 h-2 rounded-full bg-[#F0B000] animate-pulse shrink-0" />
          <span className="truncate">{headerTitle}</span>
        </div>
        <div className="flex items-center gap-2.5 font-mono text-[#A9C4E8] shrink-0">
          <span>{currentPower.n1}</span>
          <span className="text-white/25">|</span>
          <span className="text-[#F0B000]">{currentPower.egt}</span>
        </div>
      </div>

      {/* 3D Canvas Area */}
      <div
        className={`relative w-full ${
          compact ? "h-[260px] sm:h-[350px]" : "h-[270px] sm:h-[400px]"
        } select-none cursor-grab active:cursor-grabbing`}
      >
        {!isReady && (
          <div
            aria-hidden="true"
            className="absolute inset-0 z-20 flex flex-col items-center justify-center p-6 skeleton-shimmer-dark"
          >
            <div className="w-20 h-20 rounded-full border-4 border-dashed border-[#A9C4E8]/35 animate-spin" />
          </div>
        )}

        {webglError ? (
          <img
            src="/images/engine-cutaway-3d.jpg"
            alt="Turbofan engine cutaway engineering render"
            className="w-full h-full object-contain"
          />
        ) : (
          <div ref={mountRef} className="w-full h-full" />
        )}

        {/* Top-Right Quick View Controls */}
        <div className="absolute top-2.5 right-2.5 sm:top-3 sm:right-3 z-10 flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setCutawayMode((prev) => !prev)}
            className={`inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded text-[11px] sm:text-xs font-semibold transition-all border ${
              cutawayMode
                ? "bg-[#F0B000] text-[#0B2545] border-[#F0B000] shadow"
                : "bg-[#0B2545]/90 text-white border-white/20 hover:bg-[#12386B]"
            }`}
          >
            {cutawayMode ? (
              <Layers className="w-3.5 h-3.5" />
            ) : (
              <Eye className="w-3.5 h-3.5" />
            )}
            <span>{cutawayMode ? "Cutaway Active" : "Cutaway Mode"}</span>
          </button>

          <button
            type="button"
            onClick={() => setAutoSpin((prev) => !prev)}
            className="inline-flex items-center justify-center w-8 h-8 rounded text-xs font-semibold bg-[#0B2545]/90 text-white border border-white/20 hover:bg-[#12386B] transition-colors"
            aria-label={autoSpin ? "Pause rotation" : "Resume rotation"}
          >
            {autoSpin ? (
              <Pause className="w-3.5 h-3.5" />
            ) : (
              <Play className="w-3.5 h-3.5" />
            )}
          </button>

          <button
            type="button"
            onClick={() => {
              setActiveZone("all");
              stateRef.current.targetAzimuth = 0.38;
              stateRef.current.targetElevation = 0.14;
              stateRef.current.targetDist = 6.2;
            }}
            className="inline-flex items-center justify-center w-8 h-8 rounded text-xs font-semibold bg-[#0B2545]/90 text-white border border-white/20 hover:bg-[#12386B] transition-colors"
            aria-label="Reset camera view"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Non-overlapping Control & Thrust Strip (mobile + desktop clean row) */}
      <div className="bg-[#08192F]/95 border-t border-white/10 px-3.5 sm:px-4 py-2.5 flex flex-wrap items-center justify-between gap-2">
        <span className="text-[11px] text-[#A9C4E8]">
          Drag 3D model to orbit • Tap stage below
        </span>
        <div className="flex items-center gap-1 bg-[#061326] border border-white/15 rounded p-1">
          <Gauge className="w-3.5 h-3.5 text-[#F0B000] ml-1 mr-0.5" />
          {(["idle", "cruise", "takeoff"] as PowerSetting[]).map((mode) => (
            <button
              key={mode}
              type="button"
              onClick={() => setPower(mode)}
              className={`px-2 py-0.5 rounded text-[11px] font-semibold uppercase transition-colors ${
                power === mode
                  ? "bg-[#F0B000] text-[#0B2545]"
                  : "text-[#DCE6F2] hover:text-white"
              }`}
            >
              {mode}
            </button>
          ))}
        </div>
      </div>

      {/* Interactive Stage Selector */}
      <div className="bg-[#071528] border-t border-white/10 p-3.5 sm:p-4">
        <div className="flex flex-wrap gap-1.5 mb-3">
          {ENGINE_ZONES.map((zone) => {
            const active = activeZone === zone.id;
            return (
              <button
                key={zone.id}
                type="button"
                onClick={() => {
                  setActiveZone(zone.id);
                  if (zone.id !== "all") {
                    setCutawayMode(true);
                  }
                }}
                className={`px-2.5 py-1 rounded text-xs font-semibold transition-colors ${
                  active
                    ? "bg-white text-[#0B2545]"
                    : "bg-white/10 text-[#DCE6F2] hover:bg-white/20"
                }`}
              >
                {zone.label}
              </button>
            );
          })}
        </div>

        <div className="text-xs text-[#DCE6F2] space-y-1">
          <div className="font-semibold tracking-wider text-[#F0B000] uppercase">
            {currentZoneSpec.stageCode}
          </div>
          <p className="text-[#DCE6F2]/90 leading-relaxed m-0">
            {currentZoneSpec.description}
          </p>
          <p className="text-[#A9C4E8] m-0 pt-0.5">
            <span className="font-semibold text-white">Engineering Scope: </span>
            {currentZoneSpec.gnatService}
          </p>
        </div>
      </div>
    </div>
  );
}
