// Lightweight analytics shim around GoatCounter. No-ops if the script
// hasn't loaded (e.g. dev, ad-blockers) so calls are always safe.
export function track(name, title) {
  try {
    if (typeof window === 'undefined') return
    if (!window.goatcounter || typeof window.goatcounter.count !== 'function') return
    window.goatcounter.count({
      path: name,
      title: title || name,
      event: true,
    })
  } catch (_) { /* never let analytics break the UI */ }
}
