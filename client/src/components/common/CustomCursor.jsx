import { useEffect, useRef } from "react";

/**
 * Heron AI-inspired trailing square cursor follower:
 * - Keeps the native OS cursor visible (cursor: auto / pointer / text).
 * - Renders a crisp 10x10px solid #fa3600 vermilion square (0px radius,
 *   mix-blend-mode: normal) that smoothly lags behind the pointer via rAF lerp.
 * - Automatically disabled on touch/coarse-pointer devices and honors
 *   prefers-reduced-motion.
 */
export function CustomCursor() {
  const dotRef = useRef(null);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const isFinePointer = window.matchMedia("(pointer: fine)").matches;
    if (!isFinePointer) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const dot = dotRef.current;
    if (!dot) return;

    let rafId = null;
    let visible = false;
    let pressed = false;
    let targetX = -100;
    let targetY = -100;
    let currentX = -100;
    let currentY = -100;

    const lerpFactor = prefersReducedMotion ? 1 : 0.16;

    const applyTransform = () => {
      const scale = pressed ? 0.72 : 1;
      dot.style.transform = `translate3d(${currentX - 5}px, ${currentY - 5}px, 0) scale(${scale})`;
    };

    const tick = () => {
      const dx = targetX - currentX;
      const dy = targetY - currentY;
      currentX += dx * lerpFactor;
      currentY += dy * lerpFactor;

      if (Math.abs(dx) < 0.05 && Math.abs(dy) < 0.05) {
        currentX = targetX;
        currentY = targetY;
      }

      applyTransform();

      if (Math.abs(targetX - currentX) > 0.05 || Math.abs(targetY - currentY) > 0.05) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        rafId = null;
      }
    };

    const scheduleTick = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const handleMouseMove = (e) => {
      targetX = e.clientX;
      targetY = e.clientY;
      if (!visible) {
        visible = true;
        currentX = targetX;
        currentY = targetY;
        dot.style.opacity = "1";
        applyTransform();
      } else {
        scheduleTick();
      }
    };

    const handleMouseDown = () => {
      pressed = true;
      applyTransform();
    };

    const handleMouseUp = () => {
      pressed = false;
      applyTransform();
    };

    const handleMouseLeave = () => {
      visible = false;
      dot.style.opacity = "0";
    };

    const handleMouseEnter = () => {
      if (targetX > -50 && targetY > -50) {
        visible = true;
        dot.style.opacity = "1";
      }
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    window.addEventListener("mousedown", handleMouseDown, { passive: true });
    window.addEventListener("mouseup", handleMouseUp, { passive: true });
    document.addEventListener("mouseleave", handleMouseLeave);
    document.addEventListener("mouseenter", handleMouseEnter);

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mousedown", handleMouseDown);
      window.removeEventListener("mouseup", handleMouseUp);
      document.removeEventListener("mouseleave", handleMouseLeave);
      document.removeEventListener("mouseenter", handleMouseEnter);
    };
  }, []);

  return (
    <div
      ref={dotRef}
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 z-[9999] size-[10px] bg-brand opacity-0 transition-opacity duration-200 will-change-transform"
      style={{ mixBlendMode: "normal", borderRadius: 0 }}
    />
  );
}
