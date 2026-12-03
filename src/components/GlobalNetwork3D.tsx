"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { Globe2 } from "lucide-react";

interface HubNode {
  id: string;
  name: string;
  region: string;
  lat: number;
  lon: number;
  role: string;
}

const HUBS: HubNode[] = [
  {
    id: "hyd",
    name: "Hyderabad (HQ)",
    region: "India — RGIA / Mammidipally SEZ",
    lat: 17.24,
    lon: 78.43,
    role: "Operational HQ, 24/7 AOG Dispatch, Engine Consultancy & Digital Records Audit",
  },
  {
    id: "dxb",
    name: "Dubai",
    region: "United Arab Emirates",
    lat: 25.25,
    lon: 55.36,
    role: "Middle East Operator Desk, Lessor Liaison & <48-Hr Regional Mobilization",
  },
  {
    id: "eu",
    name: "Europe MRO",
    region: "Western & Central Europe",
    lat: 50.11,
    lon: 8.68,
    role: "Partner Engine Shop Surveillance, Test-Cell Oversight & Teardown Audits",
  },
  {
    id: "usa",
    name: "United States",
    region: "North America",
    lat: 39.8,
    lon: -86.1,
    role: "FAA-PMA & DER Repair Engineering, Material Sourcing & Shop Representation",
  },
  {
    id: "can",
    name: "Canada",
    region: "North America",
    lat: 45.4,
    lon: -73.6,
    role: "Regional Turboprop (PW100 / PT6) & Executive Jet Engineering Support",
  },
];

function latLonToVec3(lat: number, lon: number, radius: number) {
  const phi = (90 - lat) * (Math.PI / 180);
  const theta = (lon + 180) * (Math.PI / 180);
  return new THREE.Vector3(
    -radius * Math.sin(phi) * Math.cos(theta),
    radius * Math.cos(phi),
    radius * Math.sin(phi) * Math.sin(theta)
  );
}

/**
 * Generates an equirectangular world landmass canvas texture so the 3D globe
 * renders crisp recognizable continents with subtle aerospace graticule lines.
 */
function createEarthCanvasTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 512;
  const ctx = canvas.getContext("2d")!;

  // Deep Aerospace Ocean Gradient
  const ocean = ctx.createLinearGradient(0, 0, 0, 512);
  ocean.addColorStop(0, "#092140");
  ocean.addColorStop(0.5, "#0B284E");
  ocean.addColorStop(1, "#081C36");
  ctx.fillStyle = ocean;
  ctx.fillRect(0, 0, 1024, 512);

  // Subtle Latitude / Longitude Grid
  ctx.strokeStyle = "rgba(124, 192, 255, 0.12)";
  ctx.lineWidth = 1;
  for (let x = 0; x <= 1024; x += 64) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, 512);
    ctx.stroke();
  }
  for (let y = 0; y <= 512; y += 42.6) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(1024, y);
    ctx.stroke();
  }

  // Simplified geographic continent polygons in [lon, lat] degrees
  const continents: [number, number][][] = [
    // North America
    [
      [-168, 66], [-140, 70], [-95, 70], [-75, 62], [-54, 48], [-66, 44],
      [-76, 35], [-81, 25], [-90, 29], [-97, 26], [-105, 20], [-88, 14],
      [-79, 9], [-85, 11], [-94, 15], [-108, 24], [-118, 32], [-125, 42],
      [-130, 54], [-152, 60], [-168, 66],
    ],
    // Greenland
    [
      [-52, 60], [-42, 60], [-20, 70], [-25, 81], [-55, 80], [-65, 72], [-52, 60],
    ],
    // South America
    [
      [-79, 9], [-72, 12], [-61, 10], [-50, 2], [-35, -6], [-39, -15],
      [-41, -22], [-48, -28], [-54, -34], [-65, -43], [-68, -54], [-74, -52],
      [-72, -36], [-71, -18], [-81, -5], [-79, 9],
    ],
    // Europe
    [
      [-9, 37], [-9, 43], [-2, 44], [-5, 48], [2, 51], [8, 55], [6, 61],
      [15, 69], [28, 71], [42, 68], [60, 68], [60, 52], [45, 44], [30, 46],
      [28, 41], [22, 37], [16, 38], [12, 43], [5, 43], [-5, 36], [-9, 37],
    ],
    // UK & Ireland
    [
      [-6, 50], [1, 51], [-1, 58], [-6, 58], [-6, 50],
    ],
    // Africa
    [
      [-17, 15], [-12, 28], [-5, 36], [10, 37], [12, 33], [32, 31],
      [43, 12], [51, 11], [45, 2], [40, -11], [35, -25], [20, -35],
      [15, -26], [12, -12], [9, 4], [2, 6], [-8, 5], [-17, 15],
    ],
    // Middle East + India + Asia
    [
      [28, 41], [36, 36], [35, 28], [43, 13], [59, 22], [56, 26], [49, 30],
      [62, 25], [68, 24], [73, 19], [77, 8], [80, 14], [87, 22], [92, 21],
      [98, 16], [103, 2], [105, 10], [109, 21], [121, 24], [122, 31],
      [119, 39], [128, 40], [135, 44], [142, 54], [162, 60], [178, 66],
      [140, 72], [105, 76], [70, 72], [60, 68], [60, 50], [45, 43], [36, 41], [28, 41],
    ],
    // Japan
    [
      [130, 32], [136, 34], [141, 38], [145, 44], [140, 42], [135, 36], [130, 32],
    ],
    // Indonesia / Maritime SE Asia
    [
      [96, 5], [105, -6], [114, -8], [106, -3], [96, 5],
    ],
    [
      [109, 2], [118, 6], [117, -3], [110, -3], [109, 2],
    ],
    // Australia
    [
      [114, -22], [129, -14], [136, -12], [142, -11], [150, -21], [153, -28],
      [148, -37], [138, -35], [129, -32], [115, -34], [114, -22],
    ],
  ];

  const toXY = (lon: number, lat: number): [number, number] => [
    ((lon + 180) / 360) * 1024,
    ((90 - lat) / 180) * 512,
  ];

  ctx.fillStyle = "#2A5893";
  ctx.strokeStyle = "#7CC0FF";
  ctx.lineWidth = 1.6;

  continents.forEach((poly) => {
    ctx.beginPath();
    poly.forEach(([lon, lat], i) => {
      const [x, y] = toXY(lon, lat);
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    });
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  });

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export default function GlobalNetwork3D() {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [isReady, setIsReady] = useState(false);
  const [selectedHub, setSelectedHub] = useState<HubNode>(HUBS[0]);

  const targetRotRef = useRef({
    y: -2.9,
    x: 0.28,
    dragging: false,
    isVisible: true,
    lastX: 0,
    lastY: 0,
  });

  useEffect(() => {
    const lonRad = ((selectedHub.lon + 90) * Math.PI) / 180;
    targetRotRef.current.y = -lonRad;
    targetRotRef.current.x = Math.max(
      -0.65,
      Math.min(0.65, ((selectedHub.lat * Math.PI) / 180) * 0.6)
    );
  }, [selectedHub]);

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
      container.innerHTML = "";
      container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(35, w / h, 0.1, 100);
    camera.position.z = 4.65;

    scene.add(new THREE.AmbientLight(0xe6edf5, 1.15));
    const key = new THREE.DirectionalLight(0xffffff, 1.35);
    key.position.set(5, 4, 5);
    scene.add(key);

    const rim = new THREE.DirectionalLight(0x7cc0ff, 0.85);
    rim.position.set(-5, -2, -3);
    scene.add(rim);

    const globeGroup = new THREE.Group();
    scene.add(globeGroup);

    const R = 1.48;
    const earthTex = createEarthCanvasTexture();

    // Earth Sphere with real continent map
    globeGroup.add(
      new THREE.Mesh(
        new THREE.SphereGeometry(R, 48, 48),
        new THREE.MeshStandardMaterial({
          map: earthTex,
          metalness: 0.15,
          roughness: 0.58,
        })
      )
    );

    // Subtle Atmospheric Halo Ring facing camera
    const atmoHalo = new THREE.Mesh(
      new THREE.RingGeometry(R + 0.02, R + 0.11, 64),
      new THREE.MeshBasicMaterial({
        color: 0x56b4ff,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.18,
      })
    );
    scene.add(atmoHalo);

    // Orbital Aerospace Ring
    const orbitRing = new THREE.Mesh(
      new THREE.TorusGeometry(R + 0.22, 0.008, 8, 72),
      new THREE.MeshBasicMaterial({
        color: 0xf0b000,
        transparent: true,
        opacity: 0.45,
      })
    );
    orbitRing.rotation.x = Math.PI / 2.5;
    globeGroup.add(orbitRing);

    const hydVec = latLonToVec3(HUBS[0].lat, HUBS[0].lon, R + 0.02);
    const pulseMeshes: THREE.Mesh[] = [];
    const arcPackets: { curve: THREE.QuadraticBezierCurve3; mesh: THREE.Mesh; phase: number }[] = [];

    HUBS.forEach((hub, idx) => {
      const pos = latLonToVec3(hub.lat, hub.lon, R + 0.025);
      const marker = new THREE.Mesh(
        new THREE.SphereGeometry(idx === 0 ? 0.055 : 0.042, 16, 16),
        new THREE.MeshBasicMaterial({
          color: idx === 0 ? 0xf0b000 : 0xffffff,
        })
      );
      marker.position.copy(pos);
      globeGroup.add(marker);

      const halo = new THREE.Mesh(
        new THREE.RingGeometry(0.055, 0.088, 24),
        new THREE.MeshBasicMaterial({
          color: idx === 0 ? 0xf0b000 : 0x7cc0ff,
          side: THREE.DoubleSide,
          transparent: true,
          opacity: 0.78,
        })
      );
      halo.position.copy(pos);
      halo.lookAt(pos.clone().multiplyScalar(2));
      globeGroup.add(halo);
      pulseMeshes.push(halo);

      if (idx > 0) {
        const mid = hydVec.clone().add(pos).multiplyScalar(0.5);
        mid.normalize().multiplyScalar(R + 0.42);
        const curve = new THREE.QuadraticBezierCurve3(hydVec, mid, pos);
        globeGroup.add(
          new THREE.Mesh(
            new THREE.TubeGeometry(curve, 32, 0.008, 6, false),
            new THREE.MeshBasicMaterial({
              color: 0xf0b000,
              transparent: true,
              opacity: 0.65,
            })
          )
        );

        // Moving dispatch beacon along each arc
        const packet = new THREE.Mesh(
          new THREE.SphereGeometry(0.024, 10, 10),
          new THREE.MeshBasicMaterial({ color: 0xffffff })
        );
        globeGroup.add(packet);
        arcPackets.push({ curve, mesh: packet, phase: idx * 0.25 });
      }
    });

    const dom = renderer.domElement;
    const onDown = (e: PointerEvent) => {
      targetRotRef.current.dragging = true;
      targetRotRef.current.lastX = e.clientX;
      targetRotRef.current.lastY = e.clientY;
      dom.setPointerCapture(e.pointerId);
    };
    const onMove = (e: PointerEvent) => {
      if (!targetRotRef.current.dragging) return;
      targetRotRef.current.y += (e.clientX - targetRotRef.current.lastX) * 0.008;
      targetRotRef.current.x = Math.max(
        -0.8,
        Math.min(
          0.8,
          targetRotRef.current.x + (e.clientY - targetRotRef.current.lastY) * 0.006
        )
      );
      targetRotRef.current.lastX = e.clientX;
      targetRotRef.current.lastY = e.clientY;
    };
    const onUp = (e: PointerEvent) => {
      targetRotRef.current.dragging = false;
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
        targetRotRef.current.isVisible = Boolean(entries[0]?.isIntersecting);
      },
      { threshold: 0.05 }
    );
    visObs.observe(container);

    let raf = 0;
    let first = false;
    const clock = new THREE.Clock();

    const animate = () => {
      raf = requestAnimationFrame(animate);
      if (!targetRotRef.current.isVisible) return;
      const dt = Math.min(clock.getDelta(), 0.05);
      const t = clock.elapsedTime;

      if (!targetRotRef.current.dragging) {
        targetRotRef.current.y += dt * 0.08;
      }

      globeGroup.rotation.y +=
        (targetRotRef.current.y - globeGroup.rotation.y) * 0.06;
      globeGroup.rotation.x +=
        (targetRotRef.current.x - globeGroup.rotation.x) * 0.06;

      pulseMeshes.forEach((m, idx) => {
        const s = 1 + Math.sin(t * 3 + idx) * 0.25;
        m.scale.setScalar(s);
      });

      arcPackets.forEach((p) => {
        p.phase = (p.phase + dt * 0.35) % 1;
        p.mesh.position.copy(p.curve.getPoint(p.phase));
      });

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
        if (obj instanceof THREE.Mesh) {
          obj.geometry?.dispose();
          if (Array.isArray(obj.material)) {
            obj.material.forEach((m) => m.dispose());
          } else {
            obj.material?.dispose();
          }
        }
      });
      earthTex.dispose();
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
      <div className="flex flex-wrap items-center justify-between gap-2 px-3.5 sm:px-4 py-3 bg-[#0B2545] border-b border-white/10 text-[11px] sm:text-xs text-[#DCE6F2]">
        <span className="font-semibold tracking-wider uppercase flex items-center gap-2 min-w-0">
          <Globe2 className="w-4 h-4 text-[#F0B000] shrink-0" />
          <span className="truncate">Global Engineering Network</span>
        </span>
        <span className="text-[#A9C4E8] font-semibold shrink-0">
          4 Countries • 24/7
        </span>
      </div>

      <div className="relative h-[270px] sm:h-[350px] select-none cursor-grab active:cursor-grabbing">
        {!isReady && (
          <div className="absolute inset-0 z-10 skeleton-shimmer-dark" />
        )}
        <div ref={mountRef} className="w-full h-full" />
      </div>

      <div className="bg-[#08192F] border-t border-white/10 px-3.5 sm:px-4 py-2 text-[11px] text-[#A9C4E8]">
        Drag globe or select a regional station below
      </div>

      <div className="bg-[#07162A] border-t border-white/10 p-4">
        <div className="flex flex-wrap gap-1.5 mb-3">
          {HUBS.map((hub) => {
            const active = selectedHub.id === hub.id;
            return (
              <button
                key={hub.id}
                type="button"
                onClick={() => setSelectedHub(hub)}
                className={`px-2.5 py-1 rounded text-xs font-semibold transition-colors ${
                  active
                    ? "bg-[#F0B000] text-[#0B2545]"
                    : "bg-white/10 text-[#DCE6F2] hover:bg-white/20"
                }`}
              >
                {hub.name}
              </button>
            );
          })}
        </div>
        <div className="text-xs text-[#DCE6F2]">
          <div className="font-semibold text-[#F0B000] uppercase tracking-wider">
            {selectedHub.region}
          </div>
          <p className="mt-1 mb-0 text-[#DCE6F2]/90 leading-relaxed">
            {selectedHub.role}
          </p>
        </div>
      </div>
    </div>
  );
}
