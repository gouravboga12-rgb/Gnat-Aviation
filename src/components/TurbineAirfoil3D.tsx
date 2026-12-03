"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { Flame, Layers, RotateCcw } from "lucide-react";

export default function TurbineAirfoil3D() {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [isReady, setIsReady] = useState(false);
  const [thermalOverlay, setThermalOverlay] = useState(false);
  const [wireframeInspect, setWireframeInspect] = useState(false);

  const stateRef = useRef({
    thermalOverlay: false,
    wireframeInspect: false,
    targetAzimuth: 0.45,
    targetElevation: 0.28,
    currentAzimuth: 0.45,
    currentElevation: 0.28,
    isDragging: false,
    isVisible: true,
    lastX: 0,
    lastY: 0,
  });

  useEffect(() => {
    stateRef.current.thermalOverlay = thermalOverlay;
  }, [thermalOverlay]);

  useEffect(() => {
    stateRef.current.wireframeInspect = wireframeInspect;
  }, [wireframeInspect]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    let cleanupFn: (() => void) | null = null;
    let cancelled = false;

    const initTimer = setTimeout(() => {
      if (cancelled) return;

      let renderer: THREE.WebGLRenderer;
      try {
        renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
      } catch {
        setIsReady(true);
        return;
      }

      const w = container.clientWidth || 320;
      const h = container.clientHeight || 270;
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
      renderer.setSize(w, h, false);
      renderer.domElement.style.width = "100%";
      renderer.domElement.style.height = "100%";
      renderer.domElement.style.display = "block";
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.2;
      container.innerHTML = "";
      container.appendChild(renderer.domElement);

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(36, w / h, 0.1, 100);
      const dist = 4.6;

      scene.add(new THREE.AmbientLight(0xdce6f2, 0.9));
      const key = new THREE.DirectionalLight(0xffffff, 2.2);
      key.position.set(4, 5, 5);
      scene.add(key);

      const rim = new THREE.DirectionalLight(0xf0b000, 1.3);
      rim.position.set(-5, -2, -4);
      scene.add(rim);

      const rotorGroup = new THREE.Group();
      scene.add(rotorGroup);

      const discMat = new THREE.MeshStandardMaterial({
        color: 0x3b4d63,
        metalness: 0.88,
        roughness: 0.22,
      });

      const bladeMat = new THREE.MeshStandardMaterial({
        color: 0xaab9cb,
        emissive: 0x000000,
        emissiveIntensity: 0,
        metalness: 0.86,
        roughness: 0.2,
      });

      const wireMat = new THREE.MeshBasicMaterial({
        color: 0x56b4ff,
        wireframe: true,
        transparent: true,
        opacity: 0.08,
      });

      const hub = new THREE.Mesh(
        new THREE.CylinderGeometry(0.95, 0.95, 0.34, 36),
        discMat
      );
      hub.rotation.x = Math.PI / 2;
      rotorGroup.add(hub);

      const boreRing = new THREE.Mesh(
        new THREE.TorusGeometry(0.42, 0.08, 12, 36),
        new THREE.MeshStandardMaterial({
          color: 0x0b2545,
          metalness: 0.7,
          roughness: 0.28,
        })
      );
      boreRing.position.z = 0.17;
      rotorGroup.add(boreRing);

      // Instanced 32 Sculpted Single-Crystal Turbine Airfoil Blades
      const airfoilShape = new THREE.Shape();
      airfoilShape.moveTo(-0.07, 0);
      airfoilShape.quadraticCurveTo(0.09, 0.25, 0.05, 0.68);
      airfoilShape.lineTo(-0.06, 0.69);
      airfoilShape.quadraticCurveTo(-0.11, 0.28, -0.07, 0);

      const airfoilGeo = new THREE.ExtrudeGeometry(airfoilShape, {
        depth: 0.03,
        bevelEnabled: true,
        bevelThickness: 0.007,
        bevelSize: 0.005,
        bevelSegments: 1,
      });

      const bladeCount = 32;
      const bladeInst = new THREE.InstancedMesh(airfoilGeo, bladeMat, bladeCount);
      const wireInst = new THREE.InstancedMesh(airfoilGeo, wireMat, bladeCount);

      for (let i = 0; i < bladeCount; i++) {
        const angle = (i / bladeCount) * Math.PI * 2;
        const mRot = new THREE.Matrix4().makeRotationZ(angle);
        const mPos = new THREE.Matrix4().makeTranslation(0, 0.9, 0);
        const mPitch = new THREE.Matrix4().makeRotationY(0.52);
        const mat4 = mRot.multiply(mPos).multiply(mPitch);
        bladeInst.setMatrixAt(i, mat4);
        wireInst.setMatrixAt(i, mat4);
      }
      bladeInst.instanceMatrix.needsUpdate = true;
      wireInst.instanceMatrix.needsUpdate = true;
      rotorGroup.add(bladeInst);
      rotorGroup.add(wireInst);

      const shroud = new THREE.Mesh(
        new THREE.TorusGeometry(1.63, 0.032, 10, 48),
        new THREE.MeshStandardMaterial({
          color: 0xf0b000,
          metalness: 0.6,
          roughness: 0.28,
        })
      );
      rotorGroup.add(shroud);

      const dom = renderer.domElement;
      const onDown = (e: PointerEvent) => {
        stateRef.current.isDragging = true;
        stateRef.current.lastX = e.clientX;
        stateRef.current.lastY = e.clientY;
        dom.setPointerCapture(e.pointerId);
      };
      const onMove = (e: PointerEvent) => {
        if (!stateRef.current.isDragging) return;
        const dx = e.clientX - stateRef.current.lastX;
        const dy = e.clientY - stateRef.current.lastY;
        stateRef.current.lastX = e.clientX;
        stateRef.current.lastY = e.clientY;
        stateRef.current.targetAzimuth -= dx * 0.008;
        stateRef.current.targetElevation = Math.max(
          -0.6,
          Math.min(0.8, stateRef.current.targetElevation + dy * 0.006)
        );
      };
      const onUp = (e: PointerEvent) => {
        stateRef.current.isDragging = false;
        try {
          dom.releasePointerCapture(e.pointerId);
        } catch {
          // ignore
        }
      };

      dom.addEventListener("pointerdown", onDown);
      dom.addEventListener("pointermove", onMove);
      dom.addEventListener("pointerup", onUp);
      dom.addEventListener("pointerleave", onUp);

      const resizeObs = new ResizeObserver(() => {
        if (!container) return;
        const cw = container.clientWidth || 320;
        const ch = container.clientHeight || 270;
        camera.aspect = cw / ch;
        camera.updateProjectionMatrix();
        renderer.setSize(cw, ch, false);
      });
      resizeObs.observe(container);

      const visObs = new IntersectionObserver(
        (entries) => {
          stateRef.current.isVisible = Boolean(entries[0]?.isIntersecting);
        },
        { threshold: 0.05 }
      );
      visObs.observe(container);

      let raf = 0;
      let first = false;
      const clock = new THREE.Clock();

      const animate = () => {
        raf = requestAnimationFrame(animate);
        if (!stateRef.current.isVisible) return;

        const dt = Math.min(clock.getDelta(), 0.05);
        const s = stateRef.current;

        rotorGroup.rotation.z -= dt * 0.55;

        const targetEmissive = s.thermalOverlay ? 0.55 : 0;
        bladeMat.emissive.setHex(0xe85d04);
        bladeMat.emissiveIntensity +=
          (targetEmissive - bladeMat.emissiveIntensity) * 0.1;

        wireMat.opacity +=
          ((s.wireframeInspect ? 0.62 : 0.06) - wireMat.opacity) * 0.12;

        if (!s.isDragging) {
          s.targetAzimuth += dt * 0.14;
        }

        s.currentAzimuth += (s.targetAzimuth - s.currentAzimuth) * 0.08;
        s.currentElevation += (s.targetElevation - s.currentElevation) * 0.08;

        const aspectFactor = camera.aspect < 1.1 ? 1.15 / Math.max(0.8, camera.aspect) : 1;
        const effectiveDist = dist * Math.min(aspectFactor, 1.35);

        camera.position.x =
          Math.sin(s.currentAzimuth) * Math.cos(s.currentElevation) * effectiveDist;
        camera.position.y = Math.sin(s.currentElevation) * effectiveDist;
        camera.position.z =
          Math.cos(s.currentAzimuth) * Math.cos(s.currentElevation) * effectiveDist;
        camera.lookAt(0, 0, 0);

        renderer.render(scene, camera);
        if (!first) {
          first = true;
          setIsReady(true);
        }
      };
      animate();

      cleanupFn = () => {
        cancelAnimationFrame(raf);
        resizeObs.disconnect();
        visObs.disconnect();
        dom.removeEventListener("pointerdown", onDown);
        dom.removeEventListener("pointermove", onMove);
        dom.removeEventListener("pointerup", onUp);
        dom.removeEventListener("pointerleave", onUp);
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

  return (
    <div className="rounded-2xl border border-[#2B5C9E]/30 bg-[#07172D] studio-3d-bg shadow-xl overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-2 px-3.5 sm:px-4 py-2.5 bg-[#0B2545] border-b border-white/10 text-[11px] sm:text-xs text-[#DCE6F2]">
        <span className="font-semibold tracking-wider uppercase flex items-center gap-2 min-w-0">
          <span className="w-2 h-2 rounded-full bg-[#F0B000] shrink-0" />
          <span className="truncate">3D HPT Rotor &amp; Airfoil Stage</span>
        </span>
        <span className="text-[#A9C4E8] font-mono shrink-0">LLP / DER</span>
      </div>

      <div className="relative h-[270px] sm:h-[360px] select-none cursor-grab active:cursor-grabbing">
        {!isReady && (
          <div className="absolute inset-0 z-10 skeleton-shimmer-dark" />
        )}
        <div ref={mountRef} className="w-full h-full" />

        <div className="absolute top-2.5 right-2.5 sm:top-3 sm:right-3 flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => setThermalOverlay((p) => !p)}
            className={`inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded text-[11px] sm:text-xs font-semibold border transition-colors ${
              thermalOverlay
                ? "bg-[#F0B000] text-[#0B2545] border-[#F0B000]"
                : "bg-[#0B2545]/90 text-white border-white/20 hover:bg-[#12386B]"
            }`}
          >
            <Flame className="w-3.5 h-3.5" />
            <span>Thermal</span>
          </button>

          <button
            type="button"
            onClick={() => setWireframeInspect((p) => !p)}
            className={`inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded text-[11px] sm:text-xs font-semibold border transition-colors ${
              wireframeInspect
                ? "bg-white text-[#0B2545] border-white"
                : "bg-[#0B2545]/90 text-white border-white/20 hover:bg-[#12386B]"
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            <span>CAD Mesh</span>
          </button>

          <button
            type="button"
            onClick={() => {
              stateRef.current.targetAzimuth = 0.45;
              stateRef.current.targetElevation = 0.28;
            }}
            className="inline-flex items-center justify-center w-8 h-8 rounded text-xs bg-[#0B2545]/90 text-white border border-white/20 hover:bg-[#12386B]"
            aria-label="Reset rotor view"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      <div className="bg-[#08192F] border-t border-white/10 px-3.5 sm:px-4 py-2.5 text-[11px] text-[#A9C4E8]">
        32-Blade Single-Crystal Stage • Drag to inspect airfoil geometry
      </div>
    </div>
  );
}
