'use strict';
/* Recitation notes in the study decks (Timothy, 27 Nov 2026).
   About every fourth card a short note asks the student to go back to the main page and recite, on the
   Recitation Tablet, what he has read so far; the deck keeps his place, so he comes back to the same card.
   The last card of a deck asks him to finish the recitation there. The idea is to recite a page or two at a
   time, as in real recitation, and not a whole deck at once.

   ReciteNotes.breaks(n, good) gives the cards (0-based) that carry the mid-deck note. The deck is cut into
   runs of three to five cards (the last run may be two), as near to four as possible, and a cut falls, where
   it can, on a card with a Study Check, since that is a natural place to stop. good(i) says whether card i
   is such a card. A deck of five cards or fewer has no mid-deck note, only the note on its last card.
   The same file is in Ars Grammatica, Ars Logica, Ars Rhetorica and Ars Musica; keep the wording the same.
   noteHTML(kind, text): kind 'mid' or 'end'; text, if given, replaces the wording (Ars Musica, whose Books are
   recited lesson by lesson, says "this Book" where the others say "this lesson"). */
(function (root) {
  const MID = 'This is a good place to stop and recite. Go back to the main page, open the Recitation Tablet, choose this lesson, and write down what you have read so far. When you open this lesson again, it will open where you left off.';
  const END = 'Go back to the main page and use the Recitation Tablet to recite this lesson, or to finish reciting it if you have already begun.';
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
  function noteHTML(kind, text){
    return '<div class="deck-recite-note' + (kind === 'end' ? ' deck-recite-note-end' : '') + '" role="note">'
      + '<span class="deck-recite-note-h">Recitation.</span> ' + (text || (kind === 'end' ? END : MID)) + '</div>';
  }
  root.ReciteNotes = { breaks: breaks, noteHTML: noteHTML, MID: MID, END: END };
})(typeof window !== 'undefined' ? window : globalThis);
