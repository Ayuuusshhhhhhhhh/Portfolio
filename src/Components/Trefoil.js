import { useEffect, useRef } from "react";
import { PublicImage } from "./Shared";
import { createRenderer } from "./trefoilRenderer";
import "./trefoil.css";

function animate(host) {
  const canvas = document.createElement("canvas");
  canvas.setAttribute("aria-hidden", "true");
  const gl = canvas.getContext("webgl2", {
    alpha: true,
    antialias: true,
    depth: true,
    powerPreference: "low-power",
  });
  if (!gl) return;
  let renderer;
  try {
    renderer = createRenderer(gl);
  } catch {
    gl.getExtension("WEBGL_lose_context")?.loseContext();
    return;
  }
  host.appendChild(canvas);
  let frame = null,
    previous = null,
    elapsed = 0,
    visible = false,
    disposed = false;
  let targetX = 0,
    targetY = 0,
    cursorX = 0,
    cursorY = 0;
  let width = 0,
    height = 0,
    pixelRatio = 0;
  function draw(now) {
    frame = null;
    if (!visible || document.hidden || disposed || gl.isContextLost()) return;
    const dt = previous === null ? 0 : (now - previous) / 1000;
    previous = now;
    elapsed += dt;
    const smoothing = 1 - Math.exp(-5 * dt);
    cursorX += (targetX - cursorX) * smoothing;
    cursorY += (targetY - cursorY) * smoothing;
    renderer.draw(elapsed, cursorX, cursorY);
    host.classList.add("trefoil-ready");
    frame = requestAnimationFrame(draw);
  }
  function sync() {
    if (frame !== null) cancelAnimationFrame(frame);
    frame = null;
    previous = null;
    if (visible && !document.hidden && !disposed && !gl.isContextLost())
      frame = requestAnimationFrame(draw);
  }
  function resize() {
    const bounds = host.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
    if (!bounds.width || !bounds.height || gl.isContextLost()) return;
    if (
      width === bounds.width &&
      height === bounds.height &&
      pixelRatio === dpr
    )
      return;
    width = bounds.width;
    height = bounds.height;
    pixelRatio = dpr;
    renderer.resize(width, height, pixelRatio);
  }
  function pointer(event) {
    if (event.pointerType === "touch") return;
    const rect = host.getBoundingClientRect();
    targetX = (2 * (event.clientX - rect.left)) / rect.width - 1;
    targetY = (2 * (event.clientY - rect.top)) / rect.height - 1;
  }
  function reset() {
    targetX = 0;
    targetY = 0;
  }
  function lost(event) {
    event.preventDefault();
    host.classList.remove("trefoil-ready");
    sync();
  }
  function restored() {
    try {
      renderer = createRenderer(gl);
      width = 0;
      resize();
      sync();
    } catch {
      cleanup();
    }
  }
  const visibility = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    sync();
  });
  const size = new ResizeObserver(resize);
  visibility.observe(host);
  size.observe(host);
  resize();
  document.addEventListener("visibilitychange", sync);
  window.addEventListener("resize", resize);
  host.addEventListener("pointermove", pointer);
  host.addEventListener("pointerleave", reset);
  canvas.addEventListener("webglcontextlost", lost);
  canvas.addEventListener("webglcontextrestored", restored);
  function cleanup() {
    if (disposed) return;
    disposed = true;
    sync();
    size.disconnect();
    visibility.disconnect();
    document.removeEventListener("visibilitychange", sync);
    window.removeEventListener("resize", resize);
    host.removeEventListener("pointermove", pointer);
    host.removeEventListener("pointerleave", reset);
    canvas.removeEventListener("webglcontextlost", lost);
    canvas.removeEventListener("webglcontextrestored", restored);
    host.classList.remove("trefoil-ready");
    renderer.dispose();
    gl.getExtension("WEBGL_lose_context")?.loseContext();
    canvas.remove();
  }
  return cleanup;
}

export default function Trefoil() {
  const host = useRef(null);
  useEffect(() => {
    if (
      !window.matchMedia ||
      !window.IntersectionObserver ||
      !window.ResizeObserver
    )
      return;
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    let stop;
    function update() {
      stop?.();
      stop = preference.matches ? undefined : animate(host.current);
    }
    update();
    preference.addEventListener("change", update);
    return () => {
      preference.removeEventListener("change", update);
      stop?.();
    };
  }, []);
  return (
    <div className="trefoil-stage" ref={host}>
      <PublicImage
        file="trefoil"
        width="700"
        height="550"
        alt="Copper wireframe of a continuous trefoil knot"
      />
    </div>
  );
}
