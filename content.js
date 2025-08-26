(() => {
  'use strict';

  const TEXT_COLOR = '#FFF';
  const BG_COLOR = '#000';
  const BORDER_COLOR = 'rgb(60,60,60)';

  // Style a single element for AMOLED dark mode
  function styleElement(el, computed) {
    if (!el || el.nodeType !== 1) return;

    if (!computed) computed = window.getComputedStyle(el);

    // Only restyle non-inherited backgrounds
    if (computed.backgroundColor !== 'rgba(0, 0, 0, 0)' && computed.backgroundColor !== BG_COLOR) {
      el.style.backgroundColor = BG_COLOR;
    }
    el.style.color = TEXT_COLOR;
    // Only set border color if any border exists
    if (
      computed.borderTopWidth !== '0px' ||
      computed.borderBottomWidth !== '0px' ||
      computed.borderLeftWidth !== '0px' ||
      computed.borderRightWidth !== '0px'
    ) {
      el.style.borderColor = BORDER_COLOR;
    }
    el.style.textShadow = 'none';
    el.style.boxShadow = 'none';
  }

  // Batch style all elements once at start
  function styleAll() {
    const all = document.querySelectorAll('*');
    for (let i = 0; i < all.length; i++) {
      styleElement(all[i]);
    }
    if (document.body) {
      document.body.style.backgroundColor = BG_COLOR;
      document.body.style.color = TEXT_COLOR;
    }
    if (document.documentElement) {
      document.documentElement.style.backgroundColor = BG_COLOR;
    }
  }

  // Only handle newly-added nodes, ignore others
  const observer = new MutationObserver(mutations => {
    for (const m of mutations) {
      for (const n of m.addedNodes) {
        if (n.nodeType === 1) {
          styleElement(n);
          if (n.querySelectorAll) {
            const descendants = n.querySelectorAll('*');
            for (let i = 0; i < descendants.length; i++) {
              styleElement(descendants[i]);
            }
          }
        }
      }
    }
  });

  // Initial pass
  styleAll();
  observer.observe(document.body, { childList: true, subtree: true });
})();
