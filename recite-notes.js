'use strict';
/* Number the existing study-card stops. Prefer a Study Check near each fourth card.
    The final card is a separate stop, including in decks too short for a mid-deck stop. */
(function (root) {
  function breaks(n, good){
    if (!(n >= 6)) return [];
    good = typeof good === 'function' ? good : () => true;
    const INF = 1e9, best = new Array(n + 1).fill(INF), prev = new Array(n + 1).fill(-1);
    best[0] = 0;
    for (let i = 2; i <= n; i++){
      const last = i === n;
      for (let len = last ? 2 : 3; len <= 5; len++){
        const j = i - len;
        if (j < 0 || best[j] >= INF || (last && j === 0)) continue;
        let c = best[j] + (len - 4) * (len - 4);
        if (!last && !good(i - 1)) c += 1.2;
        if (c < best[i]){ best[i] = c; prev[i] = j; }
      }
    }
    if (best[n] >= INF) return [];
    const out = [];
    for (let i = n; i > 0; i = prev[i]) if (prev[i] > 0) out.push(prev[i] - 1);
    return out.reverse();
  }
  root.ReciteNotes = { breaks };
})(typeof window !== 'undefined' ? window : globalThis);
