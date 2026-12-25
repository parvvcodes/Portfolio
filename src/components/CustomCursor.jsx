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
      return undefined;
    }

    const cursorEl = cursorRef.current;
    if (!cursorEl) return undefined;

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let reducedMotion = motionQuery.matches;

    const handleMotionChange = (e) => {
      reducedMotion = e.matches;
      updateTransitionCss();
      syncTargetScale();
    };

    motionQuery.addEventListener?.('change', handleMotionChange);

    let rafId = 0;
    let visible = lastPointerRef.current.visible;
    let lastTime = performance.now();
    let lastTouchTime = 0;
    let isHovering = false;
    let isPressed = false;

    const target = { x: lastPointerRef.current.x, y: lastPointerRef.current.y };
    const current = { x: lastPointerRef.current.x, y: lastPointerRef.current.y };
    let currentScale = 1;
    let targetScale = 1;

    const updateTransitionCss = () => {
      cursorEl.style.transition = reducedMotion
        ? 'none'
        : 'opacity 220ms cubic-bezier(0.22, 1, 0.36, 1), background-color 220ms cubic-bezier(0.22, 1, 0.36, 1), border-color 220ms cubic-bezier(0.22, 1, 0.36, 1)';
    };
    updateTransitionCss();

    const syncTargetScale = () => {
      if (reducedMotion) {
        targetScale = 1;
      } else if (isPressed) {
        targetScale = isHovering ? 1.15 : 0.85;
      } else {
        targetScale = isHovering ? 1.4 : 1;
      }
    };

    const syncVisualState = () => {
      if (isHovering) {
        cursorEl.style.backgroundColor = 'rgba(114, 181, 149, 0.16)';
        cursorEl.style.borderColor = '#8CD1B0';
      } else {
        cursorEl.style.backgroundColor = 'rgba(128, 128, 128, 0.22)';
        cursorEl.style.borderColor = '#72B595';
      }
    };
    syncVisualState();

    const setVisibility = (nextVisible) => {
      lastPointerRef.current.visible = nextVisible;
      if (visible === nextVisible) return;
      visible = nextVisible;
      cursorEl.style.opacity = nextVisible ? '1' : '0';
    };

    const applyTransform = () => {
      cursorEl.style.transform = `translate3d(${current.x.toFixed(2)}px, ${current.y.toFixed(2)}px, 0) translate(-50%, -50%) scale(${currentScale.toFixed(4)})`;
    };

    if (visible && target.x >= 0 && target.y >= 0) {
      cursorEl.style.opacity = '1';
      applyTransform();
    }

    const step = (now) => {
      rafId = 0;
      const dt = Math.min(Math.max((now - lastTime) / 1000, 0.001), 0.05);
      lastTime = now;

      if (reducedMotion) {
        current.x = target.x;
        current.y = target.y;
        currentScale = 1;
        applyTransform();
        return;
      }

      const posFactor = 1 - Math.exp(-16 * dt);
      const scaleFactor = 1 - Math.exp(-11 * dt);

      current.x += (target.x - current.x) * posFactor;
      current.y += (target.y - current.y) * posFactor;
      currentScale += (targetScale - currentScale) * scaleFactor;

      applyTransform();

      const settled =
        Math.abs(target.x - current.x) < 0.02 &&
        Math.abs(target.y - current.y) < 0.02 &&
        Math.abs(targetScale - currentScale) < 0.001;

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
        lastTime = performance.now() - 1000 / 60;
        rafId = requestAnimationFrame(step);
      }
    };

    const updateHoverState = (eventTarget) => {
      const nextHovering =
        eventTarget instanceof Element && Boolean(eventTarget.closest(INTERACTIVE_SELECTOR));
      if (nextHovering !== isHovering) {
        isHovering = nextHovering;
        syncVisualState();
        syncTargetScale();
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

    const handlePointerDown = (e) => {
      if (e.pointerType === 'touch') return;
      isPressed = true;
      syncTargetScale();
      if (visible) wake();
    };

    const handlePointerUp = () => {
      if (!isPressed) return;
      isPressed = false;
      syncTargetScale();
      if (visible) wake();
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
        isHovering = false;
        isPressed = false;
        syncVisualState();
        syncTargetScale();
        setVisibility(false);
      }
    };

    const handleTouchStart = () => {
      lastTouchTime = performance.now();
      setVisibility(false);
    };

    const handlePointerLeave = () => {
      isHovering = false;
      isPressed = false;
      syncVisualState();
      syncTargetScale();
      setVisibility(false);
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    const supportsPointer = 'PointerEvent' in window;
    if (supportsPointer) {
      window.addEventListener('pointermove', handlePointerMove, { passive: true });
      window.addEventListener('pointerdown', handlePointerDown, { passive: true });
      window.addEventListener('pointerup', handlePointerUp, { passive: true });
      window.addEventListener('pointercancel', handlePointerUp, { passive: true });
      window.addEventListener('pointerover', handlePointerOver, { passive: true });
      window.addEventListener('pointerout', handlePointerOut, { passive: true });
    } else {
      window.addEventListener('mousemove', handleMouseMove, { passive: true });
    }
    window.addEventListener('touchstart', handleTouchStart, { passive: true });
    document.documentElement.addEventListener('mouseleave', handlePointerLeave);
    window.addEventListener('blur', handlePointerLeave);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      if (supportsPointer) {
        window.removeEventListener('pointermove', handlePointerMove);
        window.removeEventListener('pointerdown', handlePointerDown);
        window.removeEventListener('pointerup', handlePointerUp);
        window.removeEventListener('pointercancel', handlePointerUp);
        window.removeEventListener('pointerover', handlePointerOver);
        window.removeEventListener('pointerout', handlePointerOut);
      } else {
        window.removeEventListener('mousemove', handleMouseMove);
      }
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
        opacity: 0,
        transform: 'translate3d(-100px, -100px, 0) translate(-50%, -50%)',
      }}
    />,
    mountNode
  );
}
