/* Recitations have stable keys separate from the earlier whole-deck records. */
(function(root){
  const byDeck=root.RecitationSections;
  const byId=new Map(Object.values(byDeck).flat().map(p=>[p.id,p]));
  const parts=deck=>byDeck[deck]||[];
  const at=(deck,card)=>parts(deck).find(p=>p.last===card);
  function note(part){
    if(!part)return '';
    return '<div class="deck-recite-note" role="note"><p>Recite the main points of these cards in at least 15 words, then choose Show to continue. Your teacher will review your recitation later.</p>'+
      '<button type="button" class="btn deck-recite-btn" data-recite-part="'+part.id+'">Recitation Tablet</button></div>';
  }
  function bind(container,returnToDeck){
    const button=container.querySelector('[data-recite-part]');
    if(!button)return;
    const icon=document.querySelector('#recite-open .tab-icon, #recite-open svg');
    if(icon){const copy=icon.cloneNode(true);copy.removeAttribute('id');copy.setAttribute('aria-hidden','true');button.prepend(copy);}
    button.onclick=()=>root.openRecitationPart(button.dataset.recitePart,returnToDeck);
  }
  root.StudyRecitations={parts,byId,at,note,bind,openPending(deck){
    const pending=parts(deck).find(p=>!root.ARS.reciteTried(p.id));
    if(pending)root.openRecitationPart(pending.id);
  }};
})(window);
