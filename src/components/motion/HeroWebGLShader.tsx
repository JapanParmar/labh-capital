"use client";

import { useEffect, useRef } from "react";
import { Renderer, Program, Mesh, Triangle } from "ogl";
import { useReducedMotion } from "framer-motion";

const VERTEX_SHADER = /* glsl */ `
  attribute vec2 uv;
  attribute vec2 position;
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position, 0.0, 1.0);
  }
`;

const FRAGMENT_SHADER = /* glsl */ `
  precision mediump float;
  uniform float uTime;
  uniform vec2 uResolution;
  uniform vec2 uMouse;
  varying vec2 vUv;

  vec2 hash2(vec2 p) {
    p = vec2(dot(p, vec2(127.1, 311.7)), dot(p, vec2(269.5, 183.3)));
    return -1.0 + 2.0 * fract(sin(p) * 43758.5453);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(dot(hash2(i), f), dot(hash2(i + vec2(1.0, 0.0)), f - vec2(1.0, 0.0)), u.x),
      mix(dot(hash2(i + vec2(0.0, 1.0)), f - vec2(0.0, 1.0)), dot(hash2(i + vec2(1.0, 1.0)), f - vec2(1.0, 1.0)), u.x),
      u.y
    );
  }

  float fbm3(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    mat2 rot = mat2(0.8, 0.6, -0.6, 0.8);
    for (int i = 0; i < 3; i++) {
      v += a * noise(p);
      p = rot * p * 1.9 + vec2(1.7, 9.2);
      a *= 0.5;
    }
    return v;
  }

  void main() {
    vec2 uv = vUv;
    float aspect = uResolution.x / max(uResolution.y, 1.0);
    vec2 p = vec2((uv.x - 0.5) * aspect, uv.y - 0.5);

    vec2 m = vec2((uMouse.x - 0.5) * aspect, (1.0 - uMouse.y) - 0.5);
    float mDist = length(p - m);
    float mInfluence = exp(-mDist * 2.5) * 0.2;

    float t = uTime * 0.14;
    float q = fbm3(p * 1.55 + vec2(t, -t * 0.7));
    float f = fbm3(p * 1.75 + vec2(q * 1.15 + mInfluence));

    vec3 skyTop = vec3(0.824, 0.898, 1.0);     // #d2e5ff
    vec3 paperWarm = vec3(1.0, 0.976, 0.933);  // #fff9ee
    vec3 lilacMist = vec3(0.725, 0.651, 1.0);  // #b9a6ff
    vec3 metricBlue = vec3(0.255, 0.369, 0.933); // #415eee
    vec3 silkWhite = vec3(1.0, 1.0, 1.0);

    vec3 base = mix(paperWarm, skyTop, smoothstep(0.0, 1.0, uv.y));
    base = mix(base, lilacMist, clamp(f * 0.28 + 0.08, 0.0, 0.25));
    base = mix(base, silkWhite, smoothstep(0.15, 0.72, f) * 0.36);
    base = mix(base, metricBlue, mInfluence * 0.42);

    gl_FragColor = vec4(base, 1.0);
  }
`;

/**
 * Lightweight WebGL Cloudlight Fluid Shader powered by OGL.
 * Automatically pauses RAF whenever scrolled offscreen or tab is hidden for zero lag.
 */
export function HeroWebGLShader() {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (prefersReduced || typeof window === "undefined") return;
    const container = containerRef.current;
    if (!container) return;

    let renderer: Renderer | null = null;
    let rafId = 0;
    let isVisible = true;
    let isTabVisible = !document.hidden;

    try {
      // Smooth daylight gradients look identical at dpr: 1 while cutting pixel shader work up to 75%
      renderer = new Renderer({
        alpha: true,
        dpr: 1,
        antialias: false,
      });
    } catch {
      return;
    }

    const gl = renderer.gl;
    gl.canvas.style.width = "100%";
    gl.canvas.style.height = "100%";
    gl.canvas.style.display = "block";
    container.appendChild(gl.canvas);

    const geometry = new Triangle(gl);
    const targetMouse = { x: 0.5, y: 0.35 };
    const currentMouse = { x: 0.5, y: 0.35 };

    const program = new Program(gl, {
      vertex: VERTEX_SHADER,
      fragment: FRAGMENT_SHADER,
      uniforms: {
        uTime: { value: 0 },
        uResolution: { value: [container.clientWidth || 1, container.clientHeight || 1] },
        uMouse: { value: [0.5, 0.35] },
      },
    });

    const mesh = new Mesh(gl, { geometry, program });

    const resize = () => {
      if (!container || !renderer) return;
      const w = container.clientWidth || 1;
      const h = container.clientHeight || 1;
      renderer.setSize(w, h);
      program.uniforms.uResolution.value = [w, h];
    };

    resize();
    window.addEventListener("resize", resize);

    const parent = container.parentElement;
    const onMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      targetMouse.x = Math.max(0, Math.min(1, (e.clientX - rect.left) / Math.max(rect.width, 1)));
      targetMouse.y = Math.max(0, Math.min(1, (e.clientY - rect.top) / Math.max(rect.height, 1)));
    };
    parent?.addEventListener("mousemove", onMove, { passive: true });

    const start = performance.now();
    const startLoop = () => {
      if (!rafId && isVisible && isTabVisible) {
        rafId = requestAnimationFrame(render);
      }
    };
    const stopLoop = () => {
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    const render = (now: number) => {
      if (!isVisible || !isTabVisible) {
        rafId = 0;
        return;
      }
      currentMouse.x += (targetMouse.x - currentMouse.x) * 0.06;
      currentMouse.y += (targetMouse.y - currentMouse.y) * 0.06;

      program.uniforms.uTime.value = (now - start) * 0.001;
      program.uniforms.uMouse.value = [currentMouse.x, currentMouse.y];

      renderer?.render({ scene: mesh });
      rafId = requestAnimationFrame(render);
    };

    // Draw one initial frame immediately even if paused shortly after
    renderer.render({ scene: mesh });
    startLoop();

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
        if (isVisible) startLoop();
        else stopLoop();
      },
      { threshold: 0.02 }
    );
    observer.observe(container);

    const onVisibilityChange = () => {
      isTabVisible = !document.hidden;
      if (isTabVisible && isVisible) startLoop();
      else stopLoop();
    };
    document.addEventListener("visibilitychange", onVisibilityChange);

    return () => {
      stopLoop();
      observer.disconnect();
      document.removeEventListener("visibilitychange", onVisibilityChange);
      window.removeEventListener("resize", resize);
      parent?.removeEventListener("mousemove", onMove);
      if (gl.canvas.parentElement === container) {
        container.removeChild(gl.canvas);
      }
      gl.getExtension("WEBGL_lose_context")?.loseContext();
    };
  }, [prefersReduced]);

  if (prefersReduced) return null;

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 opacity-95"
    />
  );
}
