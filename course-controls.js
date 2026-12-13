// Studium course controls. Keep the select in the form for labels, validation and existing change handlers.
(() => {
  const style = document.createElement('style');
  style.textContent = `
    select:not([multiple]):not([size]),select[size="1"]:not([multiple]){
      appearance:none; background-color:var(--card,var(--paper,var(--panel,Canvas)));
      color:var(--ink,CanvasText);border:1px solid var(--line,var(--rule,var(--frame,currentColor)));
      border-radius:.25rem;padding:.45em 1.8em .45em .65em;max-width:100%;
      background-image:linear-gradient(45deg,transparent 50%,currentColor 50%),linear-gradient(135deg,currentColor 50%,transparent 50%);
      background-position:right .78em center,right .48em center;background-size:.32em .32em;background-repeat:no-repeat;
    }
    .studium-options{box-sizing:border-box;position:fixed;inset:auto;margin:0;overflow:auto;
      overscroll-behavior:contain;padding:4px;border:1px solid var(--line,var(--rule,var(--frame,currentColor)));
      border-radius:.3em;box-shadow:0 .4em 1.25em #0003;z-index:2147483647;text-align:start;
      background:var(--card,var(--paper,var(--panel,Canvas)));color:var(--ink,CanvasText)}
    .studium-options [role=option],.studium-options [role=presentation]{padding:.4em .65em;line-height:1.4;overflow-wrap:anywhere}
    .studium-options [role=option]{cursor:pointer}
    .studium-options [aria-selected=true]{font-weight:bold}
    .studium-options [data-active],.studium-options [role=option]:hover{background:color-mix(in srgb,currentColor 13%,transparent);outline:1px solid currentColor;outline-offset:-1px}
    .studium-options [aria-disabled=true]{opacity:.55;cursor:default}
    .studium-options [role=presentation]{font-size:max(18px, .85em);font-style:italic}
  `;
  document.head.append(style);
  let current, list, rows, active, prefix='',lastTyped=0;
  function dropdown(node){
    return node instanceof HTMLSelectElement && !node.multiple && node.size<=1 && !node.matches(':disabled');
  }
  function close(focus=false){
    if(!list)return;
    list.remove();current.setAttribute('aria-expanded','false');current.removeAttribute('aria-controls');
    if(focus && current.isConnected)current.focus({preventScroll:true});
    current=list=null;prefix='';
  }
  function highlight(index){
    if(!rows[index]||rows[index].getAttribute('aria-disabled')==='true')return;
    rows[active]?.removeAttribute('data-active');active=index;
    rows[index].setAttribute('data-active','');list.setAttribute('aria-activedescendant',rows[index].id);
    rows[index].scrollIntoView({block:'nearest'});
  }
  function position(){
    if(!current?.isConnected||!current.getClientRects().length){close();return;}
    const rect=current.getBoundingClientRect(),height=document.documentElement.clientHeight,width=document.documentElement.clientWidth;
    const above=rect.top-8,below=height-rect.bottom-8,up=below<180&&above>below;
    const w=Math.min(width-16,Math.max(rect.width,200));
    Object.assign(list.style,{width:w+'px',left:Math.max(8,Math.min(rect.left,width-w-8))+'px',
      maxHeight:Math.max(44,Math.min(380,up?above:below))+'px',top:up?'auto':rect.bottom+3+'px',bottom:up?height-rect.top+3+'px':'auto'});
  }
  function open(select){
    close();current=select;list=document.createElement('div');list.id='studium-open-options';list.className='studium-options';
    list.tabIndex=-1;list.setAttribute('role','listbox');list.setAttribute('popover','manual');
    list.setAttribute('aria-label',select.getAttribute('aria-label')||select.labels?.[0]?.firstChild?.textContent.trim()||select.name||'Options');
    const font=getComputedStyle(select);list.style.fontFamily=font.fontFamily;list.style.fontSize=Math.max(18,parseFloat(font.fontSize))+'px';
    rows=[];active=-1;let group=null;
    for(const opt of select.options){
      if(opt.parentElement!==group){
        group=opt.parentElement;
        if(group.tagName==='OPTGROUP'&&!group.hidden){const title=document.createElement('div');title.setAttribute('role','presentation');title.textContent=group.label;list.append(title);}
      }
      if(opt.hidden||group.hidden)continue;
      const row=document.createElement('div');row.setAttribute('role','option');row.dataset.index=opt.index;
      row.id='studium-option-'+opt.index;row.textContent=opt.label;row.setAttribute('aria-selected',String(opt.selected));
      if(opt.matches(':disabled'))row.setAttribute('aria-disabled','true');
      list.append(row);rows[opt.index]=row;
    }
    (select.closest('dialog[open]')||document.body).append(list);list.showPopover?.();
    select.setAttribute('aria-controls',list.id);select.setAttribute('aria-expanded','true');
    position();list.focus({preventScroll:true});highlight(select.selectedIndex);
  }
  function choose(index){
    if(!rows[index]||rows[index].getAttribute('aria-disabled')==='true')return;
    const select=current,changed=select.selectedIndex!==index;close(true);
    if(changed){select.selectedIndex=index;select.dispatchEvent(new Event('input',{bubbles:true}));select.dispatchEvent(new Event('change',{bubbles:true}));}
  }
  document.addEventListener('pointerdown',event=>{
    if(event.button!==0)return;
    if(dropdown(event.target)){event.preventDefault();if(current===event.target)close(true);else open(event.target);}
    else if(list&&!list.contains(event.target))close();
  },true);
  document.addEventListener('mousedown',event=>{if(dropdown(event.target))event.preventDefault();},true);
  document.addEventListener('click',event=>{
    if(dropdown(event.target)){
      event.preventDefault();if(!list&&!event.detail)open(event.target);
    }else if(list?.contains(event.target)){
      const row=event.target.closest('[role=option]');if(row)choose(Number(row.dataset.index));
    }
  },true);
  document.addEventListener('keydown',event=>{
    if(event.ctrlKey||event.metaKey)return;
    if(!list){
      if(!dropdown(event.target)||(!['ArrowUp','ArrowDown','Home','End','Enter',' '].includes(event.key)&&event.key.length!==1))return;
      event.preventDefault();open(event.target);if(['Enter',' ','ArrowDown','ArrowUp'].includes(event.key))return;
    }
    if(event.key==='Tab'){close(true);return;}
    if(event.key==='Escape'){event.preventDefault();event.stopImmediatePropagation();close(true);return;}
    const enabled=rows.filter(row=>row&&row.getAttribute('aria-disabled')!=='true').map(row=>Number(row.dataset.index));
    if(!enabled.length)return;
    let index;
    switch(event.key){
      case 'Enter':event.preventDefault();choose(active);return;
      case 'Home':index=enabled[0];break;
      case 'End':index=enabled.at(-1);break;
      case 'ArrowDown':index=enabled[Math.min(enabled.length-1,enabled.indexOf(active)+1)];break;
      case 'ArrowUp':index=enabled[Math.max(0,enabled.indexOf(active)-1)];break;
      default:
        if(event.key.length!==1)return;
        if(event.key===' '&&(!prefix||Date.now()-lastTyped>=700)){event.preventDefault();choose(active);return;}
        const key=event.key.toLocaleLowerCase(),now=Date.now();
        prefix=now-lastTyped<700 && prefix!==key?prefix+key:key;lastTyped=now;
        const at=enabled.indexOf(active),ordered=enabled.slice(at+1).concat(enabled.slice(0,at+1));
        index=ordered.find(i=>rows[i].textContent.toLocaleLowerCase().startsWith(prefix));break;
    }
    event.preventDefault();event.stopPropagation();if(index!=null)highlight(index);
  },true);
  document.addEventListener('focusin',event=>{if(list&&event.target!==current&&!list.contains(event.target))close();});
  document.addEventListener('scroll',event=>{if(list&&!list.contains(event.target)&&event.target!==document)position();},true);
  addEventListener('scroll',()=>{if(list)position();});addEventListener('resize',()=>{if(list)position();});
  addEventListener('pagehide',()=>close());
})();
