import React, { useEffect, useRef } from 'react';

interface Vec3 {
  x: number;
  y: number;
  z: number;
}

interface Edge {
  a: number;
  b: number;
  tier: 'primary' | 'secondary' | 'axis';
}

interface Particle {
  x: number;
  y: number;
  z: number;
  size: number;
  speed: number;
  phase: number;
}

/**
 * Lightweight, zero-dependency 3D architectural geometry canvas centerpiece.
 * Renders a sleek rotating nested wireframe prism/pillar with meridian balance
 * rings, luminous vertices, and subtle interactive mouse-tracking inertia.
 */
export const HeroGeometry3D: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    let animationFrameId = 0;
    let width = 0;
    let height = 0;

    // Interactive rotation target driven by pointer
    const targetTilt = { x: 0.24, y: 0 };
    const currentTilt = { x: 0.24, y: 0 };
    let autoAngleY = 0;

    // Build nested architectural geometry:
    // 1. Tall outer balanced octahedron-prism (pillar of justice/structure)
    // 2. Inner inverted cube / diamond core (stability & balance)
    // 3. Three subtle orbital balance planes/rings
    const vertices: Vec3[] = [];
    const edges: Edge[] = [];

    // Outer hexagonal architectural pillar (rings at 3 heights + top/bottom apexes)
    const addRing = (radius: number, y: number, sides: number, offset = 0) => {
      const start = vertices.length;
      for (let i = 0; i < sides; i++) {
        const theta = (i / sides) * Math.PI * 2 + offset;
        vertices.push({
          x: Math.cos(theta) * radius,
          y,
          z: Math.sin(theta) * radius,
        });
      }
      return start;
    };

    const outerTopApex = vertices.push({ x: 0, y: -1.62, z: 0 }) - 1;
    const outerUpper = addRing(0.86, -0.78, 6, 0);
    const outerMid = addRing(1.02, 0, 6, Math.PI / 6);
    const outerLower = addRing(0.86, 0.78, 6, 0);
    const outerBottomApex = vertices.push({ x: 0, y: 1.62, z: 0 }) - 1;

    for (let i = 0; i < 6; i++) {
      const next = (i + 1) % 6;
      // Ring edges
      edges.push({ a: outerUpper + i, b: outerUpper + next, tier: 'primary' });
      edges.push({ a: outerMid + i, b: outerMid + next, tier: 'primary' });
      edges.push({ a: outerLower + i, b: outerLower + next, tier: 'primary' });
      // Struts to apexes
      edges.push({ a: outerTopApex, b: outerUpper + i, tier: 'primary' });
      edges.push({ a: outerBottomApex, b: outerLower + i, tier: 'primary' });
      // Diagonal architectural lattice between upper/mid/lower
      edges.push({ a: outerUpper + i, b: outerMid + i, tier: 'secondary' });
      edges.push({ a: outerUpper + i, b: outerMid + ((i + 5) % 6), tier: 'secondary' });
      edges.push({ a: outerLower + i, b: outerMid + i, tier: 'secondary' });
      edges.push({ a: outerLower + i, b: outerMid + ((i + 5) % 6), tier: 'secondary' });
    }

    // Inner balanced core cube (rotated 45 deg conceptually)
    const innerStart = vertices.length;
    const s = 0.44;
    for (const y of [-s, s]) {
      for (const z of [-s, s]) {
        for (const x of [-s, s]) {
          vertices.push({ x, y, z });
        }
      }
    }
    const cubeEdges: [number, number][] = [
      [0, 1], [2, 3], [0, 2], [1, 3],
      [4, 5], [6, 7], [4, 6], [5, 7],
      [0, 4], [1, 5], [2, 6], [3, 7],
    ];
    cubeEdges.forEach(([a, b]) =>
      edges.push({ a: innerStart + a, b: innerStart + b, tier: 'axis' })
    );

    // Subtle floating gold dust particles in 3D space
    const particles: Particle[] = Array.from({ length: 34 }, (_, idx) => {
      const angle = (idx / 34) * Math.PI * 2 * 3;
      const dist = 1.25 + (idx % 5) * 0.16;
      return {
        x: Math.cos(angle) * dist,
        y: ((idx % 11) - 5) * 0.3,
        z: Math.sin(angle) * dist,
        size: 1 + (idx % 3) * 0.65,
        speed: 0.3 + (idx % 4) * 0.15,
        phase: idx * 0.7,
      };
    });

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const rect = parent.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const rotatePoint = (p: Vec3, ax: number, ay: number, az = 0): Vec3 => {
      // Rotate Y
      const cosY = Math.cos(ay);
      const sinY = Math.sin(ay);
      const x1 = p.x * cosY - p.z * sinY;
      const z1 = p.x * sinY + p.z * cosY;
      // Rotate X
      const cosX = Math.cos(ax);
      const sinX = Math.sin(ax);
      const y2 = p.y * cosX - z1 * sinX;
      const z2 = p.y * sinX + z1 * cosX;
      // Rotate Z
      if (az === 0) return { x: x1, y: y2, z: z2 };
      const cosZ = Math.cos(az);
      const sinZ = Math.sin(az);
      return {
        x: x1 * cosZ - y2 * sinZ,
        y: x1 * sinZ + y2 * cosZ,
        z: z2,
      };
    };

    const project = (p: Vec3, cx: number, cy: number, scale: number) => {
      const cameraDist = 4.6;
      const perspective = cameraDist / (cameraDist + p.z);
      return {
        x: cx + p.x * scale * perspective,
        y: cy + p.y * scale * perspective,
        z: p.z,
        perspective,
      };
    };

    const drawRing = (
      cx: number,
      cy: number,
      scale: number,
      radius: number,
      tiltX: number,
      tiltZ: number,
      rotY: number,
      color: string,
      dash: number[] = []
    ) => {
      const segments = 72;
      ctx.beginPath();
      ctx.setLineDash(dash);
      for (let i = 0; i <= segments; i++) {
        const theta = (i / segments) * Math.PI * 2;
        const p = rotatePoint(
          { x: Math.cos(theta) * radius, y: 0, z: Math.sin(theta) * radius },
          tiltX,
          rotY,
          tiltZ
        );
        const proj = project(p, cx, cy, scale);
        if (i === 0) ctx.moveTo(proj.x, proj.y);
        else ctx.lineTo(proj.x, proj.y);
      }
      ctx.strokeStyle = color;
      ctx.lineWidth = 1;
      ctx.stroke();
      ctx.setLineDash([]);
    };

    const handlePointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
      targetTilt.y = nx * 0.45;
      targetTilt.x = 0.22 + ny * 0.28;
    };

    const handlePointerLeave = () => {
      targetTilt.x = 0.24;
      targetTilt.y = 0;
    };

    resize();
    window.addEventListener('resize', resize);
    canvas.addEventListener('pointermove', handlePointerMove);
    canvas.addEventListener('pointerleave', handlePointerLeave);

    let lastTime = performance.now();

    const render = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      if (!prefersReducedMotion) {
        autoAngleY += dt * 0.22;
      }

      // Smooth damping toward pointer tilt
      currentTilt.x += (targetTilt.x - currentTilt.x) * 0.05;
      currentTilt.y += (targetTilt.y - currentTilt.y) * 0.05;

      const ay = autoAngleY + currentTilt.y;
      const ax = currentTilt.x + Math.sin(now * 0.0005) * 0.04;

      ctx.clearRect(0, 0, width, height);

      const cx = width / 2;
      const cy = height / 2;
      const scale = Math.min(width, height) * 0.29;

      // Subtle central ambient aura
      const aura = ctx.createRadialGradient(cx, cy, scale * 0.1, cx, cy, scale * 1.9);
      aura.addColorStop(0, 'rgba(197, 160, 89, 0.16)');
      aura.addColorStop(0.45, 'rgba(197, 160, 89, 0.05)');
      aura.addColorStop(1, 'rgba(11, 17, 32, 0)');
      ctx.fillStyle = aura;
      ctx.fillRect(0, 0, width, height);

      // Architectural equilibrium rings
      drawRing(
        cx,
        cy,
        scale,
        1.52,
        1.12 + ax * 0.35,
        0.38,
        ay * 0.5,
        'rgba(197, 160, 89, 0.22)'
      );
      drawRing(
        cx,
        cy,
        scale,
        1.78,
        -0.78 + ax * 0.25,
        -0.25,
        -ay * 0.35,
        'rgba(148, 163, 184, 0.16)',
        [4, 8]
      );
      drawRing(
        cx,
        cy,
        scale,
        1.26,
        0.15 + ax * 0.4,
        0.05,
        ay * 0.7,
        'rgba(197, 160, 89, 0.12)'
      );

      // Project vertices
      const projected = vertices.map((v) =>
        project(rotatePoint(v, ax, ay), cx, cy, scale)
      );

      // Sort edges back-to-front by average Z for refined depth cueing
      const sortedEdges = edges
        .map((edge) => ({
          edge,
          zAvg: (projected[edge.a].z + projected[edge.b].z) * 0.5,
        }))
        .sort((x, y) => y.zAvg - x.zAvg);

      for (const { edge, zAvg } of sortedEdges) {
        const p1 = projected[edge.a];
        const p2 = projected[edge.b];
        const depthFactor = Math.max(0.18, Math.min(1, (1.6 - zAvg) / 2.9));

        ctx.beginPath();
        ctx.moveTo(p1.x, p1.y);
        ctx.lineTo(p2.x, p2.y);

        if (edge.tier === 'primary') {
          ctx.strokeStyle = `rgba(217, 188, 126, ${0.18 + depthFactor * 0.62})`;
          ctx.lineWidth = 0.8 + depthFactor * 0.75;
        } else if (edge.tier === 'axis') {
          ctx.strokeStyle = `rgba(241, 245, 249, ${0.16 + depthFactor * 0.45})`;
          ctx.lineWidth = 0.7 + depthFactor * 0.5;
        } else {
          ctx.strokeStyle = `rgba(197, 160, 89, ${0.08 + depthFactor * 0.25})`;
          ctx.lineWidth = 0.75;
        }
        ctx.stroke();
      }

      // Draw luminous architectural vertex nodes
      for (let i = 0; i < projected.length; i++) {
        const p = projected[i];
        const depthFactor = Math.max(0.2, Math.min(1, (1.6 - p.z) / 2.9));
        const isApex = i === outerTopApex || i === outerBottomApex;
        const radius = isApex ? 3.2 * p.perspective : 1.7 * p.perspective;

        ctx.beginPath();
        ctx.arc(p.x, p.y, radius, 0, Math.PI * 2);
        ctx.fillStyle = isApex
          ? `rgba(229, 204, 148, ${0.7 + depthFactor * 0.3})`
          : i >= innerStart
            ? `rgba(241, 245, 249, ${0.25 + depthFactor * 0.5})`
            : `rgba(197, 160, 89, ${0.25 + depthFactor * 0.6})`;
        ctx.fill();
      }

      // Subtle vertical symmetry plumb-line
      const top = projected[outerTopApex];
      const bot = projected[outerBottomApex];
      ctx.beginPath();
      ctx.moveTo(top.x, top.y - 18);
      ctx.lineTo(bot.x, bot.y + 18);
      ctx.strokeStyle = 'rgba(197, 160, 89, 0.14)';
      ctx.setLineDash([2, 6]);
      ctx.lineWidth = 1;
      ctx.stroke();
      ctx.setLineDash([]);

      // Ambient drifting particles
      const t = now * 0.001;
      for (const pt of particles) {
        const yDrift = Math.sin(t * pt.speed + pt.phase) * 0.08;
        const rotP = rotatePoint(
          { x: pt.x, y: pt.y + yDrift, z: pt.z },
          ax * 0.5,
          ay * 0.6
        );
        const proj = project(rotP, cx, cy, scale);
        const alpha = 0.12 + 0.25 * (0.5 + 0.5 * Math.sin(t * 1.4 + pt.phase));
        ctx.beginPath();
        ctx.arc(proj.x, proj.y, pt.size * proj.perspective, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(217, 188, 126, ${alpha})`;
        ctx.fill();
      }

      animationFrameId = requestAnimationFrame(render);
    };

    animationFrameId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', resize);
      canvas.removeEventListener('pointermove', handlePointerMove);
      canvas.removeEventListener('pointerleave', handlePointerLeave);
    };
  }, []);

  return (
    <div className="relative h-[340px] w-full sm:h-[420px] lg:h-[500px]">
      {/* Soft radial backlight behind 3D prism */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-6 rounded-full bg-radial-gold blur-2xl"
      />
      {/* Delicate outer architectural compass frame */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-8 rounded-full border border-gold/10 sm:inset-10"
      />
      <canvas
        ref={canvasRef}
        className="relative z-10 h-full w-full cursor-grab active:cursor-grabbing"
        aria-label="Interactive 3D architectural geometric symbol representing corporate structure and legal balance"
      />
    </div>
  );
};
