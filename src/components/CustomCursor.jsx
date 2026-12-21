import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';

const INTERACTIVE_SELECTOR = 'a, button, [role="button"], video, input, textarea, select, .card';

export default function CustomCursor() {
  const cursorRef = useRef(null);
  const lastPointerRef = useRef({ x: -100, y: -100, visible: false });

  const [mountNode, setMountNode] = useState(() => {
    if (typeof document === 'undefined') return null;
    const fsEl = document.fullscreenElement || document.webkitFullscreenElement;
    return fsEl && fsEl.tagName !== 'IFRAME' && fsEl.tagName !== 'VIDEO'
      ? fsEl
      : document.body;
  });

  const [enabled, setEnabled] = useState(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false;
    return (
      window.matchMedia('(pointer: fine)').matches ||
      window.matchMedia('(any-pointer: fine)').matches
    );
  });

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return undefined;

    const fineQuery = window.matchMedia('(pointer: fine)');
    const anyFineQuery = window.matchMedia('(any-pointer: fine)');

    const syncCapabilities = () => {
      setEnabled(fineQuery.matches || anyFineQuery.matches);
    };

    syncCapabilities();

    fineQuery.addEventListener?.('change', syncCapabilities);
    anyFineQuery.addEventListener?.('change', syncCapabilities);

    return () => {
      fineQuery.removeEventListener?.('change', syncCapabilities);
      anyFineQuery.removeEventListener?.('change', syncCapabilities);
    };
  }, []);

  useEffect(() => {
    if (typeof document === 'undefined') return undefined;

    const syncMountNode = () => {
      const fsEl = document.fullscreenElement || document.webkitFullscreenElement;
      setMountNode(
        fsEl && fsEl.tagName !== 'IFRAME' && fsEl.tagName !== 'VIDEO'
          ? fsEl
          : document.body
      );
    };

    syncMountNode();
    document.addEventListener('fullscreenchange', syncMountNode);
    document.addEventListener('webkitfullscreenchange', syncMountNode);

    return () => {
      document.removeEventListener('fullscreenchange', syncMountNode);
      document.removeEventListener('webkitfullscreenchange', syncMountNode);
    };
  }, []);

  useEffect(() => {
    if (!enabled || !mountNode) {
      document.documentElement.classList.remove('custom-cursor-active');
      return undefined;
    }

    const cursorEl = cursorRef.current;
    if (!cursorEl) return undefined;

    document.documentElement.classList.add('custom-cursor-active');

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let reducedMotion = motionQuery.matches;

    const handleMotionChange = (e) => {
      reducedMotion = e.matches;
    };

    motionQuery.addEventListener?.('change', handleMotionChange);

    let rafId = 0;
    let visible = lastPointerRef.current.visible;
    let lastTime = performance.now();
    let lastTouchTime = 0;

    const target = { x: lastPointerRef.current.x, y: lastPointerRef.current.y };
    const current = { x: lastPointerRef.current.x, y: lastPointerRef.current.y };
    let currentScale = 1;
    let targetScale = 1;

    const setVisibility = (nextVisible) => {
      lastPointerRef.current.visible = nextVisible;
      if (visible === nextVisible) return;
      visible = nextVisible;
      cursorEl.style.opacity = nextVisible ? '1' : '0';
      document.documentElement.classList.toggle('custom-cursor-active', nextVisible);
    };

    const applyTransform = () => {
      cursorEl.style.transform = `translate3d(${current.x}px, ${current.y}px, 0) translate(-50%, -50%) scale(${currentScale})`;
    };

    if (visible && target.x >= 0 && target.y >= 0) {
      cursorEl.style.opacity = '1';
      applyTransform();
    }

    const step = (now) => {
      rafId = 0;
      const dt = Math.min(Math.max((now - lastTime) / 1000, 0), 0.05);
      lastTime = now;

      if (reducedMotion) {
        current.x = target.x;
        current.y = target.y;
        currentScale = 1;
        applyTransform();
        return;
      }

      const posFactor = 1 - Math.exp(-26 * dt);
      const scaleFactor = 1 - Math.exp(-18 * dt);

      current.x += (target.x - current.x) * posFactor;
      current.y += (target.y - current.y) * posFactor;
      currentScale += (targetScale - currentScale) * scaleFactor;

      applyTransform();

      const settled =
        Math.abs(target.x - current.x) < 0.05 &&
        Math.abs(target.y - current.y) < 0.05 &&
        Math.abs(targetScale - currentScale) < 0.002;

      if (!settled && visible) {
        rafId = requestAnimationFrame(step);
      } else if (settled) {
        current.x = target.x;
        current.y = target.y;
        currentScale = targetScale;
        applyTransform();
      }
    };

    const wake = () => {
      if (!rafId) {
        lastTime = performance.now();
        rafId = requestAnimationFrame(step);
      }
    };

    const updateHoverState = (eventTarget) => {
      const isInteractive =
        eventTarget instanceof Element && Boolean(eventTarget.closest(INTERACTIVE_SELECTOR));
      const nextScale = isInteractive && !reducedMotion ? 1.35 : 1;
      if (nextScale !== targetScale) {
        targetScale = nextScale;
        if (visible) wake();
      }
    };

    const isOverIframe = (node) =>
      node instanceof Element && Boolean(node.closest('iframe'));

    const updatePosition = (clientX, clientY, eventTarget) => {
      if (isOverIframe(eventTarget)) {
        setVisibility(false);
        return;
      }

      document.documentElement.classList.add('custom-cursor-active');
      lastPointerRef.current.x = clientX;
      lastPointerRef.current.y = clientY;

      if (!visible) {
        current.x = clientX;
        current.y = clientY;
        target.x = clientX;
        target.y = clientY;
        applyTransform();
      } else {
        target.x = clientX;
        target.y = clientY;
      }

      setVisibility(true);
      updateHoverState(eventTarget);
      wake();
    };

    const handlePointerMove = (e) => {
      if (e.pointerType === 'touch') {
        lastTouchTime = performance.now();
        setVisibility(false);
        return;
      }
      updatePosition(e.clientX, e.clientY, e.target);
    };

    const handleMouseMove = (e) => {
      if (performance.now() - lastTouchTime < 500) return;
      updatePosition(e.clientX, e.clientY, e.target);
    };

    const handlePointerOver = (e) => {
      if (e.pointerType === 'touch') return;
      if (isOverIframe(e.target)) {
        setVisibility(false);
        return;
      }
      updateHoverState(e.target);
    };

    const handlePointerOut = (e) => {
      if (!e.relatedTarget || isOverIframe(e.relatedTarget)) {
        targetScale = 1;
        setVisibility(false);
      }
    };

    const handleTouchStart = () => {
      lastTouchTime = performance.now();
      setVisibility(false);
    };

    const handlePointerLeave = () => {
      targetScale = 1;
      setVisibility(false);
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('pointerover', handlePointerOver, { passive: true });
    window.addEventListener('pointerout', handlePointerOut, { passive: true });
    window.addEventListener('touchstart', handleTouchStart, { passive: true });
    document.documentElement.addEventListener('mouseleave', handlePointerLeave);
    window.addEventListener('blur', handlePointerLeave);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      document.documentElement.classList.remove('custom-cursor-active');
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('pointerover', handlePointerOver);
      window.removeEventListener('pointerout', handlePointerOut);
      window.removeEventListener('touchstart', handleTouchStart);
      document.documentElement.removeEventListener('mouseleave', handlePointerLeave);
      window.removeEventListener('blur', handlePointerLeave);
      motionQuery.removeEventListener?.('change', handleMotionChange);
    };
  }, [enabled, mountNode]);

  if (!enabled || !mountNode) return null;

  return createPortal(
    <div
      ref={cursorRef}
      aria-hidden="true"
      className="fixed top-0 left-0 w-10 h-10 rounded-full border-[3px] border-[#72B595] bg-[#808080]/25 pointer-events-none will-change-transform"
      style={{
        zIndex: 2147483647,
        pointerEvents: 'none',
        opacity: 0,
        transform: 'translate3d(-100px, -100px, 0) translate(-50%, -50%)',
      }}
    />,
    mountNode
  );
}
