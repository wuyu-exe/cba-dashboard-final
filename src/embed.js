// Both embed modes use the toolkit's embedded layout. The viewport mode
// keeps scrolling inside a fixed-height iframe.
const embed = typeof window === 'undefined'
  ? null
  : new URLSearchParams(window.location.search).get('embed');
export const isEmbed = embed !== null && embed !== '0' && embed !== 'false';
const isViewportEmbed = embed === 'viewport';
const compactEmbed = globalThis.window?.matchMedia('(max-width: 899px), (max-height: 540px)');

export function scrollToSection(id, behavior = isEmbed && compactEmbed.matches ? 'instant' : 'smooth') {
  const target = document.getElementById(id);
  if (!target) return;

  const canScrollFrame = document.documentElement.scrollHeight > window.innerHeight + 4;
  if (isEmbed && (isViewportEmbed || (window.parent !== window && canScrollFrame))) {
    const margin = Number.parseFloat(getComputedStyle(target).scrollMarginTop) || 0;
    window.scrollTo({ top: target.getBoundingClientRect().top + window.scrollY - margin, behavior });
    return;
  }

  target.scrollIntoView({ block: 'start', behavior });
}

// Report our height to the parent so it can size the iframe to the content
// instead of leaving a scrollbar inside a scrollbar. Wix's "Embed a Site"
// element cannot listen for this — that needs a Custom Element or an HTML
// embed on their side — but sending it is harmless when nobody is listening.
export function reportHeight() {
  if (!isEmbed || isViewportEmbed || window.parent === window || typeof ResizeObserver === 'undefined') return () => {};

  let last = 0;
  const send = () => {
    const h = Math.ceil(document.documentElement.scrollHeight);
    if (h && Math.abs(h - last) > 24) {
      last = h;
      window.parent.postMessage({ type: 'cba-toolkit:height', height: h }, '*');
    }
  };

  send();
  const ro = new ResizeObserver(send);
  ro.observe(document.documentElement);
  window.addEventListener('load', send);
  return () => { ro.disconnect(); window.removeEventListener('load', send); };
}
