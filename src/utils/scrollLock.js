/**
 * Locks body scroll while preserving current scroll position and inline styles.
 * Returns a one-shot unlock function that restores the prior state.
 */
export function lockBodyScroll() {
  if (typeof document === 'undefined' || document.body.style.position === 'fixed') {
    return () => {};
  }

  const scrollY = window.scrollY || window.pageYOffset || 0;
  const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;

  const snapshot = {
    scrollY,
    prevHtmlOverflow: document.documentElement.style.overflow,
    prevHtmlScrollBehavior: document.documentElement.style.scrollBehavior,
    prevBodyOverflow: document.body.style.overflow,
    prevBodyPosition: document.body.style.position,
    prevBodyTop: document.body.style.top,
    prevBodyLeft: document.body.style.left,
    prevBodyRight: document.body.style.right,
    prevBodyWidth: document.body.style.width,
    prevBodyPaddingRight: document.body.style.paddingRight,
  };

  document.documentElement.style.overflow = 'hidden';
  document.body.style.overflow = 'hidden';
  document.body.style.position = 'fixed';
  document.body.style.top = `-${scrollY}px`;
  document.body.style.left = '0';
  document.body.style.right = '0';
  document.body.style.width = '100%';
  if (scrollbarWidth > 0) {
    document.body.style.paddingRight = `${scrollbarWidth}px`;
  }

  let released = false;

  return (restorePosition = true) => {
    if (released) return;
    released = true;

    const wasFixed = document.body.style.position === 'fixed';
    document.documentElement.style.overflow = snapshot.prevHtmlOverflow;
    document.body.style.overflow = snapshot.prevBodyOverflow;
    document.body.style.position = snapshot.prevBodyPosition;
    document.body.style.top = snapshot.prevBodyTop;
    document.body.style.left = snapshot.prevBodyLeft;
    document.body.style.right = snapshot.prevBodyRight;
    document.body.style.width = snapshot.prevBodyWidth;
    document.body.style.paddingRight = snapshot.prevBodyPaddingRight;

    if (restorePosition && wasFixed) {
      document.documentElement.style.scrollBehavior = 'auto';
      window.scrollTo(0, snapshot.scrollY);
      document.documentElement.style.scrollBehavior = snapshot.prevHtmlScrollBehavior;
    }
  };
}
