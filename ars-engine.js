/* Ars Syllogistica — shared logic engine
   Question generators, Venn diagrams, ontologies, and Node exports.
   Loaded by index.html (student exercises) and teacher-quiz.html.
*/
/* ================================================================
   CORE LOGIC — Aristotelian-scholastic syllogistic
   Mood = [major type, minor type, conclusion type], types A E I O.
   Figures:  1: M–P / S–M    2: P–M / S–M
             3: M–P / M–S    4: P–M / M–S
   Traditional account (existential import): 24 valid mood-figure
   pairs, including the five subaltern (weakened) moods.
   ================================================================ */

const VALID = {
  1:{AAA:'Barbara', EAE:'Celarent', AII:'Darii', EIO:'Ferio', AAI:'Barbari', EAO:'Celaront'},
  2:{EAE:'Cesare', AEE:'Camestres', EIO:'Festino', AOO:'Baroco', EAO:'Cesaro', AEO:'Camestros'},
  3:{AAI:'Darapti', IAI:'Disamis', AII:'Datisi', EAO:'Felapton', OAO:'Bocardo', EIO:'Ferison'},
  4:{AAI:'Bramantip', AEE:'Camenes', IAI:'Dimaris', EAO:'Fesapo', EIO:'Fresison', AEO:'Camenos'}
};
const SUBALTERN = new Set(['1AAI','1EAO','2EAO','2AEO','4AEO']);
const FIG_POS = {1:['MP','SM'], 2:['PM','SM'], 3:['MP','MS'], 4:['PM','MS']};
const TYPES = ['A','E','I','O'];

function isValidSyll(fig, mood){ return !!(VALID[fig] && VALID[fig][mood]); }
function moodName(fig, mood){ return VALID[fig] ? VALID[fig][mood] || null : null; }

const isNeg  = t => t==='E' || t==='O';
const isPart = t => t==='I' || t==='O';
/* distribution: A distributes subject; E both; I neither; O predicate */
function distributes(type, place){ // place 0 = subject, 1 = predicate
  if(type==='A') return place===0;
  if(type==='E') return true;
  if(type==='I') return false;
  return place===1; // O
}
function termDistInPremise(fig, premIdx, mood, role){
  const pos = FIG_POS[fig][premIdx];         // e.g. 'MP'
  const place = pos.indexOf(role);           // 0 or 1
  if(place<0) return null;
  return distributes(mood[premIdx], place);
}
/* Returns list of broken rules (empty ⇔ valid on the traditional account) */
function violations(fig, mood){
  const [t1,t2,tc] = mood;
  const out = [];
  if(isNeg(t1) && isNeg(t2))
    out.push('Exclusive premises: from two negative premises nothing follows.');
  const mDist = termDistInPremise(fig,0,mood,'M') || termDistInPremise(fig,1,mood,'M');
  if(!mDist)
    out.push('Undistributed middle: the middle term is distributed in neither premise, so the premises are never made to connect.');
  if(distributes(tc,1) && !termDistInPremise(fig,0,mood,'P'))
    out.push('Illicit major: the major term is distributed in the conclusion but not in the major premise.');
  if(distributes(tc,0) && !termDistInPremise(fig,1,mood,'S'))
    out.push('Illicit minor: the minor term is distributed in the conclusion but not in the minor premise.');
  if((isNeg(t1)||isNeg(t2)) && !isNeg(tc))
    out.push('A negative premise demands a negative conclusion.');
  if(!isNeg(t1) && !isNeg(t2) && isNeg(tc))
    out.push('A negative conclusion demands a negative premise.');
  if(isPart(t1) && isPart(t2))
    out.push('Two particular premises: nothing follows.');
  if(out.length===0 && !isValidSyll(fig,mood))
    out.push('The form fails to preserve truth from premises to conclusion.');
  return out;
}

/* ---------------- terms ---------------- */
const GEN_TERMS = [
  'philosopher','singer','sailor','baker','gardener','student','teacher','musician','poet',
  'farmer','dancer','painter','carpenter','astronomer','librarian','cyclist','swimmer',
  'beekeeper','violinist','historian','shepherd','weaver','archer','scribe','mathematician',
  'juggler','mariner','botanist','sculptor','stargazer','cartographer','falconer','innkeeper',
  'organist','chorister','geometer','calligrapher','bird','cat','dog','horse','mammal',
  'animal','reptile','songbird','hound','owl','eagle','sparrow','kitten','terrier'
];
const NAMES = ['Socrates','Plato','Aristotle','Cicero','Seneca','Hypatia','Boethius','Euclid',
  'Homer','Sappho','Virgil','Dante','Petrarch','Galen','Archimedes','Porphyry'];
/* Schematic term letters. Deliberately excludes A, E, I, O (the four proposition
   forms), S, P, M (subject, predicate, middle), and R — “Some R are T” makes the
   letter run together with the word “are” and pulls the eye off the exercise. */
const LETTERS = ['B','C','D','F','G','H','K','L','N','T','W','Z'];

const rand = a => a[Math.floor(Math.random()*a.length)];
function sample(arr, n){
  const pool = arr.slice(), out = [];
  for(let i=0;i<n;i++) out.push(pool.splice(Math.floor(Math.random()*pool.length),1)[0]);
  return out;
}
const art = w => /^[aeiou]/i.test(w) ? 'an' : 'a';
const cap = s => s.charAt(0).toUpperCase()+s.slice(1);
const PLURAL_EX = {
  'thing that has vegetative powers':'things that have vegetative powers',
  'thing that has sensitive powers':'things that have sensitive powers',
  'thing that can fly':'things that can fly',
  'thing that has fins':'things that have fins',
  'thing made by man':'things made by man',
  'fish':'fish'
};
const PLURAL_EX_REV = {};
for(const k in PLURAL_EX) PLURAL_EX_REV[PLURAL_EX[k]] = k;
const plural = w => PLURAL_EX[w] || (/[^aeiou]y$/.test(w) ? w.slice(0,-1)+'ies' : w+'s');

/* term objects: {kind:'g', s} general-english | {kind:'n', name} singular-english
                 {kind:'L', l} general-letter  | {kind:'l', l} singular-letter   */
function makeTerms(mode, singRole){ // singRole: null | 'S' | 'M'
  const roles = {};
  if(mode==='letters'){
    const ls = sample(LETTERS,3);
    ['S','M','P'].forEach((r,i)=>{
      roles[r] = (r===singRole) ? {kind:'l', l:ls[i].toLowerCase()} : {kind:'L', l:ls[i]};
    });
  } else {
    const ws = sample(GEN_TERMS,3);
    ['S','M','P'].forEach((r,i)=>{
      roles[r] = (r===singRole) ? {kind:'n', name:rand(NAMES)} : {kind:'g', s:ws[i]};
    });
  }
  return roles;
}
const isSing = t => t.kind==='n' || t.kind==='l';
function subjTxt(t){ return t.kind==='n'?t.name : (t.kind==='l'||t.kind==='L')?t.l : plural(t.s); }
function predTxtGeneral(t){ return (t.kind==='L')?t.l : plural(t.s); }
function predTxtSingularCtx(t){ return (t.kind==='L')?t.l : art(t.s)+' '+t.s; }

/* Standard-form sentence for proposition (type, S-term, P-term) */
function propText(type, S, P){
  if(isSing(S)){
    const pd = predTxtSingularCtx(P);
    return type==='E'||type==='O' ? `${subjTxt(S)} is not ${pd}` : `${subjTxt(S)} is ${pd}`;
  }
  const s = subjTxt(S), p = predTxtGeneral(P);
  if(type==='A') return `All ${s} are ${p}`;
  if(type==='E') return `No ${s} are ${p}`;
  if(type==='I') return `Some ${s} are ${p}`;
  return `Some ${s} are not ${p}`;
}
function premiseTerms(fig, idx, roles){
  const pos = FIG_POS[fig][idx];
  return [roles[pos[0]], roles[pos[1]]];
}

/* ---------------- difficulty ---------------- */
const DIFF = {
  1:{gain:16, loss:8,  figs:[1],        sub:false, near:0.25, label:'Novice — first figure only · +16 / −8'},
  2:{gain:14, loss:11, figs:[1,2],      sub:false, near:0.4,  label:'Junior Student — figures I–II · +14 / −11'},
  3:{gain:12, loss:14, figs:[1,2,3],    sub:true,  near:0.55, label:'Student — figures I–III, weakened moods · +12 / −14'},
  4:{gain:10, loss:17, figs:[1,2,3,4],  sub:true,  near:0.65, label:'Scholar — all four figures · +10 / −17'},
  5:{gain:8,  loss:20, figs:[1,2,3,4],  sub:true,  near:0.75, label:'Master — everything in play, tilted to the subtle · +8 / −20'}
};

function validPool(d){
  const cfg = DIFF[d], out = [];
  for(const f of cfg.figs)
    for(const m in VALID[f])
      if(cfg.sub || !SUBALTERN.has(f+m)) out.push({fig:f, mood:m});
  return out;
}
function pickValid(d){
  const pool = validPool(d);
  // full variety always; at the high levels a modest extra draw toward the
  // trickier valid forms — figures III–IV and the weakened moods
  if(d>=4 && Math.random()<0.35){
    const hard = pool.filter(x=>x.fig>=3 || SUBALTERN.has(x.fig+x.mood));
    if(hard.length) return rand(hard);
  }
  return rand(pool);
}

function pickInvalid(d){
  const cfg = DIFF[d];
  if(Math.random() < cfg.near){                 // near-miss: mutate a valid form
    for(let i=0;i<80;i++){
      const v = rand(validPool(d));
      let fig = v.fig, mood = v.mood;
      if(cfg.figs.length>1 && Math.random()<0.5){
        fig = rand(cfg.figs.filter(f=>f!==v.fig));
      } else {
        const k = Math.floor(Math.random()*3);
        const t = rand(TYPES.filter(t=>t!==mood[k]));
        mood = mood.slice(0,k)+t+mood.slice(k+1);
      }
      if(!isValidSyll(fig,mood)) return {fig, mood};
    }
  }
  for(let i=0;i<400;i++){                       // random invalid, obvious flaws at low levels
    const fig = rand(cfg.figs);
    const mood = rand(TYPES)+rand(TYPES)+rand(TYPES);
    if(isValidSyll(fig,mood)) continue;
    if(d<=2){
      const [a,b,c] = mood;
      const obvious = (isNeg(a)&&isNeg(b)) || (isPart(a)&&isPart(b)) ||
        ((isNeg(a)||isNeg(b)) && !isNeg(c)) || (!isNeg(a)&&!isNeg(b)&&isNeg(c));
      if(!obvious && Math.random()<0.7) continue;
    }
    return {fig, mood};
  }
  return {fig:1, mood:'AAO'};
}

/* Can a singular term be placed? Returns possible role or null. */
function singularOption(fig, mood){
  const opts = [];
  const uni = t => t==='A'||t==='E';
  if((fig===1||fig===2) && uni(mood[1]) && uni(mood[2])) opts.push('S');
  if(fig===3 && uni(mood[0]) && uni(mood[1])) opts.push('M');
  return opts.length ? rand(opts) : null;
}

/* ============ Exercise generators ============ */

/* Sets 1 & 2: validity of a standard-form syllogism */
function genValidityQ(d, mode){
  const valid = Math.random() < 0.5;
  const {fig, mood} = valid ? pickValid(d) : pickInvalid(d);
  let singRole = null;
  if(Math.random() < 0.3) singRole = singularOption(fig, mood);
  const roles = makeTerms(mode, singRole);
  const lines = [0,1].map(i=>{
    const [s,p] = premiseTerms(fig,i,roles);
    return propText(mood[i], s, p);
  });
  const concl = propText(mood[2], roles.S, roles.P);
  return {kind:'validity', valid, fig, mood, roles, lines, concl,
          name: moodName(fig,mood), viols: valid?[]:violations(fig,mood)};
}

/* ---- Chain of syllogisms (a polysyllogism / sorites) ----
   Each link's conclusion becomes the minor premise of the next. The whole
   chain is valid iff every link is a valid syllogism; an invalid chain has
   exactly one broken link. Purely formal — schematic letters, no diagrams.
   Short chains (2–3 links) never repeat a kind of syllogism; longer chains
   (4–5) may repeat a kind at most once (twice in all). */
const LT = ch => ({kind:'L', l:ch});
function chainExtensions(fig, minorType){   // fig 1 or 2, minor premise type fixed
  const out = [];
  for(const mj of TYPES) for(const c of TYPES)
    if(isValidSyll(fig, mj+minorType+c)) out.push({fig, majType:mj, cType:c, name:moodName(fig, mj+minorType+c)});
  return out;
}
function chainInvalidMajor(fig, minorType, cType, notType){
  // a major-premise type that makes (fig, maj+minorType+cType) INVALID, ≠ notType
  const opts = TYPES.filter(mj=> mj!==notType && !isValidSyll(fig, mj+minorType+cType));
  return opts.length ? rand(opts) : null;
}
function genChainQ(d){
  const k = d<=3 ? (Math.random()<0.5?2:3) : (Math.random()<0.5?4:5);
  const maxSame = k<=3 ? 1 : 2;
  for(let attempt=0; attempt<300; attempt++){
    const letters = sample(LETTERS, k+2);
    const used = {};                       // count of each syllogism kind (name)
    const links = [];
    // ---- first link: a full syllogism in figure 1 or 2 ----
    const fig1 = Math.random()<0.5 ? 1 : 2;
    const moods = [];
    for(const mj of TYPES) for(const mn of TYPES) for(const c of TYPES)
      if(isValidSyll(fig1, mj+mn+c)) moods.push({mj,mn,c,name:moodName(fig1, mj+mn+c)});
    const m0 = rand(moods);
    const S = LT(letters[0]), M0 = LT(letters[1]), P0 = LT(letters[2]);
    const minText = propText(m0.mn, S, M0);
    const majText = fig1===1 ? propText(m0.mj, M0, P0) : propText(m0.mj, P0, M0);
    links.push({fig:fig1, minorType:m0.mn, majType:m0.mj, cType:m0.c, name:m0.name,
                premises:[majText, minText], conclTerms:[S, P0], concl: propText(m0.c, S, P0)});
    used[m0.name] = 1;
    let curPred = P0, curType = m0.c, good = true;
    // ---- subsequent links ----
    for(let i=2; i<=k; i++){
      const N = LT(letters[i+1]);
      const figs = Math.random()<0.5 ? [1,2] : [2,1];
      let cands = [];
      figs.forEach(f=> chainExtensions(f, curType).forEach(e=>{ if((used[e.name]||0) < maxSame) cands.push(e); }));
      if(!cands.length){ good = false; break; }
      const ch = rand(cands);
      const newPrem = ch.fig===1 ? propText(ch.majType, curPred, N) : propText(ch.majType, N, curPred);
      links.push({fig:ch.fig, minorType:curType, majType:ch.majType, cType:ch.cType, name:ch.name,
                  premises:[newPrem], conclTerms:[S, N], concl: propText(ch.cType, S, N)});
      used[ch.name] = (used[ch.name]||0) + 1;
      curPred = N; curType = ch.cType;
    }
    if(!good || links.length !== k) continue;
    // ---- valid or invalid? ----
    const makeInvalid = Math.random() < 0.5;
    let badIdx = -1;
    if(makeInvalid){
      badIdx = Math.floor(Math.random()*k);
      const L = links[badIdx];
      const badMaj = chainInvalidMajor(L.fig, L.minorType, L.cType, L.majType);
      if(badMaj === null) continue;                 // rare; retry whole chain
      L.badMajType = badMaj;
      // rewrite this link's *new* premise (the major) to the invalidating type,
      // keeping its stated conclusion — so the one step no longer follows
      if(badIdx === 0){
        const Sr = links[0].conclTerms[0], Pr = links[0].conclTerms[1], Mr = LT(letters[1]);
        L.premises[0] = L.fig===1 ? propText(badMaj, Mr, Pr) : propText(badMaj, Pr, Mr);
      } else {
        const prevPred = links[badIdx-1].conclTerms[1], N = L.conclTerms[1];
        L.premises[0] = L.fig===1 ? propText(badMaj, prevPred, N) : propText(badMaj, N, prevPred);
      }
      L.valid = false;
    }
    // ---- render ----
    let html = '';
    links.forEach(L=>{
      L.premises.forEach(p=> html += `<div class="chain-line">${p}.</div>`);
      html += `<div class="chain-line concl"><span class="therefore">∴</span> ${L.concl}.</div>`;
    });
    return {kind:'chain', valid: !makeInvalid, k, badIdx, html, links};
  }
  // fallback: a two-link Barbara chain (valid)
  const [a,b,c2,e] = sample(LETTERS,4);
  const html = `<div class="chain-line">All ${b} are ${c2}.</div><div class="chain-line">All ${a} are ${b}.</div>`
    + `<div class="chain-line concl"><span class="therefore">∴</span> All ${a} are ${c2}.</div>`
    + `<div class="chain-line">All ${c2} are ${e}.</div>`
    + `<div class="chain-line concl"><span class="therefore">∴</span> All ${a} are ${e}.</div>`;
  return {kind:'chain', valid:true, k:2, badIdx:-1, html};
}

/* Set 3: state the conclusion. General terms only. */
const REV_FIG = {'01':1,'11':2,'00':3,'10':4}; // key: majorMpos+minorMpos (0=subj,1=pred)
function mPosIdx(posStr){ return posStr.indexOf('M'); } // 0 subj, 1 pred

function acceptedConclusions(fig, t1, t2, roles, mode){
  const out = [];
  for(const c of TYPES){                        // forward: subject = S-role
    if(isValidSyll(fig, t1+t2+c))
      out.push({c, S:roles.S, P:roles.P, name:moodName(fig,t1+t2+c),
                text:propText(c, roles.S, roles.P)});
  }
  // reversed conclusion: subject = P-role term; premises swap major/minor
  const majM = mPosIdx(FIG_POS[fig][1]);        // old minor becomes major
  const minM = mPosIdx(FIG_POS[fig][0]);        // old major becomes minor
  const rfig = REV_FIG[String(majM)+String(minM)];
  for(const c of TYPES){
    if(isValidSyll(rfig, t2+t1+c))
      out.push({c, S:roles.P, P:roles.S, name:moodName(rfig,t2+t1+c),
                text:propText(c, roles.P, roles.S)});
  }
  return out;
}
function genConclusionQ(d, mode){
  const cfg = DIFF[d];
  const wantNone = d>=2 && Math.random() < 0.25;
  for(let i=0;i<600;i++){
    let fig, t1, t2;
    if(wantNone){
      fig = rand(cfg.figs); t1 = rand(TYPES); t2 = rand(TYPES);
    } else {
      const v = pickValid(d); fig = v.fig; t1 = v.mood[0]; t2 = v.mood[1];
    }
    const roles = makeTerms(mode, null);
    const acc = acceptedConclusions(fig, t1, t2, roles, mode);
    if(wantNone === (acc.length===0)){
      const lines = [0,1].map(j=>{
        const [s,p] = premiseTerms(fig,j,roles);
        return propText(j===0?t1:t2, s, p);
      });
      return {kind:'conclusion', fig, t1, t2, roles, lines, accepted:acc, none:acc.length===0};
    }
  }
  // fallback: Barbara
  const roles = makeTerms(mode, null);
  const acc = acceptedConclusions(1,'A','A',roles,mode);
  return {kind:'conclusion', fig:1, t1:'A', t2:'A', roles,
          lines:[propText('A',roles.M,roles.P), propText('A',roles.S,roles.M)],
          accepted:acc, none:false};
}

/* answer parsing for set 3 */
function normTerm(t){
  let s = t.toLowerCase().trim().replace(/[.!?,;:]+$/,'').replace(/\s+/g,' ');
  s = s.replace(/^(a|an|the)\s+/,'');
  if(PLURAL_EX_REV[s]) s = PLURAL_EX_REV[s];   // irregular multi-word plurals
  if(s.length>2 && s.endsWith('s')) s = s.slice(0,-1);
  return s;
}
function parseAnswer(input){
  let s = input.toLowerCase().trim().replace(/[.!?]+$/,'').replace(/\s+/g,' ');
  s = s.replace(/^(therefore|so|thus|hence|ergo|∴)[,:]?\s+/,'');
  if(/^(none|nothing|no conclusion( follows)?|nothing follows|no valid conclusion|invalid|does not follow|nothing)$/.test(s))
    return {none:true};
  let m;
  if((m = s.match(/^(?:all|every|each|any)\s+(.+?)\s+(?:are|is)\s+(.+)$/)))
    return {c:'A', s:m[1], p:m[2]};
  if((m = s.match(/^some\s+(.+?)\s+(?:are|is)\s+not\s+(.+)$/)))
    return {c:'O', s:m[1], p:m[2]};
  if((m = s.match(/^some\s+(.+?)\s+(?:aren't|isn't)\s+(.+)$/)))
    return {c:'O', s:m[1], p:m[2]};
  if((m = s.match(/^some\s+(.+?)\s+(?:are|is)\s+(.+)$/)))
    return {c:'I', s:m[1], p:m[2]};
  if((m = s.match(/^no\s+(.+?)\s+(?:are|is)\s+(.+)$/)))
    return {c:'E', s:m[1], p:m[2]};
  return null;
}
function termKey(t){
  if(t.kind==='L'||t.kind==='l') return t.l.toLowerCase();
  if(t.kind==='n') return normTerm(t.name);
  return normTerm(t.s);
}
function checkConclusionAnswer(q, input){
  const parsed = parseAnswer(input);
  if(!parsed) return {parsed:false};
  if(parsed.none) return {parsed:true, correct:q.none};
  if(q.none) return {parsed:true, correct:false};
  const su = normTerm(parsed.s), pu = normTerm(parsed.p);
  const hit = q.accepted.find(a => a.c===parsed.c && termKey(a.S)===su && termKey(a.P)===pu);
  return {parsed:true, correct:!!hit, hit};
}

/* Set 4: ordinary-English arguments */
const aan = t => art(t.s)+' '+t.s;
const TPL = {
  A: [
    (S,P)=>`Every ${S.s} is ${aan(P)}.`,
    (S,P)=>`${cap(plural(S.s))} are always ${plural(P.s)}.`,
    (S,P)=>`Whatever is ${aan(S)} is ${aan(P)}.`,
    (S,P)=>`If something is ${aan(S)}, then it is ${aan(P)}.`,
    (S,P)=>`Any ${S.s} is ${aan(P)}.`,
    (S,P)=>`${cap(plural(S.s))} are, without exception, ${plural(P.s)}.`
  ],
  Ahard: [ (S,P)=>`Only ${plural(P.s)} are ${plural(S.s)}.` ],
  E: [
    (S,P)=>`${cap(plural(S.s))} are never ${plural(P.s)}.`,
    (S,P)=>`Not a single ${S.s} is ${aan(P)}.`,
    (S,P)=>`Nothing that is ${aan(S)} is ${aan(P)}.`,
    (S,P)=>`There is no ${S.s} that is ${aan(P)}.`
  ],
  Ehard: [ (S,P)=>`${cap(plural(P.s))} are never ${plural(S.s)}.` ],
  I: [
    (S,P)=>`There are ${plural(S.s)} that are ${plural(P.s)}.`,
    (S,P)=>`At least some ${plural(S.s)} are ${plural(P.s)}.`,
    (S,P)=>`Certain ${plural(S.s)} are ${plural(P.s)}.`,
    (S,P)=>`A few ${plural(S.s)} are ${plural(P.s)}.`
  ],
  Ihard: [ (S,P)=>`Some ${plural(P.s)} are ${plural(S.s)}.` ],
  O: [
    (S,P)=>`Not all ${plural(S.s)} are ${plural(P.s)}.`,
    (S,P)=>`Some ${plural(S.s)} fail to be ${plural(P.s)}.`,
    (S,P)=>`There are ${plural(S.s)} that are not ${plural(P.s)}.`,
    (S,P)=>`Not every ${S.s} is ${aan(P)}.`
  ],
  singA: [
    (S,P)=>`${S.name} is ${aan(P)}.`,
    (S,P)=>`${S.name} is certainly ${aan(P)}.`,
    (S,P)=>`Clearly, ${S.name} is ${aan(P)}.`
  ],
  singE: [
    (S,P)=>`${S.name} is not ${aan(P)}.`,
    (S,P)=>`${S.name} is no ${P.s}.`
  ]
};
function paraphrase(type, S, P, d){
  if(isSing(S)){
    return rand(isNeg(type) ? TPL.singE : TPL.singA)(S,P);
  }
  let pool = TPL[type].slice();
  if(d>=4 && TPL[type+'hard']) pool = pool.concat(TPL[type+'hard']);
  return rand(pool)(S,P);
}
function decap(s){
  const first = s.split(/\s/)[0].replace(/[^A-Za-z]/g,'');
  if(NAMES.includes(first)) return s;
  return s.charAt(0).toLowerCase()+s.slice(1);
}
const stripDot = s => s.replace(/\.$/,'');
const FRAMES_EASY = [
  (p1,p2,c)=>`${p1} ${p2} Therefore, ${decap(c)}`,
  (p1,p2,c)=>`${p2} And ${decap(p1)} So ${decap(c)}`,
  (p1,p2,c)=>`Since ${decap(stripDot(p1))}, and ${decap(stripDot(p2))}, it follows that ${decap(c)}`
];
const FRAMES_HARD = [
  (p1,p2,c)=>`${stripDot(c)}, since ${decap(stripDot(p1))} and ${decap(stripDot(p2))}.`,
  (p1,p2,c)=>`${c} After all, ${decap(stripDot(p1))}, and ${decap(stripDot(p2))}.`
];
function genOrdinaryQ(d){
  const base = genValidityQ(d, 'english');
  const {fig, mood, roles} = base;
  const prem = [0,1].map(i=>{
    const [s,p] = premiseTerms(fig,i,roles);
    return paraphrase(mood[i], s, p, d);
  });
  const conclStd = propText(mood[2], roles.S, roles.P)+'.';
  let concl;
  if(isSing(roles.S)) concl = conclStd;
  else {
    // paraphrase the conclusion too, but gently: half the time keep standard form
    concl = Math.random()<0.5 ? conclStd : paraphrase(mood[2], roles.S, roles.P, d);
  }
  const frames = d>=3 ? FRAMES_EASY.concat(FRAMES_HARD) : FRAMES_EASY;
  const prose = rand(frames)(prem[0], prem[1], concl);
  return Object.assign(base, {kind:'ordinary', prose,
    standard:{lines:base.lines, concl:base.concl}});
}

/* ================================================================
   VENN DIAGRAMS
   Shading declares a region empty; × declares an occupant;
   ⊗ declares an occupant whose existence comes from an affirmative
   universal premise (traditional existential import), not from a
   particular premise. Student states: none / shade / x / imp.
   ================================================================ */
const VENN_KEY = 'Shading: the region is empty. ×: the region is marked (for I, something is here). ⊗: something is here because an affirmative universal premise asserts that its subject exists, not because of a particular premise.';
const VENN_KEY1 = 'Shading: the region is empty. ×: the region is marked (for I, something is here). ⊗: something is here because a universal affirmative proposition asserts that its subject exists, not because of a particular proposition.';
function vennKeyHtml(one){ return `<div class="venn-key">${one ? VENN_KEY1 : VENN_KEY}</div>`; }
/* Which premise supplies the existence that a ⊗ on term T marks: the A
   premise whose subject is T, or -1 (Camestros, Camenos), where T is the
   subject only of a negative premise. */
function importPremise(fig, t1, t2, T){
  for(const j of [0,1]) if((j?t2:t1)==='A' && FIG_POS[fig][j][0]===T) return j;
  return -1;
}
/* Sentences that say where the ⊗ on term T comes from. */
function importExplain(fig, t1, t2, T, roles){
  const name = termLabel(roles[T]);
  const j = importPremise(fig, t1, t2, T);
  if(j>=0){
    const tp = premiseTerms(fig, j, roles);
    return `The affirmative premise “${propText('A', tp[0], tp[1])}” asserts that something falls under “${name},” and the ⊗ marks that existence.`;
  }
  return `No premise asserts that something falls under “${name},” since it appears only in a negative premise. The diagram writes the particular negative conclusion with an ×, so it must suppose such a thing, and the ⊗ marks that supposition. On the traditional reading the mood is valid without it, because a particular negative asserts no existence and is true even if nothing falls under “${name}.”`;
}
const V2 = {
  circles:{A:{x:170,y:150,r:90}, B:{x:270,y:150,r:90}}, W:440, H:290,
  cent:{A:[138,150], AB:[220,150], B:[302,150], O:[220,266]},
  lab:{A:[110,30], B:[330,30]}
};
const V3 = {
  circles:{S:{x:155,y:138,r:95}, P:{x:265,y:138,r:95}, M:{x:210,y:233,r:95}}, W:420, H:358,
  cent:{S:[118,113], P:[302,113], M:[210,276], SP:[210,104], SM:[156,198], PM:[264,198], SPM:[210,168]},
  lab:{S:[92,24], P:[328,24], M:[210,352]}
};
const REGIONS3 = ['S','P','M','SP','SM','PM','SPM'];
const inRg = (reg,c) => reg.includes(c);
function zone3(X, Y, kind){ // 'int' = X∩Y, 'diff' = X∖Y
  return REGIONS3.filter(r => kind==='int' ? (inRg(r,X)&&inRg(r,Y)) : (inRg(r,X)&&!inRg(r,Y)));
}
/* Diagram the two premises of a syllogism onto the 3-circle Venn. */
function diagram3(fig, t1, t2){
  const shaded = new Set(), xs = [];
  const prems = [0,1].map(i=>({t: i?t2:t1, X:FIG_POS[fig][i][0], Y:FIG_POS[fig][i][1]}));
  for(const p of prems){
    if(p.t==='A') zone3(p.X,p.Y,'diff').forEach(r=>shaded.add(r));
    if(p.t==='E') zone3(p.X,p.Y,'int').forEach(r=>shaded.add(r));
  }
  for(const p of prems){
    if(p.t==='I'||p.t==='O'){
      const cand = zone3(p.X,p.Y, p.t==='I'?'int':'diff').filter(r=>!shaded.has(r));
      /* one open cell → definite ×; several open cells → ambiguous (×? in each) */
      if(cand.length) xs.push({regions:cand, kind:cand.length===1?'def':'ambig'});
    }
  }
  return {shaded, xs, importTerm:null};
}
function conclSatisfiedFor(diag, tc, subj, pred){
  const {shaded, xs} = diag;
  if(tc==='A') return zone3(subj,pred,'diff').every(r=>shaded.has(r));
  if(tc==='E') return zone3(subj,pred,'int').every(r=>shaded.has(r));
  const need = tc==='I' ? (r=>inRg(r,subj)&&inRg(r,pred)) : (r=>inRg(r,subj)&&!inRg(r,pred));
  return xs.some(x=>x.regions.every(need));
}
/* try adding an existential-import ⊗ so that the conclusion appears */
function tryImport(diag, tc, subj, pred){
  for(const T of ['M','S','P']){
    const un = REGIONS3.filter(r=>inRg(r,T) && !diag.shaded.has(r));
    if(un.length>=1 && un.length<=2){
      diag.xs.push({regions:un, kind:'import', term:T});
      if(conclSatisfiedFor(diag, tc, subj, pred)){ diag.importTerm = T; return true; }
      diag.xs.pop();
    }
  }
  return false;
}
function diagramSyllogism(fig, mood){
  const diag = diagram3(fig, mood[0], mood[1]);
  diag.satisfied = conclSatisfiedFor(diag,mood[2],'S','P');
  if(!diag.satisfied && isValidSyll(fig,mood))
    diag.satisfied = tryImport(diag, mood[2], 'S', 'P');
  return diag;
}
/* SVG rendering */
let vennUid = 0;
function svgVenn(layout, labels, shaded, xs, opts){
  opts = opts || {};
  const id = 'vn'+(++vennUid)+'_';
  const cs = layout.circles, keys = Object.keys(cs);
  const circ = (k,fill)=>`<circle cx="${cs[k].x}" cy="${cs[k].y}" r="${cs[k].r}" fill="${fill}"/>`;
  let defs = `<pattern id="${id}h" patternUnits="userSpaceOnUse" width="8" height="8" patternTransform="rotate(45)">`+
    `<line x1="1" y1="0" x2="1" y2="8" stroke="var(--venn-shade)" stroke-width="2.6" opacity="0.85"/></pattern>`;
  defs += keys.map(k=>`<clipPath id="${id}c${k}"><circle cx="${cs[k].x}" cy="${cs[k].y}" r="${cs[k].r}"/></clipPath>`).join('');
  let fills = '';
  Array.from(shaded).forEach((reg,i)=>{
    const ins = keys.filter(k=>reg.includes(k)), outs = keys.filter(k=>!reg.includes(k));
    let core;
    if(ins.length===0){ // region outside every circle
      core = `<rect width="${layout.W}" height="${layout.H}" fill="white"/>`;
    } else {
      core = circ(ins[ins.length-1], 'white');
      for(let j=ins.length-2; j>=0; j--) core = `<g clip-path="url(#${id}c${ins[j]})">${core}</g>`;
    }
    defs += `<mask id="${id}m${i}"><rect width="${layout.W}" height="${layout.H}" fill="black"/>${core}${outs.map(k=>circ(k,'black')).join('')}</mask>`;
    fills += `<rect width="${layout.W}" height="${layout.H}" fill="url(#${id}h)" mask="url(#${id}m${i})"/>`;
  });
  const strokes = keys.map(k=>`<circle cx="${cs[k].x}" cy="${cs[k].y}" r="${cs[k].r}" fill="none" stroke="var(--venn-line)" stroke-width="2"/>`).join('');
  /* opts.bigLabels (the exercise page, 13 Dec 2026): the term labels are set at 26 units, broken at the spaces into
     lines of at most 15 letters, and the drawing grows above (and, for the lower circle, below) to hold the extra
     lines; so a label stays at 18px or more wherever the drawing is 320px wide or wider. The circles, the regions and
     the marks keep their places; only the viewBox grows. */
  let vbY = 0, vbH = layout.H;
  const labEls = keys.map(k=>{
    const p = layout.lab[k];
    const txt = String(labels[k]);
    if(opts.bigLabels){
      const FS = 26, LH = 30, MAX = 15;
      const lines = [];
      txt.split(' ').forEach(w=>{
        const last = lines.length ? lines[lines.length-1] : null;
        if(last!==null && (last+' '+w).length<=MAX) lines[lines.length-1] = last+' '+w; else lines.push(w);
      });
      const widest = Math.max.apply(null, lines.map(l=>l.length));
      const half = widest*0.5*FS/2 + 4;
      const x = Math.round(Math.min(Math.max(p[0], half), layout.W-half));
      const below = p[1] > layout.H/2;
      const y0 = below ? p[1]+4 : p[1]-(lines.length-1)*LH;
      if(!below) vbY = Math.min(vbY, y0-FS);
      else vbH = Math.max(vbH, y0+(lines.length-1)*LH+FS*0.35);
      return `<text class="venn-lab" x="${x}" y="${y0}" font-size="${FS}" font-style="italic" text-anchor="middle" fill="var(--ink-soft)" font-family="inherit">`
        + lines.map((l,i)=>`<tspan x="${x}"${i ? ` dy="${LH}"` : ''}>${l}</tspan>`).join('') + `</text>`;
    }
    const fs = txt.length>18 ? 12 : txt.length>13 ? 14 : 16;
    return `<text x="${p[0]}" y="${p[1]}" font-size="${fs}" font-style="italic" text-anchor="middle" fill="var(--ink-soft)" font-family="inherit">${txt}</text>`;
  }).join('');
  vbH = Math.ceil(vbH - vbY); vbY = Math.floor(vbY);
  /* Existence marks: one definite cell → × (or ⊗ for import).
     Several open cells for the same “some” → ×? (or ⊗?) in the centre of
     each candidate cell, so the mark never sits on a circle’s edge. */
  const xEls = (xs||[]).map(x=>{
    const regs = (x.regions||[]).filter(r=>layout.cent[r]);
    if(!regs.length) return '';
    const ambig = regs.length>1 || x.kind==='ambig' || x.kind==='border';
    const isImp = x.kind==='import';
    const base = isImp ? '⊗' : '×';
    const fs = ambig ? (isImp?17:19) : (isImp?24:28);
    const dy = ambig ? 6 : 9;
    return regs.map(r=>{
      const px = layout.cent[r][0], py = layout.cent[r][1];
      if(ambig){
        return `<text x="${px}" y="${py+dy}" text-anchor="middle" fill="var(--venn-mark)" font-weight="bold" font-family="inherit">`+
          `<tspan font-size="${fs}">${base}</tspan>`+
          `<tspan font-size="${Math.round(fs*0.72)}" dx="1" dy="${-Math.round(fs*0.28)}">?</tspan></text>`;
      }
      return `<text x="${px}" y="${py+dy}" font-size="${fs}" text-anchor="middle" fill="var(--venn-mark)" font-weight="bold" font-family="inherit">${base}</text>`;
    }).join('');
  }).join('');
  return `<svg viewBox="0 ${vbY} ${layout.W} ${vbH}" class="venn ${opts.cls||''}" xmlns="http://www.w3.org/2000/svg"><defs>${defs}</defs>${fills}${strokes}${labEls}${xEls}</svg>`;
}
function termLabel(t){
  if(t.kind==='g') return plural(t.s);
  if(t.kind==='n') return t.name;
  return t.l;
}

/* ---- Set V: diagram a proposition (2 circles, interactive) ---- */
function genVennQ(d, mode){
  const type = rand(TYPES);
  let S, P;
  if(mode==='letters'){
    const ls = sample(LETTERS,2);
    S = {kind:'L', l:ls[0]}; P = {kind:'L', l:ls[1]};
  } else {
    const ws = sample(GEN_TERMS,2);
    S = {kind:'g', s:ws[0]}; P = {kind:'g', s:ws[1]};
  }
  let sentence = propText(type,S,P);
  if(mode==='english' && d>=3 && Math.random()<0.55) sentence = stripDot(paraphrase(type,S,P,d));
  else if(mode==='letters' && d>=4 && type==='A' && Math.random()<0.4) sentence = `Only ${P.l} are ${S.l}`;
  const swap = Math.random()<0.5;
  const left = swap?P:S, right = swap?S:P;
  const sLune = swap?'B':'A';               // region "S outside P"
  const correct = {A:'none', AB:'none', B:'none'};
  if(type==='A') correct[sLune]='shade';
  if(type==='E') correct.AB='shade';
  if(type==='I') correct.AB='x';
  if(type==='O') correct[sLune]='x';
  /* “All S are P” also asserts that some S exists; a ⊗ in the open cell of S
     (the overlap) is accepted but not required. */
  const optImp = type==='A' ? 'AB' : null;
  return {kind:'venn', type, S, P, left, right, sLune, sentence, correct, optImp};
}
function vennStateToMarks(state){
  const shaded = new Set(), xs = [];
  for(const r of ['A','AB','B']){
    if(state[r]==='shade') shaded.add(r);
    if(state[r]==='x') xs.push({regions:[r], kind:'def'});
    if(state[r]==='imp') xs.push({regions:[r], kind:'import'});
  }
  return {shaded, xs};
}
function checkVenn(q, user){
  return ['A','AB','B'].every(r=>user[r]===q.correct[r] || (r===q.optImp && user[r]==='imp'));
}
function vennMistake(q, user){
  const regs=['A','AB','B'], mirror={A:'B',AB:'AB',B:'A'};
  for(const r of regs){
    if(q.correct[r]==='x' && user[r]==='imp')
      return q.type==='O'
        ? 'The region is right, but the mark should be an ×, not a ⊗. For “Some S are not P” the × is only the diagram’s way of marking this region; the O proposition asserts no existence. The ⊗ is kept for the existence that a universal affirmative asserts of its subject.'
        : 'The region is right, but the mark should be an ×, not a ⊗. “Some S are P” itself asserts that something exists in this region, and that is shown by the ×. The ⊗ is kept for the existence that a universal affirmative asserts of its subject.';
    if(q.correct[r]!=='none' && user[r]!=='none' && user[r]!==q.correct[r])
      return q.correct[r]==='shade'
        ? (q.type==='A'
          ? 'The region is right but the mark is wrong. The diagram shows a universal by what it denies, so the region it empties is shaded. “All S are P” does also assert that some S exists, and that existence may be shown by a ⊗ in the part of S that is left open (the overlap), but the part of S outside P must be shaded.'
          : 'The region is right but the mark is wrong. The diagram shows a universal by what it denies, so the region it empties is shaded. A negative proposition asserts no existence, so “No S are P” makes no × and no ⊗.')
        : (q.type==='O'
          ? 'The region is right but the mark is wrong. A particular is drawn with an ×; for “Some S are not P” the × is only the diagram’s way of marking this region, since the O proposition asserts no existence. Shading would declare the region empty, the very opposite of what the diagram should show. Shading here usually comes from treating every proposition as a claim about a whole region.'
          : 'The region is right but the mark is wrong. “Some S are P” asserts that something <em>exists</em>, and that is shown by the ×. Shading would declare the region empty, the very opposite of what is said. Shading here usually comes from treating every proposition as a claim about a whole region.');
  }
  const impAt = regs.filter(r=>user[r]==='imp' && r!==q.optImp);
  if(impAt.length){
    if(q.type==='E') return 'A negative proposition asserts no existence, so the diagram of “No S are P” has no ⊗. The overlap is shaded, and nothing more is drawn.';
    if(q.type==='A') return 'The ⊗ is in the wrong region. “All S are P” asserts that some S exists, and since every S is P, that S can only be in the overlap. The ⊗ may go there (it is not required), and the part of S outside P is shaded.';
    if(q.type==='O') return 'A particular proposition is drawn with an ×, not a ⊗. For “Some S are not P” the × is only the diagram’s way of marking the region; the O proposition asserts no existence. The ⊗ is kept for the existence that a universal affirmative asserts of its subject.';
    return 'An I proposition shows its existence with an ×, because the proposition itself says that something is there. The ⊗ is kept for the existence that a universal affirmative asserts of its subject.';
  }
  if(regs.some(r=>user[r]!=='none') && regs.every(r=>user[r]===q.correct[mirror[r]]))
    return 'This diagram shows the converse, in which subject and predicate have changed places. “All S are P” empties the part of S <em>outside</em> P (not the part of P outside S), and “Some S are not P” marks S outside P. A and O propositions do not convert simply, so the direction matters; this is the most common slip.';
  const uMarks = regs.filter(r=>user[r]!=='none' && !(r===q.optImp && user[r]==='imp')).length;
  const cMarks = regs.filter(r=>q.correct[r]!=='none').length;
  if(uMarks>cMarks)
    return 'There are too many marks. Each categorical proposition makes exactly one claim about a region, and so has one shaded region or one × (a universal affirmative may also show the existence of its subject with a ⊗). Students often add what they take to be implied (e.g. shading elsewhere after an ×), but the diagram should show only what the proposition itself asserts.';
  if(q.type==='I' && user.AB==='none')
    return 'The × for “Some S are P” belongs in the <em>overlap</em>, since the proposition asserts a common member. It is tempting to mark the subject’s own crescent because the sentence begins with S, but the claim concerns what S and P share.';
  if(q.type==='O' && user.AB!=='none')
    return '“Some S are not P” places its × in S <em>outside</em> P. Students often mark the overlap because both terms are mentioned, but the proposition places some S outside P, not inside it.';
  return 'The first question is whether the proposition <em>empties</em> a region (shading it) or <em>populates</em> one (placing an ×). The second is which region it concerns: the subject’s crescent, or the overlap.';
}

/* ---- Sets V (phase 2) & VI: diagramming premise pairs and whole syllogisms ---- */
function diagToState(diag){
  const st = {}; REGIONS3.forEach(r=>st[r]='none');
  diag.shaded.forEach(r=>st[r]='shade');
  diag.xs.forEach(x=>{ st[x.regions[0]] = x.kind==='import' ? 'imp' : 'x'; });
  return st;
}
/* two premises together (set V after 50 points) — always determinate (no ambiguous ×?) */
function genVenn2Q(d, mode){
  const cfg = DIFF[d];
  for(let i=0;i<500;i++){
    const fig = rand(cfg.figs), t1 = rand(TYPES), t2 = rand(TYPES);
    if(isPart(t1) && isPart(t2)) continue;
    const diag = diagram3(fig, t1, t2);
    if(diag.xs.some(x=>x.regions.length>1 || x.kind==='ambig' || x.kind==='border')) continue;
    const roles = makeTerms(mode, null);
    const lines = [0,1].map(j=>{const tp=premiseTerms(fig,j,roles); return propText(j?t2:t1, tp[0], tp[1]);});
    return {kind:'venn3', sub:'pair', fig, t1, t2, roles, lines, diag, expect:diagToState(diag)};
  }
  const roles = makeTerms(mode, null), diag = diagram3(1,'A','A');
  return {kind:'venn3', sub:'pair', fig:1, t1:'A', t2:'A', roles, diag, expect:diagToState(diag),
    lines:[propText('A',roles.M,roles.P), propText('A',roles.S,roles.M)]};
}
/* a whole valid syllogism (set VIII) — premises plus, where needed, the import ⊗ */
function genVennSyllQ(d, mode){
  const v = pickValid(d);
  const diag = diagramSyllogism(v.fig, v.mood);
  const roles = makeTerms(mode, null);
  const lines = [0,1].map(j=>{const tp=premiseTerms(v.fig,j,roles); return propText(v.mood[j], tp[0], tp[1]);});
  return {kind:'venn3', sub:'syll', fig:v.fig, mood:v.mood, name:moodName(v.fig,v.mood),
    roles, lines, concl:propText(v.mood[2], roles.S, roles.P), diag, expect:diagToState(diag)};
}
function checkVenn3(q, user){ return REGIONS3.every(r=>user[r]===q.expect[r]); }
function vennMistake3(q, user){
  const imp = q.diag.xs.find(x=>x.kind==='import');
  const impName = imp ? termLabel(q.roles[imp.term]) : '';
  const impSrc = imp ? importPremise(q.fig, q.mood ? q.mood[0] : q.t1, q.mood ? q.mood[1] : q.t2, imp.term) : -1;
  const partO = [q.mood ? q.mood[0] : q.t1, q.mood ? q.mood[1] : q.t2].includes('O');
  for(const r of REGIONS3){
    if(q.expect[r]==='x' && user[r]==='imp')
      return partO
        ? 'The cell is right, but the mark should be an ×, not a ⊗. The particular premise is drawn with an ×; for an O premise the × is only the diagram’s way of marking the cell, since the O premise asserts no existence. The ⊗ is kept for existence that comes from an affirmative universal premise.'
        : 'The cell is right, but the mark should be an ×, not a ⊗. The particular premise itself says that something is here, and that is shown by an ×. The ⊗ is kept for existence that comes from an affirmative universal premise.';
    if((q.expect[r]==='shade' || q.expect[r]==='x') && user[r]!=='none' && user[r]!==q.expect[r])
      return q.expect[r]==='shade'
        ? 'The region is right but the mark is wrong: a universal proposition <em>empties</em> its region, and so the region is shaded. What an affirmative universal asserts about existence is drawn with a ⊗, and only where the conclusion needs it.'
        : (partO
          ? 'The region is right but the mark is wrong: a particular premise calls for an ×, which for an O premise only marks the region and asserts no existence. Shading would declare that very region empty, the opposite of what the diagram should show.'
          : 'The region is right but the mark is wrong: “some” asserts existence, and so calls for an ×. Shading would declare that very region empty, the opposite of what is said.');
  }
  const strayImp = REGIONS3.filter(r=>user[r]==='imp' && q.expect[r]!=='imp');
  if(strayImp.length && !imp)
    return 'This syllogism needs no ⊗. Once the premises are drawn, the conclusion is already in the diagram, so nothing more about existence has to be shown.';
  if(imp && user[imp.regions[0]]==='x')
    return impSrc>=0
      ? `The cell is right, but the mark should be a ⊗, not an ×. No particular premise says that something is here. The existence comes from the affirmative premise “${q.lines[impSrc]},” which asserts that something falls under “${impName}”; the ⊗ marks existence of that kind.`
      : `The cell is right, but the mark should be a ⊗, not an ×. No premise says that something is here. The diagram writes the conclusion with an ×, and so must suppose that something falls under “${impName}”; the ⊗ marks that supposition.`;
  if(imp && user[imp.regions[0]]!=='imp')
    return impSrc>=0
      ? `${(q.mood || '')[2]==='O' ? 'The drawing requires an existence that the premises, as drawn, do not yet show, because the conclusion is drawn as an ×.' : 'The conclusion asserts an existence that the premises, as drawn, do not yet show.'} The affirmative premise “${q.lines[impSrc]}” asserts that something falls under “${impName},” so a ⊗ goes in the only unshaded region of “${impName}.” Missing this is the commonest slip here. On the modern reading, which gives no universal proposition existential import, these moods (the five weakened ones and Darapti, Felapton, Bramantip, and Fesapo) fail for exactly this reason.`
      : `The conclusion is drawn as an ×, so the diagram must suppose that something falls under “${impName},” and a ⊗ goes in the only unshaded region of “${impName}.” No premise asserts this, since “${impName}” appears only in a negative premise. On the traditional reading the mood is valid anyway, because a particular negative asserts no existence and is true even if nothing falls under “${impName}”; the ⊗ only lets the diagram show the conclusion.`;
  if(strayImp.length)
    return `The ⊗ is in the wrong cell. It belongs in the only region of “${impName}” that the shading leaves open, and nowhere else.`;
  const expX = REGIONS3.filter(r=>q.expect[r]==='x'), usrX = REGIONS3.filter(r=>user[r]==='x');
  if(expX.length && usrX.join()!==expX.join())
    return 'The placing of the × matters. The universal premises are shaded first, and the shading then decides which cell of the “some”-zone can still hold the ×. An × in a shaded cell asserts what was declared empty; an × on the wrong side of a circle asserts a membership never claimed.';
  const expS = REGIONS3.filter(r=>q.expect[r]==='shade').length, usrS = REGIONS3.filter(r=>user[r]==='shade').length;
  if(usrS>expS)
    return 'There is too much shading. Only what the universal premises declare empty should be shaded, which is a lens of two cells for each. Students often shade the conclusion as well, but its content should appear of itself once the premises are pictured.';
  if(usrS<expS)
    return 'Each universal premise empties a full lens of <em>two</em> cells, one inside the third circle and one outside it. Half-shading usually comes from forgetting that the zone continues into the third circle.';
  return 'We diagram the universal premises first, because once we shade what they declare empty, each × has only one possible cell.';
}

/* ================================================================
   SET VII — THE MATTER AND THE FORM
   A self-contained ontology of classical (Euclidean) mathematics.
   Each term's extension is a set of representative atoms; the truth
   of any A/E/I/O proposition is computed by set inclusion, so all
   truths are decided inside the program. Definitions follow Euclid:
   a number is a multitude ≥ 2 (the unit is not a number, so square
   numbers are composite); an isosceles triangle has two sides alone
   equal, so no equilateral triangle is isosceles (Elements I, def. 20);
   a point, having no parts, is no magnitude; figures, lines and the
   like are magnitudes; no number is a magnitude (discrete vs continuous).
   ================================================================ */
const KB_ATOMS = (function(){
  const atoms = [];
  for(let n=2;n<=50;n++) atoms.push({id:'n'+n, name:'the number '+n, num:n});
  const g = (id,name,tags)=>({id, name, tags});
  atoms.push(
    g('teq','the equilateral triangle',            ['mag','fig','tri','equi']),
    g('tia','the acute isosceles triangle',        ['mag','fig','tri','iso']),
    g('tir','the isosceles right triangle',        ['mag','fig','tri','iso','right']),
    g('tio','the obtuse isosceles triangle',       ['mag','fig','tri','iso']),
    g('tsa','the acute scalene triangle',          ['mag','fig','tri','sca']),
    g('tsr','the scalene right triangle',          ['mag','fig','tri','sca','right']),
    g('tso','the obtuse scalene triangle',         ['mag','fig','tri','sca']),
    g('qsq','the square',                          ['mag','fig','quad','sq']),
    g('qob','the oblong',                          ['mag','fig','quad']),
    g('cir','the circle',                          ['mag','fig','circ']),
    g('lin','the straight line',                   ['mag','line']),
    g('pt','the point',                            ['pt'])
  );
  return atoms;
})();
const isPrimeN = n => { for(let k=2;k*k<=n;k++) if(n%k===0) return false; return n>1; };
const MATH_TERMS = {
  'number':               a=>a.num!==undefined,
  'prime number':         a=>a.num!==undefined && isPrimeN(a.num),
  'composite number':     a=>a.num!==undefined && !isPrimeN(a.num),
  'even number':          a=>a.num!==undefined && a.num%2===0,
  'odd number':           a=>a.num!==undefined && a.num%2===1,
  'square number':        a=>a.num!==undefined && Number.isInteger(Math.sqrt(a.num)),
  'magnitude':            a=>!!a.tags && a.tags.indexOf('mag')>=0,
  'figure':               a=>!!a.tags && a.tags.indexOf('fig')>=0,
  'triangle':             a=>!!a.tags && a.tags.indexOf('tri')>=0,
  'quadrilateral':        a=>!!a.tags && a.tags.indexOf('quad')>=0,
  'square':               a=>!!a.tags && a.tags.indexOf('sq')>=0,
  'circle':               a=>!!a.tags && a.tags.indexOf('circ')>=0,
  'equilateral triangle': a=>!!a.tags && a.tags.indexOf('equi')>=0,
  'isosceles triangle':   a=>!!a.tags && a.tags.indexOf('iso')>=0,
  'scalene triangle':     a=>!!a.tags && a.tags.indexOf('sca')>=0,
  'right triangle':       a=>!!a.tags && a.tags.indexOf('right')>=0,
  'straight line':        a=>!!a.tags && a.tags.indexOf('line')>=0,
  'point':                a=>!!a.tags && a.tags.indexOf('pt')>=0
};
const MATH_KEYS = Object.keys(MATH_TERMS);
/* ---- second matter: virtues, vices, and passions (Nic. Ethics; ST I-II, II-II) ----
   Doctrinal points encoded: every virtue and vice is a habit; no passion is a
   habit (passions are movements of the sensitive appetite); every moral and
   intellectual virtue observes a mean (ST I-II 64.1,3) but no theological
   virtue does (64.4); the four cardinal virtues are moral virtues, prudence
   being intellectual in essence yet moral in matter (58.3 ad 1; 61.1);
   injustice is a vice without paired extremes. */
const ETH_ATOMS = (function(){
  const v = (id,name,tags)=>({id, name, tags});
  const mk = (names, tags)=>names.map(n=>v('e_'+n.replace(/\W/g,''), n, tags));
  return [].concat(
    mk(['courage','temperance','justice'], ['virtue','moral','cardinal','mean','habit']),
    mk(['prudence'], ['virtue','moral','intellectual','cardinal','mean','habit']),
    mk(['liberality','magnanimity','meekness','truthfulness'], ['virtue','moral','mean','habit']),
    mk(['science','art','wisdom'], ['virtue','intellectual','mean','habit']),
    mk(['faith','hope','charity'], ['virtue','theological','habit']),
    mk(['cowardice','rashness','intemperance','insensibility','avarice','prodigality'], ['vice','extreme','habit']),
    mk(['injustice'], ['vice','habit']),
    [v('e_pfear','the passion of fear',['passion']), v('e_panger','the passion of anger',['passion']),
     v('e_pjoy','the passion of joy',['passion']), v('e_psorrow','the passion of sorrow',['passion']),
     v('e_plove','the passion of love',['passion']), v('e_pdaring','the passion of daring',['passion'])]
  );
})();
const hasTag = t => a => !!a.tags && a.tags.indexOf(t)>=0;
const ETH_TERMS = {
  'virtue': hasTag('virtue'),
  'moral virtue': hasTag('moral'),
  'intellectual virtue': hasTag('intellectual'),
  'theological virtue': hasTag('theological'),
  'cardinal virtue': hasTag('cardinal'),
  'vice': hasTag('vice'),
  'extreme': hasTag('extreme'),
  'mean': hasTag('mean'),
  'habit': hasTag('habit'),
  'passion': hasTag('passion')
};
/* ---- third matter: the soul and living things (De Anima; ST I 75–78) ----
   The ladder of life; touch alone common to all animals (the oyster lacks
   sight); powers of the soul are not living things nor bodies but that BY
   which the living live. “Sighted” is said of what has sight by nature. */
const SOUL_ATOMS = (function(){
  const v = (id,name,tags)=>({id, name, tags});
  return [
    v('s_man','the man',['living','animal','sentient','human','sighted']),
    v('s_horse','the horse',['living','animal','sentient','sighted']),
    v('s_dog','the dog',['living','animal','sentient','sighted']),
    v('s_eagle','the eagle',['living','animal','sentient','sighted']),
    v('s_oyster','the oyster',['living','animal','sentient']),
    v('s_oak','the oak',['living','plant']),
    v('s_vine','the vine',['living','plant']),
    v('s_rose','the rose',['living','plant']),
    v('s_sight','the power of sight',['power','sensepow','extsense']),
    v('s_hearing','the power of hearing',['power','sensepow','extsense']),
    v('s_touch','the power of touch',['power','sensepow','extsense']),
    v('s_imag','the imagination',['power','sensepow','intsense']),
    v('s_memory','the memory',['power','sensepow','intsense']),
    v('s_intellect','the intellect',['power','ratpow']),
    v('s_will','the will',['power','ratpow']),
    v('s_nutrition','the power of nutrition',['power','vegpow']),
    v('s_growth','the power of growth',['power','vegpow'])
  ];
})();
const SOUL_TERMS = {
  'living thing': hasTag('living'),
  'animal': hasTag('animal'),
  'plant': hasTag('plant'),
  'sentient being': hasTag('sentient'),
  'human being': hasTag('human'),
  'sighted animal': hasTag('sighted'),
  'thing that has vegetative powers': hasTag('living'),   // whatever nourishes itself and grows
  'thing that has sensitive powers': hasTag('sentient'),  // whatever has sensation
  'vital power': hasTag('power'),
  'sensitive power': hasTag('sensepow'),
  'external sense': hasTag('extsense'),
  'internal sense': hasTag('intsense'),
  'rational power': hasTag('ratpow'),
  'vegetative power': hasTag('vegpow')
};
/* ---- fourth matter: the everyday world of living things and things made ----
   Drawn from the same stock as the Division and Definition exercises, so that
   the matter of an argument can be weighed by ordinary knowledge and not by
   doctrine. Facts encoded: every tree is a plant and every plant a living
   thing; no plant is an animal; birds, fish and insects are all animals; not
   every bird flies (the ostrich); not every finned thing is a fish (the dolphin); nothing made by man is alive. */
const NAT_ATOMS = (function(){
  const v = (id,name,tags)=>({id, name, tags});
  return [
    v('n_oak','the oak',            ['living','plant','tree']),
    v('n_pine','the pine',          ['living','plant','tree']),
    v('n_fern','the fern',          ['living','plant']),
    v('n_daisy','the daisy',        ['living','plant','flower']),
    v('n_tulip','the tulip',        ['living','plant','flower']),
    v('n_grass','the grass',        ['living','plant']),
    v('n_sparrow','the sparrow',    ['living','animal','bird','flier']),
    v('n_swan','the swan',          ['living','animal','bird','flier']),
    v('n_ostrich','the ostrich',    ['living','animal','bird']),
    v('n_bee','the bee',            ['living','animal','insect','flier']),
    v('n_flea','the flea',          ['living','animal','insect']),
    v('n_salmon','the salmon',      ['living','animal','fish','finned']),
    v('n_dolphin','the dolphin',    ['living','animal','finned']),
    v('n_dog','the dog',            ['living','animal']),
    v('n_horse','the horse',        ['living','animal']),
    v('n_stone','the stone',        []),
    v('n_river','the river',        []),
    v('n_ladder','the ladder',      ['made','tool']),
    v('n_plough','the plow',      ['made','tool']),
    v('n_key','the key',            ['made','tool']),
    v('n_cloak','the cloak',        ['made']),
    v('n_airplane','the airplane',  ['made','flier'])
  ];
})();
const NAT_TERMS = {
  'living thing':      hasTag('living'),
  'plant':             hasTag('plant'),
  'tree':              hasTag('tree'),
  'flower':            hasTag('flower'),
  'animal':            hasTag('animal'),
  'bird':              hasTag('bird'),
  'fish':              hasTag('fish'),
  'insect':            hasTag('insect'),
  'thing that can fly':  hasTag('flier'),
  'thing that has fins': hasTag('finned'),
  'thing made by man': hasTag('made'),
  'tool':              hasTag('tool')
};
/* families: terms compared only within their own field of discourse, so no
   “some animals are vegetative powers” — creatures with creatures (including
   the “things that have …” bridges), powers with powers */
const KB_DOMAINS = {
  math:   {atoms: KB_ATOMS,   terms: MATH_TERMS, label:'classical mathematics'},
  ethics: {atoms: ETH_ATOMS,  terms: ETH_TERMS,  label:'the doctrine of virtue'},
  soul:   {atoms: SOUL_ATOMS, terms: SOUL_TERMS, label:'the soul and living things',
    families: [
      ['living thing','animal','plant','sentient being','human being','sighted animal',
       'thing that has vegetative powers','thing that has sensitive powers'],
      ['vital power','sensitive power','external sense','internal sense','rational power','vegetative power']
    ]},
  nature: {atoms: NAT_ATOMS, terms: NAT_TERMS, label:'the everyday world of living things and things made',
    families: [
      ['living thing','plant','tree','flower','animal','bird','fish','insect'],
      ['living thing','animal','bird','thing that can fly','thing that has fins',
       'thing made by man','tool']
    ]}
};
const DOM_KEYS = Object.keys(KB_DOMAINS);
const DOM_EXT = {};
for(const dkey of DOM_KEYS){
  DOM_EXT[dkey] = {};
  for(const t in KB_DOMAINS[dkey].terms)
    DOM_EXT[dkey][t] = KB_DOMAINS[dkey].atoms.filter(KB_DOMAINS[dkey].terms[t]);
}
const MATH_EXT = DOM_EXT.math;
function propTruth(type, xName, yName, dom){
  const E = DOM_EXT[dom||'math'];
  const ex = E[xName], ey = new Set(E[yName].map(a=>a.id));
  if(type==='A') return ex.length>0 && ex.every(a=>ey.has(a.id));
  if(type==='E') return !ex.some(a=>ey.has(a.id));
  if(type==='I') return ex.some(a=>ey.has(a.id));
  return !(ex.length>0 && ex.every(a=>ey.has(a.id)));   /* O is true whenever A is false, also when nothing falls under the subject */
}
function counterexample(type, xName, yName, dom){
  const E = DOM_EXT[dom||'math'];
  const ex = E[xName], ey = new Set(E[yName].map(a=>a.id));
  if(type==='A'){ const a = ex.find(a=>!ey.has(a.id)); return a ? `${a.name} is ${art(xName)} ${xName} but not ${art(yName)} ${yName}` : ''; }
  if(type==='E'){ const a = ex.find(a=>ey.has(a.id)); return a ? `${a.name} is both ${art(xName)} ${xName} and ${art(yName)} ${yName}` : ''; }
  if(type==='I') return `in fact no ${plural(xName)} are ${plural(yName)}`;
  return `in fact every ${xName} is ${art(yName)} ${yName}`;
}
/* small-print helps for terms a student may not yet know */
const KB_GLOSS = {
  'magnitude':'continuous quantity (lines, surfaces, figures), as opposed to discrete number',
  'prime number':'a number measured only by the unit: 2, 3, 5, 7…',
  'composite number':'a non-prime number, measured by a smaller number besides the unit',
  'square number':'a number multiplied by itself: 4, 9, 16, 25…',
  'figure':'a bounded plane surface, such as a triangle, a quadrilateral, or a circle',
  'habit':'a stable quality disposing one to act well or ill',
  'virtue':'a good habit, disposing its possessor and his work to the good',
  'vice':'a bad habit, the corruption of good action',
  'passion':'a movement of the sensitive appetite (fear, anger, joy), neither good nor evil of itself',
  'moral virtue':'a virtue perfecting appetite and conduct: justice, courage, temperance, and prudence, which is counted with them because it concerns conduct',
  'intellectual virtue':'a virtue perfecting the intellect: understanding, science, wisdom, art, and prudence, which is intellectual in what it is',
  'theological virtue':'faith, hope, or charity, which bear on God directly and are infused rather than acquired',
  'cardinal virtue':'one of the four hinges of the moral life: prudence, justice, fortitude, temperance',
  'mean':'the middle course that virtue holds between excess and defect',
  'extreme':'a vice of excess or of defect, flanking the mean of a virtue',
  'vital power':'any power of the soul, by which a living thing lives and acts',
  'vegetative power':'the lowest powers of life: nutrition, growth, generation',
  'sensitive power':'the powers of sensation, outward and inward',
  'external sense':'sight, hearing, smell, taste, touch: the senses that work through bodily organs',
  'internal sense':'imagination, memory, the common sense: the senses that work within',
  'rational power':'intellect and will, the powers proper to man',
  'sentient being':'a being endowed with sensation, that is, every animal',
  'thing that has vegetative powers':'whatever nourishes itself and grows, that is, every living thing',
  'thing that has sensitive powers':'whatever has sensation, that is, every animal',
  'living thing':'whatever nourishes itself, grows, and reproduces, whether plant, animal, or man',
  'animal':'a living thing that also has sensation and moves itself',
  'plant':'a living thing that grows and reproduces but has no sensation',
  'human being':'the rational animal, that is, an animal that also understands and chooses',
  'sighted animal':'an animal having the power of sight',
  'number':'a multitude composed of units: 2, 3, 4, 5…',
  'even number':'a number that divides into two equal whole numbers: 2, 4, 6…',
  'odd number':'a number that does not divide into two equal whole numbers: 3, 5, 7…',
  'triangle':'a plane figure bounded by three straight lines',
  'quadrilateral':'a plane figure bounded by four straight lines',
  'square':'a quadrilateral with equal sides and right angles',
  'circle':'a plane figure bounded by one line, every point of it equally far from the center',
  'equilateral triangle':'a triangle whose three sides are equal',
  'isosceles triangle':'a triangle having two sides alone equal (Euclid, Elements I, def. 20)',
  'scalene triangle':'a triangle whose three sides are all unequal',
  'right triangle':'a triangle having one right angle',
  'straight line':'a line lying evenly between its ends',
  'point':'that which has no part; position without size',
  'tree':'a plant with a woody trunk, such as the oak or the pine',
  'flower':'a small plant, neither tree nor shrub, grown for its blossom, such as the daisy or the tulip',
  'bird':'a feathered animal; not every one of them flies',
  'fish':'an animal that lives in water and breathes through gills',
  'insect':'a small animal with six legs, such as the bee or the ant',
  'thing that can fly':'whatever moves through the air under its own power',
  'thing that has fins':'an animal with fins, such as a fish',
  'thing made by man':'an artifact, made rather than grown',
  'tool':'a thing made to be used in doing work'
};
function glossFor(names){
  return names.filter(n=>KB_GLOSS[n]).map(n=>({term: plural(n), def: KB_GLOSS[n]}));
}
/* an airplane flies and is made by man, and whether it is a tool may be disputed, so no argument sets the two terms together */
const disputedTerms = names => names.includes('tool') && names.includes('thing that can fly');
function genSoundnessQ(d){
  const target = rand(['sound','unsound','invalid']);
  const dom = rand(DOM_KEYS);
  const fams = KB_DOMAINS[dom].families || [Object.keys(KB_DOMAINS[dom].terms)];
  const keys = fams.length===1 ? fams[0]
    : (Math.random() < fams[0].length/(fams[0].length+fams[1].length) ? fams[0] : fams[1]);
  for(let i=0;i<900;i++){
    const wantValid = target!=='invalid';
    const vm = wantValid ? pickValid(d) : pickInvalid(d);
    const names = sample(keys,3); if(disputedTerms(names)) continue;
    const roles = {S:{kind:'g',s:names[0]}, M:{kind:'g',s:names[1]}, P:{kind:'g',s:names[2]}};
    const tv = [0,1].map(j=>{
      const pos = FIG_POS[vm.fig][j];
      return propTruth(vm.mood[j], roles[pos[0]].s, roles[pos[1]].s, dom);
    });
    const allTrue = tv[0] && tv[1];
    if(target==='sound' && !allTrue) continue;
    if(target==='unsound' && allTrue) continue;
    if(target==='invalid' && !allTrue && Math.random()<0.55) continue;
    const valid = isValidSyll(vm.fig, vm.mood);
    const lines = [0,1].map(j=>{const tp=premiseTerms(vm.fig,j,roles); return propText(vm.mood[j], tp[0], tp[1]);});
    return {kind:'soundness', dom, fig:vm.fig, mood:vm.mood, valid, roles, lines,
      gloss: glossFor(names),
      concl: propText(vm.mood[2], roles.S, roles.P),
      name: moodName(vm.fig,vm.mood), viols: valid?[]:violations(vm.fig,vm.mood),
      truths: tv, premisesTrue: allTrue,
      conclTrue: propTruth(vm.mood[2], roles.S.s, roles.P.s, dom),
      answer: !valid ? 'invalid' : (allTrue ? 'sound' : 'unsound')};
  }
  const roles = {S:{kind:'g',s:'square'}, M:{kind:'g',s:'quadrilateral'}, P:{kind:'g',s:'figure'}};
  return {kind:'soundness', dom:'math', fig:1, mood:'AAA', valid:true, roles,
    gloss: glossFor(['square','quadrilateral','figure']),
    lines:['All quadrilaterals are figures','All squares are quadrilaterals'],
    concl:'All squares are figures', name:'Barbara', viols:[], truths:[true,true],
    premisesTrue:true, conclTrue:true, answer:'sound'};
}
function mistakeNoteSound(q, choice){
  if(q.answer!=='invalid' && choice==='invalid')
    return mistakeNoteValidity(q, 'english');
  if(q.answer==='invalid' && choice!=='invalid')
    return (q.premisesTrue ? 'Every premise here is true, and true premises make a form seem trustworthy; but no truth in the matter can make an invalid form valid. ' : '') + mistakeNoteValidity(q, 'english');
  if(q.answer==='unsound' && choice==='sound')
    return 'The deduction is valid, but an argument is only as strong as its matter, and a false premise is easy to miss in a valid form. Students often stop once they see that the form is valid, but each premise should also be tested against the definitions.';
  if(q.answer==='sound' && choice==='unsound')
    return 'Each premise here is true by the classical definitions, though one may have sounded doubtful (Euclid’s isosceles has two sides <em>alone</em> equal; no passion is a habit; the theological virtues observe no mean; and the oyster is an animal without sight). Surprising premises are tested against the definitions, not against first impressions.';
  return 'The form is judged first and then the matter: validity concerns what would follow, and soundness adds that the premises are in fact true.';
}

/* ---- typical-mistake notes ---- */
function mistakeNoteValidity(q, mode){
  if(!q.valid){ // student called it valid
    const v = q.viols[0]||'';
    if(v.indexOf('Exclusive')===0) return 'Two negative premises seem to relate the terms to one another; in fact two denials leave the extremes unconnected and establish nothing at all.';
    if(v.indexOf('Undistributed middle')===0) return 'This is a classic error. Both extremes are related to the middle term, so they seem related to each other; but unless the middle is taken in its whole extension at least once, each premise may speak of a different part of it, and so the extremes are never connected.';
    if(v.indexOf('Illicit major')===0) return 'The conclusion speaks of the major term in its whole extension, though the premise engaged only part of it. Because the premise sounds general, the gap is easy to miss, so we need to check what the premise actually distributes.';
    if(v.indexOf('Illicit minor')===0) return 'The conclusion generalizes over the whole minor term, though the premise covered only part of it. The error is easy to miss when the premise sounds universal.';
    if(v.indexOf('A negative premise')===0) return 'A negative premise can never yield an affirmative conclusion. Students often overlook the negative because the terms sound affirmative.';
    if(v.indexOf('A negative conclusion')===0) return 'Two affirmative premises can only join terms. The conclusion separates its terms, and no premise supplies that separation.';
    if(v.indexOf('Two particular')===0) return 'Each “some” may pick out a different part of the middle term, so the two premises may not speak of the same things at all.';
    return 'Tracing the distribution of each term shows that some rule of the syllogism is broken here.';
  }
  // student called a valid syllogism invalid
  if(isPart(q.mood[2]) && !isPart(q.mood[0]) && !isPart(q.mood[1]))
    return 'Many students hesitate here. On the modern reading this fails, since “some” asserts an existence that universal premises do not supply. But in the older logic an affirmative proposition asserts that its subject exists'+(q.mood[2]==='O' ? ', and a particular negative asserts no existence' : '')+', so the '+(SUBALTERN.has(q.fig+q.mood) ? 'weakened conclusion' : 'conclusion')+' follows.'+(SUBALTERN.has(q.fig+q.mood) ? ' The weakened moods stand or fall with subalternation on the square.' : '');
  if(q.fig===4)
    return 'Fourth-figure syllogisms reverse the natural order of predication, so even valid ones seem wrong. But if we read the premises slowly and test the syllogism against the rules, we find that it breaks none of them.';
  if(mode!=='letters')
    return 'The likeliest cause of the error is that the premises are implausible, and a false premise is easily mistaken for a fallacy. But validity concerns form alone: if the premises are granted, however absurd, the question is what must follow.';
  return 'This form keeps every rule: the middle is distributed at least once, no term is distributed in the conclusion alone, and negatives and particulars are balanced.';
}
function mistakeNoteConclusion(q, parsed){
  if(parsed.none)
    return 'Something does follow here, and the connection is easy to overlook, especially outside the first figure. If we diagram the premises and read off what the shading requires, the conclusion appears.';
  if(q.none)
    return 'It is natural to feel that two statements sharing a middle term must connect the extremes. But here the middle term never connects the extremes, and no valid mood fits these premises in any arrangement.';
  const su = normTerm(parsed.s), pu = normTerm(parsed.p);
  const mid = termKey(q.roles.M);
  if(su===mid || pu===mid)
    return 'The middle term never appears in the conclusion, since its whole office is to join the extremes in the premises.';
  if(q.accepted.some(a=>termKey(a.S)===su && termKey(a.P)===pu &&
      ((parsed.c==='A'&&a.c==='I')||(parsed.c==='E'&&a.c==='O'))))
    return 'This answer concludes universally where only a particular follows. The premises secure a part of the subject term, not the whole of it; overclaiming the quantity is the most common slip in this exercise.';
  if(q.accepted.some(a=>termKey(a.S)===pu && termKey(a.P)===su) &&
     !q.accepted.some(a=>termKey(a.S)===su && termKey(a.P)===pu && a.c===parsed.c))
    return 'The order of the terms matters: A and O propositions do not convert simply, so a conclusion cannot merely be turned around. Only E and I convert term for term.';
  if(q.accepted.some(a=>termKey(a.S)===su && termKey(a.P)===pu && isNeg(a.c)!==isNeg(parsed.c)))
    return 'The quality matters: a negative premise demands a negative conclusion, and purely affirmative premises can only affirm. The negative signs should be counted before concluding.';
  return 'The diagram decides the question. Once the universal premises are shaded and the particulars marked, we assert only what the premises require.';
}

/* ================================================================
   SET VI — OPPOSITION, EQUIPOLLENCE, AND CONVERSION
   Truth on the square (contradictories, contraries, subcontraries,
   subalternation); equipollence by placing a negative particle;
   conversion, with obversion and contraposition; and Buridan's
   limit when the subject is empty. Existential import throughout.
   ================================================================ */
function immProp(t, S, P, sNeg, pNeg){
  return {t, s:{term:S, neg:!!sNeg}, p:{term:P, neg:!!pNeg}};
}
function compTxt(side){
  const t = side.term;
  const base = (t.kind==='L') ? t.l : plural(t.s);
  return (side.neg ? 'non-' : '') + base;
}
function immPropText(pr){
  const s = compTxt(pr.s), p = compTxt(pr.p);
  if(pr.t==='A') return `All ${s} are ${p}`;
  if(pr.t==='E') return `No ${s} are ${p}`;
  if(pr.t==='I') return `Some ${s} are ${p}`;
  return `Some ${s} are not ${p}`;
}
function applyImmOp(op, pr){
  const {t,s,p} = pr;
  if(op==='contradictory')
    return {res:{t:{A:'O',O:'A',E:'I',I:'E'}[t], s, p}, perAcc:false};
  if(op==='converse'){
    if(t==='E'||t==='I') return {res:{t, s:p, p:s}, perAcc:false};
    if(t==='A') return {res:{t:'I', s:p, p:s}, perAcc:true};   // per accidens
    return {res:null};                                          // O: none
  }
  if(op==='obverse')
    return {res:{t:{A:'E',E:'A',I:'O',O:'I'}[t], s, p:{term:p.term, neg:!p.neg}}, perAcc:false};
  // contrapositive
  if(t==='A'||t==='O')
    return {res:{t, s:{term:p.term,neg:!p.neg}, p:{term:s.term,neg:!s.neg}}, perAcc:false};
  if(t==='E')
    return {res:{t:'O', s:{term:p.term,neg:!p.neg}, p:{term:s.term,neg:!s.neg}}, perAcc:true}; // per accidens
  return {res:null};                                            // I: none
}
const SQ_PAIR = {
  contradictory: [['A','O'],['O','A'],['E','I'],['I','E']],
  contrary:      [['A','E'],['E','A']],
  subcontrary:   [['I','O'],['O','I']],
  subalternDown: [['A','I'],['E','O']],
  subalternUp:   [['I','A'],['O','E']]
};
function sqAnswer(rel, given){
  if(rel==='contradictory') return given==='T' ? 'F' : 'T';
  if(rel==='contrary')      return given==='T' ? 'F' : 'U';
  if(rel==='subcontrary')   return given==='F' ? 'T' : 'U';
  if(rel==='subalternDown') return given==='T' ? 'T' : 'U';
  return given==='F' ? 'F' : 'U';   // subalternUp
}
const EMPTY_KINDS = ['unicorn','centaur','griffin','dragon','mermaid'];
const BURIDAN_NOTE = 'Nothing falls under the subject, and the operation would need an affirmative along the way (“All S are non-P,” “Some S are non-P,” or, for contraposition, “Some non-P are S”). An affirmative whose subject stands for nothing is false, so nothing follows. John Buridan observed that obversion from the negative side to the affirmative, and contraposition, hold only when the terms stand for things that exist.';
function plTxt(term){
  if(term.kind==='L'||term.kind==='l') return term.l;
  if(term.kind==='n') return term.name;
  return plural(term.s);
}
function oneTxt(term){
  if(term.kind==='L'||term.kind==='l') return term.l;
  if(term.kind==='n') return term.name;
  return term.s;
}
function predIs(term){
  if(term.kind==='L'||term.kind==='l') return term.l;
  if(term.kind==='n') return term.name;
  return art(term.s)+' '+term.s;
}
/* The stem is the proposition with the negative particle placed.
   The answer is the standard-form proposition it is equipollent with,
   or null when that placement makes no equipollent. */
function equipStem(place, t, S, P){
  const s = oneTxt(S), p = predIs(P), sP = plTxt(S), pP = plTxt(P);
  if(place==='prae' && t==='A') return `Not every ${s} is ${p}`;
  if(place==='prae' && t==='E') return `It is not the case that no ${sP} are ${pP}`;
  if(place==='prae' && t==='I') return `Not some ${s} is ${p}`;
  if(place==='prae' && t==='O') return `Not some ${s} is not ${p}`;
  if(place==='post' && t==='A') return `Every ${s} is not ${p}`;
  if(place==='post' && t==='E') return `No ${s} is not ${p}`;
  if(place==='both' && t==='A') return `Not every ${s} is not ${p}`;
  if(place==='both' && t==='E') return `It is not the case that no ${sP} are not ${pP}`;
  if(place==='none' && t==='I') return `Some ${s} is not ${p}`;
  return `Some ${s} is not not ${p}`;
}
function genEquipQ(d, S, P){
  const places = ['prae'];
  if(d>=2) places.push('post');
  if(d>=3) places.push('both');
  if(d>=4) places.push('none');
  const place = rand(places);
  let t, expected = null, note, equipNone;
  if(place==='prae'){
    t = rand(TYPES);
    expected = immProp({A:'O', E:'I', I:'E', O:'A'}[t], S, P);
  } else if(place==='post'){
    t = rand(['A','E']);
    expected = immProp(t==='A' ? 'E' : 'A', S, P);
  } else if(place==='both'){
    t = rand(['A','E']);
    expected = immProp(t==='A' ? 'I' : 'O', S, P);
  } else {
    t = rand(['I','O']);
    equipNone = t==='I' ? 'postI' : 'postO';   /* no note here: a note on these items alone would give the answer away */
  }
  return {kind:'imm', sub:'op', op:'equipollent', pr:immProp(t, S, P),
    expected, perAcc:false, S, P, stem:equipStem(place, t, S, P), note, equipNone};
}
function genImmediateQ(d, mode){
  const roles = makeTerms(mode, null);
  const S = roles.S, P = roles.P;
  /* Buridan keeps its former share, about one item in eight from Level IV.
     Of what remains, the square, equipollence, and the typed operations
     each take about a third. */
  /* Buridan's limits (Decision Sheet §1; Klima and Noone): obversion from
     the negative side to the affirmative, and contraposition of E and O,
     hold only when the subject stands for something that exists. From
     Level IV some questions say that nothing falls under the subject; then
     those operations yield nothing, and the answer is "none." */
  if(d>=4 && Math.random()<0.125){
    const op = rand(['obverse','contrapositive']), t = rand(['E','O']);
    const S2 = mode==='english' ? {kind:'g', s:rand(EMPTY_KINDS)} : S;
    const note = mode==='english' ? `There are no ${plural(S2.s)}.` : `Suppose that nothing is ${S2.l}.`;
    return {kind:'imm', sub:'op', op, pr:immProp(t, S2, P), expected:null, perAcc:false, S:S2, P, emptyS:true, note};
  }
  const bucket = Math.random();
  if(bucket<0.343){
    const rels = ['contradictory','contrary'].concat(d>=2 ? ['subcontrary','subalternDown','subalternUp'] : []);
    const rel = rand(rels);
    const tp = rand(SQ_PAIR[rel]);
    const given = rand(['T','F']);
    return {kind:'imm', sub:'truth', rel, given, S, P,
      p1: immProp(tp[0],S,P), p2: immProp(tp[1],S,P), answer: sqAnswer(rel, given)};
  }
  if(bucket<0.663) return genEquipQ(d, S, P);
  const ops = ['contradictory','converse'].concat(d>=2?['obverse']:[]).concat(d>=3?['contrapositive']:[]);
  const op = rand(ops);
  let t;
  if(op==='converse') t = d>=3 ? rand(TYPES) : rand(['E','I']);
  else if(op==='contrapositive') t = d>=5 ? rand(TYPES) : (d>=4 ? rand(['A','O','I']) : rand(['A','O']));
  else t = rand(TYPES);
  const pr = immProp(t, S, P);
  const r = applyImmOp(op, pr);
  return {kind:'imm', sub:'op', op, pr, expected:r.res, perAcc:!!r.perAcc, S, P};
}
function parseImmAnswer(input){
  const raw = input.toLowerCase().trim().replace(/\s+/g,' ').replace(/[.!?]+$/,'');
  if(/^(none|nothing|nothing follows|it has none|not possible|impossible|there is none)$/.test(raw))
    return {none:true};
  /* “no converse,” “it has no obverse,” “cannot be converted”: the answer names an operation, and it
     counts only for the operation that the question asks (checkImm) */
  const nm = raw.match(/^(?:it has |there is )?no (?:simple )?(converse|obverse|contrapositive|contradictory|equipollent)$/)
          || raw.match(/^(?:it )?cannot be (converted|obverted|contraposed)$/);
  if(nm) return {none:true, op:{converted:'converse', obverted:'obverse', contraposed:'contrapositive'}[nm[1]] || nm[1]};
  const p = parseAnswer(input);
  if(!p) return null;
  if(p.none) return {none:true};
  const strip = w=>{
    let s = w.trim(), neg = false;
    if(/^non[- ]/.test(s)){ neg = true; s = s.replace(/^non[- ]/,''); }
    return {key: normTerm(s), neg};
  };
  return {c:p.c, s:strip(p.s), p:strip(p.p)};
}
/* the name of the operation asked: an E converts by limitation too, so there the question asks for the simple converse */
const immOpName = q => q.op==='converse' && q.pr.t==='E' ? 'simple converse' : q.op;
function checkImm(q, input){
  const parsed = parseImmAnswer(input);
  if(!parsed || (parsed.op && parsed.op!==q.op)) return {parsed:false};
  if(!q.expected) return {parsed:true, correct: !!parsed.none, parsedAns:parsed};
  if(parsed.none) return {parsed:true, correct:false, parsedAns:parsed};
  const e = q.expected;
  const ok = parsed.c===e.t
    && parsed.s.neg===e.s.neg && parsed.s.key===termKey(e.s.term)
    && parsed.p.neg===e.p.neg && parsed.p.key===termKey(e.p.term);
  return {parsed:true, correct:ok, parsedAns:parsed};
}
/* picture an immediate-inference proposition on the two original circles. The circle A is the
   original subject and B the original predicate; where the result has exchanged them (a converse
   or a contrapositive), each term is found on its own circle, given by the original subject. */
function immMarks(pr, orig){
  const swap = !!orig && pr.s.term!==orig;
  const zone = inY=>{
    const s = pr.s.neg, p = inY ? pr.p.neg : !pr.p.neg;
    const a = swap ? p : s, b = swap ? s : p;
    if(!a && !b) return 'AB';
    if(!a && b) return 'A';
    if(a && !b) return 'B';
    return 'O';
  };
  const shaded = new Set(), xs = [];
  const r = (pr.t==='A'||pr.t==='O') ? zone(false) : zone(true);
  if(r!=='O'){
    if(pr.t==='A'||pr.t==='E') shaded.add(r);
    else xs.push({regions:[r], kind:'def'});
  }
  return {shaded, xs};
}
function immMistakeOp(q, parsed){
  if(q.emptyS) return BURIDAN_NOTE;
  if(q.op==='equipollent'){
    if(!q.expected){
      return q.equipNone==='postO'
        ? 'A second negative after the negative is what John of St. Thomas calls a useless repetition, and it makes no equipollent. Subcontraries have no equipollent, so the answer is “none.”'
        : 'A negative after the subject of a particular affirmative makes the particular negative itself. It does not make an equipollent of the opposed proposition. Subcontraries have no equipollent, so the answer is “none.”';
    }
    if(parsed && parsed.none)
      return 'This wording does have an equipollent in standard form. A negative before a proposition gives the contradictory; a negative after the subject of a universal gives the contrary; and a negative both before and after gives the subaltern.';
    return 'Equipollence places a negative particle so that one proposition has the same meaning as an opposed proposition. The answer is that proposition in standard form.';
  }
  if(!q.expected)
    return q.op==='converse'
      ? 'An O proposition has no converse. “Some S are not P” speaks of a part of S only, and nothing guarantees any P outside S; yet many students convert it out of the habit of converting E and I.'
      : 'An I proposition has no contrapositive. Contraposition obverts, then converts, then obverts; but the obverse of I is an O, and an O does not convert, so the process cannot be completed.';
  if(parsed && parsed.none)
    return `This proposition does have a ${q.op}. Only O lacks a converse, and only I lacks a contrapositive.`;
  const e = q.expected;
  if(parsed){
    const sk = termKey(q.pr.s.term), pk = termKey(q.pr.p.term);
    const plainSwap = parsed.s.key===pk && parsed.p.key===sk && !parsed.s.neg && !parsed.p.neg;
    const sameOrder = parsed.s.key===sk && parsed.p.key===pk;            /* the terms have not changed places */
    const conv = applyImmOp('converse', q.pr).res;
    if(q.op==='converse' && q.pr.t==='E' && parsed.c==='O' && plainSwap)
      return 'That is the converse by limitation, which also follows but says less. An E converts simply, and the simple converse keeps the quantity: “No S are P” gives “No P are S.”';
    if(q.op==='converse' && q.pr.t==='A' && parsed.c==='A' && plainSwap)
      return 'This is illicit conversion, the classic slip. “All S are P” distributes its subject only, so it converts only by limitation, to “Some P are S.”';
    if(q.op==='obverse'){
      if(parsed.c===e.t && sameOrder && !parsed.s.neg && !parsed.p.neg)
        return 'Obversion has two steps: changing the quality <em>and</em> replacing the predicate with its complement. This answer changes the quality only.';
      if(parsed.c===q.pr.t && sameOrder && !parsed.s.neg && parsed.p.neg)
        return 'Obversion has two steps: changing the quality <em>and</em> replacing the predicate with its complement. This answer negates the predicate only.';
    }
    if(q.op==='contrapositive'){
      if(plainSwap)
        return (conv && conv.t===parsed.c ? 'That is the converse.' : 'This answer only makes the terms change places.')+' Contraposition is not one move but three (<em>obvert, then convert, then obvert</em>): “All S are P” → “No S are non-P” → “No non-P are S” → “All non-P are non-S.”';
      if(sameOrder && parsed.s.neg && parsed.p.neg && parsed.c===e.t)
        return 'The complements are right, but the terms must also change places: the contrapositive of “All S are P” is “All non-P are non-S.”';
    }
    if(q.op==='contradictory' && sameOrder && !parsed.s.neg && !parsed.p.neg && ((q.pr.t==='A'&&parsed.c==='E')||(q.pr.t==='E'&&parsed.c==='A')))
      return 'That is the contrary, not the contradictory. Contradictories differ in both quantity and quality, so that A pairs with O, and E with I. Contraries can both be false; contradictories never have the same truth-value.';
    if(q.op==='contradictory' && sameOrder && !parsed.s.neg && !parsed.p.neg && ((q.pr.t==='I'&&parsed.c==='O')||(q.pr.t==='O'&&parsed.c==='I')))
      return 'That is the subcontrary. The contradictory of a particular is the universal of opposite quality: I pairs with E, O with A.';
  }
  return 'The four operations are these: conversion exchanges the terms; obversion changes the quality and negates the predicate; contraposition obverts, converts, and obverts again; and the contradictory reverses quantity and quality together.';
}
const REL_TEXT = {
  contradictory:'contradictories, which always take opposite truth-values',
  contrary:'contraries, which are never both true, though both may be false',
  subcontrary:'subcontraries, which are never both false, though both may be true',
  subalternDown:'superaltern and subaltern, so that truth descends from universal to particular',
  subalternUp:'subaltern and superaltern, so that falsity ascends from particular to universal, but truth does not'
};
/* only the affirmative has existential import, so the witness is spoken of from A to I and not from E to O */
const relText = q => REL_TEXT[q.rel] + (q.rel==='subalternDown' && q.p1.t==='A' ? ', existential import supplying the witness' : '');
function immMistakeTruth(q, choice){
  if(q.rel==='contrary' && q.given==='F')
    return 'Contraries may both be false, so the falsity of one settles nothing about the other. Treating contraries like contradictories is the classic slip on the square.';
  if(q.rel==='subcontrary' && q.given==='T')
    return 'Subcontraries may both be true, so the truth of one settles nothing. Only their joint falsehood is excluded.';
  if(q.rel==='subalternDown' && q.given==='F')
    return 'Falsity does not descend. A false universal leaves its particular entirely open, since truth descends and falsity ascends.';
  if(q.rel==='subalternUp' && q.given==='T')
    return 'Truth does not ascend. A true particular leaves its universal entirely open, since falsity ascends and truth descends.';
  return 'Contradictories always have opposite truth-values. For the other relations, the question is what the square forbids, and whatever it does not forbid remains undetermined.';
}

/* ================================================================
   SETS VII–IX — THE CONJUNCTIVE AND HYPOTHETICAL SYLLOGISM
   After John of St. Thomas, Ars Logica: the conditional syllogism
   concludes by ponendo ponens and tollendo tollens alone; the
   conjunctive ("not both at once") concludes only by ponendo
   tollens — from the denial of one member nothing follows, since
   both may be absent together.
   Components are predications about a single subject s; the Venn
   circles picture the two predicates, shading = a region the major
   closes to s, × = where the premises put s.
   ================================================================ */
const HC_POS = {A:['A','AB'], B:['AB','B']};
const HC_NEG = {A:['B','O'],  B:['A','O']};
function hcCells(comp){ return (comp.neg ? HC_NEG : HC_POS)[comp.c]; }
function hcExcluded(major){          // returns the ARRAY of cells the major closes
  if(major.kind==='conj') return ['AB'];
  if(major.kind==='disjS') return ['AB','O'];   // strict either–or: exactly one
  if(major.kind==='disjI') return ['O'];        // broad or: at least one
  const notCons = {c:major.cons.c, neg:!major.cons.neg};
  return [hcCells(major.ant).filter(r=>hcCells(notCons).indexOf(r)>=0)[0]];
}
function hcOpen(major, minor){
  const ex = hcExcluded(major);
  return hcCells(minor).filter(r=>ex.indexOf(r)<0);
}
function hcConcl(major, minor){
  const open = hcOpen(major, minor);
  const o = minor.c==='A' ? 'B' : 'A';
  if(open.length && open.every(r=>HC_POS[o].indexOf(r)>=0)) return {c:o, neg:false};
  if(open.length && open.every(r=>HC_NEG[o].indexOf(r)>=0)) return {c:o, neg:true};
  return null;
}
const HYP_MOODS = {
  cond:  {PP:true, TT:true, AC:false, DA:false},
  conj:  {PT1:true, PT2:true, TP1:false, TP2:false},
  disjS: {PT1:true, PT2:true, TP1:true,  TP2:true, PP1:false, TT1:false},   // strict: both moods lawful; positing one to posit the other, or removing one to remove the other, is not
  disjI: {PT1:false, PT2:false, TP1:true, TP2:true}   // broad: tollendo ponens only
};
const HYP_INFO = {
  PP:{name:'the mood that affirms by affirming (<em>modus ponendo ponens</em>)', en:'the mood that affirms by affirming',
      why:'To posit the antecedent is to posit the consequent, because the conditional binds them.'},
  TT:{name:'the mood that denies by denying (<em>modus tollendo tollens</em>)', en:'the mood that denies by denying',
      why:'To destroy the consequent is to destroy the antecedent, because the antecedent cannot hold without the consequent.'},
  AC:{name:'the fallacy of affirming the consequent', en:'the fallacy of affirming the consequent',
      why:'The consequent may hold on other grounds; positing it does not posit the antecedent.'},
  DA:{name:'the fallacy of denying the antecedent', en:'the fallacy of denying the antecedent',
      why:'The consequent was never made to depend on the antecedent alone, so removing the antecedent does not remove the consequent.'},
  PT:{name:'the mood that denies by affirming (<em>modus ponendo tollens</em>)', en:'the mood that denies by affirming',
      why:'The conjunctive forbids the two together, so to posit one member is to remove the other.'},
  TP:{name:'the fallacy of the mood that affirms by denying (<em>modus tollendo ponens</em>)', en:'the fallacy of the mood that affirms by denying',
      why:'A conjunctive asserts neither member; both may be absent together, so denying one posits nothing.'},
  PTS:{name:'the mood that denies by affirming (<em>modus ponendo tollens</em>), in a strict disjunction', en:'the mood that denies by affirming, in a strict disjunction',
      why:'Marked “but not both,” the disjunction is strict: exactly one member holds, so to posit one is to remove the other.'},
  TPS:{name:'the mood that affirms by denying (<em>modus tollendo ponens</em>), in a strict disjunction', en:'the mood that affirms by denying, in a strict disjunction',
      why:'Exactly one member must hold, so if one is removed the other stands.'},
  TPI:{name:'the mood that affirms by denying (<em>modus tollendo ponens</em>)', en:'the mood that affirms by denying',
      why:'The disjunction asserts that at least one member holds, so if one is removed, the other must be granted.'},
  PTI:{name:'the fallacy of the mood that denies by affirming (<em>modus ponendo tollens</em>), in a broad disjunction', en:'the fallacy of the mood that denies by affirming, in a broad disjunction',
      why:'A broad disjunction permits both members together; positing one removes nothing.'},
  PPS:{name:'the fallacy of positing one member of a strict disjunction to posit the other', en:'the fallacy of positing one member of a strict disjunction to posit the other',
      why:'Exactly one member holds, so to posit one is to remove the other, not to posit it.'},
  TTS:{name:'the fallacy of removing one member of a strict disjunction to remove the other', en:'the fallacy of removing one member of a strict disjunction to remove the other',
      why:'Exactly one member holds, so if one is removed the other stands; it is not removed with it.'}
};
function hypMoodKey(q){
  const pt = q.mood.indexOf('PT')===0;
  if(q.hkind==='conj')  return pt ? 'PT'  : 'TP';
  if(q.hkind==='disjS') return q.mood==='PP1' ? 'PPS' : q.mood==='TT1' ? 'TTS' : pt ? 'PTS' : 'TPS';
  if(q.hkind==='disjI') return pt ? 'PTI' : 'TPI';
  return q.mood;
}
function hcMinorConcl(kind, mood, ant, cons){
  const negOf = x=>({c:x.c, neg:!x.neg});
  if(kind==='cond'){
    if(mood==='PP') return {minor:ant, concl:cons};
    if(mood==='TT') return {minor:negOf(cons), concl:negOf(ant)};
    if(mood==='AC') return {minor:cons, concl:ant};
    return {minor:negOf(ant), concl:negOf(cons)};
  }
  if(mood==='PP1') return {minor:{c:'A',neg:false}, concl:{c:'B',neg:false}};
  if(mood==='TT1') return {minor:{c:'A',neg:true},  concl:{c:'B',neg:true}};
  if(mood==='PT1') return {minor:{c:'A',neg:false}, concl:{c:'B',neg:true}};
  if(mood==='PT2') return {minor:{c:'B',neg:false}, concl:{c:'A',neg:true}};
  if(mood==='TP1') return {minor:{c:'A',neg:true},  concl:{c:'B',neg:false}};
  return {minor:{c:'B',neg:true}, concl:{c:'A',neg:false}};
}
function hcTermOf(q, c){ return c==='A' ? q.X : q.Y; }
function hcCompText(q, comp){
  const t = hcTermOf(q, comp.c), sn = termLabel(q.subj);
  if(t.kind==='L') return `${sn} is ${comp.neg?'not ':''}${t.l}`;
  return `${sn} is ${comp.neg?'not ':''}${art(t.s)} ${t.s}`;
}
function hcMajorText(q){
  const sn = termLabel(q.subj);
  const k = q.major.kind;
  const xd = q.X.kind==='L' ? q.X.l : art(q.X.s)+' '+q.X.s;
  const yd = q.Y.kind==='L' ? q.Y.l : art(q.Y.s)+' '+q.Y.s;
  if(k==='conj')  return `${sn} is not both ${xd} and ${yd}`;
  if(k==='disjS') return `${sn} is either ${xd} or ${yd}, but not both`;
  if(k==='disjI') return `${sn} is either ${xd} or ${yd}, or perhaps both`;
  return `If ${hcCompText(q, q.major.ant)}, then ${hcCompText(q, q.major.cons)}`;
}
/* Components may be of any quantity (John of St. Thomas): from level 3,
   half the questions use whole categorical propositions as components.
   A component is denied by asserting its contradictory. */
const CONTRA_T = {A:'O', O:'A', E:'I', I:'E'};
function contraProp(pr){ return {t:CONTRA_T[pr.t], S:pr.S, P:pr.P}; }
function pPropText(pr){ return propText(pr.t, pr.S, pr.P); }
const lcProp = s => s.charAt(0).toLowerCase()+s.slice(1);
function hcBuildProp(d, mode, kind, mood){
  const roles = makeTerms(mode, null);
  const P1 = {t:rand(TYPES), S:roles.S, P:roles.M};
  const pair = rand([[roles.P,roles.M],[roles.M,roles.P],[roles.S,roles.P],[roles.P,roles.S]]);
  const P2 = {t:rand(TYPES), S:pair[0], P:pair[1]};
  const NC = {PT1:[[1,false],[2,true]], PT2:[[2,false],[1,true]], TP1:[[1,true],[2,false]], TP2:[[2,true],[1,false]]};
  const MAP = {
    cond:{PP:[[1,false],[2,false]], TT:[[2,true],[1,true]], AC:[[2,false],[1,false]], DA:[[1,true],[2,true]]},
    conj:NC, disjS:Object.assign({PP1:[[1,false],[2,false]], TT1:[[1,true],[2,true]]}, NC), disjI:NC
  };
  const mm = MAP[kind][mood];
  const comp = i => i===1 ? P1 : P2;
  const minor = {prop:comp(mm[0][0]), denied:mm[0][1]};
  const stated = {prop:comp(mm[1][0]), denied:mm[1][1]};
  const resolve = x => x.denied ? contraProp(x.prop) : x.prop;
  const q = {style:'prop', hkind:kind, mood, roles, P1, P2,
    minorRes: resolve(minor), resolvedConcl: resolve(stated),
    minorDenied: minor.denied, statedDenied: stated.denied,
    valid: HYP_MOODS[kind][mood]};
  const p1t = lcProp(pPropText(P1)), p2t = lcProp(pPropText(P2));
  q.lines = [
    kind==='conj'  ? `Not both: ${p1t}, and ${p2t}`
    : kind==='disjS' ? `Either ${p1t}, or ${p2t}, but not both`
    : kind==='disjI' ? `Either ${p1t}, or ${p2t}, or perhaps both`
    : `If ${p1t}, then ${p2t}`,
    pPropText(q.minorRes)
  ];
  q.concl = pPropText(q.resolvedConcl);
  return q;
}
function hcBuild(d, mode, kind, mood){
  if(d>=3 && Math.random()<0.5) return hcBuildProp(d, mode, kind, mood);
  const roles = makeTerms(mode, null);
  const q = {X:roles.S, Y:roles.P,
    subj: mode==='letters' ? {kind:'l', l:roles.M.l.toLowerCase()} : {kind:'n', name:rand(NAMES)}};
  let ant = {c:'A', neg:false}, cons = {c:'B', neg:false};
  if(kind==='cond' && d>=4){
    if(Math.random()<0.3) ant = {c:'A', neg:true};
    if(Math.random()<0.3) cons = {c:'B', neg:true};
  }
  q.major = {kind, ant, cons};
  const mc = hcMinorConcl(kind, mood, ant, cons);
  q.minor = mc.minor; q.stated = mc.concl;
  q.hkind = kind; q.mood = mood;
  q.excluded = hcExcluded(q.major);
  q.open = hcOpen(q.major, q.minor);
  const comp = hcConcl(q.major, q.minor);
  q.computed = comp;
  q.valid = !!(comp && comp.c===mc.concl.c && comp.neg===mc.concl.neg);
  q.lines = [hcMajorText(q), hcCompText(q, q.minor)];
  q.concl = hcCompText(q, mc.concl);
  q.style = 'sing';
  return q;
}
function genHypQ(d, mode, kind){
  const wantValid = Math.random()<0.5;
  let pool = Object.keys(HYP_MOODS[kind]).filter(m=>HYP_MOODS[kind][m]===wantValid);
  if(!pool.length) pool = Object.keys(HYP_MOODS[kind]);
  const q = hcBuild(d, mode, kind, rand(pool));
  q.kind = 'hyp';
  return q;
}
function genHypConclQ(d, mode){
  const kind = rand(d>=2 ? ['cond','conj','disjS','disjI'] : ['cond','conj']);
  /* the two fallacious strict moods are for judging only: given their minor, something does follow */
  const q = hcBuild(d, mode, kind, rand(Object.keys(HYP_MOODS[kind]).filter(m=>m!=='PP1' && m!=='TT1')));
  q.kind = 'hypc';
  if(q.style==='sing') q.expected = q.computed;   // {c,neg} or null
  else q.expectedProp = q.valid ? q.resolvedConcl : null;
  return q;
}
function hcNothing(q){ return q.style==='sing' ? !q.expected : !q.expectedProp; }
function checkHypAnswer(q, input){
  let s = input.toLowerCase().trim().replace(/[.!?]+$/,'').replace(/\s+/g,' ');
  s = s.replace(/^(therefore|so|thus|hence|ergo|∴)[,:]?\s+/,'');
  if(/^(none|nothing|no conclusion( follows)?|nothing follows|invalid|does not follow)$/.test(s))
    return {parsed:true, none:true, correct: hcNothing(q)};
  if(q.style==='prop'){
    let negPrefix = false;
    const mN = s.match(/^(?:it is not the case that|it is false that|not[:,]?)\s+(.+)$/);
    if(mN){ negPrefix = true; s = mN[1]; }
    const p = parseAnswer(s);
    if(!p) return {parsed:false};
    if(p.none) return {parsed:true, none:true, correct: hcNothing(q)};
    const ans = {parsed:true, none:false};
    if(!q.expectedProp){ ans.correct = false; return ans; }
    const want = negPrefix ? contraProp(q.expectedProp) : q.expectedProp;
    const su = normTerm(p.s), pu = normTerm(p.p), sk = termKey(want.S), pk = termKey(want.P);
    /* E and I convert simply, so either order of the terms says the same thing */
    ans.correct = p.c===want.t && ((su===sk && pu===pk) || ((want.t==='E' || want.t==='I') && su===pk && pu===sk));
    return ans;
  }
  const m = s.match(/^(.+?)\s+is\s+(not\s+)?(?:(?:a|an)\s+)?(.+)$/);
  if(!m) return {parsed:false};
  const subjOk = normTerm(m[1]) === normTerm(termLabel(q.subj));
  const neg = !!m[2];
  const predKey = normTerm(m[3].replace(/^(a|an)\s+/,''));
  const ans = {parsed:true, none:false, subjOk, neg, predKey};
  if(!q.expected){ ans.correct = false; return ans; }
  const t = hcTermOf(q, q.expected.c);
  ans.correct = subjOk && neg===q.expected.neg && predKey===termKey(t);
  return ans;
}
function hypMistake(q, saidValid){
  const k = hypMoodKey(q);
  if(!q.valid){
    if(k==='AC') return 'Perhaps the conditional was read backwards, as though “if B, then C” also said “if C, then B.” The consequent can be true from other causes, and so the diagram leaves the subject two possible regions.';
    if(k==='DA') return '“If B, then C” does not say “only if B, C.” Removing the antecedent does not remove the consequent; this error is the reverse of the mood that denies by denying.';
    if(k==='PPS') return 'In a strict disjunction the members exclude each other, so positing one removes the other. Concluding the other is to read “or” as “and.”';
    if(k==='TTS') return 'In a strict disjunction one member must hold, so removing one posits the other. Removing both at once would leave neither, which the disjunction forbids.';
    if(k==='PTI') return 'The marker matters: this “or” is the broad one, so the members may stand together and positing one removes nothing. Only the strict disjunction, marked “but not both,” allows the mood that denies by affirming.';
    return 'It is tempting to read the conjunctive as a disjunctive, as though one of the two must hold. But “not both” asserts neither, and both members may fail together.';
  }
  if(k==='PP') return 'The conditional asserts exactly this, that if the antecedent is granted, the consequent must be granted.';
  if(k==='TT') return 'The mood that denies by denying reasons from the consequent back to the antecedent, and so it seems suspect; but once the consequent is denied, no case remains in which the antecedent could hold.';
  if(k==='TPS'||k==='TPI') return 'The disjunction asserts that at least one member holds, so if one is denied, the other must be granted. The mood that affirms by denying is the proper mood of the disjunctive.';
  if(k==='PTS') return 'Marked “but not both,” this disjunction is strict: its members exclude each other, so the mood that denies by affirming holds here as it does for the conjunctive.';
  return 'The conjunctive denies that its members hold together, so if one member holds, the other does not. The mood that denies by affirming is its one lawful mood.';
}
function hypcMistake(q, ans){
  const k = hypMoodKey(q);
  if(hcNothing(q) && ans && !ans.none)
    return HYP_INFO[k].why + ' Students supply the missing conclusion out of habit; here the mood is fallacious and nothing follows.';
  if(!hcNothing(q) && ans && ans.none)
    return `Something does follow: this is ${HYP_INFO[k].en}. ${HYP_INFO[k].why}`;
  if(q.style==='prop')
    return 'The mood posits and removes whole propositions. The question is which component the minor posits or denies (to deny is to assert the contradictory); the other is then posited or removed accordingly.';
  if(ans && !ans.subjOk)
    return `The conclusion concerns ${termLabel(q.subj)} (the syllogism posits or removes a predicate of that one subject).`;
  if(q.expected && ans && ans.neg!==q.expected.neg)
    return 'The quality matters: the question is whether the premises place the subject inside the other predicate or shut it out.';
  return 'To locate the subject, we shade what the major forbids, place the subject where the minor puts it, and read off what region remains.';
}

/* ================================================================
   DIDACTIC READOUTS — interpret a freely-marked diagram
   ================================================================ */
function readout2(marks, la, lb){
  const props = [], warns = [];
  /* a term whose whole circle is shaded has nothing under it, so no affirmative about it is listed */
  if(marks.A==='shade' && marks.AB!=='shade')  props.push(`All ${la} are ${lb}`);
  if(marks.B==='shade' && marks.AB!=='shade')  props.push(`All ${lb} are ${la}`);
  if(marks.AB==='shade') props.push(`No ${la} are ${lb}`);
  if(marks.AB==='x')     props.push(`Some ${la} are ${lb}`);
  if(marks.A==='x')      props.push(`Some ${la} are not ${lb}`);
  if(marks.B==='x')      props.push(`Some ${lb} are not ${la}`);
  if(marks.A==='shade' && marks.AB==='shade')
    warns.push(`the whole of “${la}” is declared empty, so no affirmative proposition with “${la}” as its subject can be true`);
  if(marks.B==='shade' && marks.AB==='shade')
    warns.push(`the whole of “${lb}” is declared empty, so no affirmative proposition with “${lb}” as its subject can be true`);
  return {props, warns};
}
function cellDesc3(r, labs){
  const ins = ['S','M','P'].filter(k=>inRg(r,k)).map(k=>labs[k]);
  const outs = ['S','M','P'].filter(k=>!inRg(r,k)).map(k=>labs[k]);
  return `things that are ${ins.join(' and ')}${outs.length ? ' but not ' + outs.join(' or ') : ''}`;
}
function readout3(marks, labs){
  const shaded = new Set(REGIONS3.filter(r=>marks[r]==='shade'));
  const used = new Set();
  const props = [], warns = [];
  const emptied = X => REGIONS3.filter(r=>inRg(r,X)).every(r=>shaded.has(r));   /* nothing falls under X */
  const pairs = [['S','M'],['S','P'],['M','P']];
  for(const pr of pairs){
    const X = pr[0], Y = pr[1];
    for(const d of [[X,Y],[Y,X]]){
      const diff = zone3(d[0], d[1], 'diff');
      if(diff.every(r=>shaded.has(r))){
        if(!emptied(d[0])) props.push(`All ${labs[d[0]]} are ${labs[d[1]]}`);
        diff.forEach(c=>used.add(c));
      }
    }
    const inter = zone3(X, Y, 'int');
    if(inter.every(r=>shaded.has(r))){
      props.push(`No ${labs[X]} are ${labs[Y]}`);
      inter.forEach(c=>used.add(c));
    }
  }
  const frags = [];
  for(const r of REGIONS3)
    if(shaded.has(r) && !used.has(r))
      frags.push(`the region of ${cellDesc3(r, labs)} is declared empty, a claim narrower than any single categorical proposition among these terms`);
  const xset = new Set();
  for(const r of REGIONS3) if(marks[r]==='x'){
    for(const pr of pairs){
      const X = pr[0], Y = pr[1], inX = inRg(r,X), inY = inRg(r,Y);
      if(inX && inY) xset.add(`Some ${labs[X]} are ${labs[Y]}`);
      else if(inX) xset.add(`Some ${labs[X]} are not ${labs[Y]}`);
      else if(inY) xset.add(`Some ${labs[Y]} are not ${labs[X]}`);
    }
  }
  for(const T of ['S','M','P'])
    if(REGIONS3.filter(r=>inRg(r,T)).every(r=>shaded.has(r)))
      warns.push(`the whole of “${labs[T]}” is declared empty, so no affirmative proposition with “${labs[T]}” as its subject can be true`);
  return {props, frags, xreads:Array.from(xset), warns};
}
/* What the marks force about S and P (syllogism mode).
   A universal S–P proposition counts as a CONCLUSION only when the
   premise-shading alone (the fully-shaded lenses of the S–M and M–P
   pairs) secures it; if only a direct marking of the S–P zone secures
   it, it is reported as a further assertion, not an inference. */
function spConsequences(marks, labs){
  const shadedAll = new Set(REGIONS3.filter(r=>marks[r]==='shade'));
  const xs = REGIONS3.filter(r=>marks[r]==='x').map(r=>({regions:[r], kind:'def'}));
  const prem = new Set();
  for(const d of [['S','M'],['M','S'],['M','P'],['P','M']]){
    const diff = zone3(d[0], d[1], 'diff');
    if(diff.every(r=>shadedAll.has(r))) diff.forEach(c=>prem.add(c));
  }
  for(const pr of [['S','M'],['M','P']]){
    const inter = zone3(pr[0], pr[1], 'int');
    if(inter.every(r=>shadedAll.has(r))) inter.forEach(c=>prem.add(c));
  }
  const fullDiag = {shaded:shadedAll, xs, importTerm:null};
  const premDiag = {shaded:prem, xs, importTerm:null};
  const derived = [], direct = [], withImport = [];
  let eDone = false, iDone = false;
  for(const dir of [['S','P'],['P','S']]){
    const s = dir[0], p = dir[1];
    const T = {A:`All ${labs[s]} are ${labs[p]}`, E:`No ${labs[s]} are ${labs[p]}`,
               I:`Some ${labs[s]} are ${labs[p]}`, O:`Some ${labs[s]} are not ${labs[p]}`};
    const satF = {}, satP = {};
    for(const c of TYPES){
      satF[c] = conclSatisfiedFor(fullDiag, c, s, p);
      satP[c] = conclSatisfiedFor(premDiag, c, s, p);
    }
    const none = REGIONS3.filter(r=>inRg(r,s)).every(r=>shadedAll.has(r));   /* nothing falls under the subject, so no affirmative */
    if(satP.A && !none) derived.push(T.A);
    else if(satF.A && !none) direct.push(T.A);
    if(!eDone){
      if(satP.E){ derived.push(T.E); eDone = true; }
      else if(satF.E){ direct.push(T.E); eDone = true; }
    }
    if(satF.I && !satF.A && !iDone){ derived.push(T.I); iDone = true; }
    if(satF.O && !satF.E) derived.push(T.O);
    for(const c of ['I','O']){
      if(satF[c] || (c==='I' && (satF.A || iDone)) || (c==='O' && satF.E)) continue;
      const clone = {shaded:prem, xs:xs.slice(), importTerm:null};
      if(tryImport(clone, c, s, p)){
        /* the universal affirmative, if any, whose shading asserts that the term has members */
        const X = clone.importTerm;
        const Y = ['S','M','P'].find(y=>y!==X && zone3(X, y, 'diff').every(r=>shadedAll.has(r)));
        const src = Y ? `All ${labs[X]} are ${labs[Y]}` : '';
        withImport.push(`${T[c]}, if something is “${labs[X]}”${src ? `, as “${src}” asserts` : ' (nothing in the diagram asserts this)'}`);
        if(c==='I') iDone = true;
      }
    }
  }
  return {plain:derived, direct, withImport};
}

/* ================================================================
   SETS XII–XIII — THE MODALS (scholastic, not modern)
   After John of St. Thomas: the four modes; equipollences (the
   mnemonic table of Amabimus, Edentuli, Iliace, Purpurea); the
   modal square; the composite and divided senses; and the modal
   syllogism after Aristotle (Prior Analytics I.9), whom the Thomist
   school follows: in the first figure a necessary major with an
   assertoric minor concludes necessarily.
   Semantics by sense-distinction, not possible worlds.
   ================================================================ */
const M_CORNERS = ['Np','Nn','Pp','Pn'];   // necessary / impossible / possible / possible-not
function cornerOf(expr){
  let m = expr.mode, dn = !!expr.dictumNeg;
  if(m==='imp'){ m='nec'; dn=!dn; }
  if(expr.modeNeg){
    if(m==='nec'){ m='poss'; dn=!dn; } else { m='nec'; dn=!dn; }
  }
  return (m==='nec'?'N':'P') + (dn?'n':'p');
}
function exprText(expr, sn, pd){
  const w = {nec:'necessary', poss:'possible', imp:'impossible'}[expr.mode];
  return `It is ${expr.modeNeg?'not ':''}${w} that ${sn} ${expr.dictumNeg?'is not':'is'} ${pd}`;
}
function cornerClean(c){
  if(c==='Np') return {mode:'nec'};
  if(c==='Nn') return {mode:'imp'};
  if(c==='Pp') return {mode:'poss'};
  return {mode:'poss', dictumNeg:true};
}
const CORNER_NAME = {Np:'necessary', Nn:'impossible', Pp:'possible', Pn:'possible not'};
function cornerPhrase(c, sn, pd){ return exprText(cornerClean(c), sn, pd); }
function modalSubj(mode, roles){
  return mode==='letters' ? roles.M.l.toLowerCase() : rand(NAMES);
}
function modalPred(mode, roles){
  return roles.S.kind==='L' ? roles.S.l : art(roles.S.s)+' '+roles.S.s;
}
function genModalEquipQ(d, mode){
  const roles = makeTerms(mode, null);
  const sn = modalSubj(mode, roles), pd = modalPred(mode, roles);
  const target = rand(M_CORNERS);
  const dressings = [];
  for(const m of ['nec','poss','imp']) for(const mn of [false,true]) for(const dn of [false,true]){
    const e = {mode:m, modeNeg:mn, dictumNeg:dn};
    const negs = (mn?1:0)+(dn?1:0);
    if(cornerOf(e)!==target || negs===0) continue;
    if(d<3 && negs>1) continue;
    dressings.push(e);
  }
  const e1 = dressings.length ? rand(dressings) : cornerClean(target);
  const equip = Math.random()<0.5;
  const c2 = equip ? target : rand(M_CORNERS.filter(c=>c!==target));
  return {kind:'modal', sub:'equip', sn, pd, c1:target, c2, valid:equip,
    t1: exprText(e1, sn, pd), t2: cornerPhrase(c2, sn, pd)};
}
function modalEquipMistake(q){
  if(q.valid)
    return 'The negations are folded step by step: “impossible” is “necessary not”; a negation <em>before</em> the mode turns “necessary” into “possible not” and “possible” into “necessary not”; a negation <em>after</em> the mode changes only the dictum (what is said). Both expressions come to the same corner.';
  const pair = [q.c1, q.c2].sort().join('');
  if(pair==='NnPn') return '“Not necessary” is not “impossible”: denying the stronger mode grants only the weaker denial, possible-not. This is the commonest modal slip.';
  if(pair==='NpPp') return '“Possible” does not rise to “necessary,” since the inference from the possible to the necessary does not hold.';
  if(pair==='NnPp' || pair==='NpPn') return 'These are contradictories, not equipollents (equal in force), since they always take opposite truth-values.';
  if(pair==='NpNn') return 'These are contraries, both false of whatever is contingent, and not equipollents.';
  if(pair==='PpPn') return 'These are subcontraries, both true of whatever is contingent, and not equipollents.';
  return 'Each expression is reduced to its corner of the modal square, and the corners are compared.';
}
const MSQ_PAIR = {
  contradictory: [['Np','Pn'],['Pn','Np'],['Nn','Pp'],['Pp','Nn']],
  contrary:      [['Np','Nn'],['Nn','Np']],
  subcontrary:   [['Pp','Pn'],['Pn','Pp']],
  subalternDown: [['Np','Pp'],['Nn','Pn']],
  subalternUp:   [['Pp','Np'],['Pn','Nn']]
};
const MREL_TEXT = {
  contradictory:'contradictories on the modal square, and so always of opposite truth-value',
  contrary:'contraries, which are never both true, though both fail of the contingent',
  subcontrary:'subcontraries, which are never both false, though both hold of the contingent',
  subalternDown:'in subalternation, since the inference from the necessary to the possible holds, and truth descends from the stronger mode',
  subalternUp:'in subalternation, so that falsity ascends from the weaker mode to the stronger, but truth does not ascend'
};
function genModalSquareQ(d, mode){
  const roles = makeTerms(mode, null);
  const sn = modalSubj(mode, roles), pd = modalPred(mode, roles);
  const rels = ['contradictory','contrary'].concat(d>=2 ? ['subcontrary','subalternDown','subalternUp'] : []);
  const rel = rand(rels), pr = rand(MSQ_PAIR[rel]), given = rand(['T','F']);
  return {kind:'modal', sub:'msq', rel, given, sn, pd, ca:pr[0], cb:pr[1],
    t1: cornerPhrase(pr[0], sn, pd), t2: cornerPhrase(pr[1], sn, pd), answer: sqAnswer(rel, given)};
}
function modalSquareMistake(q){
  if(q.rel==='contrary' && q.given==='F')
    return '“Necessary” and “impossible” may both fail, precisely of whatever is contingent either way. The true contradictory of “necessary” is “possible not,” not “impossible.”';
  if(q.rel==='subcontrary' && q.given==='T')
    return '“Possible” and “possible not” may both be true, namely of everything contingent. Only their joint falsehood is excluded.';
  if(q.rel==='subalternDown' && q.given==='F')
    return q.ca==='Nn'
      ? 'Falsity does not descend. What is not impossible is possible; whether it is possibly not is left undetermined.'
      : 'Falsity does not descend. What is not necessary is possibly not; whether it is possible is left undetermined.';
  if(q.rel==='subalternUp' && q.given==='T')
    return 'Truth does not ascend, since the inference from the possible to the necessary does not hold. Only falsity passes from the weaker mode to the stronger.';
  return 'Contradictories on the modal square always disagree; for the rest, the question is what the square forbids, and what it does not forbid remains undetermined.';
}
/* the composite and the divided sense — sensus compositus / divisus */
const SENSE_POOL = [
  {sent:'The man who is seated can walk', comp:false, div:true,
   why:'Taken in the composite sense, it claims sitting and walking at once, which is impossible. Taken in the divided sense, it claims of the seated man the power to walk, which is true, for sitting does not destroy the power.'},
  {sent:'The white thing can be black', comp:false, div:true,
   why:'Nothing can be white and black at once in the same respect; but the white thing can come to be black.'},
  {sent:'The runner can rest', comp:false, div:true,
   why:'He cannot rest while running, so the compound is impossible; but the power to rest belongs to him.'},
  {sent:'The sleeping man can be awake', comp:false, div:true,
   why:'Sleeping and waking at once is impossible; but waking is in his power.'},
  {sent:'The young man can be old', comp:false, div:true,
   why:'Being young and old together is excluded; but he can become old.'},
  {sent:'The sighted man can be blind', comp:false, div:true,
   why:'He cannot be sighted and blind at once; but sight can be lost, so privation is possible for the one who possesses sight.'},
  {sent:'A man is necessarily an animal', comp:true, div:true,
   why:'The predicate belongs by essence, so the dictum is necessary, and of each man the predicate holds of necessity.'},
  {sent:'A triangle necessarily has three sides', comp:true, div:true,
   why:'The predicate is essential in both senses: the dictum cannot be false, and of each triangle the property holds necessarily.'},
  {sent:'The musician can build', comp:true, div:true,
   why:'The two are compossible (nothing hinders the musician from building while he is a musician), and the power belongs to him.'},
  {sent:'The one who is seated is necessarily seated', comp:true, div:false,
   why:'In the composite sense (“necessarily: the seated is seated”) the dictum cannot be false, so it is true. In the divided sense it would make sitting essential to the man, which is false, for he sits contingently. The famous sophism depends on this ambiguity.'},
  {sent:'The white thing is necessarily white', comp:true, div:false,
   why:'It is true in the composite sense, since whatever is white, is white; it is false in the divided sense, since whiteness does not belong to the thing of necessity.'},
  {sent:'A man can be a stone', comp:false, div:false,
   why:'It is true in neither sense: the essence of man excludes it, so man has no power to become a stone, and the compound is impossible.'},
  {sent:'A horse can be a man', comp:false, div:false,
   why:'It is true in neither sense: natures do not pass from one kind to another, so the compound is impossible and the subject has no such power.'},
  {sent:'A bachelor can be married', comp:false, div:true,
   why:'In the composite sense (“possibly: a bachelor is married”) it is contradictory, for no one is married while unmarried. In the divided sense it is true, since the man who is a bachelor has the power to marry.'},
  {sent:'The silent man can speak', comp:false, div:true,
   why:'He cannot speak while silent, since speaking in silence is impossible. But the power of speech remains his.'},
  {sent:'The winner of the race could have lost', comp:false, div:true,
   why:'In the composite sense (“possibly: the winner loses”) it contradicts itself. In the divided sense it is true, since the man who in fact won might have lost.'},
  {sent:'The blind man can see', comp:false, div:false,
   why:'It is false in both senses: seeing while blind is contradictory, and blindness is a privation, so the power itself is gone, not merely unexercised.'},
  {sent:'Fire can be cold', comp:false, div:false,
   why:'On the classical account heat belongs to fire’s nature, so the compound is impossible, and fire has no power to become cold.'},
  {sent:'The literate man is necessarily literate', comp:true, div:false,
   why:'In the composite sense (“necessarily: the literate is literate”) it cannot be false. In the divided sense it fails, because literacy is acquired and belongs to no one by necessity.'}
];
function genModalSenseQ(){
  const item = recentPick(SENSE_POOL, x=>x.sent);
  const answer = item.comp && item.div ? 'both' : item.comp ? 'comp' : item.div ? 'div' : 'neither';
  return {kind:'modal', sub:'sense', item, answer};
}
const SENSE_LABELS = ['In the composite sense only','In the divided sense only','In both senses','In neither sense'];
const SENSE_VALUES = ['comp','div','both','neither'];
function modalSenseNote(){
  return 'The two readings give two verdicts, and the difference is one of <em>scope</em>. In the <strong>composite</strong> sense the mode governs the whole proposition <em>composed</em> of its parts, taken together as one; the question is <em>whether the whole (subject with predicate, both at once) is possible or necessary</em>. In the <strong>divided</strong> sense the mode’s scope is <em>divided off</em> and narrowed to the subject alone; the question is <em>whether this subject, as it actually is, has the power (or the necessity) claimed</em>, even if it cannot exercise it just now. So “the seated man can walk” is false in the composite sense (seated and walking together is impossible) but true in the divided sense (the man himself keeps the power to walk).';
}
/* small-print helps shown above each modal question */
const MODAL_GLOSS = {
  sense: 'In the <em>composite sense</em> the mode governs the whole proposition <em>composed</em> of its parts, taken together at once, and asks whether that whole is possible or necessary. &ensp;·&ensp; In the <em>divided sense</em> the mode’s scope is narrowed to the subject alone, and asks whether the thing itself has the power (or necessity), even if not while it is as it now is.',
  equip: '<em>Equipollent</em> means equal in force: the same meaning and truth-value, and the same corner of the square (though the words differ). &ensp;·&ensp; The <em>laws</em> are these: “impossible” = “necessary not” · a NOT <em>before</em> the mode changes the corner (“not possible” = “impossible”; “not necessary” = only “possible not”) · a NOT <em>after</em> the mode negates the content alone.',
  msq: 'On <em>the modal square</em>, necessary and impossible are contraries, never both true &ensp;·&ensp; possible and possible-not are subcontraries, never both false &ensp;·&ensp; necessary↔︎possible-not and impossible↔︎possible are contradictories &ensp;·&ensp; truth descends: necessary ⇒ possible'
};
/* the modal syllogism. Aristotle (Prior Analytics I.9): in the first figure a
   necessary major with an assertoric minor gives a necessary conclusion, and an
   assertoric major with a necessary minor only an assertoric one. Outside the
   first figure Aristotle's rules for mixing necessary and assertoric premises
   vary by mood (I.10–11), so that mixture is not generated there. Contingent
   premises are generated only where Aristotle's rule is simple: in the first
   figure with a contingent major and a contingent or assertoric minor
   (I.14–15), and in the third figure with contingent or assertoric premises
   (I.20–21), the conclusion is contingent; in the second figure two contingent
   premises give nothing (I.17). Contingent premises are never mixed with
   necessary ones, nor used in the fourth figure, which Aristotle does not have,
   nor set on a form that is invalid without the modes. */
const MOD_RANK = {nec:3, assert:2, cont:1};
const MOD_PRE = {nec:'Necessarily, ', assert:'', cont:'Contingently, '};
const MOD_NAME = {nec:'necessary', assert:'assertoric', cont:'contingent'};
/* the pairs of modes (major, minor) the drill joins in each figure */
function modalPairs(fig, d){
  const pairs = [['nec','nec'], ['assert','assert']];
  if(fig===1) pairs.push(['nec','assert'], ['assert','nec']);
  if(d>=3){
    if(fig===1) pairs.push(['cont','cont'], ['cont','assert']);
    if(fig===2) pairs.push(['cont','cont']);
    if(fig===3) pairs.push(['cont','cont'], ['cont','assert'], ['assert','cont']);
  }
  return pairs;
}
/* a valid form in the second figure with two contingent premises */
const modalNone = (fig, mods) => fig===2 && mods[0]==='cont' && mods[1]==='cont';
const MODAL_NONE_NOTE = 'Nothing follows. In the second figure two contingent premises give no conclusion, whatever their quantity or quality (Aristotle, <em>Prior Analytics</em> I.17).';
function modalConclusion(fig, mods){
  if(modalNone(fig, mods)) return 'none';
  if(fig===1 && mods[0]==='nec' && mods[1]==='assert') return 'nec';
  return MOD_RANK[mods[0]] <= MOD_RANK[mods[1]] ? mods[0] : mods[1];
}
/* the rule that settles the mode, as a clause for feedback */
function modalRuleClause(q){
  const m = q.mods;
  if(q.fig===1 && m[0]==='nec' && m[1]==='assert')
    return 'in the first figure a necessary major premise with a plain minor premise gives a necessary conclusion, because what belongs necessarily to everything under the middle term belongs necessarily to whatever falls under it (Aristotle, <em>Prior Analytics</em> I.9)';
  if(q.fig===1 && m[0]==='assert' && m[1]==='nec')
    return 'in the first figure a plain major premise with a necessary minor premise gives only a plain conclusion, because the major premise says only that the predicate belongs, not that it must (Aristotle, <em>Prior Analytics</em> I.9)';
  if(m.indexOf('cont')>=0)
    return 'in the first and third figures a contingent premise joined to a contingent or plain premise gives a contingent conclusion (<em>Prior Analytics</em> I.14–15, 20–21)';
  return 'both premises have the same mode';
}
function genModalSyllQ(d, mode){
  const base = genValidityQ(d, mode);
  /* contingent premises only on forms valid without the modes: on an invalid
     form Aristotle and St. Albert would complete some moods by converting a
     contingent premise to the opposite quality, whereas John of St. Thomas takes
     the contingent as the possible, which has no such conversion */
  /* in the third figure a plain negative major with a contingent minor (Felapton, Ferison, Bocardo) is not
     asked: reduced to the first figure, it shows only that the predicate need not belong (I.15, 21) */
  const negMajor = base.fig===3 && 'EO'.indexOf(base.mood[0])>=0;
  const pairs = modalPairs(base.fig, d).filter(p => (base.valid || p.indexOf('cont')<0)
    && !(negMajor && p[0]==='assert' && p[1]==='cont'));
  /* in the second figure, half the valid items set two contingent premises */
  const mods = (base.valid && base.fig===2 && d>=3 && Math.random()<0.5) ? ['cont','cont'] : rand(pairs).slice();
  const weaker = MOD_RANK[mods[0]] <= MOD_RANK[mods[1]] ? mods[0] : mods[1];
  const answer = base.valid ? modalConclusion(base.fig, mods) : 'none';
  const mlines = base.lines.map((l,i)=> MOD_PRE[mods[i]] ? MOD_PRE[mods[i]]+decap(l) : l);
  return Object.assign(base, {kind:'modsyll', mods, weaker, answer, mlines,
    modalNone: base.valid && modalNone(base.fig, mods)});
}
const MODSYLL_LABELS = ['Necessarily','Assertorically','Contingently','Nothing follows'];
const MODSYLL_VALUES = ['nec','assert','cont','none'];
function modalSyllMistake(q, choice){
  if(q.modalNone) return 'The form is valid, but the modes of the premises also decide whether anything follows. Aristotle shows that in the second figure two contingent premises give no conclusion in any mood (<em>Prior Analytics</em> I.17).';
  if(q.answer==='none') return mistakeNoteValidity(q, 'english');
  if(choice==='none') return mistakeNoteValidity(q, 'english');
  if(q.fig===1 && q.mods[0]==='nec' && q.mods[1]==='assert' && choice==='assert')
    return 'This answer follows the rule of Theophrastus, Aristotle’s successor at the Lyceum, that the conclusion follows the weaker premise in mode. Aristotle holds otherwise for the first figure: a necessary major premise with a plain minor premise gives a necessary conclusion, because what belongs necessarily to everything under the middle term belongs necessarily to whatever falls under it (<em>Prior Analytics</em> I.9). The Thomist school follows Aristotle, and so does this course.';
  if(MOD_RANK[choice] > MOD_RANK[q.answer])
    return q.fig===1 && q.mods[0]==='assert' && q.mods[1]==='nec'
      ? 'In the first figure the major premise settles how the predicate belongs. Here the major premise is plain, so the conclusion is plain, even though the minor premise is necessary (Aristotle, <em>Prior Analytics</em> I.9).'
      : 'The conclusion here can be no stronger in mode than the weaker premise, since '+modalRuleClause(q)+'.';
  if(choice==='cont')
    return 'This answer says that the opposite can also hold, and the premises do not show that. The conclusion follows in the '+MOD_NAME[q.answer]+' mode, since '+modalRuleClause(q)+'.';
  return 'This answer weakens further than the premises require: the conclusion follows in the '+MOD_NAME[q.answer]+' mode, since '+modalRuleClause(q)+'.';
}
/* small SVG of the modal square for feedback */
function modalSquareSvg(hl){
  const P = {Np:[115,50], Nn:[325,50], Pp:[115,190], Pn:[325,190]};
  const box = (k)=>{
    const on = hl.indexOf(k)>=0;
    return `<rect x="${P[k][0]-62}" y="${P[k][1]-20}" width="124" height="40" rx="0"
      fill="${on?'var(--accent)':'var(--card)'}" stroke="var(--frame)"/>
      <text x="${P[k][0]}" y="${P[k][1]+6}" text-anchor="middle" font-size="15" font-style="italic"
      fill="${on?'var(--paper)':'var(--ink)'}" font-family="inherit">${CORNER_NAME[k]}</text>`;
  };
  const line = (a,b)=>`<line x1="${P[a][0]}" y1="${P[a][1]}" x2="${P[b][0]}" y2="${P[b][1]}" stroke="var(--line)" stroke-width="1.4"/>`;
  const lbl = (x,y,t)=>`<text x="${x}" y="${y}" text-anchor="middle" font-size="12" font-style="italic" fill="var(--ink-soft)" font-family="inherit">${t}</text>`;
  return `<svg viewBox="0 0 440 240" class="venn" style="max-width:330px" xmlns="http://www.w3.org/2000/svg">
    ${line('Np','Nn')}${line('Pp','Pn')}${line('Np','Pp')}${line('Nn','Pn')}${line('Np','Pn')}${line('Nn','Pp')}
    ${lbl(220,42,'contraries')}${lbl(220,208,'subcontraries')}${lbl(220,114,'contradictories')}
    ${lbl(70,124,'subalternation')}${lbl(370,124,'subalternation')}
    ${box('Np')}${box('Nn')}${box('Pp')}${box('Pn')}</svg>`;
}

/* ================================================================
   ARGUMENTS IN THE WILD (expanded) — categorical, hypothetical,
   conjunctive, and modal syllogisms in ordinary dress.
   ================================================================ */
/* frames that keep complex premises apart with punctuation, since a
   conditional or conjunctive premise may itself contain “and” */
const WILD_FRAMES_EASY = [
  (p1,p2,c)=>`${p1} ${p2} Therefore, ${decap(c)}`,
  (p1,p2,c)=>`${p2} And ${decap(p1)} So ${decap(c)}`,
  (p1,p2,c)=>`${p1} Now ${decap(p2)} It follows that ${decap(c)}`
];
const WILD_FRAMES_HARD = [
  (p1,p2,c)=>`${stripDot(c)}, for ${decap(stripDot(p1))}; and ${decap(stripDot(p2))}.`,
  (p1,p2,c)=>`${c} After all, ${decap(stripDot(p1))}; and ${decap(stripDot(p2))}.`
];
function proseWrap(d, p1, p2, c){
  const frames = d>=3 ? WILD_FRAMES_EASY.concat(WILD_FRAMES_HARD) : WILD_FRAMES_EASY;
  return rand(frames)(p1+'.', p2+'.', c+'.');
}
function genWildHypQ(d){
  const q = genHypQ(d, 'english', rand(['cond','conj','disjS','disjI']));
  q.prose = proseWrap(d, q.lines[0], q.lines[1], q.concl);
  return q;
}
function genWildModalQ(d){
  const base = genModalSyllQ(d, 'english');
  let stated, valid;
  if(!base.valid){
    stated = rand(['nec','assert','cont']); valid = false;
  } else if(base.modalNone){
    stated = 'cont'; valid = false;      // second figure, both premises contingent
  } else {
    const strongerOpts = ['nec','assert','cont'].filter(m=>MOD_RANK[m]>MOD_RANK[base.answer]);
    if(Math.random()<0.5 || !strongerOpts.length){ stated = base.answer; valid = true; }
    else { stated = rand(strongerOpts); valid = false; }   // peiorem violation
  }
  const cSent = stated==='assert' ? base.concl : MOD_PRE[stated] + decap(base.concl);
  return {kind:'wildmod', valid, stated, base,
    prose: proseWrap(d, base.mlines[0], base.mlines[1], cSent),
    standard: {lines: base.mlines, concl: cSent}};
}

/* ================================================================
   SETS I–II — DEFINITION AND DIVISION (John of St. Thomas)
   The first operation of the intellect. Rules of definition:
   convertible with the defined; clearer than it; not circular;
   positive where a positive can be had; brief — proximate genus
   and specific difference. Rules of division: the members together
   equal the whole; they are mutually opposed; one basis, no leap.
   ================================================================ */
/* Some question material is a single term (“Number into the even and the odd”)
   and some is a run of sentences that already ends in a full stop. Add one only
   where one is wanted. */
const endPunct = t => /[.!?…”"']$/.test(String(t||'').trim());
const stop = t => endPunct(t) ? '' : '.';
function mc4Make(spec){
  const opts = spec.options.slice();
  for(let i=opts.length-1;i>0;i--){ const j=Math.floor(Math.random()*(i+1)); const t=opts[i]; opts[i]=opts[j]; opts[j]=t; }
  return {kind:'mc4', prompt:spec.prompt||'', promptRaw:spec.promptRaw||'', ruleShow:spec.ruleShow||'',
          options:opts, correctIdx:opts.indexOf(spec.correct),
          correctIdxs:[spec.correct].concat(spec.alsoCorrect||[]).map(c=>opts.indexOf(c)),
          why:spec.why, rules:spec.rules, mcInstr:spec.mcInstr};
}
const DEF_RULES = 'The rules of definition: it must fit exactly the thing defined (no more, no less) and be clearer than it; it must not contain the term being defined; it should say what a thing is rather than what it is not, wherever it can; and it should be brief, giving the nearest kind (genus) and the difference that marks the thing off, with no wasted words.';
const DIV_RULES = 'The rules of division: the members together must cover the whole, leaving nothing out; they must not overlap, so that nothing falls under two of them at once; every member must actually belong to the whole being divided; and the whole division must be made on a single basis.';
/* Rule-in-view: the rule is displayed with every question, so nothing is
   presupposed; the candidates are everyday definitions whose soundness or
   fault is visible to ordinary knowledge. */
/* Tiers: 1 = homely (retired at the highest levels), 2 = classical but plain,
   3 = subtle, drawn from Aristotle and St. Thomas. */
const DEF_ITEMS = [
  {tier:1, name:'a triangle', sound:'A triangle is a plane figure with three straight sides',
   broad:'A triangle is a figure', narrow:'A triangle is a figure with three equal sides',
   circ:'A triangle is a triangular figure', neg:'A triangle is a figure that is not four-sided',
   met:'A triangle is geometry’s arrowhead', extra:'A triangle is a plane figure with three straight sides, drawn with a ruler'},
  {tier:1, name:'a square', sound:'A square is a quadrilateral with equal sides and right angles',
   broad:'A square is a quadrilateral', narrow:'A square is a small quadrilateral with equal sides and right angles',
   circ:'A square is a square-shaped quadrilateral', neg:'A square is a quadrilateral that is not oblong',
   met:'A square is the bricklayer’s ideal', extra:'A square is a quadrilateral with equal sides, right angles, and four corners'},
  {tier:1, name:'a bachelor', sound:'A bachelor is an unmarried man', negSound:true,
   broad:'A bachelor is a man', narrow:'A bachelor is an unmarried man who dines alone',
   circ:'A bachelor is a man in the state of bachelorhood',
   met:'A bachelor is a ship that never found its harbor', extra:'A bachelor is an unmarried man without a wife'},
  {tier:1, name:'an island', sound:'An island is land surrounded by water',
   broad:'An island is a piece of land', narrow:'An island is land surrounded by warm seas',
   circ:'An island is an insular stretch of land', neg:'An island is land that is not joined to the mainland',
   met:'An island is a jewel set in the sea'},
  {tier:1, name:'a window', sound:'A window is an opening in a wall made to admit light',
   broad:'A window is an opening', narrow:'A window is an opening in a wall made to admit the morning sun',
   circ:'A window is an opening fitted with window-glass', neg:'A window is an opening that is not a door',
   met:'A window is the eye of a house'},
  {tier:1, name:'a clock', sound:'A clock is an instrument for measuring time',
   broad:'A clock is an instrument', narrow:'A clock is an instrument for measuring the hours of the night',
   circ:'A clock is an instrument that keeps clock-time', neg:'A clock is an instrument that is not a calendar',
   met:'A clock is the heartbeat of the household', extra:'A clock is an instrument for measuring time as it passes'},
  {tier:1, name:'a widow', sound:'A widow is a woman whose husband has died',
   broad:'A widow is a woman', narrow:'A widow is an aged woman whose husband has died',
   circ:'A widow is a woman in widowhood',
   met:'A widow is winter after summer'},
  {tier:1, name:'a key', sound:'A key is a shaped instrument made to open a lock',
   broad:'A key is an instrument', narrow:'A key is a shaped iron instrument made to open the lock of a door',
   circ:'A key is the keying-piece that unlocks a lock', neg:'A key is an instrument that is not a hammer',
   met:'A key is the tongue that speaks to the lock', extra:'A key is a shaped instrument, carried in the pocket, made to open a lock'},
  {tier:1, name:'a ladder', sound:'A ladder is a set of rungs joined by rails, made for climbing',
   broad:'A ladder is a thing made for climbing', narrow:'A ladder is a set of wooden rungs joined by rails, made for climbing',
   circ:'A ladder is a laddered frame for climbing', neg:'A ladder is a way up that is not a stair',
   met:'A ladder is a road stood on end', extra:'A ladder is a set of rungs joined by rails, made and used for the purpose of climbing up'},
  {tier:2, name:'man', sound:'Man is a rational animal',
   broad:'Man is an animal', narrow:'Man is a rational animal that studies geometry',
   circ:'Man is a man that reasons', neg:'Man is that which is not irrational',
   met:'Man is a reed that thinks', extra:'Man is a rational animal able to laugh'},
  {tier:2, name:'a house', sound:'A house is a building made for people to live in',
   broad:'A house is a building', narrow:'A house is a shelter built of stone',
   circ:'A house is a dwelling in which one is housed',
   met:'A house is a man’s shell', extra:'A house is a shelter with walls, a roof, and a door, keeping off wind, rain, sun, and cold'},
  {tier:2, name:'a number', sound:'A number is a multitude composed of units',
   broad:'A number is a quantity', narrow:'A number is a multitude of tens',
   circ:'A number is a numbered multitude',
   met:'A number is the shadow of quantity'},
  {tier:2, name:'ice', sound:'Ice is water solidified by cold',
   broad:'Ice is a solid', narrow:'Ice is water frozen in the mountains',
   circ:'Ice is icy water', neg:'Ice is water that is not liquid',
   met:'Ice is winter’s glass', extra:'Ice is water solidified by cold into hardness'},
  {tier:2, name:'an eclipse', sound:'An eclipse is a loss of light caused by another body coming between',
   broad:'An eclipse is a darkening', narrow:'An eclipse is the sun’s loss of light',
   circ:'An eclipse is an eclipsing of light',
   met:'An eclipse is the sky’s held breath'},
  {tier:2, name:'thunder', sound:'Thunder is a noise in the clouds caused by lightning',
   broad:'Thunder is a noise', narrow:'Thunder is a noise in the clouds at sea',
   circ:'Thunder is a thundering in the clouds', neg:'Thunder is a sound that is not musical',
   met:'Thunder is heaven’s drum'},
  {tier:2, name:'a harbor', sound:'A harbor is a sheltered stretch of water where ships may lie safe',
   broad:'A harbor is a stretch of water', narrow:'A harbor is a walled stretch of water where warships may lie safe',
   circ:'A harbor is a harboring-place for ships', neg:'A harbor is water that is not the open sea',
   met:'A harbor is the arms of the land', extra:'A harbor is a sheltered stretch of water, ringed about, where ships may lie safe at anchor'},
  {tier:2, name:'a plow', sound:'A plow is a tool drawn through the soil to turn it before sowing',
   broad:'A plow is a farm tool', narrow:'A plow is an iron tool drawn by oxen through the soil to turn it before sowing',
   circ:'A plow is the tool with which one plows', neg:'A plow is a farm tool that is not a harrow',
   met:'A plow is the pen that writes on the field'},
  {tier:3, name:'a nest', sound:'A nest is a shelter a bird builds to hold its eggs and its young',
   broad:'A nest is a shelter a bird builds', narrow:'A nest is a shelter a bird builds of twigs to hold its eggs and its young',
   circ:'A nest is the nesting-place of a bird', neg:'A nest is a bird’s home that is not a burrow',
   met:'A nest is the cradle of the branches', extra:'A nest is a shelter a bird builds to hold its eggs and its young, made of twigs and set high up'},
  {tier:3, name:'a seed', sound:'A seed is the part of a plant that holds the beginning of a new plant',
   broad:'A seed is a part of a plant', narrow:'A seed is the part of a tree that holds the beginning of a new tree',
   circ:'A seed is the seeding part of a plant', neg:'A seed is a part of a plant that is not a leaf',
   met:'A seed is a sleeping forest'},
  {tier:3, name:'a well', sound:'A well is a shaft dug in the ground to reach water',
   broad:'A well is a hole dug in the ground', narrow:'A well is a stone shaft dug in a village to reach water',
   circ:'A well is a well-shaft sunk for water', neg:'A well is a source of water that is not a spring',
   met:'A well is the eye of the earth', extra:'A well is a shaft dug down into the ground so as to reach the water lying beneath it'},
  {tier:3, name:'a shadow', sound:'A shadow is the dark shape cast where a body blocks the light',
   broad:'A shadow is a dark shape', narrow:'A shadow is the dark shape a man casts in the sun',
   circ:'A shadow is the shadowing of a body', neg:'A shadow is a shape that is not lit',
   met:'A shadow is the ghost that walks beside you'},
  {tier:3, name:'a spring', sound:'A spring is water rising of itself out of the ground',
   broad:'A spring is a source of water', narrow:'A spring is cold water rising of itself out of a hillside',
   circ:'A spring is the springing-up of water from the ground', neg:'A spring is water that does not fall as rain',
   met:'A spring is the earth’s first word'},
  /* ---- tier 5: first seen at the Master level, with no rule or definition shown ---- */
  {tier:5, name:'a line', sound:'A line is length without breadth', negSound:true,
   broad:'A line is a magnitude', narrow:'A line is a straight length without breadth',
   circ:'A line is a linear extension', neg:'A line is that which is not a point',
   met:'A line is a thread drawn out of a point', extra:'A line is length without any breadth or thickness of any kind'},
  {tier:5, name:'a point', sound:'A point is that which has no part', negSound:true,
   broad:'A point is a position', narrow:'A point is the place where two lines meet',
   circ:'A point is a pointlike position', neg:'A point is that which is not a line',
   met:'A point is the seed of every figure'},
  {tier:5, name:'a father', sound:'A father is a male parent',
   broad:'A father is a parent', narrow:'A father is the male parent of a son',
   circ:'A father is one who has fathered a child', neg:'A father is a parent who is not the mother',
   met:'A father is the oak of the family', extra:'A father is a male parent who has begotten offspring of his own'},
  {tier:5, name:'a river', sound:'A river is a large natural stream of flowing water',
   broad:'A river is a body of water', narrow:'A river is a large stream that flows into the sea',
   circ:'A river is a riverine flow of water', neg:'A river is flowing water that is not a lake',
   met:'A river is the vein of the land'},
  {tier:5, name:'a shepherd', sound:'A shepherd is one who tends sheep',
   broad:'A shepherd is a keeper of animals', narrow:'A shepherd is one who tends white sheep',
   circ:'A shepherd is one who shepherds a flock', neg:'A shepherd is a herdsman who does not keep cattle',
   met:'A shepherd is the wall around his flock'},
  {tier:5, name:'a mirror', sound:'A mirror is a smooth surface that reflects images',
   broad:'A mirror is a surface', narrow:'A mirror is a glass that reflects the face',
   circ:'A mirror is a reflecting looking-glass', neg:'A mirror is a surface that does not let light through',
   met:'A mirror is the honest servant of the face'},
  {tier:5, name:'a bridge', sound:'A bridge is a structure built to carry a path across an obstacle',
   broad:'A bridge is a structure', narrow:'A bridge is a stone structure built across a river',
   circ:'A bridge is a structure that bridges a gap', neg:'A bridge is a crossing that is not a tunnel',
   met:'A bridge is the handclasp of two shores'},
  {tier:5, name:'a lamp', sound:'A lamp is a device made to give light',
   broad:'A lamp is a device', narrow:'A lamp is a device that gives light by burning oil',
   circ:'A lamp is a lamp for lighting', neg:'A lamp is a light-giver that is not the sun',
   met:'A lamp is a little sun for the room', extra:'A lamp is a device made and fashioned for the giving of light'}
];
/* tier 5 items are exclusive to Level V — first seen at the mastery level, with no rule shown */
const defTiers = d => d<=1 ? [1] : d===2 ? [1,2] : d===3 ? [1,2,3] : d===4 ? [2,3] : [2,3,5];
/* recent-memory: no definition or item returns until the pool demands it */
const DEF_RECENT = [];
function recentPick(pool, keyFn){
  const fresh = pool.filter(x=>DEF_RECENT.indexOf(keyFn(x))<0);
  let candidates = fresh;
  if(!candidates.length){
    // pool exhausted by memory: at the very least never repeat the last pick
    const last = DEF_RECENT[DEF_RECENT.length-1];
    candidates = pool.filter(x=>keyFn(x)!==last);
    if(!candidates.length) candidates = pool;
  }
  const it = rand(candidates);
  DEF_RECENT.push(keyFn(it));
  while(DEF_RECENT.length>10) DEF_RECENT.shift();
  return it;
}
const DEF_RULE_META = {
  broad:{rule:'A definition must fit exactly what it defines, so it must not be TOO BROAD, covering more than the thing defined.',
    w:'gives little more than the general kind, and so covers far more than the thing defined.'},
  narrow:{rule:'A definition must fit exactly what it defines, so it must not be TOO NARROW, leaving out part of what it should cover.',
    w:'adds a restriction that need not hold, and so leaves out part of what it should cover.'},
  circ:{rule:'The term being defined must not appear inside its own definition, since nothing is made clearer by itself.',
    w:'puts the defined term back into the definition, and a circular definition teaches nothing.'},
  neg:{rule:'A definition should say what a thing IS, not what it is not, wherever a positive account is available.',
    w:'says only what the thing is not, though a positive account is available.'},
  met:{rule:'A definition must be clearer than what it defines; a metaphor decorates, but does not define.',
    w:'is a figure of speech, which pleases but explains nothing.'},
  extra:{rule:'A definition should be brief, giving the nearest kind (genus) and the difference, with no wasted words.',
    w:'carries words beyond the kind and the difference, and the extra words spoil it.'}
};
function genDefRuleQ(d){
  const keys = d<2 ? ['broad','narrow','circ'] : d<3 ? ['broad','narrow','circ','met','neg']
             : ['broad','narrow','circ','met','neg','extra'];
  const tiers = defTiers(d);
  const key = rand(keys), meta = DEF_RULE_META[key];
  const rShow = d>=5 ? '' : meta.rule;   /* Master level: judge without the rule in view */
  const pool = DEF_ITEMS.filter(it=>tiers.indexOf(it.tier)>=0);
  const withFlaw = pool.filter(it=>it[key]);
  if(d<2 || Math.random()<0.6){
    const culprit = recentPick(withFlaw, it=>it.name);
    const others = sample(pool.filter(it=>it!==culprit), 3);
    return mc4Make({ruleShow: rShow,
      options: [culprit[key]].concat(others.map(o=>o.sound)),
      correct: culprit[key],
      why: `“${culprit[key]}” ${meta.w} The other three are sound, since each gives the kind and the difference and fits exactly what it defines.`,
      rules: DEF_RULES, mcInstr: d>=5 ? 'One of these four breaks a rule of definition. Which one?' : 'One of these four breaks the rule shown. Which one?'});
  }
  const keeper = recentPick(pool, it=>it.name);
  const breakers = sample(withFlaw.filter(it=>it!==keeper), 3);
  return mc4Make({ruleShow: rShow,
    options: [keeper.sound].concat(breakers.map(b=>b[key])),
    correct: keeper.sound,
    why: `“${keeper.sound}” holds, since it fits exactly and ${keeper.negSound ? 'is clear and brief, and is negative only because no positive account is available' : 'is clear, positive, and brief'}. Each of the other three ${meta.w}`,
    rules: DEF_RULES, mcInstr: d>=5 ? 'Three of these break a rule of definition; one keeps it. Which one keeps it?' : 'Three of these break the rule shown; one keeps it. Which one keeps it?'});
}
const DEF_KIND_DOCTRINE = {
  nom:'A NOMINAL definition gives what the name means. Aristotle puts it first, because we cannot ask what a thing is until we know what its name refers to (Posterior Analytics II.10).',
  ess:'An ESSENTIAL definition says what the thing is, by giving its nearest kind (genus) and the difference that marks it off from everything else of that kind.',
  desc:'A DESCRIPTIVE definition identifies the thing by a property, or by a telltale feature, that is, by marks that point it out without saying what it is.',
  caus:'A CAUSAL definition identifies the thing through its outside causes: what made it, or what it is for. A definition by matter and form is a kind of essential definition, the physical.'
};
const DEF_KIND_NAME = {nom:'nominal', ess:'essential', desc:'descriptive', caus:'causal'};
const DEF_KIND_STOCK = {
  nom: [
    {tier:1, t:'‘Widow’ names a woman whose husband has died', w:'It explains what the word means, not what the thing is.'},
    {tier:1, t:'‘Geometry’ means the measuring of the earth', w:'It gives the word’s signification and nothing more.'},
    {tier:1, t:'‘Island’ is the word for land standing in water', w:'It says what the name refers to, before any account of the thing itself.'},
    {tier:2, t:'‘Philosopher’ means a lover of wisdom', w:'It explains the name. Aristotle puts this first, since we cannot ask what a thing is until we know what its name refers to.'},
    {tier:2, t:'‘Manuscript’ means a thing written by hand', w:'It gives the origin of the word, not the nature of any writing.'},
    {tier:2, t:'‘Hippopotamus’ means river-horse', w:'It explains the word from hippos (horse) and potamos (river).'},
    {tier:3, t:'‘Eclipse’ means a forsaking, the light’s abandonment of its luminary', w:'It gives the word’s origin, before any account of the cause.'},
    {tier:5, t:'‘Geography’ means a description of the earth', w:'It gives the word’s signification, from gē (earth) and graphē (description).'},
    {tier:5, t:'‘Monarch’ means one who rules alone', w:'It explains the name from monos (alone) and archē (rule).'}
  ],
  ess: [
    {tier:1, t:'A triangle is a three-sided figure', w:'It gives the nearest kind plus the difference, and so says what the thing actually is.'},
    {tier:1, t:'A square is a quadrilateral with equal sides and right angles', w:'It gives the nearest kind, with the differences that fit it exactly.'},
    {tier:1, t:'Man is a rational animal', w:'It gives the nearest kind (animal) with the specific difference (rational), and so says what man is.'},
    {tier:2, t:'A number is a multitude composed of units', w:'It is Euclid’s account, giving the nearest kind (a multitude) with the difference (composed of units).'},
    {tier:2, t:'A square number is a number contained by two equal numbers', w:'It is Euclid’s account (Elements VII, def. 18), giving its kind (number) with the difference (contained by two equal numbers).'},
    {tier:5, t:'A father is a male parent', w:'It gives the proximate genus (parent), narrowed by the difference (male).'},
    {tier:5, t:'A line is length without breadth', w:'It gives the genus (length) and the difference (without breadth), and so the nature itself.'}
  ],
  desc: [
    {tier:1, t:'The cat is the animal that purrs', w:'A telltale feature points the thing out.'},
    {tier:1, t:'The bee is the insect that makes honey', w:'A characteristic work points the thing out without saying what it is.'},
    {tier:1, t:'The magnet is the stone that draws iron', w:'An effect peculiar to it points the thing out without saying what it is.'},
    {tier:1, t:'Gold is the metal that never rusts', w:'It gives a characteristic mark, not the nature itself.'},
    {tier:2, t:'A triangle is the figure whose angles sum to two right angles', w:'It gives a property, which follows from the thing’s nature and always goes with it, but is not that nature.'},
    {tier:1, t:'A lamb is a young sheep', w:'It points the thing out by an accident (being young), not by a difference that says what it is.'},
    {tier:2, t:'Man is the animal that can laugh', w:'It gives the classic property, the power to laugh, which belongs to man alone, but it does not say what man is.'},
    {tier:3, t:'Fire is the burning that gives off heat and light', w:'It names the thing by its characteristic effects (the heat and light it gives off), which point it out without saying what it is.'},
    {tier:3, t:'Wine is the drink that gladdens the heart', w:'It names a characteristic effect, one the Psalmist mentions, but it does not say what wine is.'},
    {tier:5, t:'The camel is the beast that crosses the desert', w:'A telltale feature points the thing out, without saying what it is.'},
    {tier:5, t:'The nightingale is the bird that sings by night', w:'A characteristic mark picks the thing out without saying what it is.'}
  ],
  caus: [
    {tier:1, t:'A clock is an instrument made to measure time', w:'It defines through the final cause, that is, the end for which the thing is made.'},
    {tier:1, t:'A scar is the mark left by a healed wound', w:'It defines through the efficient cause that produced it.'},
    {tier:1, t:'A footprint is the mark left by a foot pressed into soft ground', w:'It defines through what brings it about, namely the foot that pressed it.'},
    {tier:1, t:'A house is a building raised to shelter its dwellers', w:'It defines through the end for which it is built.'},
    {tier:2, t:'Thunder is the noise in the clouds made by a stroke of lightning', w:'It defines through the efficient cause, the lightning-discharge whose report the thunder is.'},
    {tier:2, t:'A saw is a toothed blade made for the cutting of wood', w:'It defines through the end, which enters the definition of every tool (Physics II).'},
    {tier:2, t:'Ash is what remains when fire has consumed its fuel', w:'It defines through the efficient cause, the fire that consumed the fuel.'},
    {tier:3, t:'Rust is what iron becomes when it is long left in damp air', w:'It defines through what brings it about, namely the damp air working on the iron.'},
    {tier:3, t:'A nest is a shelter a bird builds to hold its eggs and its young', w:'It defines through the end, holding the eggs and the young, and through the bird that builds it.'},
    {tier:3, t:'A well is a shaft dug in the ground to reach water', w:'It defines through the end for which the shaft is dug, which is to reach water.'},
    {tier:5, t:'A loaf is bread shaped and baked by a baker', w:'It defines through the one who makes it, the efficient cause.'},
    {tier:5, t:'A statue is a likeness made by a sculptor', w:'It defines through its maker, the sculptor, who is the efficient cause.'}
  ]
};
function genDefKindQ(d){
  const kinds = ['nom','ess','desc','caus'];
  const tiers = defTiers(d);
  const target = rand(kinds);
  const chosen = {};
  kinds.forEach(k=>{
    const pool = DEF_KIND_STOCK[k].filter(x=>tiers.indexOf(x.tier)>=0);
    chosen[k] = (k===target) ? recentPick(pool, x=>x.t) : rand(pool);
  });
  const others = kinds.filter(k=>k!==target)
    .map(k=>`“${chosen[k].t}” is ${DEF_KIND_NAME[k]}`).join('; ');
  return mc4Make({ruleShow: d>=5 ? '' : DEF_KIND_DOCTRINE[target],
    options: kinds.map(k=>chosen[k].t),
    correct: chosen[target].t,
    why: `“${chosen[target].t}” is ${art(DEF_KIND_NAME[target])} ${DEF_KIND_NAME[target]} definition. ${chosen[target].w} Of the others, ${others}.`,
    rules: 'The four kinds: nominal (what the name means), essential (nearest kind and difference, or matter and form), descriptive (a property or telltale feature), causal (through its outside causes, what made it or what it is for).',
    mcInstr: `Which of these is ${art(DEF_KIND_NAME[target])} ${DEF_KIND_NAME[target].toUpperCase()} definition?`});
}
/* ---- definition: questions on the rules and principles themselves ----
   Not an example to judge, but the doctrine directly: what a definition is,
   and why each rule holds. The rule is NOT shown (it would give the answer). */
const DEF_PRINCIPLES = [
  {tier:1, q:'By what is a thing properly (essentially) defined?',
   correct:'By its nearest kind (genus) and the difference that marks it off',
   ds:['By listing several of its familiar examples','By naming what it is most often confused with','By a vivid metaphor that brings it to mind'],
   why:'An essential definition gives the nearest kind and the difference that marks the thing off from everything else of that kind, no more and no less.'},
  {tier:1, q:'For a definition to “fit exactly” (be convertible with) what it defines means that…',
   correct:'It is true of exactly the things the term is true of, no more and no fewer',
   ds:['It can be recast as a valid categorical syllogism','It reads sensibly both forwards and backwards','It shares at least one word with the defined term'],
   why:'The definition and the term must cover exactly the same things, so that it is neither too broad nor too narrow.'},
  {tier:1, q:'Why may the defined term not appear within its own definition?',
   correct:'Because nothing is made clearer by itself',
   ds:['Because a definition must be a single word','Because only a division may repeat a term','Because it would make the definition too brief'],
   why:'The circular definition teaches nothing, because a definition must be clearer than the defined, and a thing is not clarified by itself.'},
  {tier:2, q:'The rule that a definition be positive forbids…',
   correct:'Defining a thing only by what it is not',
   ds:['Naming the proximate genus of the thing','Stating the specific difference of the thing','Giving the end or purpose the thing serves'],
   why:'A definition should say what the thing IS. A purely negative account fails to explain the thing whenever a positive one is available.'},
  {tier:2, q:'The rule of brevity in defining requires…',
   correct:'Just the nearest kind (genus) and the difference',
   ds:['Using the fewest possible words and letters','At least three distinguishing marks in all','An example to accompany each of its parts'],
   why:'A definition gives the nearest kind and the difference, and nothing extra, since wasted words spoil it.'},
  {tier:2, q:'Which kind of definition must come first, since we cannot ask what a thing is until we know what its name means?',
   correct:'The nominal definition (what the name means)',
   ds:['The essential definition (nearest kind and difference)','The descriptive definition (a telltale feature)','The causal definition (through its outside causes)'],
   why:'Aristotle holds that the nominal definition (the meaning of the name) comes first, since the question “what is it?” already assumes we know what the name refers to (Posterior Analytics II.10).'},
  {tier:2, q:'A metaphor such as calling a window “the eye of the house” fails as a definition because…',
   correct:'A definition must be clearer than the defined',
   ds:['It is far too short to be a real definition','It names the very same genus twice over','It is stated wholly in the negative voice'],
   why:'Figures of speech please but explain nothing, and a definition must be clearer than the term it defines.'}
];
function genDefPrincipleQ(d){
  const pool = DEF_PRINCIPLES.filter(x=> d>=2 || x.tier===1);
  const it = recentPick(pool.length?pool:DEF_PRINCIPLES, x=>x.q);
  return mc4Make({ruleShow:'', prompt:'',
    options:[it.correct].concat(it.ds), correct:it.correct,
    why: it.why, rules: DEF_RULES, mcInstr: it.q});
}
function genDefQ(d){
  const r = Math.random();
  if(r<0.30) return genDefPrincipleQ(d);
  if(r<0.75) return genDefRuleQ(d);
  return genDefKindQ(d);
}
/* ---- division: adequacy computed from the ontologies ---- */
const DIV_SOUND_LIST = [
  {dom:'math', whole:'number', members:['even number','odd number']},
  {dom:'math', whole:'triangle', members:['equilateral triangle','isosceles triangle','scalene triangle']},
  {dom:'soul', whole:'vital power', members:['vegetative power','sensitive power','rational power']},
  {dom:'soul', whole:'sensitive power', members:['external sense','internal sense']},
  {dom:'ethics', whole:'habit', members:['virtue','vice']}
];
function divVerdict(dom, whole, members){
  const E = DOM_EXT[dom];
  const W = new Set(E[whole].map(a=>a.id));
  for(const m of members){
    const a = E[m].find(x=>!W.has(x.id));
    if(a) return {v:'exceeds', witness:a, member:m};
  }
  for(let i=0;i<members.length;i++) for(let j=i+1;j<members.length;j++){
    const s = new Set(E[members[i]].map(x=>x.id));
    const a = E[members[j]].find(x=>s.has(x.id));
    if(a) return {v:'overlap', witness:a, pair:[members[i],members[j]]};
  }
  const un = new Set();
  members.forEach(m=>E[m].forEach(x=>un.add(x.id)));
  const miss = E[whole].find(a=>!un.has(a.id));
  if(miss) return {v:'deficient', witness:miss};
  return {v:'sound'};
}
/* every fault the division has (divVerdict reports only the first), so that a
   division breaking more than one rule accepts each true answer */
function divFaults(dom, whole, members){
  const E = DOM_EXT[dom];
  const W = new Set(E[whole].map(a=>a.id));
  const out = [];
  for(const m of members){
    const a = E[m].find(x=>!W.has(x.id));
    if(a){ out.push({v:'exceeds', witness:a, member:m}); break; }
  }
  overlap: for(let i=0;i<members.length;i++) for(let j=i+1;j<members.length;j++){
    const s = new Set(E[members[i]].map(x=>x.id));
    const a = E[members[j]].find(x=>s.has(x.id));
    if(a){ out.push({v:'overlap', witness:a, pair:[members[i],members[j]]}); break overlap; }
  }
  const un = new Set();
  members.forEach(m=>E[m].forEach(x=>un.add(x.id)));
  const miss = E[whole].find(a=>!un.has(a.id));
  if(miss) out.push({v:'deficient', witness:miss});
  return out;
}
const DIV_OPTS = ['A sound division','Incomplete, since part of the whole is left out',
  'The members overlap, since something falls under two of them','One member does not belong to the whole being divided'];
const DIV_OPT_OF = {sound:DIV_OPTS[0], deficient:DIV_OPTS[1], overlap:DIV_OPTS[2], exceeds:DIV_OPTS[3]};
function divText(whole, members){
  const ms = members.map(plural);
  const list = ms.length===2 ? ms[0]+' and '+ms[1] : ms.slice(0,-1).join(', ')+', and '+ms[ms.length-1];
  return `${cap(plural(whole))} divide into ${list}`;
}
/* terms kept out of the division exercise: they belong to a doctrine of number
   the student has not been taught here, and the divisions are meant to be plain. */
const DIV_SKIP_TERMS = ['prime number','composite number','magnitude','square number',
  'equilateral triangle','isosceles triangle','scalene triangle','right triangle'];
function genDivComputedQ(d){
  const mathList = DIV_SOUND_LIST.filter(x=>x.dom==='math');   // transparent matter only
  const target = rand(['sound','deficient','overlap','exceeds']);
  let pick = null, verdict = null;
  if(target==='sound'){
    pick = rand(mathList);
    verdict = {v:'sound'};
  } else {
    /* figure is used only for faulty divisions: the model knows only triangles,
       quadrilaterals, and circles, and a division into those three is not sound. */
    const faultList = mathList.concat([{dom:'math', whole:'figure'}]);
    for(let i=0;i<500 && !pick;i++){
      const base = rand(faultList);
      const keys = Object.keys(KB_DOMAINS[base.dom].terms).filter(k=>k!==base.whole && DIV_SKIP_TERMS.indexOf(k)<0);
      const n = Math.random()<0.5 ? 2 : 3;
      const members = sample(keys, Math.min(n, keys.length));
      const v = divVerdict(base.dom, base.whole, members);
      if(v.v===target){ pick = {dom:base.dom, whole:base.whole, members}; verdict = v; }
    }
    if(!pick){ pick = rand(mathList); verdict = {v:'sound'}; }
  }
  const whyOf = v => {
    if(v.v==='sound')
      return 'The members together cover the whole and do not overlap, so the division is correct.';
    if(v.v==='deficient')
      return `The members leave part of the whole out: ${v.witness.name} is ${art(pick.whole)} ${pick.whole} that belongs to none of the members.`;
    if(v.v==='overlap')
      return `The members overlap, since ${v.witness.name} falls under both “${v.pair[0]}” and “${v.pair[1]}.”`;
    return `The member “${v.member}” does not belong to the whole being divided: ${v.witness.name} is ${art(v.member)} ${v.member} but not ${art(pick.whole)} ${pick.whole}.`;
  };
  const faults = verdict.v==='sound' ? [] : divFaults(pick.dom, pick.whole, pick.members);
  const also = faults.filter(f=>f.v!==verdict.v);
  let why = whyOf(verdict);
  if(also.length) why = 'This division breaks more than one rule, so each of these answers is correct. '
    + [verdict].concat(also).map(whyOf).join(' ');
  return mc4Make({prompt: divText(pick.whole, pick.members), options: DIV_OPTS,
    correct: DIV_OPT_OF[verdict.v], alsoCorrect: also.map(f=>DIV_OPT_OF[f.v]), why, rules: DIV_RULES,
    mcInstr: 'Is this division sound? If not, where does it fail?'});
}
/* rule-in-view: divisions everyday and classical, the rule always displayed.
   Tiers as with definitions: 1 homely, 2 classical but plain, 3 subtle. */
/* Every item carries a genus tag `g`: within a single question no two options
   may divide the same genus (so “number into even and odd” and “numbers into the
   even and the multiples of three” never appear together). Examples are common
   knowledge, and drawn from classical arithmetic and geometry. */
const DIV_STOCK = {
  sound: [
    {tier:1, g:'number', t:'Number into the even and the odd'},
    {tier:1, g:'triangle', t:'Triangles into equilateral, isosceles, and scalene'},
    {tier:1, g:'day', t:'The days of the week into the weekdays and the weekend'},
    {tier:1, g:'card', t:'Playing cards into the red and the black'},
    {tier:1, g:'book', t:'Books into those with pictures and those without'},
    {tier:1, g:'shoe', t:'Shoes into the left and the right'},
    {tier:1, g:'water', t:'Water into the fresh and the salt'},
    {tier:1, g:'men', t:'Men into the married and the unmarried'},
    {tier:1, g:'living thing', t:'Living things into those that can sense and those that cannot'},
    {tier:1, g:'animal', t:'Animals into those that mainly live in the water, on the land, under the ground, and in the air'},
    {tier:2, g:'tree', t:'Trees into the deciduous and the evergreen'},
    {tier:2, g:'metal', t:'Metals into the precious and the base'},
    {tier:2, g:'year', t:'The year into spring, summer, autumn, and winter'},
    {tier:1, g:'angle', t:'Angles into the acute, the right, and the obtuse'},
    {tier:1, g:'letter', t:'Letters into the vowels and the consonants'},
    {tier:3, g:'line', t:'Lines into the straight and the curved'},
    {tier:3, g:'government', t:'Government into rule by one, by few, and by many'},
    {tier:5, g:'time', t:'Time into the past, the present, and the future'},
    {tier:5, g:'statement', t:'Statements into the true and the false'},
    {tier:5, g:'human', t:'Human beings into men and women'}
  ],
  deficient: [
    {tier:1, g:'angle', t:'Angles into the acute and the obtuse', w:'the right angle is neither acute nor obtuse, and so is left out of both members'},
    {tier:1, g:'year', t:'The year into spring and summer', w:'autumn and winter are left out'},
    {tier:1, g:'fruit', t:'Fruit into apples, pears, and plums', w:'the orange and the grape are fruit too, and they fall under none of the members'},
    {tier:2, g:'plant part', t:'The parts of a plant into the root, the stem, and the leaves', w:'the flower and the fruit are left out'},
    {tier:1, g:'men', t:'Men into the married and the widowed', w:'the never-married are left out of both members'},
    {tier:1, g:'polygon', t:'Polygons into triangles and quadrilaterals', w:'the pentagon is left out of both members'},
    {tier:1, g:'triangle', t:'Triangles into the equilateral and the scalene', w:'the isosceles triangle is neither, and so is left out of both members'},
    {tier:1, g:'direction', t:'The four directions into north, south, and east', w:'west is left out'},
    {tier:1, g:'meal', t:'The meals of the day into breakfast and supper', w:'the midday meal is left out of both members'},
    {tier:2, g:'card', t:'Playing cards into the hearts, the diamonds, and the clubs', w:'the spades are left out'},
    {tier:2, g:'metal', t:'Metals into gold, silver, and iron', w:'copper, tin, and lead are metals too, and they are left out of every member'},
    {tier:2, g:'living thing', t:'Living things into trees and animals', w:'herbs, grasses, and shrubs are left out'},
    {tier:2, g:'bird', t:'Birds into the songbirds and the birds of prey', w:'the ducks and the geese are left out of both members'},
    {tier:2, g:'ship', t:'Ships into those driven by oar and those driven by sail', w:'steamships are driven by neither, and so are left out; and the members also overlap, since the galleys were driven by both'},
    {tier:3, g:'colour', t:'Colors into the white and the black', w:'all the colors in between (red, green, and the rest) are left out'},
    {tier:5, g:'time', t:'Time into the past and the future', w:'the present is left out'},
    {tier:5, g:'year', t:'The four seasons into spring, summer, and autumn', w:'winter is left out'}
  ],
  overlap: [
    {tier:1, g:'number', t:'Numbers into the even and the multiples of three', w:'six is both even and a multiple of three, so the members are not exclusive'},
    {tier:1, g:'men', t:'Men into the married and the tall', w:'a tall husband falls under both members'},
    {tier:1, g:'bird', t:'Birds into those that swim and those that are white', w:'the swan falls under both members'},
    {tier:1, g:'book', t:'Books into the old and the Latin', w:'an old Latin book falls under both members'},
    {tier:2, g:'triangle', t:'Triangles into the isosceles and the right-angled', w:'one triangle may be both at once'},
    {tier:1, g:'flower', t:'Flowers into the red and the sweet-smelling', w:'a red rose falls under both members'},
    {tier:1, g:'house', t:'Houses into the stone-built and the large', w:'a large stone house falls under both members'},
    {tier:1, g:'coin', t:'Coins into the silver and the old', w:'an old silver coin falls under both members'},
    {tier:1, g:'horse', t:'Horses into the white and the swift', w:'a swift white horse falls under both members'},
    {tier:2, g:'card', t:'Playing cards into the red and the face cards', w:'the king of hearts is both red and a face card'},
    {tier:2, g:'animal', t:'Animals into the swift and the striped', w:'a running tiger is both swift and striped'},
    {tier:2, g:'ship', t:'Ships into those driven by oar and those driven by sail', w:'the galleys were driven by both, so the members overlap; and steamships are driven by neither, so they are also left out'},
    {tier:3, g:'quadrilateral', t:'Quadrilaterals into the square and the rectangle', w:'every square is a rectangle, so the members are not exclusive'},
    {tier:3, g:'letter', t:'Letters into the vowels and the capitals', w:'the capital A is both a vowel and a capital'},
    {tier:3, g:'plant', t:'Plants into trees and evergreens', w:'the pine is both a tree and an evergreen, so the members are not exclusive'},
    {tier:5, g:'men', t:'Men into the fathers and the sons', w:'one man may be both a father and a son, so the members are not exclusive'}
  ],
  exceeds: [
    {tier:1, g:'living thing', t:'Living things into plants, animals, and stones', w:'a stone is not a living thing at all, and so does not belong to the whole being divided'},
    {tier:1, g:'triangle', t:'Triangles into equilateral, isosceles, and squares', w:'the square is no triangle at all'},
    {tier:1, g:'week', t:'The week into its seven days and the months', w:'months are no parts of a week'},
    {tier:1, g:'ship', t:'The parts of a ship into the hull, the mast, the sail, and the passengers', w:'the passengers are no part of the ship, and so do not belong to the whole being divided'},
    {tier:1, g:'hand', t:'The fingers into thumb, forefinger, and the palm', w:'the palm is not a finger'},
    {tier:2, g:'letter', t:'Letters into the vowels, the consonants, and the syllables', w:'a syllable is built out of letters but is not itself a letter, and so does not belong among them'},
    {tier:2, g:'tree', t:'Trees into oaks, pines, and ferns', w:'a fern is not a tree at all, and so does not belong to the whole being divided'},
    {tier:2, g:'sense', t:'The five senses into sight, hearing, touch, taste, smell, and speech', w:'speech is not a sense at all, and so does not belong among the five'},
    {tier:3, g:'direction', t:'The four directions into north, south, east, west, and the center', w:'the center is not a direction at all, and so does not belong among the four'},
    {tier:5, g:'meal', t:'The meals of the day into breakfast, dinner, supper, and the kitchen', w:'the kitchen is not a meal at all, and so does not belong among them'}
  ],
  mixed: [
    {tier:1, g:'shoe', t:'Shoes into leather shoes, sandals, and children’s shoes', w:'material, style, and wearer are three different bases, so the members cut across one another'},
    {tier:1, g:'book', t:'Books into the old, the Latin, and the heavy', w:'age, language, and weight are three bases, so the members cut across one another'},
    {tier:1, g:'house', t:'Houses into the stone-built, the tall, and the rented', w:'material, size, and ownership cross one another'},
    {tier:1, g:'dog', t:'Dogs into hounds, black dogs, and puppies', w:'breed, color, and age are three bases at once'},
    {tier:1, g:'cup', t:'Cups into the clay, the cracked, and the child’s', w:'material, condition, and owner are three different bases at once'},
    {tier:2, g:'horse', t:'Horses into the swift, the white, and the young', w:'speed, color, and age are three different bases, so the members cut across one another'},
    {tier:2, g:'student', t:'Students into the beginners, the tall, and the diligent', w:'stage, height, and character are three bases at once'},
    {tier:3, g:'poem', t:'Poems into the epic, the ancient, and the Greek', w:'genre, age, and language are three different bases'},
    {tier:3, g:'ship', t:'Ships into the swift, the wooden, and the foreign', w:'speed, material, and origin are three different bases'},
    {tier:5, g:'soldier', t:'Soldiers into the brave, the tall, and the mounted', w:'courage, height, and kind of service are three different bases'}
  ]
};
const DIV_RULE_META = {
  deficient:{rule:'The members together must cover the whole, so that nothing belonging to the whole is left out.'},
  overlap:{rule:'The members must not overlap, so that nothing falls under two of them at once.'},
  exceeds:{rule:'Every member must actually belong to the whole being divided, so a division may not list something that falls outside it.'},
  mixed:{rule:'A division must sort on a single basis at a time, since members sorted on different bases cut across one another.'}
};
/* Pick up to n items from pool whose genus differs from one another and from
   any genus in `exclude`. If distinct genera run short, fall back to filling
   from the rest of the pool (never repeating an item) so four options remain. */
function divPickDistinct(pool, n, exclude){
  const used = new Set(exclude||[]);
  const shuffled = pool.slice();
  for(let i=shuffled.length-1;i>0;i--){ const j=Math.floor(Math.random()*(i+1)); const t=shuffled[i]; shuffled[i]=shuffled[j]; shuffled[j]=t; }
  const out = [];
  for(const it of shuffled){ if(used.has(it.g)) continue; used.add(it.g); out.push(it); if(out.length>=n) break; }
  if(out.length<n) for(const it of shuffled){ if(out.indexOf(it)<0){ out.push(it); if(out.length>=n) break; } }
  return out;
}
function genDivRuleQ(d){
  const keys = d<2 ? ['deficient','overlap'] : d<3 ? ['deficient','overlap','exceeds']
             : ['deficient','overlap','exceeds','mixed'];
  const tiers = defTiers(d);
  const key = rand(keys), meta = DIV_RULE_META[key];
  const rShow = d>=5 ? '' : meta.rule;   /* Master level: judge without the rule in view */
  const flawPool = DIV_STOCK[key].filter(x=>tiers.indexOf(x.tier)>=0);
  const soundPool = DIV_STOCK.sound.filter(x=>tiers.indexOf(x.tier)>=0);
  if(d<2 || Math.random()<0.6){
    const culprit = recentPick(flawPool, x=>x.t);
    const others = divPickDistinct(soundPool, 3, [culprit.g]);
    return mc4Make({ruleShow: rShow,
      options: [culprit.t].concat(others.map(o=>o.t)),
      correct: culprit.t,
      why: `“${culprit.t}” breaks the rule, since ${culprit.w}. The other three hold, since their members cover the whole, do not overlap, and are sorted on one basis.`,
      rules: DIV_RULES, mcInstr: d>=5 ? 'One of these four divisions breaks a rule of division. Which one?' : 'One of these four divisions breaks the rule shown. Which one?'});
  }
  const keeper = recentPick(soundPool, x=>x.t);
  const breakers = divPickDistinct(flawPool, 3, [keeper.g]);
  return mc4Make({ruleShow: rShow,
    options: [keeper.t].concat(breakers.map(b=>b.t)),
    correct: keeper.t,
    why: `“${keeper.t}” keeps the rule. The others each break it: ${breakers.map(b=>b.w).join('; ')}.`,
    rules: DIV_RULES, mcInstr: d>=5 ? 'Three of these break a rule of division; one is sound. Which one is sound?' : 'Three of these break the rule shown; one keeps it. Which one keeps it?'});
}
const DIVKIND_DOCTRINE = {
  ess:'A LOGICAL division divides a genus into its species, the kinds beneath it, marked off by opposed differences. (An essential division is different: it divides an essence into its parts, as man into body and soul, or into animal and rational.)',
  int:'An INTEGRAL division divides a whole into the parts that make it up, and no part is called by the name of the whole.',
  pot:'A DIVISION BY POWERS divides a soul, or one of its powers, according to what it is able to do, as the soul is divided into its power to know and its power to desire.',
  acc:'An ACCIDENTAL division sorts a subject by features it can gain or lose without becoming a different thing.'
};
/* two simple examples of each kind — none of them used as exercise items —
   shown in the intro and again, in small print, wherever a kind is defined. */
const DIVKIND_EG = {
  ess:['a musical instrument into strings, winds, and percussion','a vertebrate into fish, amphibians, reptiles, birds, and mammals'],
  int:['a book into its chapters','a clock into its face, its hands, and its gears'],
  pot:['the soul into its power to know and its power to desire','the appetite into the sensitive appetite and the will'],
  acc:['apples into the ripe and the unripe','cloaks into the new and the old']
};
function divKindEgHtml(k){ return `<div class="rule-eg">e.g. ${DIVKIND_EG[k][0]}; &ensp; ${DIVKIND_EG[k][1]}.</div>`; }
/* short adjectival form for the “X is …” gloss, and full label for the prompt */
const DIVKIND_IS = {ess:'a logical division', int:'integral', pot:'a division by powers', acc:'accidental'};
const DIVKIND_LABEL = {ess:'a LOGICAL division', int:'an INTEGRAL division', pot:'a DIVISION BY POWERS', acc:'an ACCIDENTAL division'};
const DIVKIND_STOCK = {
  ess: [
    {tier:1, g:'letter', t:'Letters into the vowels and the consonants', w:'It divides a general kind into the kinds beneath it by opposed differences.'},
    {tier:1, g:'number', t:'Number into the even and the odd', w:'Every number falls into one kind or the other, by an opposed difference.'},
    {tier:1, g:'triangle', t:'Triangle into equilateral, isosceles, and scalene', w:'It is Euclid’s threefold division of the species of triangle.'},
    {tier:1, g:'animal kind', t:'Animals into the rational and the irrational', w:'It divides the genus animal into its species by an opposed difference (the tree of Porphyry).'},
    {tier:1, g:'bodies', t:'Bodies into the living and the non-living', w:'It divides a genus into its species by an opposed difference (the tree of Porphyry).'},
    {tier:2, g:'backbone', t:'Animals into those with backbones and those without', w:'It divides a general kind into the kinds beneath it by opposed differences.'},
    {tier:2, g:'angle', t:'Angles into the acute, the right, and the obtuse', w:'It divides a general kind into the kinds beneath it by opposed differences.'},
    {tier:2, g:'living thing', t:'Living things into those that can sense and those that cannot', w:'It divides a general kind into the kinds beneath it by opposed differences.'},
    {tier:3, g:'plant', t:'Plants into trees, shrubs, and grasses', w:'It divides a general kind into the kinds beneath it, by how each one grows.'},
    {tier:5, g:'line', t:'Line into the straight and the curved', w:'It divides a general kind into its two kinds by an opposed difference.'}
  ],
  int: [
    {tier:1, g:'house', t:'A house into foundation, walls, and roof', w:'It names the parts that make up the whole, and none of them is called a house.'},
    {tier:1, g:'week', t:'The week into its seven days', w:'The days make up the week, and no single day is a week.'},
    {tier:1, g:'body', t:'The body into head, trunk, and limbs', w:'It names the parts that make up one whole body.'},
    {tier:1, g:'wheel', t:'A wheel into its hub, its spokes, and its rim', w:'It names the parts that make up the whole, and no one of them is a wheel.'},
    {tier:1, g:'year2', t:'The year into its twelve months', w:'The months make up the year, and no one month is a year.'},
    {tier:2, g:'river', t:'A river into its source, its course, and its mouth', w:'It names the parts that make up the whole river, and no one of them is a river.'},
    {tier:3, g:'song', t:'A song into its words and its tune', w:'It names the two parts that make up the whole, and neither on its own is the song.'},
    {tier:5, g:'ship', t:'A ship into hull, mast, and sail', w:'It names the parts that make up the whole, and no part is itself the ship.'},
    {tier:5, g:'sentence', t:'A sentence into its subject and its predicate', w:'It names the parts that make up the whole, and neither on its own is the sentence.'}
  ],
  pot: [
    {tier:1, g:'soul', t:'The soul into the vegetative, the sensitive, and the rational powers', w:'It divides one soul, not into pieces, but into what it is able to do.'},
    {tier:1, g:'animal power', t:'The soul of an animal into its power to be nourished, to move, and to sense', w:'It divides one soul, not into pieces, but into what it is able to do.'},
    {tier:1, g:'mind', t:'The mind into its power to remember, to understand, and to choose', w:'It divides one mind into what it is able to do.'},
    {tier:1, g:'knowing', t:'The power to know into sense and understanding', w:'It divides one power of the soul by the different ways it is able to know.'},
    {tier:2, g:'prudence', t:'Prudence into taking counsel, judging, and commanding', w:'It divides one power, prudence, into its parts, each of which has some of its power (John of St. Thomas’s example).'},
    {tier:2, g:'sense', t:'The external senses of an animal into sight, hearing, touch, taste, and smell', w:'The whole divided here is the power of outward sense, and it is divided into the five powers under it.'},
    {tier:3, g:'plant soul', t:'The soul of a plant into its power to take nourishment, to grow, and to reproduce', w:'It divides one soul by what it is able to do, not into parts of a body.'}
  ],
  acc: [
    {tier:1, g:'musical', t:'People into the musical and the unmusical', w:'It sorts a subject by a feature it can gain or lose, which is no part of what a person is.'},
    {tier:1, g:'shoe', t:'Shoes into the worn and the unworn', w:'It sorts by a state they pass into with use, which is no part of what a shoe is.'},
    {tier:1, g:'book', t:'Books into the read and the unread', w:'It sorts by a feature of the reader, not of what the book is.'},
    {tier:1, g:'cup', t:'Cups into those that are full and those that are not', w:'It sorts by a passing state, which is no part of what a cup is.'},
    {tier:1, g:'horse', t:'Horses into the saddled and the unsaddled', w:'It sorts by a feature a horse can gain or lose, which is no part of what a horse is.'},
    {tier:2, g:'sleeper', t:'Men into the sleeping and the waking', w:'It divides a subject by a passing state, which is no part of what a man is.'},
    {tier:2, g:'coin', t:'Coins into the worn and the unworn', w:'It sorts by what handling has done to them, which is no part of what a coin is.'},
    {tier:3, g:'road', t:'Roads into the dry and the wet', w:'It sorts a subject by what the weather has done to it, which is no part of what a road is.'},
    {tier:5, g:'traveller', t:'Travelers into those on foot and those on horseback', w:'It divides a subject by a passing feature, the manner of travel.'},
    {tier:5, g:'field', t:'Fields into the sown and the fallow', w:'It sorts a subject by a passing state, which is no part of what a field is.'}
  ]
};
function genDivKindQ(d){
  const kinds = ['ess','int','pot','acc'];
  const tiers = defTiers(d);
  const target = rand(kinds);
  const chosen = {};
  const usedG = new Set();
  const tgtPool = DIVKIND_STOCK[target].filter(x=>tiers.indexOf(x.tier)>=0);
  chosen[target] = recentPick(tgtPool, x=>x.t);
  usedG.add(chosen[target].g);
  kinds.filter(k=>k!==target).forEach(k=>{
    let pool = DIVKIND_STOCK[k].filter(x=>tiers.indexOf(x.tier)>=0 && !usedG.has(x.g));
    if(!pool.length) pool = DIVKIND_STOCK[k].filter(x=>tiers.indexOf(x.tier)>=0);
    chosen[k] = rand(pool);
    usedG.add(chosen[k].g);
  });
  const others = kinds.filter(k=>k!==target)
    .map(k=>`“${chosen[k].t}” is ${DIVKIND_IS[k]}`).join('; ');
  const rShow = d>=5 ? '' : DIVKIND_DOCTRINE[target] + divKindEgHtml(target);
  return mc4Make({ruleShow: rShow,
    options: kinds.map(k=>chosen[k].t),
    correct: chosen[target].t,
    why: `“${chosen[target].t}” is ${DIVKIND_LABEL[target].toLowerCase()}. ${chosen[target].w} Of the others, ${others}.`,
    rules: 'The kinds of division: logical (a genus into its species), integral (a whole into the parts that make it up), by powers (one thing according to what it can do), accidental (a subject sorted by features it can gain or lose).',
    mcInstr: `Which of these is ${DIVKIND_LABEL[target]}?`});
}
/* ---- division: questions on the rules and principles themselves ----
   The doctrine directly — the four rules and the kinds — not an example to judge. */
const DIV_PRINCIPLES = [
  {tier:1, q:'What does a logical division divide, and into what?',
   correct:'A genus into the species beneath it',
   ds:['A whole into the parts that make it up','A soul into the powers it acts by','A subject into features it can lose'],
   why:'A logical division takes a genus into its species by opposed differences, as number into the even and the odd.'},
  {tier:1, q:'Which of these is an integral division, of a whole into the parts that make it up?',
   correct:'A tree into its roots, its trunk, and its branches',
   ds:['Trees into the deciduous and the evergreen','Trees into the young ones and the old ones','Trees into those that bear fruit and those that do not'],
   why:'The roots, trunk, and branches make up one tree, and none of them is itself a tree. The other three sort trees into kinds or by passing features.'},
  {tier:1, q:'Why is “men into those under sixty and those over forty” a faulty division?',
   correct:'A man of fifty falls under both, so the members overlap',
   ds:['It leaves out some men, who fall under neither of the members','It lists something that is not a man at all among the members','It sorts men on two different bases at the same time'],
   why:'Every man falls under one member or the other, so nothing is left out; but a man between forty and sixty falls under both, and the members must not overlap.'},
  {tier:1, q:'The members of a sound division must together…',
   correct:'Cover the whole, leaving nothing out',
   ds:['Be as few in number as possible','Each be simpler than the whole itself','Run in order from largest to smallest'],
   why:'The members taken together must cover the whole. If anything belonging to the whole falls under none of them, the division is incomplete.'},
  {tier:1, q:'That nothing fall under two members at once is the rule that the members…',
   correct:'Must not overlap (they are mutually exclusive)',
   ds:['Must be few in number (no more than needed)','Must each fit the whole exactly (as a definition does)','Must be stated positively (not by denial)'],
   why:'The members must be opposed, so that nothing belongs to two of them at once; overlapping members spoil the division.'},
  {tier:1, q:'A sound division must sort on one basis at a time. Which division breaks this rule?',
   correct:'Shoes into leather, canvas, and left-footed',
   ds:['Number into even and odd','Letters into the vowels and the consonants','Lines into the straight and the curved'],
   why:'A division sorts on one basis at a time, but “leather/canvas” sorts by material and “left-footed” by something else entirely; mixing bases is the classic fault.'},
  {tier:2, q:'The rule that every member must belong to the whole forbids…',
   correct:'Listing a member that the whole does not actually contain',
   ds:['Dividing the whole into just two members','Dividing a general kind into the kinds that lie beneath it','Naming the whole before naming any of the parts it contains'],
   why:'Every member must be something the whole really includes. A member that lies outside it does not divide that whole at all, as “stones” does nothing to divide living things.'},
  {tier:2, q:'Dividing “living thing” into plant and animal is sound because the two members are…',
   correct:'Complete, non-overlapping, and sorted on one basis',
   ds:['Arranged in a strict order, from the simplest to the most complex','Two in number, since every sound division has just two members','Named after their causes, which is how living things are known'],
   why:'They cover every living thing; nothing falls under two of them; and they are sorted on a single basis.'},
  {tier:2, q:'A logical division divides a genus into its species. What does an integral division divide, and into what?',
   correct:'A whole into the parts that make it up',
   ds:['A subject into the features it can gain or lose','A general kind into its opposed differences','A name into the syllables that spell it'],
   why:'Integral division takes a whole (a house) into the parts that make it up (foundation, walls, roof), and no part is called a house.'}
];
function genDivPrincipleQ(d){
  const pool = DIV_PRINCIPLES.filter(x=> d>=2 || x.tier===1);
  const it = recentPick(pool.length?pool:DIV_PRINCIPLES, x=>x.q);
  return mc4Make({ruleShow:'', prompt:'',
    options:[it.correct].concat(it.ds), correct:it.correct,
    why: it.why, rules: DIV_RULES, mcInstr: it.q});
}
function genDivQ(d){
  const r = Math.random();
  if(r<0.25) return genDivPrincipleQ(d);
  if(r<0.58) return genDivRuleQ(d);
  if(r<0.80) return genDivKindQ(d);
  return d>=3 ? genDivComputedQ(d) : genDivRuleQ(d);
}

/* ================================================================
   SET I — THE FIVE PREDICABLES (Porphyry, Isagoge)
   The five ways a general term may be said of a subject: genus,
   species, differentia, property (proprium), accident. The core
   account follows the author's article (the predicables are
   second intentions — relations things have only because they
   are known — founded in what the things are); the examples are Porphyry's and Aristotle's own —
   animal/man, rational, risibility, the black raven — supplemented
   from the wider corpus but kept to their teaching.
   Tiers as in Definition/Division: 1 homely, 2 classical but plain,
   3 subtle, 5 reserved for the Master level.
   ================================================================ */
const PRED_RULES = 'The five predicables (Porphyry) are genus, species, difference, property, and accident, the five ways a general term can be said of a subject. The genus is the wider kind; the species the narrower kind under it; the difference is the mark that divides the genus and makes the species; the property follows from what the thing is and belongs to that species alone, always; the accident may be present or absent while the subject stays the same thing.';
const PRED_NAME = {gen:'genus', spec:'species', diff:'difference', prop:'property', acc:'accident'};
const PRED_DOCTRINE = {
  gen:'A GENUS is said of many things of different kinds, naming the broader class they share; it answers “what is it?” with the wider nature. Animal is the genus of man.',
  spec:'A SPECIES is the narrower kind under a genus, said of the individuals that share that nature. Man is a species of animal; Socrates falls under the species man.',
  diff:'A DIFFERENCE (differentia) is the mark that divides a genus and makes a species; it answers “what sort of thing, in its very nature?” Rational divides animal and makes man.',
  prop:'A PROPERTY (proprium) is no part of what a thing is, yet follows from it, and belongs to every member of the species, to that species alone, and always, so that the two always go together. The power to laugh is the property of man.',
  acc:'An ACCIDENT is what a subject may have or lack while remaining the very same thing; it is present in the subject, but no part of what it is. White is an accident of man.'
};
/* Each item is a predication “subject — predicate”, tagged with the predicable
   the predicate bears to the subject. `subj` groups items so a single question
   need not put two options about the same subject side by side. */
const PRED_ITEMS = {
  gen: [
    {tier:1, subj:'man', t:'Man is an animal', w:'Animal is the genus of man, the wider kind, said of many species at once (Porphyry).'},
    {tier:1, subj:'oak', t:'An oak is a tree', w:'Tree is the genus, said of the oak as its wider kind.'},
    {tier:1, subj:'dog', t:'A dog is an animal', w:'Animal is the genus, said of the dog as its common kind.'},
    {tier:1, subj:'rose2', t:'A rose is a plant', w:'Plant is the wider kind under which the rose falls.'},
    {tier:1, subj:'sparrow', t:'A sparrow is a bird', w:'Bird is the genus, the wider kind under which the sparrow falls with many other kinds.'},
    {tier:1, subj:'gold', t:'Gold is a metal', w:'Metal is the genus, said of gold and of the other metals as their common kind.'},
    {tier:2, subj:'copper', t:'Copper is a metal', w:'Metal is the genus, said of copper as its wider kind.'},
    {tier:2, subj:'horse', t:'A horse is an animal', w:'Animal is the genus, said of the horse as its common kind.'},
    {tier:2, subj:'triangle', t:'A triangle is a figure', w:'Figure is the genus, the wider kind under which the triangle falls.'},
    {tier:2, subj:'hammer', t:'A hammer is a tool', w:'Tool is the genus, the wider kind under which the hammer falls.'},
    {tier:3, subj:'bee', t:'A bee is an insect', w:'Insect is the genus, said of the bee as its wider kind.'},
    {tier:3, subj:'oak', t:'An oak is a living thing', w:'Living thing is a remote genus of the oak, since an oak is a tree, a tree a plant, a plant a living thing. The genus need not be the nearest one (the tree of Porphyry).'},
    {tier:5, subj:'white', t:'White is a color', w:'Color is the genus, said of white as its wider kind.'}
  ],
  spec: [
    {tier:1, subj:'Socrates', t:'Socrates is a man', w:'Man is the species, said of the individual who falls under it (Porphyry).'},
    {tier:1, subj:'fido', t:'Fido is a dog', w:'Dog is the species, said of the individual Fido.'},
    {tier:1, subj:'robin', t:'This bird is a robin', w:'Robin is the species, said of the single bird that falls under it.'},
    {tier:1, subj:'bucephalus', t:'Bucephalus is a horse', w:'Horse is the species, said of Bucephalus, Alexander’s horse, a single animal under it.'},
    {tier:1, subj:'Aristotle', t:'Aristotle is a man', w:'Man is the species, said of the individual Aristotle.'},
    {tier:2, subj:'rex', t:'Rex is a horse', w:'Horse is the species, said of the single animal Rex.'},
    {tier:2, subj:'daisy', t:'This flower is a daisy', w:'Daisy is the species, said of the single flower that falls under it.'},
    {tier:2, subj:'oak', t:'This tree is an oak', w:'Oak is the species, said of the single tree that falls under it.'},
    {tier:3, subj:'Plato', t:'Plato is a man', w:'Man is the species, said of the individual Plato.'},
    {tier:5, subj:'sheep', t:'This animal is a sheep', w:'Sheep is the lowest species, said of the individual that falls under it.'}
  ],
  diff: [
    {tier:1, subj:'man', t:'Man is rational', nosort:true, w:'Rational, taken from the rational soul, is the difference that divides animal and makes man (Porphyry; the tree). The power to reason flows from that soul as a property.'},
    {tier:1, subj:'triangle', t:'A triangle is three-sided', w:'Having three sides is the difference that marks the triangle off from every other figure.'},
    {tier:1, subj:'living', t:'A living body is animate', w:'Animate, having a soul, is the difference that divides body into the living and the non-living (the tree of Porphyry).'},
    {tier:1, subj:'brute', t:'A brute animal is irrational', nosort:true, w:'Irrational is the difference that divides animal into the rational and the irrational, and marks the brute off from man (the tree of Porphyry).'},
    {tier:2, subj:'angel', t:'An angel has no body', nosort:true, w:'Having no body is the difference that divides substance into the bodily and the spiritual (the tree of Porphyry).'},
    {tier:2, subj:'body', t:'A body is corporeal', w:'Corporeal is the difference that divides substance into the bodily and the spiritual (the tree of Porphyry). Taking up space follows from being a body, as a property, but it is not the difference.'},
    {tier:3, subj:'animal', t:'An animal is sentient', w:'Sentient, taken from the sensitive soul and not from the power of sense, is the difference that divides living things and makes the animal (the tree of Porphyry; St. Thomas, Summa theologiae I, q. 77, a. 1, ad 7).'},
    {tier:3, subj:'plant', t:'A plant is not sentient', nosort:true, w:'Not sentient, having no sensitive soul, is the difference that marks the plant off from the animal (the tree of Porphyry).'},
    {tier:5, subj:'number', t:'This number is even', nosort:true, w:'Even is the difference that divides the genus number into the kinds beneath it.'}
  ],
  prop: [
    {tier:1, subj:'horse', t:'A horse is able to neigh', w:'The power to neigh belongs to every horse, to the horse alone, and always, even when it is silent; it follows from what a horse is, yet is not what a horse is.'},
    {tier:1, subj:'triangle', t:'A triangle has three angles', w:'Having three angles follows from having three sides, and belongs to every triangle, to triangles alone among straight-sided figures, and always; yet the triangle is defined by its sides.'},
    {tier:1, subj:'man', t:'Man is able to laugh', w:'The power to laugh belongs to man alone, to every man, and always; it follows from reason yet is no part of what a man is (the classic property).'},
    {tier:2, subj:'man13', t:'Man is able to learn grammar', w:'Being able to learn grammar is Aristotle’s own example of a property (Topics I.5): it belongs to man alone, to every man, and always, and it swaps, for whatever can learn grammar is a man.'},
    {tier:2, subj:'triangle', t:'A triangle has its angles equal to two right angles', w:'Having angles equal to two right angles is a property, since it follows from what a triangle is and always goes with it, yet is not what a triangle is (Aristotle’s model of a per se accident).'},
    {tier:3, subj:'square', t:'A square’s diagonals are equal and cut each other in half at right angles', w:'Having such diagonals follows from what a square is, holds of every square and of no other four-sided figure, yet it is not what a square is.'},
    {tier:3, subj:'animal', t:'An animal is able to sense', w:'The power of sense flows from the sensitive soul, which gives the difference; it belongs to every animal, to animals alone, and always, yet it is a power of the soul and not the soul itself (St. Thomas, Summa theologiae I, q. 77, a. 1, ad 7).'},
    {tier:5, subj:'oak', t:'An oak is able to bear acorns', w:'The power to bear acorns belongs to oaks alone and to every oak, always. A sapling bears none yet, but it has the power. It follows from what an oak is, yet is not what an oak is.'}
  ],
  acc: [
    {tier:1, subj:'Socrates', t:'Socrates is pale', w:'Paleness is present in him but is no part of what he is. He can tan, and he is still Socrates (a separable accident).'},
    {tier:1, subj:'apple', t:'This apple is ripe', w:'Ripeness comes and goes; the apple is no less an apple when unripe.'},
    {tier:1, subj:'peter', t:'Peter is seated', w:'Sitting is a posture the man takes up and puts off again, changing nothing of what he is.'},
    {tier:1, subj:'door', t:'The door is open', w:'Being open is a passing state of the door, no part of what a door is.'},
    {tier:1, subj:'lamp', t:'The lamp is lit', w:'Being lit comes and goes; the lamp is a lamp whether lit or dark.'},
    {tier:1, subj:'boy', t:'The boy is asleep', w:'Sleep is a separable accident, present now and gone when he wakes.'},
    {tier:1, subj:'road', t:'The road is muddy', w:'Mud comes with the weather; it is no part of what a road is.'},
    {tier:1, subj:'coin', t:'This coin is old', w:'The coin has grown old with use, yet a new coin and an old one are equally coins.'},
    {tier:1, subj:'sky', t:'The sky is cloudy', w:'Cloudiness is a passing accident of the sky today.'},
    {tier:1, subj:'field', t:'The field lies fallow', w:'Lying fallow is a passing state of the field, no part of what a field is.'},
    {tier:2, subj:'raven', t:'A raven is black', w:'Blackness is an inseparable accident: it never leaves the raven, yet being a raven does not consist in being black (Porphyry).'},
    {tier:2, subj:'man9', t:'This man is sitting', w:'Sitting is a separable accident that comes and goes while the man stays the same (Porphyry).'},
    {tier:2, subj:'man10', t:'This man is musical', w:'Being musical is Aristotle’s stock accident: the same man may be musical or not, and be the same man either way.'},
    {tier:2, subj:'swan', t:'This swan is white', w:'Whiteness is in this swan but is no part of what a swan is. Not every swan is white, and white is said of many other things.'},
    {tier:2, subj:'man14', t:'This man is laughing', w:'Laughing comes and goes; the power to laugh is the property, and the act is an accident (Porphyry).'},
    {tier:2, subj:'boy2', t:'This boy knows grammar', w:'Knowing grammar is gained and can be lost; being able to learn it is the property (Topics I.5).'},
    {tier:2, subj:'wine', t:'This wine is warm', w:'Warmth is an accident the wine takes on and readily loses.'},
    {tier:2, subj:'soldier', t:'The soldier is weary', w:'Weariness is a passing state, no part of what a soldier is.'},
    {tier:2, subj:'mary', t:'Mary is cheerful', w:'Cheerfulness comes and goes; the person stays the same person through the change.'},
    {tier:3, subj:'Socrates2', t:'Socrates is in the marketplace', w:'Being in a place is an accident that changes while the man stays the same man.'},
    {tier:3, subj:'iron', t:'This iron is rusty', w:'Rust forms on iron over time, but the iron is still iron, whether it is bright or rusty.'},
    {tier:3, subj:'scholar', t:'The scholar is standing', w:'Standing is a posture taken up and left again, changing nothing of what he is.'},
    {tier:5, subj:'wall', t:'The wall is white', w:'The whiteness is in the wall but is no part of what a wall is (Aristotle’s “present in a subject”).'},
    {tier:5, subj:'stone', t:'This stone is wet', w:'Wetness is a separable accident; the stone dries and is the same stone.'},
    {tier:5, subj:'ship', t:'The ship is laden', w:'Being laden is a passing accident of the ship, gone when it is unloaded.'},
    {tier:5, subj:'tree2', t:'This tree is in bloom', w:'Blossom comes with the season; it is no part of what a tree is.'}
  ]
};
function genPredIdentifyQ(d, forcedTarget){
  const kinds = ['gen','spec','diff','prop','acc'];
  const tiers = defTiers(d);
  const target = forcedTarget || rand(kinds);
  const tgtPool = PRED_ITEMS[target].filter(x=>tiers.indexOf(x.tier)>=0);
  const chosen = {}; const usedSubj = new Set();
  chosen[target] = recentPick(tgtPool.length?tgtPool:PRED_ITEMS[target], x=>x.t);
  usedSubj.add(chosen[target].subj);
  const others = sample(kinds.filter(k=>k!==target), 3);
  others.forEach(k=>{
    let pool = PRED_ITEMS[k].filter(x=>tiers.indexOf(x.tier)>=0 && !usedSubj.has(x.subj));
    if(!pool.length) pool = PRED_ITEMS[k].filter(x=>tiers.indexOf(x.tier)>=0);
    if(!pool.length) pool = PRED_ITEMS[k];
    const it = rand(pool); chosen[k] = it; usedSubj.add(it.subj);
  });
  /* if the correct sentence would be the longest by itself, swap one
     distractor for an item at least as long, where the pool has one */
  const tLen = chosen[target].t.length;
  if(others.every(k=>chosen[k].t.length < tLen) && Math.random()<0.75){
    for(const k of sample(others, others.length)){
      const longer = PRED_ITEMS[k].filter(x=>tiers.indexOf(x.tier)>=0 && x.t.length>=tLen && !usedSubj.has(x.subj));
      if(longer.length){ usedSubj.delete(chosen[k].subj); chosen[k] = rand(longer); usedSubj.add(chosen[k].subj); break; }
    }
  }
  const optKinds = [target].concat(others);
  const glossOthers = others.map(k=>`“${chosen[k].t}” gives the ${PRED_NAME[k]}`).join('; ');
  return mc4Make({ruleShow: d>=5 ? '' : PRED_DOCTRINE[target],
    options: optKinds.map(k=>chosen[k].t),
    correct: chosen[target].t,
    why: `In “${chosen[target].t},” ${lcProp(chosen[target].w)} Of the others, ${glossOthers}.`,
    rules: PRED_RULES,
    mcInstr: `In which of these does the predicate give the ${PRED_NAME[target].toUpperCase()} of the subject?`});
}
/* the doctrine itself — what each predicable is, and how they are ordered.
   The rule is not shown (it would give the answer). */
const PRED_PRINCIPLES = [
  {tier:1, q:'Which predicable names the wider kind, said of things that differ in species?',
   correct:'Genus',
   ds:['Species','Property','Accident'],
   why:'The genus is said of many things that differ in species, as animal is said of man and horse (Porphyry).'},
  {tier:1, q:'Which predicable names the narrower kind, said of individuals, as man is said of Socrates?',
   correct:'Species',
   ds:['Genus','Difference','Accident'],
   why:'The species is said of individuals that differ only in number, as man is said of Socrates and Plato (Porphyry).'},
  {tier:1, q:'Which predicable names what a subject may have or lack and still be the same thing?',
   correct:'Accident',
   ds:['Property','Difference','Genus'],
   why:'An accident comes and goes while the subject stays what it is, as a man may be pale or tanned and still be the same man (Porphyry).'},
  {tier:1, q:'What turns a genus into one of the species under it?',
   correct:'By a difference (differentia) added to the genus',
   ds:['By an accident that happens to belong to some of it','By a property that follows from what it is','By listing the individuals that fall under it'],
   why:'A species is the genus narrowed by the difference that constitutes it, as rational added to animal gives man.'},
  {tier:1, q:'What sets a PROPERTY (proprium) apart from an accident?',
   correct:'It follows from the essence and is in every member, always, and in no other kind',
   ds:['It is part of what the thing is, though said of more than the thing alone','The subject may have it or lack it and still remain the same thing','It answers the bare question “what is it?” when asked about the subject'],
   why:'A property (the power to laugh) always goes together with the species, even though it is not part of what the thing is; an accident (white) may come and go.'},
  {tier:1, q:'Is “animal” a genus or a species?',
   correct:'Both, since it is a genus to man and a species of living body',
   ds:['A genus only, since it is never said of individuals directly','A species only, since it falls under the higher kind of living body','Neither, since it is an individual and is not said of many things'],
   why:'In the tree of Porphyry a middle term is a genus to whatever lies below it and a species to whatever lies above it; only the topmost is always a genus, only the lowest always a species.'},
  {tier:1, once:'pred-count', q:'How many are the predicables, and who fixed their number for the tradition?',
   correct:'Five, as Porphyry sets them out in the Isagoge',
   ds:['Ten, as the categories are ten in the Categories','Four, as the causes of things are four','Three, as the acts of the mind are three'],
   why:'Porphyry’s Isagoge, the classic introduction to Aristotle’s Categories, sets out the five predicables.'},
  {tier:2, q:'The difference (differentia) answers which question about a thing?',
   correct:'“What sort of thing is it?” in its very nature',
   ds:['“What is it?” as to the bare kind it belongs to','“How much of it is there?” as to its size or number','“What merely happens to be true of it?”'],
   why:'Porphyry says the genus answers “what is it?” and the difference “what sort of thing, in its nature?”; rational tells us what sort of animal a man is.'},
  {tier:2, q:'Which is the SUPREME genus, said of everything below it but itself under no higher kind?',
   correct:'Substance',
   ds:['Animal','Man','Socrates'],
   why:'Substance is the highest genus in its own line (the tree of Porphyry), said of everything beneath it but falling under no wider kind; being itself is not a genus.'},
  {tier:2, q:'In “Man is a species,” what does man stand for?',
   correct:'The nature as known, which is simple supposition',
   ds:['The particular men there are, which is personal supposition','The written word itself, which is material supposition','Nothing at all, since no single man is a species'],
   why:'No particular man is a species, so the term stands for the nature as known. Its signification has not changed, but its supposition (what the term stands for in this proposition) has. Supposition is a property of terms, and it is studied in logic.'},
  {tier:2, q:'Which of these is an individual, neither a genus nor a species, but only something things are said about?',
   correct:'Socrates',
   ds:['Animal','Man','Substance'],
   why:'An individual such as Socrates is never said of anything else; things are only ever said of him. Man is the lowest species, animal a middle genus, substance the highest genus.'},
  {tier:2, q:'How do genus and species stand in relation to the ten categories?',
   correct:'Second intentions, relations a nature has as known, grounded in things',
   ds:['The ten highest kinds of real being, which exist in things as they are','Individual substances, which exist outside the mind each on its own','Mere names that we give, with no basis at all in the things named'],
   why:'The categories sort what things are, as we first know them (first intentions). Genus and species are relations a nature has as known. They are grounded in what the things are, and they are not mere names.'},
  {tier:3, q:'Porphyry gives several senses of “property.” In the strict sense, a property belongs…',
   correct:'To the whole species, to it alone, and always',
   ds:['To one species, but not to all its members','To the whole species, but to other species as well','To the whole species and it alone, but only at times'],
   why:'Only the fourth sense (the power to laugh) always goes together with the species. Being a geometer, being two-footed, and growing gray each fail on one of the three marks.'},
  {tier:3, q:'An INSEPARABLE accident, such as the blackness of a raven…',
   correct:'Never leaves the subject, yet is no part of what the subject is',
   ds:['Is part of what the subject is, though it is not the whole of it','Belongs to the subject alone and always, and so defines what it is','Can be gained and lost, as sitting or standing can be'],
   why:'Porphyry says that blackness never leaves the raven, yet being a raven does not consist in being black; the accident is inseparable, but still not part of the nature. Sitting, by contrast, is a separable accident.'}
];
/* Questions marked `once` are asked at most a single time per set-run (or
   review): their key is banked here and reset when a session begins. */
const SESSION_ONESHOT = new Set();
function oneShotFree(x){ return !(x.once && SESSION_ONESHOT.has(x.once)); }
function genPredPrincipleQ(d, list=PRED_PRINCIPLES){
  /* favour the weightier doctrine at the higher levels: at Levels IV–V the
     easy tier-1 principles drop away, leaving the subtler points. */
  const tiers = defTiers(d);
  let pool = list.filter(x=> tiers.indexOf(x.tier)>=0 && oneShotFree(x));
  if(!pool.length) pool = list.filter(x=> (d>=2 || x.tier===1) && oneShotFree(x));
  if(!pool.length) pool = list.filter(oneShotFree);
  if(!pool.length) pool = list;
  const it = recentPick(pool, x=>x.q);
  if(it.once) SESSION_ONESHOT.add(it.once);
  return mc4Make({ruleShow:'', prompt:'',
    options:[it.correct].concat(it.ds), correct:it.correct,
    why: it.why, rules: PRED_RULES, mcInstr: it.q});
}
/* Two questions sort genus, difference, property, and accident.
   The sentence is the prompt; the renderer supplies the quotation marks.
   Items marked nosort do not answer the two questions cleanly. */
const PRED_SORT_OPTS = {
  gen:'Part of what the subject is, and said of more than it',
  diff:'Part of what the subject is, and said of it alone',
  prop:'Not part of what the subject is, yet said of it alone, of all, always',
  acc:'Not part of what the subject is, and not said of it alone'
};
function genPredSortQ(d){
  const tiers = defTiers(d), kinds = ['gen','diff','prop','acc'];
  const k = rand(kinds);
  let pool = PRED_ITEMS[k].filter(x=>!x.nosort && tiers.indexOf(x.tier)>=0);
  if(!pool.length) pool = PRED_ITEMS[k].filter(x=>!x.nosort);
  const it = recentPick(pool, x=>x.t);
  return mc4Make({ruleShow:'', prompt: it.t,
    options: kinds.map(j=>PRED_SORT_OPTS[j]), correct: PRED_SORT_OPTS[k],
    why: `So it gives the ${PRED_NAME[k]}. ${it.w}`, rules: PRED_RULES,
    mcInstr: 'Two questions about the predicate. Is it part of what the subject is? Is it said of that subject alone?'});
}
const PRED_SWAP = [
  {tier:1, q:'Does it swap? Every horse is able to neigh. Is everything able to neigh a horse?',
   correct:'Yes; so it goes with the horse alone and always, and is a property',
   ds:['No; other animals can neigh too, so it is said of more than the horse','No; it comes and goes in a horse, as an accident does','Yes; so it is part of what a horse is, as its difference is'],
   why:'The power to neigh swaps with the horse, as the power to laugh swaps with man, yet it is not part of what a horse is; so it is a property (Porphyry).'},
  {tier:1, q:'Does it swap? Socrates is pale. Is everything pale Socrates?',
   correct:'No; much else is pale, and he could lose it, so it is an accident',
   ds:['Yes; so paleness is a property of Socrates, his alone and always','No; pale is the genus under which Socrates falls as an individual','Yes; so paleness is part of what Socrates is, as his difference'],
   why:'Paleness is said of many other things, and Socrates could tan and still be Socrates; it neither swaps nor belongs to what he is, so it is an accident.'},
  {tier:1, q:'Does it swap? Every man is able to laugh. Is everything able to laugh a man?',
   correct:'Yes; so it goes with man alone and always, and is a property',
   ds:['No; it is said of more than man, as a genus is said of many','No; it comes and goes in a man, as an accident does','Yes; so it is part of what a man is, as the difference rational is'],
   why:'A property swaps with its species, yet is not part of what the thing is (Topics I.5).'},
  {tier:1, q:'Does it swap? Every man is an animal. Is every animal a man?',
   correct:'No; animal is said of more than man, and so is a genus',
   ds:['Yes; so animal is a property of man, said of him alone','No; animal is an accident of man, which he could lose','Yes; so animal is the difference that makes a man a man'],
   why:'A genus is said of more than any one species under it.'},
  {tier:2, q:'Does it swap? Every raven is black. Is everything black a raven?',
   correct:'No; much is black that is not a raven, so it is an inseparable accident',
   ds:['Yes; so black is a property of the raven, said of it alone and always','No; black is the genus under which the raven falls as a species','Yes; so black is part of what a raven is, and so it is its difference'],
   why:'Even an accident that never leaves its subject is said of other things too (Porphyry).'},
  {tier:2, q:'Does it swap? Every triangle has its angles equal to two right angles. Is every figure with that angle sum a triangle?',
   correct:'Yes; so it goes with the triangle alone, and is a property',
   ds:['No; squares and other figures have that same angle sum too','Yes; so it is the difference that makes a triangle what it is','No; it is an accident that belongs to some triangles only'],
   why:'This is Aristotle’s model property: it follows from what a triangle is and swaps with it.'}
];
const PRED_PAIRS = [
  {tier:1, q:'“A horse is able to neigh.” “This horse is neighing.” Which gives the property?',
   correct:'“A horse is able to neigh,” since the power stays when the horse is silent',
   ds:['“This horse is neighing,” since the act is what we hear, and the power we do not','Both, since they say the same thing about the horse in other words','Neither, since neighing is part of what a horse is, and so its difference'],
   why:'A horse is always able to neigh, though not always neighing. The power is the property; the act is an accident, as with laughing in man (Porphyry).'},
  {tier:1, q:'“Man is an animal.” “Man is rational.” Which gives the difference?',
   correct:'“Man is rational,” since it marks man off from the other animals',
   ds:['“Man is an animal,” since it says what kind of thing a man is','Both, since each states part of what a man is, and so each is a difference','Neither, since both state properties that follow from what man is'],
   why:'Animal is the genus, the wider kind man shares with the brutes; rational is the difference that divides animal and makes man (the tree of Porphyry).'},
  {tier:1, q:'“Man is able to laugh.” “This man is laughing.” Which gives the property?',
   correct:'“Man is able to laugh,” since the power stays while the act comes and goes',
   ds:['“This man is laughing,” since the act is what we see, and the power we do not','Both, since they say the same thing about man in different words','Neither, since laughing is part of what a man is, and so his difference'],
   why:'Porphyry says a man is always able to laugh, though not always laughing. The power is the property; the act is an accident.'},
  {tier:2, q:'“Man is able to learn grammar.” “This boy knows grammar.” Which gives an accident?',
   correct:'“This boy knows grammar,” since knowledge is gained and can be lost',
   ds:['“Man is able to learn grammar,” since not every man goes on to learn it','Both, since grammar is an art, and every art is an accident of man','Neither, since both are properties that belong to man alone'],
   why:'Being able to learn grammar is Aristotle’s example of a property (Topics I.5); actually knowing it is an accident of this boy.'}
];
/* The kinds of question this exercise can ask. Each is drilled with a
   short-term cooldown: once a kind is asked it is barred from the next TWO
   questions, returning to the pool on the third — so no run of, say, four
   “which is the property?” questions in a row. Within the available kinds the
   subtler ones (differentia, property, and the doctrine questions) are
   favoured, the more so as the level rises. */
const PRED_QTYPES = ['principle','sort','swap','pair','id-gen','id-spec','id-diff','id-prop','id-acc'];
let PRED_RECENT_QTYPES = [];
function predQTypeWeight(t, d){
  const bump = {'id-diff':1, 'id-prop':1, 'principle':1, 'id-spec':0.5, 'sort':0.5};   /* the harder kinds */
  return 2 + (bump[t]||0) * Math.max(0, d-1);   /* uniform at Level I; tilts higher by Level V */
}
function genPredicableQ(d){
  let pool = PRED_QTYPES.filter(t=>PRED_RECENT_QTYPES.indexOf(t)<0);
  if(!pool.length) pool = PRED_QTYPES.slice();
  const weights = pool.map(t=>predQTypeWeight(t, d));
  const total = weights.reduce((a,b)=>a+b,0);
  let r = Math.random()*total, pick = pool[pool.length-1];
  for(let i=0;i<pool.length;i++){ r -= weights[i]; if(r<=0){ pick = pool[i]; break; } }
  PRED_RECENT_QTYPES.push(pick);
  while(PRED_RECENT_QTYPES.length>2) PRED_RECENT_QTYPES.shift();   /* barred for the next two */
  if(pick==='principle') return genPredPrincipleQ(d);
  if(pick==='sort') return genPredSortQ(d);
  if(pick==='swap') return genPredPrincipleQ(d, PRED_SWAP);
  if(pick==='pair') return genPredPrincipleQ(d, PRED_PAIRS);
  return genPredIdentifyQ(d, pick.slice(3));
}
/* Generic short-term cooldown: keep a question KIND from recurring within the
   next two questions of a set. `sigFn` maps a generated question to a signature
   string; on collision we regenerate (a few tries) before giving up. */
const EX_COOLDOWN = {};
function exCooldown(key, genFn, sigFn, tries){
  const recent = EX_COOLDOWN[key] || [];
  let q = genFn(), sig = sigFn(q);
  for(let i=1; i<(tries||16) && recent.indexOf(sig)>=0; i++){ q = genFn(); sig = sigFn(q); }
  EX_COOLDOWN[key] = recent.concat(sig).slice(-2);
  return q;
}
/* clear the once-per-session banks and cooldowns when a set or review begins */
function resetSessionOneShots(){
  SESSION_ONESHOT.clear();
  PRED_RECENT_QTYPES = [];
  Object.keys(EX_COOLDOWN).forEach(k=>delete EX_COOLDOWN[k]);
}

/* ================================================================
   SET II — THE TEN CATEGORIES (Aristotle, Categories 4;
   St. Thomas, Commentary on the Metaphysics V, lect. 9, nos. 889–92)
   Substance and the nine accidents. The order and derivation follow
   the author's article and St. Thomas: what belongs to the substance
   (by matter → quantity, by form → quality, toward another →
   relation) and what affects it (within → action, passion; without,
   as measure → when, where, posture; without, as adjacent → having).
   Examples are Aristotle's own from Categories 4 (man, horse; two
   feet; white, strong; double, half; in the school; yesterday;
   sits, lies; is shod, is armed; cuts, burns; is cut, is burnt),
   drawn out from the wider corpus but kept to their teaching.
   ================================================================ */
const CAT_RULES = 'The ten categories (Aristotle) are substance, quantity, quality, relation, action, passion, when (time), where (place), posture, and having. Substance exists in its own right; the other nine are accidents, which exist only in a substance or affect it. St. Thomas derives them (Metaphysics V, lect. 9): what belongs to the substance itself follows from its matter (quantity), from its form (quality), or from a bearing toward something else (relation); what is said of it by reason of a change is action, when the change comes from it, or passion, when the change is received in it from another; what is said of it from outside it either measures it (when, where, posture) or is merely attached to it (having).';
const CAT_NAME = {sub:'substance', qnt:'quantity', qual:'quality', rel:'relation', act:'action', pas:'passion', whn:'when (time)', whr:'where (place)', pos:'posture', hab:'having'};
const CAT_KEYS = ['sub','qnt','qual','rel','act','pas','whn','whr','pos','hab'];
const CAT_DOCTRINE = {
  sub:'SUBSTANCE exists in itself, not present in a subject. Primary substance (this man, this horse) is neither said of a subject nor present in one; secondary substance (the species and genera in which they fall, such as man and animal) is said of a subject but is present in none (Categories 5, 2a11–19).',
  qnt:'QUANTITY belongs to a substance by reason of its matter and answers “how much?”: two feet long, a number, a line, a surface.',
  qual:'QUALITY belongs to a substance by reason of its form and answers “of what sort?”: white, hot, healthy, just, strong, triangular.',
  rel:'RELATION is said toward another (ad aliquid), since its whole being consists in a bearing toward something else: double, half, greater, a master, a neighbor.',
  act:'ACTION is what a substance does as a principle of change passing into another: cutting, burning, heating, building.',
  pas:'PASSION (being-acted-upon) is the receiving of that change: being cut, being burnt, being heated.',
  whn:'WHEN (time) measures the substance by time: yesterday, last year, now, an hour ago.',
  whr:'WHERE (place) sets the substance in a place: in the school, in the marketplace, at home.',
  pos:'POSTURE (situs) is how a thing’s parts are arranged in the place it occupies: he lies, he sits, he stands, he reclines.',
  hab:'HAVING is what a substance has on it, attached to it but not measuring it: he is shod, he is armed, he is clothed.'
};
/* short, example-free glosses — safe to show beside word-options */
const CAT_GLOSS = {
  sub:'exists in its own right, not in anything else; primary substance is also not said of anything else, but secondary substance is said of its individuals.',
  qnt:'belongs to a thing by reason of its matter, and answers “how much?”',
  qual:'belongs to a thing by reason of its form, and answers “of what sort?”',
  rel:'is said toward another, since its whole being is a reference to something else.',
  act:'is the doing of something, a change the thing brings about in another.',
  pas:'is the undergoing of a change, the receiving end of an action.',
  whn:'places the thing in time.',
  whr:'places the thing somewhere.',
  pos:'is how a thing’s parts are arranged in the place it occupies.',
  hab:'is what a thing has on it, attached to it but not measuring it.'
};
const CAT_WORDS = {
  sub: [{tier:1,t:'a man'},{tier:1,t:'a horse'},{tier:2,t:'an ox'},{tier:2,t:'a stone'},{tier:3,t:'a tree'},{tier:5,t:'this individual man'}],
  qnt: [{tier:1,t:'two feet long'},{tier:1,t:'the number ten'},{tier:2,t:'six feet long'},{tier:2,t:'a line'},{tier:3,t:'a surface'},{tier:5,t:'four feet wide'}],
  qual:[{tier:1,t:'white'},{tier:1,t:'strong'},{tier:2,t:'hot'},{tier:2,t:'triangular'},{tier:3,t:'just'},{tier:3,t:'sweet'},{tier:5,t:'straight'}],
  rel: [{tier:1,t:'double'},{tier:1,t:'half'},{tier:2,t:'greater'},{tier:2,t:'a master'},{tier:3,t:'a neighbor'},{tier:5,t:'twice as large'}],
  act: [{tier:1,t:'cutting'},{tier:1,t:'burning'},{tier:2,t:'heating'},{tier:2,t:'he is building a house'},{tier:3,t:'healing a patient'},{tier:5,t:'teaching'}],
  pas: [{tier:1,t:'being cut'},{tier:1,t:'being burnt'},{tier:2,t:'being heated'},{tier:2,t:'being healed'},{tier:3,t:'being built'},{tier:5,t:'being taught'}],
  whn: [{tier:1,t:'yesterday'},{tier:1,t:'last year'},{tier:2,t:'now'},{tier:2,t:'an hour ago'},{tier:3,t:'tomorrow'},{tier:5,t:'at dawn'}],
  whr: [{tier:1,t:'in the school'},{tier:1,t:'in the marketplace'},{tier:2,t:'at home'},{tier:2,t:'in the city'},{tier:3,t:'in the garden'},{tier:5,t:'upon the road'}],
  pos: [{tier:1,t:'he lies'},{tier:1,t:'he sits'},{tier:2,t:'he stands'},{tier:2,t:'he reclines'},{tier:3,t:'he is bent over'},{tier:5,t:'he is stretched out'}],
  hab: [{tier:1,t:'he is shod'},{tier:1,t:'he is armed'},{tier:2,t:'he is clothed'},{tier:2,t:'he is wearing a coat'},{tier:3,t:'he is wearing a cloak'},{tier:5,t:'he is carrying a pack'}]
};
function catWordPick(key, tiers){
  let pool = CAT_WORDS[key].filter(x=>tiers.indexOf(x.tier)>=0);
  if(!pool.length) pool = CAT_WORDS[key];
  return pool;
}
/* Identify the category of a given word — four category NAMES as options. */
function genCatNameQ(d){
  const tiers = defTiers(d);
  const target = rand(CAT_KEYS);
  const word = recentPick(catWordPick(target, tiers), x=>x.t);
  const distract = sample(CAT_KEYS.filter(k=>k!==target), 3);
  const others = distract.map(k=>CAT_NAME[k]).join(', ');
  return mc4Make({ruleShow:'', prompt: cap(word.t),
    options: [CAT_NAME[target]].concat(distract.map(k=>CAT_NAME[k])),
    correct: CAT_NAME[target],
    why: `“${cap(word.t)}” falls under ${CAT_NAME[target]}, which ${CAT_GLOSS[target]} It is none of these: ${others}.`,
    rules: CAT_RULES,
    mcInstr: `To which category does “${word.t}” belong?`});
}
/* Which of four words falls under a named category — the category's
   short gloss shown, four words as options. */
function genCatWhichWordQ(d){
  const tiers = defTiers(d);
  const target = rand(CAT_KEYS);
  const tgt = recentPick(catWordPick(target, tiers), x=>x.t);
  const distract = sample(CAT_KEYS.filter(k=>k!==target), 3);
  const chosen = {};
  distract.forEach(k=>{ chosen[k] = rand(catWordPick(k, tiers)); });
  const others = distract.map(k=>`“${chosen[k].t}” is ${CAT_NAME[k]}`).join('; ');
  return mc4Make({ruleShow: d>=5 ? '' : `<strong>${cap(CAT_NAME[target])}</strong> ${CAT_GLOSS[target]}`,
    options: [tgt.t].concat(distract.map(k=>chosen[k].t)).map(cap),
    correct: cap(tgt.t),
    why: `“${cap(tgt.t)}” falls under ${CAT_NAME[target]}. Of the others, ${others}.`,
    rules: CAT_RULES,
    mcInstr: `Which of these falls under the category of ${CAT_NAME[target].toUpperCase()}?`});
}
const CAT_PRINCIPLES = [
  {tier:1, q:'On which category do all the others depend, since they exist only in it or by affecting it?',
   correct:'Substance',
   ds:['Quality','Quantity','Relation'],
   why:'Substance alone exists in its own right; the nine other categories are accidents, which exist only in a substance (Categories 5; Metaphysics VII).'},
  {tier:1, once:'cat-count', q:'How many are the categories, and who set them out?',
   correct:'Ten, set out by Aristotle in the Categories',
   ds:['Five, set out by Porphyry in the Isagoge','Four, as the causes are four','Three, as the acts of the mind are three'],
   why:'Aristotle’s Categories names ten: substance, quantity, quality, relation, action, passion, when, where, posture, and having.'},
  {tier:1, q:'Which of these does NOT signify a substance?',
   correct:'white',
   ds:['man','horse','stone'],
   why:'“White” signifies a quality present in a subject; man, horse, and stone signify substances existing in themselves.'},
  {tier:1, q:'“He is shod” and “he is armed” fall under which category, that of what a man has on him, attached but not measuring him?',
   correct:'Having',
   ds:['Posture (situs)','Where (place)','Passion (undergoing)'],
   why:'Having (echein / habitus) is one of Aristotle’s ten categories, the having of shoes or arms on the body (Categories 4).'},
  {tier:2, q:'St. Thomas derives quantity and quality thus: quantity belongs to a substance by reason of its ___, quality by reason of its ___.',
   correct:'matter; form',
   ds:['form; matter','end; agent','place; time'],
   why:'In his Commentary on the Metaphysics (V, lect. 9) St. Thomas says that what belongs to a substance in its own right follows either from the matter (quantity) or from the form (quality).'},
  {tier:2, q:'Into which two categories does St. Thomas place what is said of a substance by reason of a change it causes or receives?',
   correct:'Action and passion',
   ds:['Quantity and quality','Place and time','Relation and having'],
   why:'A change is denominated as action in the one from whom it comes and as passion in the one in whom it is received, as St. Thomas says (Metaphysics V, lect. 9).'},
  {tier:2, q:'Primary substance (this man) differs from secondary substance (man, animal) in that…',
   correct:'Primary substance is the individual thing; secondary substance is the species or genus it belongs to',
   ds:['Primary substance is the species; secondary substance is the individual','Primary substance is an accident; secondary substance is a nature','They differ in name only, and not in what they signify'],
   why:'Aristotle says (Categories 5) that an individual is a substance in the fullest sense (primary), whereas the species and genera it falls under are substances in a secondary way.'},
  {tier:2, q:'Under which category do a “number” and a “line two feet long” fall?',
   correct:'Quantity',
   ds:['Quality','Relation','Substance'],
   why:'Number (discrete) and magnitude (line, surface, body, which are continuous) are the species of quantity (Categories 6).'},
  {tier:3, q:'The most distinctive mark of substance, Aristotle says, is that…',
   correct:'One and the same substance can receive contraries, being at one time pale, at another dark',
   ds:['It has a contrary, as hot has cold','It admits of more and less, as white does','It is always present in a subject, as color is'],
   why:'Aristotle says (Categories 5) that substance has no contrary and no degrees; its peculiar mark is that numerically one and the same substance receives contrary qualities through its own change.'},
  {tier:3, q:'Which category has for its whole being a “bearing toward another,” so that one term cannot be understood without the other?',
   correct:'Relation',
   ds:['Quality','Substance','Where'],
   why:'A relative term (double and half, master and slave, knowledge and the knowable) is defined entirely by its reference to something else (Categories 7).'},
  {tier:3, q:'The category of “posture” (situs), as in “he lies” or “he sits,” signifies…',
   correct:'How a thing’s parts are arranged in the place it occupies',
   ds:['The place in which a thing is found','What a thing has on it, such as shoes or armor','The time at which a thing acts or is acted on'],
   why:'Posture differs from where (which tells the place a thing is in) and from having, since it is the arrangement of the parts, as in lying, sitting, or standing (Metaphysics V, lect. 9).'},
  {tier:3, q:'How do the ten categories differ from the five predicables?',
   correct:'The categories sort what things are, as we first know them (first intentions); the predicables are relations those things have only because they are known (second intentions)',
   ds:['The categories are in the mind alone, the predicables in things apart from knowledge','They are two names for the same ten kinds, sorted the same way','The predicables concern bodies, the categories spirits, so the two never meet'],
   why:'A first intention is a reality as known, not a thing apart from knowledge. A second intention is a relation things have only because they are known, though grounded in what the things are.'},
  {tier:3, q:'To which category does “knowledge,” taken as a stable state of the soul, belong?',
   correct:'Quality',
   ds:['Substance','Relation','Action'],
   why:'Knowledge and virtue are habits, the first species of quality, which is a lasting state (Categories 8). This is “habit” in the sense of a lasting quality, not the category of having. (Spoken of as “knowledge of the knowable,” knowledge is also relative.)'}
];
function genCatPrincipleQ(d){
  let pool = CAT_PRINCIPLES.filter(x=> (d>=2 || x.tier===1) && oneShotFree(x));
  if(!pool.length) pool = CAT_PRINCIPLES.filter(oneShotFree);
  if(!pool.length) pool = CAT_PRINCIPLES;
  const it = recentPick(pool, x=>x.q);
  if(it.once) SESSION_ONESHOT.add(it.once);
  return mc4Make({ruleShow:'', prompt:'',
    options:[it.correct].concat(it.ds), correct:it.correct,
    why: it.why, rules: CAT_RULES, mcInstr: it.q});
}
function genCategoryQ(d){
  const r = Math.random();
  if(r<0.40) return genCatPrincipleQ(d);
  if(r<0.72) return genCatNameQ(d);
  return genCatWhichWordQ(d);
}

/* ================================================================
   SET XVI — THE ENTHYMEME
   A syllogism with a premise left unsaid. Two drills: supply the
   tacit premise (any premise that validly completes the argument
   is accepted — or “none”, when nothing can); and famous specimens,
   asking what is being taken for granted.
   ================================================================ */
const ENTH_FIG_OF = {'10':1,'00':2,'11':3,'01':4};   // key: majorMfirst + minorMfirst (1=yes)
function enthCandidates(givenSlot, givenType, givenMFirst, conclType){
  /* givenSlot: 0 = major given (missing minor), 1 = minor given (missing major).
     Returns every (type, orientation) for the missing premise that yields a
     valid traditional syllogism with the shown conclusion. */
  const out = [];
  for(const t of TYPES) for(const mFirst of [1,0]){
    const majT = givenSlot===0 ? givenType : t;
    const minT = givenSlot===0 ? t : givenType;
    const majM = givenSlot===0 ? givenMFirst : mFirst;
    const minM = givenSlot===0 ? mFirst : givenMFirst;
    const fig = ENTH_FIG_OF[String(majM)+String(minM)];
    const mood = majT + minT + conclType;
    if(isValidSyll(fig, mood)) out.push({t, mFirst, fig, mood, name: moodName(fig, mood)});
  }
  return out;
}
const ENTH_FRAMES = [
  (c,g)=>`${c}. After all, ${decap(g)}.`,
  (c,g)=>`${c}, for ${decap(g)}.`,
  (c,g)=>`${c}, since ${decap(g)}.`,
  (c,g)=>`${g}; therefore ${decap(c)}.`
];
function genEnthQ(d, mode){
  const wantNone = d>=2 && Math.random()<0.2;
  const useDom = d>=3 && Math.random()<0.4;
  let roles, dom = null;
  if(useDom){
    dom = rand(DOM_KEYS);
    const fams = KB_DOMAINS[dom].families || [Object.keys(KB_DOMAINS[dom].terms)];
    const keys = fams.length===1 ? fams[0]
      : (Math.random() < fams[0].length/(fams[0].length+fams[1].length) ? fams[0] : fams[1]);
    let names; do names = sample(keys, 3); while(disputedTerms(names));
    roles = {S:{kind:'g',s:names[0]}, M:{kind:'g',s:names[1]}, P:{kind:'g',s:names[2]}};
  } else roles = makeTerms(mode, null);
  let slot, gType, gMFirst, cType;
  if(wantNone){
    for(let i=0;i<400;i++){
      slot = Math.random()<0.5 ? 0 : 1;
      gType = rand(TYPES); gMFirst = Math.random()<0.5 ? 1 : 0; cType = rand(TYPES);
      if(enthCandidates(slot, gType, gMFirst, cType).length===0) break;
    }
  } else {
    const v = pickValid(d);
    slot = Math.random()<0.5 ? 0 : 1;                  // which premise is GIVEN
    gType = v.mood[slot];
    const pos = FIG_POS[v.fig][slot];
    gMFirst = pos[0]==='M' ? 1 : 0;
    cType = v.mood[2];
  }
  const cands = enthCandidates(slot, gType, gMFirst, cType);
  const X = slot===0 ? 'S' : 'P';                      // term of the missing premise
  const G = slot===0 ? 'P' : 'S';                      // term of the given premise
  const gTerms = gMFirst ? [roles.M, roles[G]] : [roles[G], roles.M];
  const givenText = propText(gType, gTerms[0], gTerms[1]);
  const conclText = propText(cType, roles.S, roles.P);
  const accepted = cands.map(c=>{
    const tms = c.mFirst ? [roles.M, roles[X]] : [roles[X], roles.M];
    return {t:c.t, S:tms[0], P:tms[1], name:c.name, fig:c.fig, mood:c.mood,
            text: propText(c.t, tms[0], tms[1])};
  });
  return {kind:'enth', none: accepted.length===0, accepted, dom, roles,
    given:{t:gType, S:gTerms[0], P:gTerms[1]},
    order: slot===0 ? 'second' : 'first',              // missing minor = 2nd order; missing major = 1st
    missingRole: slot===0 ? 'minor' : 'major',
    givenText, conclText,
    prose: rand(ENTH_FRAMES)(conclText, givenText)};
}
function checkEnthAnswer(q, input){
  let s = input.toLowerCase().trim().replace(/[.!?]+$/,'').replace(/\s+/g,' ');
  s = s.replace(/^(therefore|so|thus|hence|because|for)[,:]?\s+/,'');
  if(/^(none|nothing|no premise( can complete it)?|cannot be completed|nothing completes( it)?|impossible|no valid premise)$/.test(s))
    return {parsed:true, none:true, correct:q.none};
  const p = parseAnswer(s);
  if(!p) return {parsed:false};
  if(p.none) return {parsed:true, none:true, correct:q.none};
  const su = normTerm(p.s), pu = normTerm(p.p);
  const hit = q.accepted.find(a=>a.t===p.c && termKey(a.S)===su && termKey(a.P)===pu);
  return {parsed:true, none:false, correct:!!hit, hit, parsedAns:p};
}
function enthMistake(q, res){
  if(q.none && res && !res.none)
    return 'Nothing can complete this one, since no arrangement of the remaining term yields a valid mood with that conclusion. A conclusion can claim more than any added premise could support, because a particular or negative premise sets limits that no added premise can overcome.';
  if(!q.none && res && res.none)
    return `A premise does complete it, for instance “${q.accepted[0].text}.” The middle term is joined to the ${q.missingRole==='major'?'predicate':'subject'} of the conclusion, and the mood is then tested.`;
  if(res && res.parsedAns){
    const su = normTerm(res.parsedAns.s), pu = normTerm(res.parsedAns.p);
    const mKey = termKey(q.roles.M), xKey = termKey(q.missingRole==='major' ? q.roles.P : q.roles.S);
    const usedRight = (su===mKey&&pu===xKey)||(su===xKey&&pu===mKey);
    if(!usedRight)
      return `The tacit premise must join the middle term (“${termLabel(q.roles.M)}”) with the term of the conclusion that is not in the given premise (“${termLabel(q.missingRole==='major'?q.roles.P:q.roles.S)}”), since nothing else can connect them.`;
    return 'The terms are right, but that premise makes no valid mood with the given premise and conclusion. Quantity and quality need checking: the conclusion follows the weaker part, and the middle must be distributed at least once.';
  }
  return 'The first question is which term of the conclusion is left unsupported. The tacit premise must join it to the middle term, in a mood the rules allow.';
}
const ENTH_RULE_LINE = 'An enthymeme is a syllogism with a premise left unsaid; it is first-order when the major is hidden, and second-order when the minor is. The suppressed premise is where an argument hides its weakness, so it should be supplied and examined.';
const ENTH_POOL = [
  {tier:1, txt:'Socrates is mortal, for he is a man.',
   correct:'All men are mortal',
   traps:['All mortals are men','Some men are mortal','Socrates is a mortal man'],
   why:'This is a first-order enthymeme, in which the major lay hidden. When it is supplied, the argument is Barbara. “All mortals are men” is the illicit converse, and “some men are mortal” is too weak to conclude.'},
  {tier:1, txt:'It must have rained; the streets are wet.',
   correct:'Whenever the streets are wet, it has rained',
   traps:['Whenever it rains, the streets are wet','The streets are usually dry','Rain always wets something'],
   why:'To conclude validly we need the suspicious premise, not the familiar one. The familiar premise, “rain wets streets,” is true but yields only the fallacy of affirming the consequent. The valid completion, “wet streets mean rain,” is refuted by every street-sweeper. This is Aristotle’s refutable sign.'},
  {tier:1, txt:'She has given birth, for she has milk.',
   correct:'Whoever has milk has given birth',
   traps:['Whoever has given birth has milk','Some mothers have milk','Milk is nourishing'],
   why:'This is Aristotle’s own example (Rhetoric I.2; Prior Analytics II.27) of the necessary sign, the one kind of sign-argument that concludes of necessity. It needs the premise in this direction, not its converse.'},
  {tier:1, txt:'He cannot be trusted; he is a politician.',
   correct:'No politicians can be trusted',
   traps:['Some politicians cannot be trusted','No trustworthy man is in politics by choice','Politicians seek power'],
   why:'The argument is valid only with the universal, and the universal is false, which is exactly why it stays unspoken. The particular “some politicians…” is true but concludes nothing about this one. So the enthymeme conceals its premises, and premises that are not stated are not examined.'},
  {tier:2, txt:'I think, therefore I am.',
   correct:'Whatever thinks, is',
   traps:['Whatever is, thinks','I think that I am','Whatever doubts, exists'],
   why:'This is Descartes’s cogito, completed as the schools would complete it, with the tacit major “whatever thinks, is.” The converse, “whatever is, thinks,” would fill the world with minds.'},
  {tier:2, txt:'Dorieus has won a crown, for he has won at Olympia.',
   correct:'The prize at Olympia is a crown',
   traps:['Dorieus is a great athlete','Crowns are given for victories','Whoever wins a crown has won at Olympia'],
   why:'This is Aristotle’s example in Rhetoric I.2. The premise is dropped precisely because every member of the audience knows it, so brevity, not concealment, is the motive of the honest enthymeme.'},
  {tier:2, txt:'He must be guilty; he fled the city.',
   correct:'Whoever flees is guilty',
   traps:['The guilty often flee','Some who flee are guilty','He had reason to flee'],
   why:'The argument is valid only with the universal, and the universal is false, since fear also makes the innocent run. “The guilty often flee” is the true premise, and it concludes nothing. This is the refutable sign again.'},
  {tier:2, txt:'The law is good, for it protects the poor.',
   correct:'Whatever protects the poor is good',
   traps:['All good laws protect the poor','The poor deserve protection','Some laws protect the poor'],
   why:'The needed premise takes the mark (protecting the poor) as its subject and goodness as its predicate. Its converse (“good laws protect the poor”) would leave the argument affirming the consequent.'},
  {tier:3, txt:'Whatever is moved is moved by another; so there must be a first mover.',
   correct:'There cannot be an infinite series of movers',
   traps:['Everything moves something else','Some mover is itself unmoved','Whatever moves another is itself moved'],
   why:'This is St. Thomas’s first way, with its most important premise left tacit. If the impossibility of an infinite regress is denied, the stated premise concludes nothing. “Some mover is unmoved” merely restates the conclusion.'},
  {tier:3, txt:'Virtue is teachable, for it is knowledge.',
   correct:'All knowledge is teachable',
   traps:['All that is teachable is knowledge','Virtue is a kind of skill','Some knowledge is teachable'],
   why:'This is Socrates’s argument in the Meno. The tacit major is where the dispute lies: if it is granted, Barbara concludes; but the dialogue itself ends by doubting the stated minor instead.'},
  {tier:3, txt:'The soul is immortal, for it is ever in motion.',
   correct:'Whatever is ever in motion is immortal',
   traps:['Whatever is immortal is ever in motion','The soul moves the body','Some moving things are immortal'],
   why:'This argument is after Plato’s proof (Phaedrus 245c), where Plato states this premise himself and argues for the minor. Once the premise is supplied, the argument is valid, and the dispute lies in whether that premise is true.'},
  {tier:3, txt:'Pleasure is not the good, for even fools attain it.',
   correct:'What even fools attain is not the good',
   traps:['Fools attain nothing good','The good is hard to attain','Some pleasures are foolish'],
   why:'This argument is after Aristotle, though the words are not his. He observes that any chance person, even a slave, can enjoy the bodily pleasures no less than the best man, but that no one assigns to a slave a share in happiness (Nicomachean Ethics X.6). When the premise is supplied the argument is valid, and the dispute moves, as it should, to whether the tacit premise is true.'},
  {tier:1, txt:'The gods must be angry; the harvest has failed.',
   correct:'Whenever the harvest fails, the gods are angry',
   traps:['Whenever the gods are angry, the harvest fails','The gods send every misfortune upon men','Some failed harvests are sent by the gods'],
   why:'This is the refutable sign in an older form. The familiar thought, that angry gods blight the fields, has the anger as antecedent and the failed harvest as consequent; to reason from the failed harvest to the anger merely affirms the consequent. The premise that actually concludes, that every failed harvest shows divine anger, is the suspicious one, and drought, blight, and pests refute it every season.'},
  {tier:1, txt:'The mushroom is safe to eat; the squirrels eat it.',
   correct:'Whatever the squirrels eat is safe for a man to eat',
   traps:['Whatever is safe for a man, the squirrels will eat','Squirrels know which mushrooms are poisonous','Some things the squirrels eat are safe for a man'],
   why:'The argument is valid only through the universal, and the universal is deadly: an animal may eat without harm a mushroom that would sicken or kill a man. What is safe for one animal is not safe for another, and the tacit premise ignores the difference; it stays tacit for good reason.'},
  {tier:1, txt:'She must love the sea; she grew up on the coast.',
   correct:'Whoever grows up on the coast loves the sea',
   traps:['Whoever loves the sea grew up on the coast','She has lived within sight of the water all her life','Some who grow up on the coast love the sea'],
   why:'Only the universal concludes, and every fishing town that ever produced a man who disliked the sea refutes it. The particular is true but concludes nothing; the converse would conclude nothing of her at all.'},
  {tier:1, txt:'She will make a fine doctor; she took the top marks in her class.',
   correct:'Whoever takes the top marks will make a fine doctor',
   traps:['All fine doctors took the top marks in their class','Medicine demands years of hard study','Some who take the top marks make fine doctors'],
   why:'The argument depends only on the universal, and the universal is doubtful, since examinations test memory, not skill at the bedside. Doubtful premises are most persuasive when left unspoken, and this has long been a use of the enthymeme.'},
  {tier:2, txt:'A storm is coming; the swallows are flying low.',
   correct:'When the swallows fly low, a storm is coming',
   traps:['When a storm is coming, the swallows fly low','The swallows fly low to chase their food','Sometimes a storm follows when the swallows fly low'],
   why:'The countryman’s proverb supplies the major, which is dropped because every member of the audience knows it already; the motive is brevity, not concealment. And it holds often enough, since before rain the heavy air keeps the insects low, and the swallows follow their food down.'},
  {tier:2, txt:'The old house must be soundly built; it has stood a hundred years.',
   correct:'Whatever has stood a hundred years was soundly built',
   traps:['Whatever is soundly built will stand a hundred years','They built better in the old days','Some houses that stand a hundred years were soundly built'],
   why:'The moderns call this error survivorship bias: we see the houses that stood and never those that fell. The familiar converse contributes nothing here; the conclusion depends on the hidden universal, and the houses that fell are evidence against it.'},
  {tier:2, txt:'The remedy cannot hurt you; it is all natural.',
   correct:'Nothing natural is harmful',
   traps:['Whatever is artificial is harmful','Nature heals more gently than art','Some natural things are harmless'],
   why:'When the major is supplied the syllogism is Celarent, and hemlock, nightshade, and the viper’s venom refute it at once. The appeal to nature persuades only while its premise is left unstated.'},
  {tier:2, txt:'The book must be good; everyone is reading it.',
   correct:'Whatever everyone reads is good',
   traps:['Whatever is good, everyone reads','People read what pleases them','Some books that everyone reads are good'],
   why:'This is the argumentum ad populum concealed in an enthymeme. When the major is spoken aloud, its weakness is plain: what the crowd reads is a fact about the crowd, not about the book.'},
  {tier:2, txt:'There has been a frost; the birdbath is iced over.',
   correct:'Whenever the birdbath is iced over, there has been a frost',
   traps:['Whenever there is a frost, the birdbath ices over','Ice is nothing but frozen water','Some frosts leave the birdbath iced over'],
   why:'This is a necessary sign, like Aristotle’s example of milk. Standing water out of doors does not freeze over unless the night is cold enough for frost, so the tacit premise holds of necessity, and the enthymeme concludes as firmly as any syllogism. The converse would conclude nothing, since validity depends on the direction of the premise.'},
  {tier:2, txt:'The harvest will fail; the bees are vanishing from the orchard.',
   correct:'Where the bees fail, the harvest fails',
   traps:['Where the harvest fails, the bees have failed','The bees serve the blossom, and the blossom the fruit','Some harvests fail when the bees vanish'],
   why:'This is an honest enthymeme: the major is dropped because every orchardman knows it, and for orchards it is nearly true. Yet even here the universal passes over its exceptions, since wheat and the wind-pollinated grasses do not depend on bees.'},
  {tier:3, txt:'Running must strengthen the heart; the runners all have strong hearts.',
   correct:'What the runners have, their running gave them',
   traps:['Whoever runs has a strong heart','A strong heart makes a strong runner','Some runners strengthened their hearts by running'],
   why:'The tacit premise assigns the cause, and that is the whole dispute, for perhaps strong hearts choose the sport rather than the sport making the heart strong. The confusion of correlation with cause usually lies, as here, in what is not said.'},
  {tier:3, txt:'The new remedy works; I took it, and the cold was gone within the week.',
   correct:'What the recovery followed, the recovery came from',
   traps:['What causes a recovery must come before it','Remedies are made and sold to cure','Some who take the remedy recover'],
   why:'This is post hoc ergo propter hoc, stated at last as the missing major, and once stated it refutes itself, for colds pass of themselves within the week. The premise persuades only so long as no one states it.'},
  {tier:3, txt:'The machine cannot be creative; it only does what it is programmed to do.',
   correct:'Nothing that only does what it is programmed to do is creative',
   traps:['No machine has a soul','Men too only follow their given nature','Some things that only follow their programming are not creative'],
   why:'This is Lady Lovelace’s objection, completed. The entire question, whether following rules excludes creation, lies inside the tacit major, which is assumed rather than argued; so the enthymeme hides the very point at issue.'},
  {tier:3, txt:'Life must be common in the universe; the stars are without number.',
   correct:'What can happen among numberless stars happens often',
   traps:['Most stars are suns much like our own','The universe is far older than the earth','Some of the numberless stars may bear life'],
   why:'All the force of the argument lies in the tacit premise, and the premise assumes a number no one knows: numberless chances multiplied by an unknown chance conclude nothing. If the chance is unknown, the number of stars does not make it known.'}
];
function genEnthCuratedQ(d){
  const tiers = defTiers(d);
  const pool = ENTH_POOL.filter(x=>tiers.indexOf(x.tier)>=0);
  const it = recentPick(pool.length ? pool : ENTH_POOL, x=>x.txt);
  return mc4Make({prompt: it.txt.replace(/\.$/,''),
    options: [it.correct].concat(it.traps),
    correct: it.correct, why: it.why, rules: ENTH_RULE_LINE,
    mcInstr: 'What is being taken for granted?'});
}

/* ================================================================
   SET XXII — THE FALLACIES (St. Thomas, De fallaciis; Aristotle, Soph. El.)
   The treatise's own order: what a disputation is, the four kinds of it,
   the five awkward places a sophist drives you to, and then the thirteen
   fallacies — each with the two causes De fallaciis insists on: what makes
   the argument LOOK sound (causa apparentiae) and what makes it FAIL
   (causa defectus). Technical terms are kept, always with their sense
   attached, so a young student meets the real vocabulary and can use it.
   ================================================================ */
const FAL_RULES = 'A fallacy is an argument that looks sound and is not. De fallaciis, the treatise attributed to St. Thomas, teaches that every fallacy has two causes: the cause of the appearance, which makes it look good, and the cause of the failure, which makes it break. Six fallacies come from the words (the language is ambiguous); seven come from outside the words (the language is fine, but the thinking is not).';

/* ---- the four kinds of disputation (De fallaciis, c. 2) ---- */
const DISP_KINDS = {
  dem:{name:'Demonstrative (teaching)', gloss:'aimed at certain knowledge, from premises that are true and known in themselves, between a teacher and a learner.'},
  dial:{name:'Dialectical (weighing)',  gloss:'aimed at a reasoned opinion, from what is probable, that is, what seems so to everyone, or to most, or to the wise.'},
  tent:{name:'Testing',                  gloss:'aimed at finding out whether someone really knows, by working from what seems true to him.'},
  soph:{name:'Sophistical (for show)',   gloss:'aimed at seeming wise and winning, from what looks true or probable but is not.'}
};
const DISP_ITEMS = [
  {tier:1, k:'dem',  t:'A teacher shows the class that the angles of a triangle add to two right angles, proving it step by step from what they already grant.'},
  {tier:1, k:'dial', t:'Two townspeople argue whether the new bridge should be built. Neither can prove it; each gives reasons a sensible person would allow.'},
  {tier:1, k:'tent', t:'A man says he knows what courage is. His friend asks him to say what it is, and keeps asking, not to teach him but to find out whether he knows.'},
  {tier:1, k:'soph', t:'Whenever he is losing the argument, he changes what he claimed and says he meant something else all along.'},
  {tier:2, k:'dem',  t:'A geometry master proves that the base angles of an isosceles triangle are equal, and the class sees that it cannot be otherwise.'},
  {tier:2, k:'dial', t:'A council debates whether the harvest should be brought in early. Most farmers think so, and the most experienced think so, and so it is taken as the better view.'},
  {tier:2, k:'tent', t:'An examiner asks a boy questions he can answer from his own opinions, to see how far his knowledge really goes.'},
  {tier:2, k:'soph', t:'He argues that since Socrates is an animal he must be a man, and the argument works only because nobody notices the rule it is standing on is false.'},
  {tier:3, k:'dial', t:'A physician weighs two treatments. Neither is certain, but one is favored by nearly every physician of repute.'},
  {tier:3, k:'dem',  t:'From the definition of an even number it is shown that no odd number can be even, and the conclusion could not have been otherwise.'},
  {tier:3, k:'soph', t:'He wins by driving his opponent into saying something ungrammatical, and then laughs at the grammar.'},
  {tier:5, k:'tent', t:'She does not argue for any view of her own. She only draws out what he already believes, until he sees it will not hold together.'},
  {tier:5, k:'dial', t:'The question is whether a promise made under threat still binds. There are respected authorities on each side, and the argument weighs them.'}
];
function genFalDisputationQ(d){
  const tiers = defTiers(d);
  let pool = DISP_ITEMS.filter(x=>tiers.indexOf(x.tier)>=0);
  if(!pool.length) pool = DISP_ITEMS;
  const it = recentPick(pool, x=>x.t);
  const keys = ['dem','dial','tent','soph'];
  const others = keys.filter(k=>k!==it.k).map(k=>DISP_KINDS[k].name);
  return mc4Make({prompt:it.t, options:[DISP_KINDS[it.k].name].concat(others),
    correct: DISP_KINDS[it.k].name,
    ruleShow: d>=5 ? '' : 'There are four kinds of disputation: DEMONSTRATIVE, which teaches from what is certain; DIALECTICAL, which weighs what is probable, that is, what seems so to all, or to most, or to the wise; TESTING, which finds out whether a man knows; and SOPHISTICAL, which argues for show, from what only looks true.',
    why: `${DISP_KINDS[it.k].name} disputation is ${DISP_KINDS[it.k].gloss}`,
    rules: FAL_RULES, mcInstr:'What kind of disputation is this?'});
}

/* ---- the five awkward places a sophist drives you to (De fallaciis, c. 3) ---- */
const META_KINDS = {
  red:{name:'To contradict yourself',      gloss:'the respondent is made to take back, in the same argument, something he had just said; De fallaciis, the treatise attributed to St. Thomas, calls this fault refutation. It offends against metaphysics, which holds that contradictories cannot both be true.'},
  fal:{name:'To grant something plainly false', gloss:'the respondent is forced into a statement anyone can see is untrue. It offends against natural science and mathematics, where we can check.'},
  ino:{name:'To grant something absurd',   gloss:'the respondent is driven against what nearly everyone believes, which need not be false, but is hard to accept. It offends against dialectic, which works from what people grant.'},
  sol:{name:'To say something ungrammatical', gloss:'the respondent is maneuvered into speaking badly. It offends against grammar.'},
  nug:{name:'To babble',                   gloss:'the respondent is made to repeat the same thing uselessly, which De fallaciis, the treatise attributed to St. Thomas, calls babbling. It offends against rhetoric, whose business is to speak well.'}
};
const META_ITEMS = [
  {tier:1, k:'red', t:'You denied that you ate the raw meat. He argues: whatever you bought, you ate; you bought raw meat; so you ate raw meat.', w:'the example comes from the same treatise, and the aim is to make the respondent take back what he has just denied.'},
  {tier:1, k:'fal', t:'Every dog can bark. The Dog Star is a dog. So the Dog Star can bark.', w:'the example comes from De fallaciis, the treatise attributed to St. Thomas, and the aim is to force the respondent into something plainly untrue.'},
  {tier:1, k:'ino', t:'Whoever can be beaten by someone is unhappy. A king can be beaten by an enemy. So the king is unhappy.', w:'the example comes from De fallaciis, the treatise attributed to St. Thomas, and the aim is a conclusion nobody would accept, though it is not exactly false.'},
  {tier:1, k:'nug', t:'This nose is a snub nose. But snub means snub nose. So this is a nose nose snub.', w:'the example comes from the same treatise, and the aim is to reduce the respondent to useless repetition.'},
  {tier:2, k:'sol', t:'You know this. This is a stone. Therefore you know stone (which is not how the words go).', w:'the example comes from De fallaciis, the treatise attributed to St. Thomas, and the aim is to trip the respondent into bad grammar.'},
  {tier:2, k:'red', t:'You said the tax was too high. But you pay it every year without complaint. So you think it is about right after all.', w:'the aim is to make the respondent retract what he asserted a moment ago.'},
  {tier:2, k:'fal', t:'Everything that shines is gold. The wet road shines. So the wet road is gold.', w:'the aim is a conclusion anyone can see is false.'},
  {tier:3, k:'ino', t:'Whoever gives away what he owns becomes poor. The generous man gives away what he owns. So the generous man is to be pitied.', w:'the aim is a conclusion that offends what everyone believes about generosity.'},
  {tier:3, k:'nug', t:'A wise man is a man who is wise. So a wise man is a man who is a man who is wise. So a wise man is a man who is a man who is a man who is wise.', w:'the aim is to set the respondent repeating without adding anything.'},
  {tier:5, k:'red', t:'You granted that all promises must be kept. Now you say this one need not be. Which is it?', w:'the aim is to catch the respondent conceding and denying the same thing in one argument.'}
];
function genFalMetaQ(d){
  const tiers = defTiers(d);
  let pool = META_ITEMS.filter(x=>tiers.indexOf(x.tier)>=0);
  if(!pool.length) pool = META_ITEMS;
  const it = recentPick(pool, x=>x.t);
  const keys = Object.keys(META_KINDS).filter(k=>k!==it.k);
  const others = sample(keys,3).map(k=>META_KINDS[k].name);
  return mc4Make({prompt:it.t, options:[META_KINDS[it.k].name].concat(others),
    correct: META_KINDS[it.k].name,
    ruleShow: d>=5 ? '' : 'A sophist wins by driving the respondent into an awkward position. De fallaciis, the treatise attributed to St. Thomas, names five such positions: to contradict himself, to grant something plainly false, to grant something absurd, to say something ungrammatical, or to babble.',
    why: `${META_KINDS[it.k].name} means that ${META_KINDS[it.k].gloss} Here, ${it.w}`,
    rules: FAL_RULES, mcInstr:'Where is the sophist trying to drive the respondent?'});
}

/* ---- the thirteen, each with its two causes ----
   `side`: 'dict' = in the words (the ambiguity is in the language)
           'extra' = outside the words (the language is fine; the thinking is not)
   `app`  = cause of the appearance — why it looks sound
   `def`  = cause of the failure — why it breaks
   `ans`  = the move that answers it                                        */
const FAL_KINDS = {
  equiv:{side:'dict', mod:'equivocation; the name has not changed', name:'Equivocation — one word, two meanings',
    app:'One word is used, so it seems to name one thing.',
    def:'The one word is naming two different things.',
    ans:'By having him state the word twice, once for each premise, in different words.',
    doc:'EQUIVOCATION uses a single word in two senses. The case given in De fallaciis, the treatise attributed to St. Thomas, is “dog,” which means the barking animal, the star, and a fish of the sea.'},
  amphi:{side:'dict', mod:'amphiboly, or syntactic ambiguity', name:'Amphiboly — one phrase, two readings',
    app:'One sentence is used, so it seems to make one claim.',
    def:'The grammar allows two readings, and the argument takes each in turn.',
    ans:'By rewriting the sentence so that only one reading survives, and seeing whether it still works.',
    doc:'AMPHIBOLY is ambiguity not in a word but in a whole phrase. The case given in De fallaciis, the treatise attributed to St. Thomas, is “the book of Aristotle”: is it the one he wrote, or the one he owned?'},
  accent:{side:'dict', mod:'the fallacy of accent, or of emphasis; quoting out of context is its near relation', name:'Accent — how the word is said',
    app:'The word looks the same on the page, so it seems to be one word.',
    def:'Said with a different stress it is a different word, or a different claim.',
    ans:'By putting the stress back where the speaker put it, and reading it again.',
    doc:'ACCENT turns on how a word is stressed or pronounced. Shifting the stress changes the claim without changing a letter.'},
  comp:{side:'dict', mod:'the fallacy of composition', name:'Composition — words taken together that are true only taken apart',
    app:'The words are true when they are taken apart, so they seem true when they are taken together.',
    def:'Joining the words changes the sense of the sentence, and the joined sense is false.',
    ans:'By asking whether the words should be taken apart, and granting the sentence only in that divided sense.',
    doc:'COMPOSITION takes words together that are true only when taken apart, so that the sentence changes its sense. “A seated man can walk” is true when “seated” and “can walk” are taken apart, but a man cannot walk while he is seated.'},
  divis:{side:'dict', mod:'the fallacy of division', name:'Division — words taken apart that are true only taken together',
    app:'The words are true when they are taken together, so they seem true when they are taken apart.',
    def:'Separating the words changes the sense of the sentence, and the separated sense is false.',
    ans:'By asking whether the words should be taken together, and granting the sentence only in that composite sense.',
    doc:'DIVISION is composition run backwards: it takes words apart that are true only when taken together. Two and three are five taken together, but two by itself is not five. All the angles of a triangle together are equal to two right angles, but no one of them is.'},
  figura:{side:'dict', mod:'the fallacy of grammatical analogy; where the words name different sorts of thing altogether it is what is now called a category mistake', name:'Figure of speech — words that look alike but work differently',
    app:'Two words have the same form, so they seem to signify in the same way.',
    def:'The likeness is only in the form; the things named are of different sorts.',
    ans:'By asking what each word is actually naming; if the grammar runs parallel and the things do not, the argument rests on the grammar alone.',
    doc:'FIGURE OF SPEECH (De fallaciis, the treatise attributed to St. Thomas, calls it the likeness of a word) is when two expressions of the same form are treated as of the same sort.'},
  accid:{side:'extra', modNote:'Modern books have no exact name for this fallacy. What they call the fallacy of accident is applying a general rule to a special case, which the schools place under “in a certain respect, taken flatly.”', name:'Accident — taking a passing feature for the thing itself',
    app:'The passing feature and the thing really do go together here.',
    def:'The passing feature and the thing are nevertheless not the same.',
    ans:'By asking whether the thing is taken as what it is, or under some feature it happens to have.',
    doc:'ACCIDENT treats what is only incidentally true of a thing as if it belonged to the thing itself. The case of Coriscus is this: I know the man who is coming; Coriscus is the man who is coming; so I know Coriscus. John of St. Thomas gives the case in this order; De fallaciis, the treatise attributed to St. Thomas, gives it in the other.'},
  secquid:{side:'extra', mod:'hasty generalization, ignoring the qualification, or converse accident; in its other direction, where a rule that holds for the most part is applied to a case it does not fit, they call it the fallacy of accident, or <em>a dicto simpliciter ad dictum secundum quid</em>', name:'In a certain respect, taken flatly',
    app:'What is true in some respect looks like what is true without qualification.',
    def:'The qualification mattered, and it has been dropped without notice.',
    ans:'By putting the qualification back in, aloud, and reading the argument again.',
    doc:'IN A CERTAIN RESPECT, TAKEN FLATLY, asserts something true in one way, or at one time, or for one person, without any limit at all.'},
  ignel:{side:'extra', mod:'ignoratio elenchi, the irrelevant conclusion, or missing the point; the straw man and the red herring are species of it', name:'Missing the point — proving something else',
    app:'A conclusion really has been proved.',
    def:'It is not the conclusion that was in dispute. A real refutation must contradict the very thing said, in the same respect, at the same time.',
    ans:'By restating the original claim in the same words, and asking whether it has been touched.',
    doc:'MISSING THE POINT (the schools call it ignorance of the refutation) proves something, but not the thing that was denied.'},
  petitio:{side:'extra', mod:'begging the question, or circular reasoning, that is, arguing in a circle', name:'Begging the question — assuming what was to be proved',
    app:'The premise is granted and the conclusion follows from it perfectly well.',
    def:'Nobody who doubted the conclusion could have granted that premise. The argument has assumed the point at issue.',
    ans:'By asking whether someone who doubted the conclusion could accept the premise.',
    doc:'BEGGING THE QUESTION puts the conclusion into the premises, usually in different words, so that the argument goes in a circle.'},
  noncausa:{side:'extra', mod:'no exact name', modNote:'Modern books use “false cause” for a different fault: taking what merely goes with a thing, or comes after it (<em>post hoc ergo propter hoc</em>), for its cause.', name:'Treating what is not the cause as the cause',
    app:'The idle premise stands among premises that share its terms, so it seems to have helped produce the conclusion.',
    def:'The impossible conclusion follows from the other premises; the premise blamed for it did nothing toward it.',
    ans:'By showing that the impossible conclusion follows without that premise, so that the argument proves nothing against it.',
    doc:'NOT THE CAUSE AS CAUSE, as <em>De fallaciis</em> explains it (ch. 17), counts among the premises one that does nothing toward the conclusion, in an argument to the impossible, so that a true premise is rejected for an absurdity it did not produce.'},
  conseq:{side:'extra', mod:'affirming the consequent when it takes the form of an “if,” and the undistributed middle in the categorical form. Modern books count these as two faults, but Aristotle counted them as one, the fallacy of the consequent', name:'The consequent — arguing backwards along a one-way link',
    app:'The link really does hold one way, so it looks as though it must hold the other way too.',
    def:'The link runs one way only, since the mark belongs to more things than the one named, so finding the mark does not find the thing.',
    ans:'By asking what else carries the same mark; if anything else does, the argument proves nothing.',
    doc:'THE CONSEQUENT supposes that a one-way link works both ways. Aristotle’s own cases are these: a man is called an adulterer because he dresses finely and walks abroad at night, but many men do that who are not adulterers; and a man in a fever is hot, yet a man who is hot need not have a fever. In “if” form it is the same fault: the ground is wet, so it must have rained.'},
  plures:{side:'extra', mod:'the loaded question, or the complex question', name:'Many questions asked as one',
    app:'One question is asked, so one answer seems to be called for.',
    def:'A second question is hidden inside it, and any answer concedes it.',
    ans:'By taking the question apart and answering each part by itself.',
    doc:'MANY QUESTIONS AS ONE hides a second question inside the first, so that any answer grants it.'}
};
const FAL_KEYS = Object.keys(FAL_KINDS);
const FAL_ITEMS = [
  {tier:1, k:'equiv',   t:'All banks are beside rivers. I keep my money in a bank. So I keep my money beside a river.'},
  {tier:2, k:'equiv',   t:'Food is healthy. A complexion is healthy. A body is healthy. So all three have health in them the same way.', w:'The word “healthy” is said of the body first, and of food and complexion by reference to the body’s health, as its cause and as its sign. De fallaciis, the treatise attributed to St. Thomas, counts such analogous words under equivocation.'},
  {tier:3, k:'equiv',   t:'Every dog can bark. The Dog Star is a dog. So the Dog Star can bark.'},
  {tier:5, k:'equiv',   t:'A good pen writes well. He has a good pen. So he writes well.'},
  {tier:1, k:'amphi',   t:'The notice says dogs must be carried on the escalator. I have no dog. So I may not use the escalator.'},
  {tier:2, k:'amphi',   t:'The oracle said that if he crossed the river he would destroy a great kingdom. He crossed. So the enemy kingdom was doomed.'},
  {tier:3, k:'amphi',   t:'He left the book of Aristotle to his son. Aristotle owned that book. So the son inherited a book that Aristotle wrote.'},
  {tier:5, k:'amphi',   t:'She saw the man with the telescope. So she was holding a telescope.'},
  {tier:1, k:'accent',  t:'He wrote, ‘I never said he stole the money.’ So he means that someone else stole it.'},
  {tier:2, k:'accent',  t:'The paper is invalid. An invalid is a sick person. So the paper is unwell.'},
  {tier:3, k:'accent',  t:'A desert is a dry waste. He got his just deserts. So he was given dry wastes.'},
  {tier:5, k:'accent',  t:'They will present the present. The same word twice, so the same thing twice.'},
  {tier:1, k:'comp',    t:'The man who is silent can speak. So the man can speak and be silent at the same time.'},
  {tier:2, k:'comp',    t:'He who can carry one stone can carry this one, and that one, and the next. So he who can carry one stone can carry many.',
   w:'Taken one at a time, the stones can each be carried by him, and the premise is true; taken together, as many carried at once, they cannot, and the conclusion is false.'},
  {tier:3, k:'comp',    t:'A man who is sitting can walk. So a man can walk while he is sitting.'},
  {tier:5, k:'comp',    t:'It is possible for what is black to be white. So it is possible for a thing to be black and white at once.'},
  {tier:1, k:'divis',   t:'Two and three are five. Two is even and three is odd. So five is even and odd.'},
  {tier:2, k:'divis',   t:'All the angles of a triangle are equal to two right angles. So each angle of a triangle is equal to two right angles.'},
  {tier:3, k:'divis',   t:'Five is two and three. So five is two, and five is three.'},
  {tier:5, k:'divis',   t:'The apostles are twelve. Peter and John are apostles. So Peter and John are twelve.'},
  {tier:1, k:'figura',  t:'Nothing is better than lifelong happiness. A dry crust is better than nothing. So a dry crust is better than lifelong happiness.', w:'The word “nothing” has one meaning, but it has the form of a name, so it seems to name something.'},
  {tier:2, k:'figura',  t:'Nothing is lighter than a feather. This box is lighter than a feather. So this box is nothing.', w:'The word “nothing” has one meaning, but it has the form of a name, so it seems to name something.'},
  {tier:3, k:'secquid', t:'He is a false friend. So he is a friend, of the false sort.', w:'“False” takes away what “friend” means, so what is true only with that qualification is taken as true without it.'},
  {tier:5, k:'secquid', t:'A large mouse is a large animal, since a mouse is an animal and this one is large.', w:'The mouse is large only in respect of mice; that relative greatness is taken as greatness without qualification.'},
  {tier:1, k:'secquid', t:'Cutting people with knives is a crime. Surgeons cut people with knives. So surgeons are criminals.', w:'A rule that holds generally is applied to a special case that the rule does not cover.'},
  {tier:2, k:'accid',   t:'You know your brother. That man in the mask is your brother. So you know that man in the mask.'},
  {tier:3, k:'accid',   t:'I know the man who is coming. Coriscus is the man who is coming. So I know Coriscus.'},
  {tier:5, k:'secquid', t:'The wine is good. This is the same wine, gone sour. So this is good.', w:'The wine was good at one time, and what was true of it only then is taken as true without qualification.'},
  {tier:1, k:'secquid', t:'It is right to give people back what belongs to them. So it is right to hand a madman back his sword.'},
  {tier:2, k:'secquid', t:'Medicine is good for the sick. So medicine is good, and the more of it the better.'},
  {tier:3, k:'secquid', t:'He is a good runner. So he is a good man.'},
  {tier:5, k:'secquid', t:'The Ethiopian is white as to his teeth. So the Ethiopian is white.'},
  {tier:1, k:'ignel',   t:'“The road should not be built there.” “But roads are useful things, and we all use them.”'},
  {tier:2, k:'ignel',   t:'“The plan costs too much.” “So you want us to do nothing at all?”'},
  {tier:3, k:'ignel',   t:'She argued that the tax was unfair to farmers. He proved at length that taxes are necessary.'},
  {tier:5, k:'ignel',   t:'He was asked whether the boy had told the truth, and answered that the boy is a good boy.'},
  {tier:1, k:'petitio', t:'Everyone should learn Latin, because it is a subject everyone ought to study.'},
  {tier:2, k:'petitio', t:'The book is trustworthy, because it says so itself, and what it says is true.'},
  {tier:3, k:'petitio', t:'He must be innocent, for a man like that would never do such a thing.'},
  {tier:5, k:'petitio', t:'Free trade is best for the country, since the country does best when trade is free.'},
  {tier:1, k:'noncausa',t:'Grant that Socrates is wise. Every man is a stone, and Socrates is a man, so Socrates is a stone. That is absurd, so Socrates is not wise.'},
  {tier:2, k:'noncausa',t:'Grant that this stone came from Rome. Whatever is heavy rises, and this stone is heavy, so this stone rises; but stones fall. So this stone did not come from Rome.'},
  {tier:3, k:'noncausa',t:'You grant that soul and life are the same. Death and life are contraries, and so are corruption and generation; death is corruption; so life is generation, and to live is to be generated, which is absurd. So soul and life are not the same.'},
  {tier:5, k:'noncausa',t:'Grant that this triangle is drawn in red. The angles of every triangle make three right angles, and this is a triangle, so its angles make three right angles, which is false. So the triangle is not drawn in red.'},
  {tier:1, k:'conseq',  t:'Every thief wants money. This man wants money. So he is a thief.'},
  {tier:2, k:'conseq',  t:'If it has rained, the ground is wet. The ground is wet. So it has rained.'},
  {tier:3, k:'conseq',  t:'If he were guilty he would look nervous. He looks nervous. So he is guilty.'},
  {tier:5, k:'conseq',  t:'Every oak has roots. This tree has roots. So this tree is an oak.'},
  {tier:1, k:'plures',  t:'Have you stopped cheating at cards? Answer yes or no.'},
  {tier:2, k:'plures',  t:'Why is this plan so badly thought out?'},
  {tier:3, k:'plures',  t:'Do you still keep the money you took? Yes or no.'},
  {tier:5, k:'plures',  t:'Are a man and a horse rational animals? Answer yes or no for both at once.'}
];

/* Distractors are drawn from the same side of the division at the higher
   levels, so the student must first settle "in the words, or outside them?" */
/* The schools' name and the modern one, always together: a student should be
   able to read either book afterwards. */
function falDoc(K){ return `${K.doc} ${K.modNote || `Modern books call this ${K.mod}.`}`; }
/* an item's own explanation, where it needs one beyond the kind's doctrine */
const falNote = it => it.w ? it.w+' ' : '';
function falDistractors(k, d, n){
  const side = FAL_KINDS[k].side;
  const same = FAL_KEYS.filter(x=>x!==k && FAL_KINDS[x].side===side);
  const any  = FAL_KEYS.filter(x=>x!==k);
  const pool = (d>=3 && same.length>=n) ? same : any;
  return sample(pool, n);
}
function falPick(d){
  const tiers = defTiers(d);
  let pool = FAL_ITEMS.filter(x=>tiers.indexOf(x.tier)>=0);
  if(!pool.length) pool = FAL_ITEMS;
  return recentPick(pool, x=>x.t);
}
const SIDE_WORD = {dict:'in the words, since the language itself is ambiguous',
                   extra:'outside the words, since the language is fine but the thinking is not'};
function genFalNameQ(d){
  const it = falPick(d), K = FAL_KINDS[it.k];
  const others = falDistractors(it.k, d, 3).map(x=>FAL_KINDS[x].name);
  return mc4Make({prompt:it.t, options:[K.name].concat(others), correct:K.name,
    ruleShow: d>=5 ? '' : 'Six fallacies come from the words: equivocation, amphiboly, accent, composition, division, figure of speech. Seven come from outside the words: accident; in a certain respect taken flatly; missing the point; begging the question; not the cause as cause; the consequent; many questions as one.',
    why: `${falNote(it)}${falDoc(K)} It is a fallacy ${SIDE_WORD[K.side]}. The cause of the appearance is this: ${K.app} The cause of the failure is this: ${K.def}`,
    rules: FAL_RULES, mcInstr:'Which fallacy is this?'});
}
function genFalSideQ(d){
  const it = falPick(d), K = FAL_KINDS[it.k];
  const inW = 'In the words, since the fault is in the language itself';
  const outW = 'Outside the words, since the language is fine but the thinking is not';
  const opts = [inW, outW,
    'Neither, since the argument is sound',
    'Both at once, since the words and the thinking fail together'];
  return mc4Make({prompt:it.t, options:opts, correct: K.side==='dict' ? inW : outW,
    ruleShow: d>=5 ? '' : 'De fallaciis, the treatise attributed to St. Thomas, divides every fallacy in two. If what makes the argument look good comes from the WORD (one sound taken for one thing), the fallacy is in the words. If it comes from the THING (two things that agree in some way taken as simply one), it is outside the words.',
    why: `${falNote(it)}${K.name.split(' — ')[0]} is a fallacy ${SIDE_WORD[K.side]}. The cause of the appearance is this: ${K.app}`,
    rules: FAL_RULES, mcInstr:'Does this fallacy come from the words, or from outside them?'});
}
function genFalAppearQ(d){
  const it = falPick(d), K = FAL_KINDS[it.k];
  const others = falDistractors(it.k, d, 3).map(x=>FAL_KINDS[x].app);
  return mc4Make({prompt:it.t, options:[K.app].concat(others), correct:K.app,
    ruleShow: d>=5 ? '' : 'Every fallacy has a CAUSE OF THE APPEARANCE, which makes it look sound and moves a person to accept it. Once that is named, we understand why the deception works.',
    why: `${falNote(it)}${falDoc(K)} The cause of the failure is something else: ${K.def}`,
    rules: FAL_RULES, mcInstr:'What makes this argument LOOK sound?'});
}
function genFalDefectQ(d){
  const it = falPick(d), K = FAL_KINDS[it.k];
  const others = falDistractors(it.k, d, 3).map(x=>FAL_KINDS[x].def);
  return mc4Make({prompt:it.t, options:[K.def].concat(others), correct:K.def,
    ruleShow: d>=5 ? '' : 'Every fallacy also has a CAUSE OF THE FAILURE, which actually destroys the argument. It is never the same as what made it look good, and that is exactly why a man is deceived.',
    why: `${falNote(it)}${falDoc(K)} The cause of the appearance was something else: ${K.app}`,
    rules: FAL_RULES, mcInstr:'What makes this argument FAIL?'});
}
function genFalAnswerQ(d){
  const it = falPick(d), K = FAL_KINDS[it.k];
  const others = falDistractors(it.k, d, 3).map(x=>FAL_KINDS[x].ans);
  return mc4Make({prompt:it.t, options:[K.ans].concat(others), correct:K.ans,
    ruleShow: d>=5 ? '' : '',
    why: `${falNote(it)}${falDoc(K)} The cause of the failure is this: ${K.def}`,
    rules: FAL_RULES, mcInstr:'How is this argument to be answered?'});
}

/* ---- the hidden principle an argument rides on (De fallaciis, c. 2 and c. 4) ---- */
const FAL_PRINCIPLES = [
  {tier:1, t:'Socrates is an animal, therefore Socrates is a man.',
   correct:'Whatever the wider kind is said of, the narrower kind is said of too',
   ds:['Whatever the narrower kind is said of, the wider kind is said of too',
       'Whatever is true of a part is true of the whole',
       'Whatever is true at one time is true at every time'],
   why:'This is the pair given in De fallaciis, the treatise attributed to St. Thomas. The good argument (Socrates is a man, therefore an animal) depends on a true rule: whatever the species is said of, the genus is said of. Reversed, it becomes a false rule, and this argument depends on it.'},
  {tier:1, t:'Socrates is a man, therefore Socrates is an animal.',
   correct:'Whatever the narrower kind is said of, the wider kind is said of too',
   ds:['Whatever the wider kind is said of, the narrower kind is said of too',
       'Whatever is true of the whole is true of each part',
       'Whatever looks alike is alike'],
   why:'This one depends on a rule that is simply true, which is why the argument holds. Every man really is an animal.'},
  {tier:2, t:'I know the man who is coming. Coriscus is the man who is coming. So I know Coriscus.',
   correct:'Whatever is true of a passing feature is true of the thing that has it',
   ds:['Whatever is true of the thing is true of its passing features',
       'Whatever the wider kind is said of, the narrower kind is said of too',
       'Whatever is said of many things is said of each'],
   why:'John of St. Thomas gives the case in this order; De fallaciis, the treatise attributed to St. Thomas, gives it in the other. The rule is false, because a thing and a feature it happens to have are not the same. It looks true because here they do go together.'},
  {tier:2, t:'The wall is white. So every part of the wall is white.',
   correct:'Whatever is true of the whole is true of each part',
   ds:['Whatever is true of each part is true of the whole',
       'Whatever is true of a passing feature is true of the thing',
       'Whatever is said at one time is said at all times'],
   why:'This rule fails whenever the property belonged to the whole precisely as a whole. Sometimes it happens to hold; it never holds necessarily.'},
  {tier:3, t:'Every brick is light, so the wall is light.',
   correct:'Whatever is true of each part is true of the whole',
   ds:['Whatever is true of the whole is true of each part',
       'Whatever follows from a thing belongs to the thing',
       'Whatever two things go together, one causes the other'],
   why:'Weight adds up, but lightness does not, so a wall of light bricks need not be light. The rule looks true because many properties do carry from parts to whole, as color often does.'},
  {tier:3, t:'The ground is wet, so it has rained.',
   correct:'Whatever produces an effect is the only thing that could have produced it',
   ds:['Whatever happens once happens always',
       'Whatever is true of the whole is true of each part',
       'Whatever is granted once is granted always'],
   why:'The rule is false, since many causes can produce one effect. It looks true because rain is the usual cause, and the usual cause is easy to mistake for the only one.'},
  {tier:5, t:'They always go together, so one of them makes the other.',
   correct:'Whatever two things go together, one of them causes the other',
   ds:['Whatever causes a thing goes with it',
       'Whatever is true of a part is true of the whole',
       'Whatever the wider kind is said of, the narrower is said of'],
   why:'That two things go together does not mean that one produces the other. Both may follow from some third thing, as ice cream and drowning both follow the hot weather.'}
];
function genFalPrincipleQ(d){
  const tiers = defTiers(d);
  let pool = FAL_PRINCIPLES.filter(x=>tiers.indexOf(x.tier)>=0);
  if(!pool.length) pool = FAL_PRINCIPLES;
  const it = recentPick(pool, x=>x.t);
  return mc4Make({prompt:it.t, options:[it.correct].concat(it.ds), correct:it.correct,
    ruleShow: d>=5 ? '' : 'Every argument depends on a rule, usually unspoken. A good argument depends on a true one; a sophistical argument depends on one that is false but looks true. To find the rule is to find the fault.',
    why: it.why, rules: FAL_RULES,
    mcInstr:'What unspoken rule does this argument depend on?'});
}

/* ---- the doctrine itself ---- */
const FAL_DOCTRINE = [
  {tier:1, q:'According to De fallaciis, the treatise attributed to St. Thomas, what does every fallacy have two of?',
   correct:'Two causes, one that makes it look sound and one that makes it fail',
   ds:['Two premises, both of them false','Two conclusions that contradict each other','Two words that mean the same thing'],
   why:'The cause of the appearance makes the argument look good; the cause of the failure breaks it. A man is deceived by the two together, since something appears to be so and is not.'},
  {tier:1, q:'“Sophistical” comes from a word meaning what?',
   correct:'Apparent wisdom, that is, wisdom that only looks like wisdom',
   ds:['Careful reasoning','A short argument','Speech before a crowd'],
   why:'De fallaciis, the treatise attributed to St. Thomas, says that “sophistical” means apparent wisdom (sophistica quasi apparens sapientia). The sophist argues for glory, wanting to seem wise.'},
  {tier:1, q:'According to De fallaciis, the treatise attributed to St. Thomas, a disputation is an act of one person toward another. For what purpose?',
   correct:'To show something proposed',
   ds:['To display a form of argument as an example','To pass the time agreeably','To discover a new science'],
   why:'That last part marks a real disputation off from an argument given merely to illustrate a pattern, since a disputation aims at showing something.'},
  {tier:2, q:'What does the tradition mean by calling a premise “probable”?',
   correct:'It seems so to everyone, or to most people, or to the wise',
   ds:['It is more likely than not to be true','It has been proved, but only roughly','It is what one particular expert happens to think'],
   why:'De fallaciis, the treatise attributed to St. Thomas, gives the definition exactly: probabilia are what seem so to all, or to most, or to the wise, and among the wise, to all of them, to most, or to the most eminent. The probable is what a reasonable person may be asked to grant, not a guess about odds.'},
  {tier:2, q:'Why are there exactly six fallacies in the words?',
   correct:'Because ambiguity is threefold, and two of the three divide again into word and phrase',
   ds:['Because Aristotle happened to find six of them','Because there are six parts of speech','Because six is the number of the true loci'],
   why:'Actual ambiguity gives equivocation (in a word) and amphiboly (in a phrase); potential ambiguity gives accent (in a word) and composition and division (in a phrase); apparent ambiguity gives figure of speech. Two, plus three, plus one makes six, and the number follows from the kinds of ambiguity.'},
  {tier:2, q:'A real refutation must contradict the very thing said. In what further way must it contradict it?',
   correct:'In the same respect and at the same time',
   ds:['In the same words the speaker used','Before the speaker has finished','In front of the same audience'],
   why:'If either condition is missing, what is refuted is something nobody claimed. This is the fault called missing the point, or ignorance of the refutation.'},
  {tier:3, q:'When a man reasons badly by himself, how does De fallaciis, the treatise attributed to St. Thomas, say it always happens?',
   correct:'Beside his intention, since nobody sets out to deceive himself',
   ds:['On purpose, for the pleasure of it','Because he has not read Aristotle','Because his memory has failed him'],
   why:'This is why the study of fallacies is aimed first at our own arguments. Reasoning badly to someone else may be deliberate; reasoning badly to oneself never is.'},
  {tier:2, q:'A modern book calls an argument “affirming the consequent.” Which of the thirteen is that?',
   correct:'The consequent, which argues backwards along a one-way link',
   ds:['Not the cause as cause','Begging the question','Accident'],
   why:'It is the same fault under two names. Where the argument has no “if” in it (every thief wants money, this man wants money, so he is a thief), modern books call it the undistributed middle instead; but it is the one fallacy, in which a link that runs one way is read as running both ways.'},
  {tier:2, q:'A modern book calls an argument a “straw man.” Which of the thirteen is it a species of?',
   correct:'Missing the point, which proves something else',
   ds:['Equivocation','Many questions asked as one','Composition'],
   why:'Missing the point, which the schools call ignorance of the refutation, covers every case of proving something other than what was in dispute. The straw man distorts the claim first and then refutes the distortion; the red herring simply changes the subject. Both are the same fault underneath.'},
  {tier:3, q:'What makes an argument sophistical, if both its premises may be true?',
   correct:'It depends on a hidden rule that is false but looks true',
   ds:['It is stated too quickly to follow','Its conclusion is false','It uses technical words'],
   why:'De fallaciis, the treatise attributed to St. Thomas, gives the example “Socrates is an animal, therefore a man,” which has a true premise and a false conclusion, because the rule it depends on (that whatever the genus is said of, the species is said of) is false.'},
  {tier:3, q:'The sophist drives the respondent into five different awkward positions. Why five, and why those?',
   correct:'Each offends a different science, so that he appears to know them all',
   ds:['They are the five parts of a syllogism','They are the five predicables applied to argument','They are the five ways a premise can be false'],
   why:'Contradiction offends metaphysics; plain falsehood offends natural science and mathematics; the absurd offends dialectic; bad grammar offends grammar; babbling offends rhetoric. By driving the respondent through all five, the sophist appears universally wise.'},
  {tier:5, q:'What is the difference between something false and something merely unbelievable?',
   correct:'The false and the unbelievable differ: some false things are widely believed, and some unbelievable things are true',
   ds:['They are two names for the same thing','Everything unbelievable is false, but not the reverse','The false offends grammar; the unbelievable offends rhetoric'],
   why:'This distinction, with its example, is given in De fallaciis, the treatise attributed to St. Thomas: that a star is bigger than the earth is against common opinion, and true. So the sophist can win by driving the respondent to what is merely unbelievable.'}
];
function genFalDoctrineQ(d){
  const tiers = defTiers(d);
  let pool = FAL_DOCTRINE.filter(x=>tiers.indexOf(x.tier)>=0);
  if(!pool.length) pool = FAL_DOCTRINE;
  const it = recentPick(pool, x=>x.q);
  return mc4Make({ruleShow:'', prompt:'', options:[it.correct].concat(it.ds),
    correct:it.correct, why:it.why, rules:FAL_RULES, mcInstr:it.q});
}
const FAL_QTYPES = ['name','side','appear','defect','answer','principle','doctrine','disp','meta'];
let FAL_RECENT_Q = [];
function genFallacyQ(d){
  let pool = FAL_QTYPES.filter(t=>FAL_RECENT_Q.indexOf(t)<0);
  if(!pool.length) pool = FAL_QTYPES.slice();
  /* the naming and the two causes are the heart of it, and are favoured */
  const w = {name:3, appear:2.5, defect:2.5, side:2, answer:1.5, principle:1.5, doctrine:1.5, disp:1, meta:1.5};
  const tot = pool.reduce((a,t)=>a+(w[t]||1),0);
  let r = Math.random()*tot, pick = pool[pool.length-1];
  for(const t of pool){ r -= (w[t]||1); if(r<=0){ pick = t; break; } }
  FAL_RECENT_Q.push(pick); while(FAL_RECENT_Q.length>2) FAL_RECENT_Q.shift();
  if(pick==='name')      return genFalNameQ(d);
  if(pick==='side')      return genFalSideQ(d);
  if(pick==='appear')    return genFalAppearQ(d);
  if(pick==='defect')    return genFalDefectQ(d);
  if(pick==='answer')    return genFalAnswerQ(d);
  if(pick==='principle') return genFalPrincipleQ(d);
  if(pick==='disp')      return genFalDisputationQ(d);
  if(pick==='meta')      return genFalMetaQ(d);
  return genFalDoctrineQ(d);
}

/* ================================================================
   SET XX — DIALECTIC (Aristotle, Topics; the scholastic disputation)
   Reasoning not from what is demonstrated but from what is granted —
   what Aristotle calls the probable, and what may reasonably be asked
   of an opponent. Three things are drilled: the TOPIC an argument runs
   on, the STANDING of a premise offered, and the RESPONSE an objection
   calls for — the distinguo of the disputed question.
   ================================================================ */
const DIAL_RULES = 'Dialectic reasons from what is probable (what seems so to everyone, or to most, or to the wise) and reaches a reasoned opinion, not a proof. Its instrument is the topic, a standing relation, such as genus to species or whole to part, from which an argument may be drawn. Its practice is the disputation, where one puts a case and another answers.';

/* ---- the topics: standing places an argument may be drawn from ---- */
/* Each topic carries its MAXIM — the governing proposition the argument
   depends on. The schools called it the maxima propositio. A dialectical
   argument holds because its maxim is true; a sophistical one only seems to
   hold because its maxim is false and looks true. Same machinery, both ways. */
const TOPICS = {
  def:{name:'From the definition', gloss:'what the thing is is used to settle what belongs to it.',
       max:'Whatever fits the definition fits the thing defined, and whatever does not, does not.',
       use:'when one must show that something is, or is not, of a certain kind'},
  gen:{name:'From the wider kind (genus)', gloss:'what holds of the whole family is brought down to the member.',
       max:'Whatever belongs to the whole family belongs to each kind within it, and what the whole family lacks, each kind lacks.',
       use:'when one must show that something has a feature its whole family has'},
  spec:{name:'From the narrower kind (species)', gloss:'what the narrower kind is said of is shown to fall under the wider kind as well.',
       max:'Whatever the narrower kind is said of, the wider kind is said of too.',
       use:'when one must show that something falls under a wider kind, because it falls under a narrower one'},
  prop:{name:'From the property', gloss:'a mark that belongs to the thing alone and always is used to identify or exclude it.',
       max:'Where the property is, the thing is; where it is absent, the thing is absent.',
       use:'when one must show that this is, or is not, the very thing'},
  opp:{name:'From opposites', gloss:'what holds of one of two opposites is used to settle the other.',
       max:'What holds of one opposite, the contrary usually holds of the other.',
       use:'when one must praise or blame something and its contrary is easier to judge'},
  more:{name:'From the more and the less', gloss:'if it holds where it is less likely, it holds where it is more likely, and if it fails where it is more likely, it fails where it is less likely.',
       max:'If it holds where it is less to be expected, it holds all the more where it is more to be expected.',
       use:'when one has an easier case in hand than the one in dispute'},
  like:{name:'From likeness', gloss:'what holds in one case is carried to a case that resembles it in the relevant way.',
        max:'What holds in one case holds in a case like it, so far as they are alike.',
        use:'when the case in dispute is unfamiliar but resembles a familiar one'},
  whole:{name:'From the whole and its parts', gloss:'what holds of the whole, or of all the parts together, is used to settle the rest.',
         max:'What holds of the whole holds of the parts, when it holds of the whole by reason of the parts.',
         use:'when the thing in dispute is a part of something already agreed'},
  cause:{name:'From the cause and the end', gloss:'what a thing comes from, or what it is for, is used to settle what it is or ought to be.',
         max:'Where the cause is, the effect follows; and a thing is judged by what it is for.',
         use:'when one must show why something is so, or whether it is any good'},
  conj:{name:'From words of the same root (conjugates)', gloss:'what holds of one form of a word holds of its kin, as with just, justice, justly.',
        max:'What holds of the thing holds of what is named from it: if justice is good, acting justly is good.',
        use:'when the dispute is over one form of a word and another form is already granted'},
  nom:{name:'From the name', gloss:'what the word itself means, or where it came from, is used to settle the question.',
       max:'What the name means tells something of what the thing is, though not always, and never on its own.',
       use:'when the word plainly shows its meaning, or has been misunderstood'},
  auth:{name:'From authority', gloss:'the judgment of those who know is offered as a reason; the tradition counts human authority the weakest of the topics, though not worthless, and divine authority the strongest.',
        max:'What those who know a subject agree on may be granted, until better reason appears.',
        use:'when the matter is beyond one’s own competence and the learned agree'}
};
const TOPIC_KEYS = Object.keys(TOPICS);
/* what a name means is its nominal definition, so an argument from the name never has
   “from the definition” among its wrong choices */
const topicOthers = it => TOPIC_KEYS.filter(k=>k!==it.k && !(it.k==='nom' && k==='def'));
/* the rule shown with the topic questions: all twelve places, each with its maxim */
const TOPIC_RULE = 'A topic (locus) is a standing place from which an argument can be drawn, and each topic carries a maxim, the proposition on which an argument drawn from it depends. The exercise uses these twelve:'
  + TOPIC_KEYS.map(k=>`<br>${TOPICS[k].name}: ${TOPICS[k].max.charAt(0).toLowerCase()+TOPICS[k].max.slice(1)}`).join('')
  + '<br>Once the topic is named, we can see at once what would answer the argument.';
const DIAL_TOPICS = [
  {tier:1, k:'gen',  t:'Every bird has feathers, and a robin is a bird, so a robin has feathers.'},
  {tier:1, k:'def',  t:'A widow is a woman whose husband has died. She has never married. So she is no widow.'},
  {tier:1, k:'opp',  t:'If courage is to be praised, then cowardice is to be blamed.'},
  {tier:1, k:'whole',t:'If the whole roof is sound, the tiles over the kitchen are sound too.'},
  {tier:1, k:'prop', t:'Only a bell rings when struck like that. This rings when struck like that. So it is a bell.'},
  {tier:1, k:'like', t:'A field left untended fills with weeds. So does a mind left untaught.'},
  {tier:1, k:'more', t:'If a child can learn this rule in a day, a grown man can surely learn it.'},
  {tier:1, k:'spec', t:'A sparrow builds a nest. So some bird builds a nest.'},
  {tier:2, k:'more', t:'If he will not lend a penny to his brother, he will hardly lend a pound to a stranger.'},
  {tier:2, k:'like', t:'A city is governed as a household is: badly, if nobody is in charge of the whole.'},
  {tier:2, k:'gen', t:'Justice is a virtue, and every virtue is worth having. So justice is worth having.'},
  {tier:2, k:'spec',t:'A robin can fly. So some bird can fly.'},
  {tier:2, k:'auth',t:'Every physician of standing holds that the fever must be let run. So it should be let run.'},
  {tier:2, k:'def',  t:'A definition must fit exactly what it defines. This one fits more. So it is no definition.'},
  {tier:3, k:'more', t:'If even the innocent are punished under this law, how much more those who are suspected and not cleared.'},
  {tier:3, k:'opp',  t:'If health is to be sought, sickness is to be avoided, since they are contraries.'},
  {tier:3, k:'like', t:'A ship needs one pilot, not a committee of them. So too, they argued, does a state.'},
  {tier:3, k:'whole',t:'The whole wall is white because it is plastered white. So this patch of it is white.'},
  {tier:5, k:'prop',t:'Whatever is able to laugh is a man, and only man is able to laugh. He is able to laugh. So he is a man.'},
  {tier:5, k:'gen', t:'No plant has sensation, and moss is a plant. So moss has no sensation.'},
  {tier:5, k:'auth',t:'Aristotle says it, and on such a question there is no better judge. So it is to be held, until better reason appears.'},
  {tier:1, k:'cause',t:'A knife is for cutting. This one will not cut. So it is a poor knife.'},
  {tier:1, k:'conj', t:'Justice is good. So acting justly is good, and the just man is good.'},
  {tier:2, k:'nom',  t:'A “manuscript” means something written by hand. This was printed. So it is no manuscript.'},
  {tier:2, k:'cause',t:'Damp air rusts iron. This iron gate has stood in damp air for years. So we should expect it to be rusted.'},
  {tier:2, k:'conj', t:'Courage is worth having. So a courageous act is worth doing.'},
  {tier:3, k:'cause',t:'A law is made for the common good. This one serves only the lawmaker. So it falls short of what a law should be.'},
  {tier:3, k:'nom',  t:'“Philosopher” means a lover of wisdom. He hates to be corrected. So he is a philosopher in name only.'},
  {tier:5, k:'conj', t:'If health is to be sought, then the healthy life is to be led, and healthy things are to be chosen.'}
];
/* Given a thesis, which place will supply an argument? This is what the schools
   called the science of FINDING (inventio), and it is what the Topics is for. */
const INVENT_ITEMS = [
  {tier:1, k:'opp',  t:'We must show that laziness is to be blamed, and everyone already grants that hard work is to be praised.'},
  {tier:1, k:'gen',  t:'We must show that this oak will one day die, and everyone grants that every living thing dies.'},
  {tier:1, k:'def',  t:'We must show that this shape is not a square, and we have its definition in hand.'},
  {tier:1, k:'cause',t:'We must show that this tool is a bad one, and everyone agrees what the tool is for.'},
  {tier:1, k:'more', t:'We must show that a strong man can lift this sack, and everyone saw a boy lift it.'},
  {tier:1, k:'like', t:'We must show that a garden needs weeding, and everyone grants that a field does, for the same reason.'},
  {tier:1, k:'conj', t:'We must show that living temperately is good, and everyone grants that temperance is good.'},
  {tier:2, k:'conj', t:'We must show that acting bravely is worth doing, and our opponent has already granted that bravery is worth having.'},
  {tier:2, k:'more', t:'We must show that a rich man should give to the poor, and the audience already grants that a poor man should.'},
  {tier:2, k:'like', t:'We must show that a state needs one person at its head, and the audience knows that a ship needs one pilot.'},
  {tier:2, k:'whole',t:'We must show that this chapter is worth reading, and everyone grants that the book is worth reading.'},
  {tier:3, k:'prop', t:'We must show that this creature is a man, and we have marks that belong to men alone and always.'},
  {tier:3, k:'auth', t:'We must show that the fever should be let run, and we are no physicians, but every physician of standing says so.'},
  {tier:3, k:'spec', t:'We must show that some virtue can be taught, and it is granted that justice can be taught.'},
  {tier:5, k:'nom',  t:'We must show that what he calls a democracy is nothing of the sort, and the word itself says rule by the people.'},
  {tier:5, k:'opp',  t:'We must show that peace would mend our troubles, and it is agreed that the war caused them.'},
  {tier:5, k:'cause',t:'We must show that this medicine will do harm, and it is known to contain a poison.'}
];
function genDialInventQ(d){
  const tiers = defTiers(d);
  let pool = INVENT_ITEMS.filter(x=>tiers.indexOf(x.tier)>=0);
  if(!pool.length) pool = INVENT_ITEMS;
  const it = recentPick(pool, x=>x.t);
  const others = sample(topicOthers(it), 3).map(k=>TOPICS[k].name);
  return mc4Make({prompt:it.t, options:[TOPICS[it.k].name].concat(others),
    correct:TOPICS[it.k].name,
    ruleShow: d>=5 ? '' : 'The Topics is a book about FINDING, not about judging. Given something to be shown, a topic indicates where to look for an argument. The question is what we already know, and from which place it can be made into a reason.',
    why: `The argument is drawn ${TOPICS[it.k].name.toLowerCase()}, the place used ${TOPICS[it.k].use}. The maxim that gives it force is this: ${TOPICS[it.k].max}`,
    rules: DIAL_RULES, mcInstr:'Where is an argument to be found?'});
}
/* The maxim of a topic and the hidden rule of a fallacy are one machinery:
   a true maxim gives an argument its force, a false one only its appearance. */
function genDialMaximQ(d){
  const tiers = defTiers(d);
  let pool = DIAL_TOPICS.filter(x=>tiers.indexOf(x.tier)>=0);
  if(!pool.length) pool = DIAL_TOPICS;
  const it = recentPick(pool, x=>x.t);
  const others = sample(topicOthers(it), 3).map(k=>TOPICS[k].max);
  return mc4Make({prompt:it.t, options:[TOPICS[it.k].max].concat(others),
    correct:TOPICS[it.k].max,
    ruleShow: d>=5 ? '' : 'Every topic carries a MAXIM, the governing proposition on which an argument drawn from that place depends. The schools called it the maxima propositio. When the maxim is true the argument holds; when it is false but looks true, the result is a fallacy instead.',
    why: `This argument is drawn ${TOPICS[it.k].name.toLowerCase()}, and that place carries this maxim. A fallacy works in the same way but in reverse, since it depends on a maxim that is false and looks true.`,
    rules: DIAL_RULES, mcInstr:'Which maxim does this argument depend on?'});
}
function genDialTopicQ(d){
  const tiers = defTiers(d);
  let pool = DIAL_TOPICS.filter(x=>tiers.indexOf(x.tier)>=0);
  if(!pool.length) pool = DIAL_TOPICS;
  const it = recentPick(pool, x=>x.t);
  const others = sample(topicOthers(it), 3).map(k=>TOPICS[k].name);
  return mc4Make({prompt:it.t, options:[TOPICS[it.k].name].concat(others),
    correct:TOPICS[it.k].name,
    ruleShow: d>=5 ? '' : TOPIC_RULE,
    why: `${TOPICS[it.k].name}. In this topic, ${TOPICS[it.k].gloss}`,
    rules: DIAL_RULES, mcInstr:'From which topic is this argument drawn?'});
}

/* ---- the standing of a premise: may I ask my opponent to grant it? ---- */
const ENDOX = {
  dem:{short:'Demonstrable', name:'Demonstrable, since it can be proved and need not be merely granted',
       gloss:'a matter of science, since it follows from what cannot be otherwise, and so it is not the business of dialectic at all.'},
  all:{short:'Granted by everyone', name:'Granted by everyone, so that it may simply be assumed',
       gloss:'probable in the fullest sense, since it seems so to all, and an opponent who denied it would be thought perverse.'},
  wise:{short:'Granted by the learned', name:'Granted by the learned, though not by everyone',
       gloss:'still probable, and still usable, but whoever uses it should expect to defend it, since the many do not hold it.'},
  one:{short:'One person’s opinion', name:'One person’s opinion, and so not yet something that may be assumed',
       gloss:'perhaps true, but not yet probable in the required sense, and an opponent may refuse it without shame.'}
};
const ENDOX_ITEMS = [
  {tier:1, k:'all', t:'A promise ought generally to be kept.'},
  {tier:1, k:'dem',t:'The angles of any triangle add to two right angles.'},
  {tier:1, k:'one',t:'Autumn is the finest of the four seasons.'},
  {tier:1, k:'all',t:'Parents should look after their children.'},
  {tier:1, k:'dem',t:'The sum of two odd numbers is always even.'},
  {tier:1, k:'wise',t:'The study of geometry is the best training for the mind. Most of the learned hold this, and most other people have never considered it.'},
  {tier:1, k:'one',t:'Blue is the most beautiful of all the colors.'},
  {tier:2, k:'wise',t:'The fever should be let run its course rather than broken early. Most physicians hold this, and most other people have never considered it.'},
  {tier:2, k:'one', t:'This poem is the best in the language.'},
  {tier:2, k:'all', t:'It is worse to suffer a great harm than a small one.'},
  {tier:2, k:'all', t:'Every whole is greater than any one of its parts.', w:'It is known through itself, as soon as the terms are understood; it is certain, but it is not proved.'},
  {tier:2, k:'dem', t:'There is no greatest prime number.'},
  {tier:3, k:'wise',t:'A law that nobody can obey is no true law.'},
  {tier:3, k:'one', t:'The old road was pleasanter than the new one.'},
  {tier:3, k:'all', t:'A judge should not decide a case in which he himself has an interest.'},
  {tier:5, k:'wise',t:'Punishment aims at the good of the one punished, and not only at the good of the city.'},
  {tier:5, k:'dem', t:'If no B is C and every A is C, then no A is B.'},
  {tier:5, k:'one', t:'The best hour of the day is just before dawn.'}
];
function genDialEndoxQ(d){
  const tiers = defTiers(d);
  let pool = ENDOX_ITEMS.filter(x=>tiers.indexOf(x.tier)>=0);
  if(!pool.length) pool = ENDOX_ITEMS;
  const it = recentPick(pool, x=>x.t);
  const keys = Object.keys(ENDOX);
  const others = keys.filter(k=>k!==it.k).map(k=>ENDOX[k].name);
  return mc4Make({prompt:it.t, options:[ENDOX[it.k].name].concat(others),
    correct: ENDOX[it.k].name,
    ruleShow: d>=5 ? '' : 'Dialectic works from the probable, that is, what seems so to everyone, or to most, or to the wise. Before a premise is used, we ask what standing it has: is it demonstrable, granted by all, granted by the learned only, or merely somebody’s opinion?',
    why: `${ENDOX[it.k].short}. Such a premise is ${ENDOX[it.k].gloss}${it.w ? ' '+it.w : ''}`,
    rules: DIAL_RULES, mcInstr:'What standing has this premise, if it is offered in argument?'});
}

/* ---- answering an objection: the four moves of the disputed question ---- */
const RESP = {
  dist:{short:'the distinguo', name:'Distinguish the term, since it is true in one sense and false in another',
        gloss:'it works whenever a word in the objection carries two senses: the sense that is true is granted and the other denied, and the objection fails.'},
  deny:{short:'denying the premise', name:'Deny the premise, since it is simply not so',
        gloss:'it is the answer when the objection simply rests on something false; no distinction is needed, and the respondent refuses the premise and says why.'},
  conc:{short:'conceding the matter and denying the consequence', name:'Grant it all, and deny that the conclusion follows',
        gloss:'it is the answer when every premise stands and the conclusion still does not follow, since the matter is sound but the form is not.'},
  full:{short:'a plain concession', name:'Grant the whole objection, since it is right and the thesis must be narrowed',
        gloss:'it is the honest answer when the objection is simply sound, so that the respondent concedes and states the claim again more carefully.'}
};
const RESP_KEYS = Object.keys(RESP);
const RESP_ITEMS = [
  {tier:1, th:'A good knife cuts well.', ob:'But a good knife in the hands of a murderer does harm, so a good knife is not good.',
   k:'dist', w:'“Good” is said in two ways: good as a knife, and good in what it is used for. When the first is granted and the second denied, the objection is answered.'},
  {tier:1, th:'Every bird has feathers.', ob:'But the bat flies and has no feathers, so not every bird has feathers.',
   k:'conc', w:'It is true that the bat flies and has no feathers, but the bat is not a bird, and the thesis was about birds, not about flying things. So the premise is granted, but the conclusion does not follow.'},
  {tier:1, th:'This road is the shortest way to the town.', ob:'But the bridge on it is down, so nobody can get through.',
   k:'full', w:'The objection is simply right, and it defeats the thesis as stated. The honest move is to concede and say instead that it is the shortest way when passable.'},
  {tier:1, th:'The sun is larger than the moon.', ob:'But the moon looks as large as the sun, and things are as large as they look.',
   k:'deny', w:'Things are not always as large as they look, since what is far away looks small. The premise is false, so it is denied.'},
  {tier:1, th:'Every square is a rectangle.', ob:'But some rectangles are not squares, so some square is not a rectangle.',
   k:'conc', w:'It is true that some rectangles are not squares, but nothing follows about squares, since a particular negative does not convert. The premise is granted and the consequence denied.'},
  {tier:1, th:'Every animal moves its lower jaw.', ob:'But the crocodile moves only its upper jaw.',
   k:'full', w:'The objection is simply true, as Aristotle reports, so the respondent concedes it and narrows the thesis, saying instead that every animal but the crocodile moves its lower jaw.'},
  {tier:1, th:'The dolphin has a lung.', ob:'But the dolphin breathes through gills, as fish do, and nothing that breathes through gills has a lung.',
   k:'deny', w:'The dolphin breathes air through a lung, and it rises to the surface to do it, as Aristotle observed. The premise is simply false, so it is denied, and nothing needs to be distinguished.'},
  {tier:2, th:'A just ruler seeks the common good.', ob:'But Aristotle teaches that justice is the advantage of the stronger.',
   k:'deny', w:'Aristotle teaches no such thing. It is Thrasymachus who says it in Plato’s Republic, and Socrates refutes him. The premise is simply false, so the respondent denies it and says where the saying comes from.'},
  {tier:3, th:'We can know some things with certainty through the senses.', ob:'But the senses always deceive us.',
   k:'deny', w:'The senses do not always deceive. About their proper objects, as sight about color, they are reliable, and error comes when we judge beyond what they show. So the premise is denied.'},
  {tier:5, th:'The Roman Republic lasted for centuries.', ob:'But it fell within a generation of its founding.',
   k:'deny', w:'This is simply false. The Republic stood from the expulsion of the kings, about 509 B.C., until the time of Augustus, almost five centuries. The premise is denied.'},
  {tier:2, th:'A definition must fit exactly what it defines.', ob:'But “man is a rational animal” fits every man, and so does “man is a featherless biped.” So exact fit is not enough.',
   k:'conc', w:'Both premises may be granted, and the conclusion still does not follow, since the thesis said that exact fit is necessary, not that it is sufficient. The form is at fault, not the matter.'},
  {tier:2, th:'Nobody willingly does what harms him.', ob:'But men drink themselves sick knowing it will harm them. So some do it willingly.',
   k:'dist', w:'“Willingly” is said of what a man chooses as good for him, and of what he chooses knowing it is bad. Once the senses are distinguished, the thesis holds in the first.'},
  {tier:2, th:'The heavier body always falls faster.', ob:'Two stones of different weight, dropped together, strike the ground together.',
   k:'full', w:'The observation is true, and the thesis as stated is false, so the respondent grants the objection and restates the thesis.'},
  {tier:2, th:'Every part of the wall is white, so the wall is white.', ob:'Every brick is light, yet the wall is not light.',
   k:'dist', w:'“What holds of each part holds of the whole” is true of what belongs to the whole through its parts, as color does, and false of what belongs to the parts only, as being light to lift does. Once that is distinguished, the thesis stands.'},
  {tier:3, th:'Knowledge is always of what cannot be otherwise.', ob:'But I know that you are sitting down, and you might stand up.',
   k:'dist', w:'“Knowledge” is said strictly, of what is demonstrated and cannot be otherwise, and loosely, of what we are sure of at the time. Once the senses are distinguished, the thesis holds in the strict sense.'},
  {tier:3, th:'A law binds everyone in the realm.', ob:'But the law was never published in this province, and nobody there has heard it.',
   k:'full', w:'The objection is sound and the thesis must be narrowed, since a law binds when it has been made known. The respondent concedes and restates the thesis.'},
  {tier:3, th:'Whatever is learned is learned from a teacher.', ob:'But the first teacher had no teacher, and yet knew.',
   k:'dist', w:'“Learned from a teacher” covers learning by instruction; discovery is another way of coming to know. Once the two are distinguished, the thesis stands of the first.'},
  {tier:5, th:'No one errs willingly.', ob:'The forger knows he is forging, and does it on purpose.',
   k:'dist', w:'To err is one thing, and to do wrong another. The forger does not err about what he is doing; he chooses it. So erring must be distinguished from choosing badly.'},
  {tier:5, th:'Every effect has a cause.', ob:'But we often cannot find the cause, so some effects have none.',
   k:'conc', w:'It may be granted that we often cannot find the cause. But that we cannot find a thing is no proof that it is not there, so the conclusion simply does not follow from the premise.'},
  {tier:5, th:'The city should always follow the majority.', ob:'The majority once voted to exile its best general, to its own ruin.',
   k:'full', w:'The objection stands, and the thesis as stated cannot. The respondent concedes and states the thesis again with the qualification the case demands.'}
];
function genDialResponseQ(d){
  const tiers = defTiers(d);
  let pool = RESP_ITEMS.filter(x=>tiers.indexOf(x.tier)>=0);
  if(!pool.length) pool = RESP_ITEMS;
  const it = recentPick(pool, x=>x.ob);
  const others = RESP_KEYS.filter(k=>k!==it.k).map(k=>RESP[k].name);
  return mc4Make({
    promptRaw: `<div class="disp-row"><span class="disp-label">The claim</span>${it.th}</div>`
             + `<div class="disp-row"><span class="disp-label">The objection</span>${it.ob}</div>`,
    options:[RESP[it.k].name].concat(others), correct:RESP[it.k].name,
    ruleShow: d>=5 ? '' : 'Four answers are open to an objection. We DISTINGUISH the term (the distinguo) when a word is true in one sense and false in another. We DENY the premise when it is simply false. We GRANT it all and deny that the conclusion follows, when the matter is sound but the form is not. Or we GRANT the whole objection and narrow the claim, when the objection is right.',
    why: `${it.w} This is the move the schools call ${RESP[it.k].short}, and ${RESP[it.k].gloss}`,
    rules: DIAL_RULES, mcInstr:'How should this objection be answered?'});
}

/* ---- the doctrine of dialectic itself ---- */
const DIAL_DOCTRINE = [
  {tier:1, q:'Which of these is a probable premise, in the sense dialectic needs?',
   correct:'Friends should help each other in need',
   ds:['Green is the loveliest of all the colors','My horse is the swiftest in all Thessaly','There will certainly be a sea battle tomorrow'],
   why:'What seems so to everyone, or to most, or to the wise, is probable in the sense dialectic needs. A private taste, a boast, or a guess about tomorrow is only one person’s opinion.'},
  {tier:1, q:'Which book of Aristotle teaches the art of finding arguments?',
   correct:'The Topics',
   ds:['The Categories','The Prior Analytics','On Interpretation'],
   why:'The Topics teaches finding (inventio); the Analytics teach judging. The Categories and On Interpretation treat terms and propositions.'},
  {tier:1, q:'Dialectic reasons from premises of what sort?',
   correct:'Probable ones: what seems so to all, or to most, or to the wise',
   ds:['Demonstrated ones, which follow from causes and cannot be otherwise','Ones known to be false, so that their falsity can be exposed','Ones invented for the sake of argument, whether true or not'],
   why:'This is the definition Aristotle gives (<em>Topics</em> I.1), and St. Thomas follows it (commentary on the <em>Posterior Analytics</em>, bk. I, lect. 8). The probable is not a guess about odds; it is what a reasonable person may be asked to grant.'},
  {tier:1, q:'What does dialectic reach, at its best?',
   correct:'A reasoned opinion, well supported but not proved',
   ds:['Certain knowledge of the thing through its cause','A persuasive speech that moves the audience to act','A story that makes sense of all the known facts'],
   why:'Demonstration reaches science; dialectic reaches opinion held for good reasons. So we must know which of the two we are doing, and not claim more than we have shown.'},
  {tier:1, q:'Logic divides into two arts. What are they?',
   correct:'The art of finding an argument, and the art of judging one',
   ds:['The art of speaking well, and the art of writing well','The art of defining a term, and the art of dividing a genus','The art of the true, and the art of the merely probable'],
   why:'The schools called them the art of finding (inventio) and the art of judging (judicium). The Prior and Posterior Analytics teach judging; the Topics teaches finding. This exercise is mostly about finding.'},
  {tier:2, q:'What is the maxim (maxima propositio) of a topic?',
   correct:'The governing rule an argument from that place depends on',
   ds:['The strongest argument that can be drawn from that place','The name of the topic as the scholastics gave it in Latin','The conclusion that every argument drawn from the topic reaches'],
   why:'From the wider kind, for example, the maxim is that whatever belongs to the whole family belongs to each kind within it. When the maxim is true the argument holds. A fallacy depends on a maxim that is false and looks true, so it works in the same way but in reverse.'},
  {tier:1, q:'What is a topic (locus) in dialectic?',
   correct:'A standing relation an argument is drawn from, as genus to species',
   ds:['A subject that is being argued about in a disputation','A place in an authoritative book where the argument can be found','The conclusion that an argument aims at and tries to reach'],
   why:'A topic is the place from which an argument is drawn: the definition, the wider kind, opposites, the cause, and so on. Its first use is finding, since, given something to show, it indicates where to look.'},
  {tier:2, q:'Two people are disputing. Who are the two parties called?',
   correct:'The one who puts the case and the one who answers',
   ds:['The teacher who explains and the learner who listens','The speaker who persuades and the audience who judges','The judge who decides and the witness who testifies'],
   why:'<em>De fallaciis</em>, a treatise attributed to St. Thomas, says that a disputation takes place between the opponent and the respondent (proem and ch. 1). Teacher and learner belong to demonstrative disputation, which is a different kind (ch. 2).'},
  {tier:2, q:'Why is the argument from authority called the weakest of the topics?',
   correct:'Because it gives no reason from the thing itself, only who says so',
   ds:['Because authorities are usually wrong, even about their own fields','Because it is not truly a topic at all, but only a habit of speech','Because only the ignorant use it, and the learned never need it'],
   why:'It is genuinely a topic and genuinely probable, but it moves us by who says a thing rather than by what makes it so. Hence it is the weakest, though not worthless. St. Thomas says this of human authority; the authority of God revealing is the strongest (ST I q.1 a.8 ad 2).'},
  {tier:2, q:'What is the distinguo?',
   correct:'Answering by dividing a term into its true sense and its false sense',
   ds:['Refusing to answer an objection until every one of its terms is defined','Proving the opposite of what the objection set out to claim','Asking a question in reply, so as to turn the objection back'],
   why:'It is the characteristic move of the disputed question, and it is not an evasion, since most objections that look decisive turn on a word used in two senses at once.'},
  {tier:3, q:'How does dialectic differ from a testing disputation?',
   correct:'Dialectic seeks the better view; testing finds out what a man knows',
   ds:['They are two names for one and the same kind of disputation','Dialectic uses syllogisms, and a testing disputation does not','Testing reaches certainty about the question, and dialectic never does'],
   why:'A testing disputation works from what seems true to the respondent, and aims at finding out how much he knows. It need not care which view is better.'},
  {tier:3, q:'A premise is granted by the learned but not by most people. May it be used?',
   correct:'Yes, since it is probable; but whoever uses it should expect to defend it',
   ds:['No, since only what everyone grants may be put forward as a premise','Yes, and since it is probable, no defense of it will ever be needed','Only if it can also be demonstrated from premises that are better known'],
   why:'Aristotle’s definition of the probable includes what seems so to the wise. But it does not excuse the one who uses such a premise from defending it when the many disagree.'},
  {tier:3, q:'Why does the tradition place dialectic between rhetoric and demonstration?',
   correct:'Because it has more than persuasion and less than proof',
   ds:['Because it is easier than rhetoric and harder than demonstration','Because it came later in history','Because it uses fewer premises'],
   why:'Rhetoric inclines us where evidence is nearly even; dialectic reaches what is probable; demonstration proves through the cause. The three are successive stages of one inquiry.'},
  {tier:5, q:'An objection is granted in every premise, and the conclusion still does not follow. What has gone wrong with it?',
   correct:'Its form, since the matter is sound but the inference is not',
   ds:['Its matter, since one premise must be false after all','Its terms, since a word must be ambiguous','Nothing, since if the premises are granted the conclusion follows'],
   why:'This is the third of the four answers: to concede everything and deny the consequence. It is the right answer whenever an objection is true in every part and still proves nothing.'},
  {tier:5, q:'What does it mean to say the probable is what seems so “to the wise, and among the wise to the most eminent”?',
   correct:'That the standing of a premise rises with the standing of those who grant it',
   ds:['That only the wise may take part in a disputation, and the rest must listen','That the wise are always right, and whatever they say must be granted','That a premise is probable only if every one of the wise agrees to it'],
   why:'Aristotle gives the qualification carefully (<em>Topics</em> I.1), and <em>De fallaciis</em>, a treatise attributed to St. Thomas, repeats it (ch. 2). Not every opinion of every man is probable, but neither does dialectic need everyone to agree.'}
];
function genDialDoctrineQ(d){
  const tiers = defTiers(d);
  let pool = DIAL_DOCTRINE.filter(x=>tiers.indexOf(x.tier)>=0);
  if(!pool.length) pool = DIAL_DOCTRINE;
  const it = recentPick(pool, x=>x.q);
  return mc4Make({ruleShow:'', prompt:'', options:[it.correct].concat(it.ds),
    correct:it.correct, why:it.why, rules:DIAL_RULES, mcInstr:it.q});
}
const DIAL_QTYPES = ['topic','invent','maxim','endox','resp','doctrine'];
let DIAL_RECENT_Q = [];
function genDialecticQ(d){
  let pool = DIAL_QTYPES.filter(t=>DIAL_RECENT_Q.indexOf(t)<0);
  if(!pool.length) pool = DIAL_QTYPES.slice();
  const w = {topic:2, invent:2.5, maxim:2, resp:2.5, endox:2, doctrine:1.5};
  const tot = pool.reduce((a,t)=>a+(w[t]||1),0);
  let r = Math.random()*tot, pick = pool[pool.length-1];
  for(const t of pool){ r -= (w[t]||1); if(r<=0){ pick = t; break; } }
  DIAL_RECENT_Q.push(pick); while(DIAL_RECENT_Q.length>2) DIAL_RECENT_Q.shift();
  if(pick==='topic')  return genDialTopicQ(d);
  if(pick==='invent') return genDialInventQ(d);
  if(pick==='maxim')  return genDialMaximQ(d);
  if(pick==='endox') return genDialEndoxQ(d);
  if(pick==='resp')  return genDialResponseQ(d);
  return genDialDoctrineQ(d);
}

/* ================================================================
   TEACHER QUIZ API — printable stems and answer keys
   ================================================================ */
/* ==================== ADVANCED STUDIES SETS: START ==================== */
/* ================================================================
   ADVANCED STUDIES: THE PAIRED EXERCISES (XXII–XXVI)
   Each set is an item bank (or, for XXIV, a generator over VALID),
   drawn by level and returned as an mc4 question. A shared picker keeps
   an item from returning until the pool demands it.
   ================================================================ */
const ADVANCED_SET_IDS = [22, 23, 24, 25, 26];
const ADV_RECENT = {};
function advPick(key, pool, keyFn){
  const recent = ADV_RECENT[key] || (ADV_RECENT[key] = []);
  let cands = pool.filter(x=>recent.indexOf(keyFn(x))<0);
  if(!cands.length) cands = pool.filter(x=>keyFn(x)!==recent[recent.length-1]);
  if(!cands.length) cands = pool;
  const it = rand(cands);
  recent.push(keyFn(it));
  while(recent.length > Math.min(12, Math.floor(pool.length*0.6))) recent.shift();
  return it;
}
/* three wrong options from a list of keys, the plausible ones first */
function advDistract(correct, prefer, all, n){
  const out = [];
  const add = k=>{ if(k!==correct && out.indexOf(k)<0 && out.length<(n||3)) out.push(k); };
  sample(prefer.filter(k=>k!==correct), prefer.length).forEach(add);
  sample(all.filter(k=>k!==correct), all.length).forEach(add);
  return out;
}

/* ---------------- XXII. SUPPOSITION (Maritain, Formal Logic, pp. 59–76) ---------------- */
const SUPP_RULES = 'A term’s supposition is what it stands for in a proposition, and the predicate chiefly decides it. Material supposition stands for the word itself; simple, for the nature as known; personal, for the individuals that have the nature. Personal supposition is singular (one individual), determinate (one or another, descent by “or”), distributive (each one, descent by “and”), merely confused (some, but none picked out), or collective (all taken together). Improper supposition stands for something by a figure of speech. An affirmative whose subject stands for nothing is false; a negative can be true.';
const SUPP_LABEL = {
  mat:  'Material, since it stands for the word itself',
  simp: 'Simple, since it stands for the nature as known',
  pers: 'Personal, since it stands for individual things',
  sing: 'Singular, since it stands for one individual',
  det:  'Determinate, since one or another of them will do',
  dist: 'Distributive, since it stands for each of them',
  conf: 'Merely confused, since none of them is picked out',
  coll: 'Collective, since it stands for them all together',
  impr: 'Improper, since it stands for a thing by a figure'
};
const SUPP_ITEMS = [
  {tier:1, k:'mat',  s:'<strong>Horse</strong> has five letters', why:'No horse has letters; the term stands for the word “horse.”'},
  {tier:1, k:'mat',  s:'<strong>Pious</strong> has two syllables', why:'The term stands for the spoken word, which has two syllables.'},
  {tier:2, k:'mat',  s:'I can find no rhyme for <strong>orange</strong>', why:'What lacks a rhyme is the word, not the fruit, so the term stands for itself.'},
  {tier:2, k:'mat',  s:'<strong>Run</strong> is a verb', why:'The term stands for the word, which is a verb; no running is a verb.'},
  {tier:3, k:'mat',  s:'<strong>Whoever</strong> is a pronoun', why:'The word “whoever” is meant, not any person, so the supposition is material.'},
  {tier:1, k:'simp', s:'<strong>Man</strong> is a species', why:'No individual man is a species, so the term stands for the nature as known.'},
  {tier:1, k:'simp', s:'<strong>Animal</strong> is a genus', why:'No animal is a genus; the term stands for the nature, of which “genus” is said.'},
  {tier:2, k:'simp', s:'<strong>Triangle</strong> is a species of figure', why:'Being a species belongs to the nature as known, not to any drawn triangle.'},
  {tier:2, k:'simp', s:'<strong>The vertebrate</strong> is one division of the animal kingdom', why:'No single vertebrate is a division of the animal kingdom; the term stands for the nature.'},
  {tier:3, k:'simp', s:'<strong>Gold</strong> is one species of metal', why:'This nugget of gold is not a species; the term stands for the nature.'},
  {tier:1, k:'sing', s:'<strong>Socrates</strong> is wise', why:'A proper name stands for one individual, which is singular supposition.'},
  {tier:2, k:'sing', s:'<strong>This oak</strong> is tall', why:'A common term with “this” stands for one individual.'},
  {tier:3, k:'sing', s:'<strong>The man</strong> by the door ran away at once', why:'The phrase picks out one man, so the supposition is singular.'},
  {tier:3, k:'sing', s:'<strong>Napoleon</strong> won at Austerlitz', why:'A proper name stands for one individual; the past tense lets it stand for him as he was.'},
  {tier:1, k:'det',  s:'<strong>Some man</strong> is a liar', why:'We may descend by “or”: this man, or that one, or that other one, is a liar.'},
  {tier:2, k:'det',  s:'<strong>Some triangle</strong> is isosceles', why:'One or another triangle makes it true, so the descent is by “or.”'},
  {tier:2, k:'det',  s:'<strong>A dog</strong> is barking in the yard', why:'Some one dog or other is barking; we may descend by “or.”'},
  {tier:3, k:'det',  s:'<strong>Some soldiers</strong> fled the field', why:'This soldier, or that one, or that other one, fled; the descent is by “or.”'},
  {tier:3, k:'det',  s:'<strong>Some angel</strong> is fallen', why:'The subject of an I proposition stands for one or another of its individuals.'},
  {tier:1, k:'dist', s:'<strong>Every metal</strong> conducts heat', why:'We may descend by “and”: this metal conducts heat, and that one, and that other one.'},
  {tier:2, k:'dist', s:'<strong>Every creature</strong> is finite', why:'The subject of a universal affirmative stands for each of its individuals.'},
  {tier:2, k:'dist', s:'<strong>No circle</strong> is square', why:'The subject of E is distributive: this circle is not square, and that one, and that other one.'},
  {tier:3, k:'dist', s:'<strong>Man</strong> is mortal', why:'With no sign of quantity, a predicate that belongs to every man by nature makes the subject universal.'},
  {tier:3, k:'dist', s:'No man is a <strong>stone</strong>', why:'The predicate of a negative is taken universally: no man is this stone, and no man is that one.'},
  {tier:3, k:'dist', s:'Some man is not a <strong>musician</strong>', why:'The predicate of O is distributive: that man is excluded from every musician.'},
  {tier:4, k:'conf', s:'Every man is an <strong>animal</strong>', why:'We cannot say “every man is this animal, or every man is that animal,” only “every man is this animal or that one,” so the predicate is merely confused.'},
  {tier:4, k:'conf', s:'<strong>Workmen</strong> are needed to build a house', why:'No particular workman is needed, so we cannot descend to any one of them.'},
  {tier:4, k:'conf', s:'<strong>Romans</strong> were needed to build this empire', why:'Some Romans were needed, but no one Roman in particular.'},
  {tier:5, k:'conf', s:'I need <strong>some enemy</strong> to teach me my faults', why:'No particular enemy is needed, so the term is merely confused.'},
  {tier:5, k:'conf', s:'Every square is a <strong>rectangle</strong>', why:'We may descend only by “or” in the predicate: every square is this rectangle or that one. So the predicate is merely confused.'},
  {tier:4, k:'coll', s:'<strong>The apostles</strong> were twelve', why:'No apostle was twelve; the apostles are taken together as one subject.'},
  {tier:4, k:'coll', s:'<strong>The Romans</strong> were an imperial people', why:'No Roman was a people; the Romans are taken together.'},
  {tier:5, k:'coll', s:'<strong>The stones</strong> of this wall weigh a hundred tons', why:'No single stone weighs a hundred tons; the stones are taken together.'},
  {tier:5, k:'coll', s:'<strong>The twelve tribes</strong> made up one people', why:'No one tribe made up the people; the tribes together did.'},
  {tier:4, k:'impr', s:'<strong>The Lion of Judah</strong> has conquered', why:'The term stands for Christ, not for a lion, by a figure of speech.'},
  {tier:4, k:'impr', s:'This man is a <strong>tiger</strong>', why:'The predicate is transferred by a figure; the man is fierce, not a tiger.'},
  {tier:5, k:'impr', s:'<strong>The crown</strong> has spoken', why:'The crown stands for the king who wears it, which is a figure of speech.'},
  {tier:5, k:'impr', s:'This philosopher is an <strong>ass</strong>', why:'The term is used by a figure, of a man thought foolish.'}
];
const SUPP_FINE = ['mat','simp','sing','det','dist','conf','coll','impr'];
const SUPP_ARGS_BAD = [
  {t:'Man is a species; Socrates is a man; so Socrates is a species.', why:'“Man” stands for the nature in the first premise and for individual men in the second.'},
  {t:'“Mouse” is a syllable; a mouse eats cheese; so a syllable eats cheese.', why:'“Mouse” stands for the word in the first premise and for the animal in the second.'},
  {t:'The apostles were twelve; Peter was an apostle; so Peter was twelve.', why:'“The apostles” is collective in the first premise, but the argument treats it as standing for each apostle.'},
  {t:'Animal is a genus; the horse is an animal; so the horse is a genus.', why:'“Animal” stands for the nature in the first premise and for individuals in the second.'},
  {t:'The Lion of Judah has conquered; every lion is a beast; so a beast has conquered.', why:'“Lion” stands for Christ by a figure in the first premise and properly in the second.'},
  {t:'Workmen are needed to build a house; John is a workman; so John is needed to build a house.', why:'“Workmen” is merely confused in the first premise, but the argument descends to one workman as if it were distributive.'},
  {t:'The Romans were an imperial people; Cicero was a Roman; so Cicero was an imperial people.', why:'“The Romans” is collective in the first premise and stands for one individual in the second.'}
];
const SUPP_ARGS_GOOD = [
  'Every man is mortal; Socrates is a man; so Socrates is mortal.',
  'No metal is alive; gold is a metal; so gold is not alive.',
  'Every apostle was a Jew; Peter was an apostle; so Peter was a Jew.',
  '“Rose” is a word; every word has letters; so “rose” has letters.',
  'Man is a species; every species is said of many; so man is said of many.',
  'Every metal conducts heat; copper is a metal; so copper conducts heat.',
  'Some triangle is isosceles; every isosceles triangle has two equal angles; so some triangle has two equal angles.',
  'Every lion is a beast; this lion is in the zoo; so a beast is in the zoo.'
];
const SUPP_EXIST_LABEL = {
  tneg: 'True, since a negative needs no existing subject',
  fempty: 'False, since its subject stands for nothing',
  tnat: 'True, since the predicate belongs by essence',
  fneg: 'False, since a negative needs an existing subject'
};
const SUPP_EXIST = [
  {f:'There are no unicorns.', p:'Some unicorn is white', k:'fempty'},
  {f:'There are no unicorns.', p:'No unicorn is white', k:'tneg'},
  {f:'There are no unicorns.', p:'Some unicorn is not white', k:'tneg'},
  {f:'There are no dragons.', p:'Every dragon in this cave is asleep', k:'fempty'},
  {f:'No triangle is drawn on this page.', p:'Every triangle has three angles', k:'tnat'},
  {f:'No eclipse of the moon is happening now.', p:'Every eclipse of the moon is caused by the earth’s shadow', k:'tnat'},
  {f:'Peter has died.', p:'Peter is running', k:'fempty'},
  {f:'Peter has died.', p:'Peter is not running', k:'tneg'},
  {f:'France has no king.', p:'The king of France is wise', k:'fempty'},
  {f:'France has no king.', p:'The king of France is not wise', k:'tneg'},
  {f:'No square is being drawn now.', p:'Every square has four equal sides', k:'tnat'},
  {f:'There are no phoenixes.', p:'No phoenix is mortal', k:'tneg'}
];
const SUPP_EXIST_WHY = {
  fempty:'An affirmative whose subject stands for nothing at the time signified is false.',
  tneg:'A negative proposition can be true even when its subject stands for nothing, so negatives carry no existential import.',
  tnat:'The predicate belongs to the subject by its essence, and the copula abstracts from time, so the subject stands for its things as possible (natural supposition).'
};
function genSuppIdentifyQ(d){
  const tiers = d<=2 ? [1,2] : d===3 ? [1,2,3] : d===4 ? [2,3,4] : [3,4,5];
  let keys = d<=2 ? ['mat','simp','sing','det','dist'] : d===3 ? ['mat','simp','sing','det','dist'] : SUPP_FINE;
  const pool = SUPP_ITEMS.filter(x=>tiers.indexOf(x.tier)>=0 && keys.indexOf(x.k)>=0);
  const it = advPick('supp', pool, x=>x.s);
  let correctKey = it.k, opts;
  if(d<=1){
    const coarse = k=> (k==='mat'||k==='simp') ? k : 'pers';
    correctKey = coarse(it.k);
    opts = [correctKey].concat(['mat','simp','pers','impr'].filter(k=>k!==correctKey).slice(0,3));
  } else {
    const near = {mat:['simp','impr'], simp:['mat','dist'], sing:['det','dist'], det:['dist','conf','sing'],
                  dist:['det','conf','coll'], conf:['det','dist'], coll:['dist','conf'], impr:['mat','det']}[it.k];
    const pool2 = (d<=3 ? ['mat','simp','sing','det','dist'] : SUPP_FINE).filter(k=>it.k!=='impr' || k!=='sing');
    opts = [it.k].concat(advDistract(it.k, near.filter(k=>pool2.indexOf(k)>=0), pool2));
  }
  return mc4Make({prompt:it.s, options:opts.map(k=>SUPP_LABEL[k]), correct:SUPP_LABEL[correctKey],
    why:it.why, rules:SUPP_RULES, mcInstr:'What supposition does the marked term have?'});
}
function genSuppArgQ(){
  const bad = advPick('supp-arg', SUPP_ARGS_BAD, x=>x.t);
  const good = sample(SUPP_ARGS_GOOD, 3);
  return mc4Make({promptRaw:'', options:[bad.t].concat(good), correct:bad.t,
    why:bad.why + ' A valid inference needs each term to stand for the same things throughout.',
    rules:SUPP_RULES, mcInstr:'Which argument fails because a term changes its supposition?'});
}
function genSuppExistQ(){
  const it = advPick('supp-ex', SUPP_EXIST, x=>x.f+x.p);
  const opts = ['fempty','tneg','tnat','fneg'];
  return mc4Make({promptRaw:`${it.f} Is “${it.p}” true or false?`, options:opts.map(k=>SUPP_EXIST_LABEL[k]),
    correct:SUPP_EXIST_LABEL[it.k], why:SUPP_EXIST_WHY[it.k], rules:SUPP_RULES,
    mcInstr:'Is the proposition true or false?'});
}
/* Generated supposition items (Dec 2026). The key follows from the form of the
   proposition: a word named as a word has material supposition; a term with a
   second intention (species, genus, said of many) has simple supposition; in
   A, E, I, O the quantity and quality fix the mode of personal supposition
   (Maritain, Formal Logic, pp. 64 to 70). The curated SUPP_ITEMS stay in the
   mix for collective, merely confused and improper terms that no rule produces. */
const SG_NUMW = ['', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve'];
/* word, syllables, part of speech */
const SG_WORDS = [
  ['horse',1,'noun'], ['river',2,'noun'], ['courage',2,'noun'], ['justice',2,'noun'], ['mountain',2,'noun'],
  ['elephant',3,'noun'], ['table',2,'noun'], ['lion',2,'noun'], ['king',1,'noun'], ['tree',1,'noun'], ['apple',2,'noun'],
  ['eagle',2,'noun'], ['triangle',3,'noun'], ['animal',3,'noun'], ['city',2,'noun'], ['wisdom',2,'noun'],
  ['run',1,'verb'], ['sing',1,'verb'], ['write',1,'verb'], ['remember',3,'verb'], ['build',1,'verb'], ['carry',2,'verb'],
  ['wise',1,'adjective'], ['beautiful',3,'adjective'], ['green',1,'adjective'], ['heavy',2,'adjective'], ['ancient',2,'adjective'],
  ['quickly',2,'adverb'], ['often',2,'adverb'], ['slowly',2,'adverb'],
  ['under',2,'preposition'], ['between',2,'preposition'], ['and',1,'conjunction'], ['because',2,'conjunction']
];
/* species, genus, the article for the species, a name or phrase for one individual, a property of the genus */
const SG_KINDS = [
  {s:'man', adj:['tall','old','tired','wise'], g:'animal', one:'Socrates', gp:'is mortal'},
  {s:'horse', adj:['swift','old','tired','white'], g:'animal', one:'Bucephalus', gp:'is mortal'},
  {s:'dog', adj:['old','hungry','asleep','loyal'], g:'animal', one:'Fido', gp:'is mortal'},
  {s:'lion', adj:['hungry','asleep','old','fierce'], g:'animal', one:'the lion in the zoo', gp:'is mortal'},
  {s:'oak', adj:['tall','old','bare','green'], g:'tree', one:'the oak by the gate', gp:'has roots'},
  {s:'pine', adj:['tall','old','green','straight'], g:'tree', one:'the pine on the hill', gp:'has roots'},
  {s:'eagle', adj:['swift','hungry','old','asleep'], g:'bird', one:'the eagle on the cliff', gp:'has feathers'},
  {s:'sparrow', adj:['hungry','small','brown','asleep'], g:'bird', one:'the sparrow on the sill', gp:'has feathers'},
  {s:'gold', adj:['bright','heavy'], g:'metal', one:'this ring of gold', gp:'conducts heat', mass:true},
  {s:'copper', adj:['bright','heavy'], g:'metal', one:'this copper wire', gp:'conducts heat', mass:true},
  {s:'triangle', adj:['small','large','isosceles','red'], g:'figure', one:'the triangle on the board', gp:'is bounded by lines'},
  {s:'square', adj:['small','large','red','blue'], g:'figure', one:'the square on the board', gp:'is bounded by lines'},
  {s:'rose', adj:['red','white','fragrant','wilted'], g:'plant', one:'the rose in the vase', gp:'takes in nourishment'},
  {s:'salmon', adj:['large','silver','fresh','swift'], g:'fish', one:'the salmon in the net', gp:'has gills'}
];
const SG_OTHER_G = {animal:['plant','stone','metal'], tree:['animal','stone'], bird:['fish','plant'], metal:['plant','animal'],
  figure:['number','color'], plant:['animal','stone'], fish:['bird','plant']};
const SG_PEOPLE = ['sailor','baker','farmer','poet','musician','painter','teacher','soldier','shepherd','weaver','scribe','astronomer','carpenter','merchant'];
const SG_ACC = ['is walking','is asleep','is in the garden','is speaking','is seated','is reading','was in Athens'];
const SG_FIG = [
  ['This soldier is a <strong>lion</strong>', 'The term is transferred by a figure; the soldier is brave, not a lion.'],
  ['That merchant is a <strong>fox</strong>', 'The term is used by a figure, of a man thought cunning.'],
  ['The old miser is a <strong>vulture</strong>', 'The term is used by a figure, of a man who preys on others.'],
  ['His brother is a <strong>rock</strong> in a crisis', 'The term is used by a figure, of a man who is steady.'],
  ['<strong>The White House</strong> has announced a new law', 'The term stands for the president and his officers, not for the building, by a figure.'],
  ['<strong>The pen</strong> is mightier than the sword', 'The pen stands for writing and those who write, by a figure.'],
  ['<strong>The bench</strong> has given its ruling', 'The bench stands for the judges who sit on it, by a figure.'],
  ['That child is a little <strong>angel</strong>', 'The term is used by a figure, of a child who is good, not of a spirit.']
];
const sgA = w => (/^[aeiou]/.test(w) ? 'an ' : 'a ') + w;
const sgAB = w => (/^[aeiou]/.test(w) ? 'an ' : 'a ') + '<strong>' + w + '</strong>';
const sgKind = () => rand(SG_KINDS.filter(k=>!k.mass));
function sgMat(){
  const w = rand(SG_WORDS), W = cap(w[0]);
  const t = rand(['letters','syllables','part','first']);
  if(t==='letters') return {k:'mat', s:`<strong>${W}</strong> has ${SG_NUMW[w[0].length]} letters`, why:`The word “${w[0]}” has ${SG_NUMW[w[0].length]} letters; the term stands for the word itself, so its supposition is material.`};
  if(t==='syllables') return {k:'mat', s:`<strong>${W}</strong> has ${SG_NUMW[w[1]]} syllable${w[1]>1?'s':''}`, why:`What has ${SG_NUMW[w[1]]} syllable${w[1]>1?'s':''} is the spoken word, so the term stands for itself.`};
  if(t==='part') return {k:'mat', s:`<strong>${W}</strong> is ${sgA(w[2])}`, why:`It is the word “${w[0]}” that is ${sgA(w[2])}, so the term stands for the word itself.`};
  return {k:'mat', s:`<strong>${W}</strong> begins with the letter “${w[0][0]}”`, why:`Only the word begins with a letter, so the term stands for the word itself.`};
}
function sgSimp(){
  const k = rand(SG_KINDS), S = cap(k.s), G = cap(k.g);
  const t = rand(['spec','gen','specof','many','gmany']);
  if(t==='spec') return {k:'simp', s:`<strong>${S}</strong> is a species`, why:`No single ${k.s} is a species; the term stands for the nature as known, of which “species” is said.`};
  if(t==='specof') return {k:'simp', s:`<strong>${S}</strong> is a species of ${k.g}`, why:`Being a species of ${k.g} belongs to the nature as known, not to any one ${k.s}.`};
  if(t==='gen') return {k:'simp', s:`<strong>${G}</strong> is a genus`, why:`No single ${k.g} is a genus; the term stands for the nature as known.`};
  if(t==='many') return {k:'simp', s:`<strong>${S}</strong> is said of many individuals`, why:`To be said of many belongs to the nature as known; no single ${k.s} is said of anything.`};
  return {k:'simp', s:`<strong>${G}</strong> is said of many species`, why:`Only the nature as known is said of many species; no single ${k.g} is.`};
}
function sgSing(){
  if(Math.random()<0.5){ const n = rand(NAMES);
    return {k:'sing', s:`<strong>${n}</strong> ${rand(SG_ACC)}`, why:'A proper name stands for one individual, which is singular supposition.'}; }
  const k = sgKind();
  return {k:'sing', s:`<strong>This ${k.s}</strong> is ${rand(k.adj)}`, why:'A common term with “this” stands for one individual, so its supposition is singular.'};
}
/* A, E, I, O with the subject or the predicate marked */
function sgAEIO(d){
  const form = rand(['A','E','I','O']), pred = d>=3 && Math.random()<0.5;
  if(form==='A'){
    const k = sgKind();
    if(!pred) return {k:'dist', s:`<strong>Every ${k.s}</strong> is ${sgA(k.g)}`, why:`The subject of a universal affirmative stands for each of its individuals: this ${k.s} is ${sgA(k.g)}, and that ${k.s}, and that other ${k.s}.`, other:{det:`It is not determinate, since the proposition is about every ${k.s}, not one or another.`}};
    return {k:'conf', s:`Every ${k.s} is ${sgAB(k.g)}`, why:`We may say “every ${k.s} is this ${k.g} or that ${k.g},” but not “every ${k.s} is this ${k.g}, or every ${k.s} is that ${k.g},” so the predicate of the affirmative is merely confused.`, other:{det:`It is not determinate, since no one ${k.g} makes it true for every ${k.s}.`, dist:`It is not distributive, since not every ${k.g} is said of each ${k.s}.`}};
  }
  if(form==='E'){
    const k = sgKind(), o = rand(SG_OTHER_G[k.g]);
    if(!pred) return {k:'dist', s:`<strong>No ${k.s}</strong> is ${sgA(o)}`, why:`The subject of a universal negative stands for each of its individuals: this ${k.s} is not ${sgA(o)}, and that one, and that other one.`, other:{det:'It is not determinate, since the denial covers every one of them.'}};
    return {k:'dist', s:`No ${k.s} is ${sgAB(o)}`, why:`The predicate of a negative is taken universally: no ${k.s} is this ${o}, and no ${k.s} is that ${o}.`, other:{conf:'It is not merely confused, since the denial reaches each one of them.'}};
  }
  const pp = sample(SG_PEOPLE, 2);
  if(form==='I'){
    if(!pred) return {k:'det', s:`<strong>Some ${pp[0]}</strong> is ${sgA(pp[1])}`, why:`We may descend by “or”: this ${pp[0]}, or that one, or that other one, is ${sgA(pp[1])}.`, other:{dist:'It is not distributive, since one of them is enough to make it true.'}};
    return {k:'det', s:`Some ${pp[0]} is ${sgAB(pp[1])}`, why:`The predicate of a particular affirmative is determinate: some ${pp[0]} is this ${pp[1]}, or that ${pp[1]}, or that other one.`, other:{conf:`It is not merely confused, since we may descend to “some ${pp[0]} is this ${pp[1]}, or some ${pp[0]} is that one.”`}};
  }
  if(!pred) return {k:'det', s:`<strong>Some ${pp[0]}</strong> is not ${sgA(pp[1])}`, why:`The subject of a particular stands for one or another: this ${pp[0]}, or that one, is not ${sgA(pp[1])}.`, other:{dist:'It is not distributive, since one of them is enough to make it true.'}};
  return {k:'dist', s:`Some ${pp[0]} is not ${sgAB(pp[1])}`, why:`The predicate of a negative is taken universally: that ${pp[0]} is not this ${pp[1]}, and not that one, and not any other.`, other:{det:`It is not determinate, since the ${pp[0]} is excluded from every ${pp[1]}, not from one or another.`}};
}
function sgFig(){ const f = rand(SG_FIG); return {k:'impr', s:f[0], why:f[1]}; }
function sgPersCoarse(){
  const r = Math.random();
  if(r<0.4) return sgSing();
  const k = sgKind();
  if(r<0.7) return {k:'pers', s:`<strong>Every ${k.s}</strong> ${k.gp}`, why:`The term stands for the individual ${plural(k.s)}, each of which ${k.gp.replace(/^is /,'is ').replace(/^has /,'has ')}, so the supposition is personal.`};
  return {k:'pers', s:`<strong>Some ${k.s}</strong> is ${rand(k.adj)}`, why:`The term stands for individual ${plural(k.s)}, so the supposition is personal.`};
}
/* the item for one question at a level, or null to use the curated bank */
function sgItem(d){
  const r = Math.random();
  if(d<=1){ if(r<0.3) return sgMat(); if(r<0.6) return sgSimp(); if(r<0.9) return sgPersCoarse(); return sgFig(); }
  if(r<0.15) return sgMat();
  if(r<0.3) return sgSimp();
  if(r<0.45) return sgSing();
  if(d>=4 && r<0.52) return sgFig();
  return sgAEIO(d);
}
const SUPP_OTHER = {mat:'It is not simple, since the predicate is true of the word, not of the nature.',
  simp:'It is not personal, since no individual has the predicate; only the nature as known does.',
  sing:'It is not determinate, since the term picks out this one individual, not one or another.',
  impr:'It is not material, since the term does not stand for the word; it stands for something else by a figure.'};
function sgDistractors(it, d){
  if(d<=1) return ['mat','simp','pers','impr'].filter(k=>k!==it.k);
  /* a figure of speech often names one individual, so Singular is never offered beside Improper */
  const pool2 = (d===2 ? ['mat','simp','sing','det','dist','impr'] : d===3 ? ['mat','simp','sing','det','dist','conf'] : SUPP_FINE).filter(k=>it.k!=='impr' || k!=='sing');
  const near = {mat:['simp','impr'], simp:['mat','dist'], sing:['det','dist'], det:['dist','conf','sing'],
                dist:['det','conf','coll'], conf:['det','dist'], coll:['dist','conf'], impr:['mat','det']}[it.k];
  return advDistract(it.k, near.filter(k=>pool2.indexOf(k)>=0), pool2);
}
const SUPP_LABEL_PERS = 'Personal, since it stands for individual things';
function genSuppGenQ(d){
  const it = sgItem(d);
  if(d<=1 && ['sing','det','dist','conf','coll'].indexOf(it.k)>=0){ it.k = 'pers'; it.other = null; }
  const wrong = sgDistractors(it, d);
  const label = k => k==='pers' ? SUPP_LABEL_PERS : SUPP_LABEL[k];
  let why = it.why;
  const gl = (it.other && wrong.map(k=>it.other[k]).filter(Boolean)[0]) || SUPP_OTHER[it.k];
  if(gl && d>=2) why += ' ' + gl;
  return mc4Make({prompt:it.s, options:[it.k].concat(wrong).map(label), correct:label(it.k),
    why:why, rules:SUPP_RULES, mcInstr:'What supposition does the marked term have?'});
}
/* empty subjects: the key follows from quality and from whether the predicate belongs by essence */
const SG_EMPTY = [
  ['There are no unicorns.', 'unicorn', 'unicorns'], ['There are no dragons.', 'dragon', 'dragons'], ['There are no phoenixes.', 'phoenix', 'phoenixes'],
  ['There are no centaurs.', 'centaur', 'centaurs'], ['There are no griffins.', 'griffin', 'griffins'], ['Nobody is in the old mill now.', 'person in the old mill', 'people in the old mill'],
  ['The orchard has no trees left.', 'tree in the orchard', 'trees in the orchard'], ['The stable is empty.', 'horse in the stable', 'horses in the stable']
];
const SG_EMPTY_PRED = ['white','asleep','dangerous','hungry','old','swift'];
const SG_NAT = [
  ['No triangle is drawn on this page.', 'triangle', 'has three angles'], ['No circle is drawn on this page.', 'circle', 'has all its radii equal'],
  ['No square is being drawn now.', 'square', 'has four equal sides'], ['No eclipse of the sun is happening now.', 'eclipse of the sun', 'is caused by the moon'],
  ['No rainbow is in the sky now.', 'rainbow', 'is caused by light in drops of water'], ['No even number is written on the board.', 'even number', 'is divisible by two']
];
const SUPP_EXIST_LABEL_EXTRA = {fimag:'True, since what we imagine has a being in the mind'};
function genSuppExistGenQ(){
  let fact, prop, k;
  if(Math.random()<0.3){
    const n = rand(SG_NAT); fact = n[0]; prop = `Every ${n[1]} ${n[2]}`; k = 'tnat';
  } else {
    const e = rand(SG_EMPTY), a = rand(SG_EMPTY_PRED), form = rand(['A','E','I','O']);
    fact = e[0];
    prop = form==='A' ? `Every ${e[1]} is ${a}` : form==='E' ? `No ${e[1]} is ${a}` : form==='I' ? `Some ${e[1]} is ${a}` : `Some ${e[1]} is not ${a}`;
    k = (form==='A'||form==='I') ? 'fempty' : 'tneg';
  }
  const lab = Object.assign({}, SUPP_EXIST_LABEL, SUPP_EXIST_LABEL_EXTRA);
  const others = sample(['fempty','tneg','tnat','fneg','fimag'].filter(x=>x!==k), 3);
  return mc4Make({promptRaw:`${fact} Is “${prop}” true or false?`, options:[k].concat(others).map(x=>lab[x]),
    correct:lab[k], why:SUPP_EXIST_WHY[k], rules:SUPP_RULES, mcInstr:'Is the proposition true or false?'});
}
/* arguments in which a term changes its supposition, against valid arguments whose terms keep theirs */
function sgBadArg(){
  const k = sgKind(), one = k.one, One = cap(one);
  const t = rand(['spec','gen','many','mat']);
  if(t==='spec') return {t:`${cap(k.s)} is a species; ${one} is ${sgA(k.s)}; so ${one} is a species.`, why:`“${cap(k.s)}” stands for the nature as known in the first premise and for individual ${plural(k.s)} in the second.`};
  if(t==='gen') return {t:`${cap(k.g)} is a genus; ${one} is ${sgA(k.g)}; so ${one} is a genus.`, why:`“${cap(k.g)}” stands for the nature as known in the first premise and for individuals in the second.`};
  if(t==='many') return {t:`${cap(k.s)} is said of many individuals; ${one} is ${sgA(k.s)}; so ${one} is said of many individuals.`, why:`“${cap(k.s)}” stands for the nature as known in the first premise and for individuals in the second.`};
  return {t:`“${cap(k.s)}” has ${SG_NUMW[k.s.length]} letters; every ${k.s} is ${sgA(k.g)}; so some ${k.g} has ${SG_NUMW[k.s.length]} letters.`, why:`“${cap(k.s)}” stands for the word in the first premise and for the animal or thing in the second.`};
}
function sgGoodArg(used){
  const k = sgKind(), t = rand(['bar','name','mat','simp'].filter(x=>used.indexOf(x)<0));
  used.push(t);
  if(t==='bar') return `Every ${k.g} ${k.gp}; every ${k.s} is ${sgA(k.g)}; so every ${k.s} ${k.gp}.`;
  if(t==='name') return `Every ${k.s} is ${sgA(k.g)}; ${k.one} is ${sgA(k.s)}; so ${k.one} is ${sgA(k.g)}.`;
  if(t==='mat') return `“${cap(k.s)}” is a noun; every noun is a word; so “${cap(k.s)}” is a word.`;
  return `${cap(k.s)} is a species; every species is said of many; so ${k.s} is said of many.`;
}
function genSuppArgGenQ(){
  const bad = Math.random()<0.7 ? sgBadArg() : advPick('supp-arg', SUPP_ARGS_BAD, x=>x.t);
  const good = [], used = [];
  for(let i=0; i<20 && good.length<3; i++){ const g = (Math.random()<0.6 && used.length<4) ? sgGoodArg(used) : rand(SUPP_ARGS_GOOD); if(good.indexOf(g)<0) good.push(g); }
  return mc4Make({promptRaw:'', options:[bad.t].concat(good), correct:bad.t,
    why:bad.why + ' A valid inference needs each term to stand for the same things throughout.',
    rules:SUPP_RULES, mcInstr:'Which argument fails because a term changes its supposition?'});
}
function genSuppositionQ(d){
  const r = Math.random();
  if(d>=5 && r<0.18) return genSuppArgGenQ();
  if(d>=4 && r<0.36) return Math.random()<0.6 ? genSuppExistGenQ() : genSuppExistQ();
  /* the generated items carry most of each level; the curated bank adds the
     collective, merely confused and improper terms (from Level II, since at
     Level I its options were mixed) */
  if(d<=1 || Math.random()<0.6) return genSuppGenQ(d);
  return genSuppIdentifyQ(d);
}

/* ---------------- XXIII. COMPOUND AND EXPONIBLE PROPOSITIONS (Maritain, pp. 99–110, 135) ---------------- */
const COMP_RULES = 'A compound proposition joins propositions by a word other than the verb; an “or” that joins two terms in one predicate, as in “Every animal is either rational or irrational,” leaves the proposition simple. The copulative (“and”) is true only when every part is true; the disjunctive (“or”) when at least one part is true, and the strict disjunctive (“but not both”) when exactly one part is true; the conjunctive (“not both”) when the parts are not both true; the conditional (“if”) when the second part follows from the first; the causal (“because”) when both parts are true and the one causes the other. The contradictory of a copulative is a disjunctive of the contradictories of its parts, and the contradictory of a disjunctive in the broad sense is a copulative of them; the contradictory of a conditional denies the sequence. Exponibles look simple: the exclusive (“only”) resolves into two propositions, the exceptive (“except”) into three, and the reduplicative (“as”) names the reason for the predicate.';
const COMP_KIND = {cop:'Copulative', disj:'Disjunctive', conj:'Conjunctive', cond:'Conditional', caus:'Causal',
  excl:'Exclusive', exc:'Exceptive', redup:'Reduplicative', simp:'Simple (categorical)'};
const COMP_TRUE = {
  cop:  'When each of its parts is true',
  disj: 'When at least one of its parts is true',
  conj: 'When its two parts are not both true',
  cond: 'When the second part follows from the first',
  caus: 'When both parts are true and the one causes the other',
  excl: 'When the subject has it and nothing else does',
  exc:  'When the others have it and the excepted one lacks it'
};
const COMP_RESOLVE = {
  excl:  'That the subject has it, and that nothing else does',
  exc:   'That the rest have it, that the one excepted belongs to the same group, and that it lacks it',
  redup: 'That the subject has the feature, and that the feature is the reason',
  simp:  'Into nothing further: it is a simple categorical proposition'
};
const COMP_ITEMS = [
  {tier:1, k:'cop',  s:'The sun had set and the lamps were lit', p:'the sun had set', q:'the lamps were lit', np:'the sun had not set', nq:'the lamps were not lit'},
  {tier:1, k:'cop',  s:'Rome is in Italy and Madrid is in Spain', p:'Rome is in Italy', q:'Madrid is in Spain', np:'Rome is not in Italy', nq:'Madrid is not in Spain'},
  {tier:2, k:'cop',  s:'The garden is weeded and the hedge is trimmed', p:'the garden is weeded', q:'the hedge is trimmed', np:'the garden is not weeded', nq:'the hedge is not trimmed'},
  {tier:2, k:'cop',  s:'The soldier was brave and the general was prudent', p:'the soldier was brave', q:'the general was prudent', np:'the soldier was not brave', nq:'the general was not prudent'},
  {tier:3, k:'cop',  s:'Peter and Andrew were fishermen', why:'Each was a fisherman, so the joined subject hides a copulative: Peter was a fisherman and Andrew was a fisherman.'},
  {tier:3, k:'cop',  s:'Socrates was wise and Alcibiades was rash', p:'Socrates was wise', q:'Alcibiades was rash', np:'Socrates was not wise', nq:'Alcibiades was not rash'},
  {tier:2, k:'simp', s:'Peter and Paul are friends', why:'Being friends is said of the two together, so the proposition has one joined subject and is simple.'},
  {tier:3, k:'simp', s:'Oil and water do not mix', why:'Not mixing is said of the two together; it cannot be divided into a statement about each.'},
  {tier:3, k:'simp', s:'The water and the wine were mixed', why:'Being mixed is said of the two together as one subject, so the proposition is simple.'},
  {tier:1, k:'disj', strict:true, s:'Either the number is odd or it is even', why:'The parts cannot be true together or false together, so this is a strict disjunctive.'},
  {tier:1, k:'disj', s:'Either the letter was lost or it was never sent', p:'the letter was lost', q:'it was never sent', np:'the letter was not lost', nq:'it was sent'},
  {tier:2, k:'disj', s:'Either we leave at dawn or we miss the tide', p:'we leave at dawn', q:'we miss the tide', np:'we do not leave at dawn', nq:'we do not miss the tide'},
  {tier:2, k:'disj', strict:true, s:'Either the prisoner is guilty or the prisoner is innocent', why:'The parts exclude each other and exhaust the case, so the disjunction is strict.'},
  {tier:2, k:'disj', s:'Either the key is in the drawer or it is in the car', p:'the key is in the drawer', q:'it is in the car', np:'the key is not in the drawer', nq:'it is not in the car'},
  {tier:3, k:'simp', s:'Every animal is either rational or irrational', why:'The “or” joins two terms in one predicate, not two propositions, so the proposition is categorical with a disjunct predicate. “Either every animal is rational or every animal is irrational” would be disjunctive, and false.'},
  {tier:1, k:'conj', s:'No one can be both the judge and the accused in one case', why:'It denies that two propositions are true together, without denying that both may be false.'},
  {tier:2, k:'conj', s:'No one can be both asleep and awake', why:'It denies that the two are true together; it is a conjunctive proposition.'},
  {tier:2, k:'conj', s:'The road cannot be both open and closed', why:'It denies that both parts are true together.'},
  {tier:3, k:'conj', s:'No man can be in Rome and in Athens at once', why:'It denies that the two are true together; he may be in neither.'},
  {tier:1, k:'cond', s:'If the river rises, the bridge will close', p:'the river rises', q:'the bridge will close', nq:'the bridge will not close'},
  {tier:1, k:'cond', s:'If a number is divisible by four, it is even', p:'a number is divisible by four', q:'it is even', nq:'it is not even'},
  {tier:2, k:'cond', s:'If the barometer falls, a storm is coming', p:'the barometer falls', q:'a storm is coming', nq:'no storm is coming'},
  {tier:2, k:'cond', s:'If he is a priest, he is ordained', p:'he is a priest', q:'he is ordained', nq:'he is not ordained'},
  {tier:3, k:'cond', s:'If the wall is white, it reflects light', p:'the wall is white', q:'it reflects light', nq:'it does not reflect light'},
  {tier:3, k:'cond', s:'If the patient has a fever, he has an infection', p:'the patient has a fever', q:'he has an infection', nq:'he has no infection'},
  {tier:2, k:'caus', s:'The ice melted because the sun was hot', why:'It asserts that the ice melted, that the sun was hot, and that the heat caused the melting.'},
  {tier:2, k:'caus', s:'The harvest failed because the rain did not come', why:'It asserts both parts and the causal link between them.'},
  {tier:3, k:'caus', s:'The bell rang because the wind moved it', why:'A causal proposition asserts both parts and that the one causes the other.'},
  {tier:3, k:'caus', s:'The pupils fell silent because the master entered', why:'It asserts both facts and the causal link.'},
  {tier:3, k:'excl', s:'Only the bishop may ordain', why:'“Only” makes it two propositions: the bishop may ordain, and no one else may.'},
  {tier:3, k:'excl', s:'Only the first-born inherits the land', why:'The first-born inherits, and no one else does.'},
  {tier:4, k:'excl', s:'Among the animals, man alone is rational', why:'Man is rational, and no other animal is.'},
  {tier:4, k:'excl', s:'Only gold was found in the chest', why:'Gold was found in the chest, and nothing else was.'},
  {tier:4, k:'excl', s:'Only Peter answered the question', why:'Peter answered, and no one else did.'},
  {tier:3, k:'exc',  s:'Every student except John passed', why:'Every student other than John passed, John is a student, and John did not pass.'},
  {tier:3, k:'exc',  s:'All the guests except the doctor left early', why:'The other guests left early, the doctor was a guest, and the doctor did not leave early.'},
  {tier:4, k:'exc',  s:'Every month except February has at least thirty days', why:'The other months have thirty days or more, February is a month, and it has fewer.'},
  {tier:4, k:'exc',  s:'Every door except the front door was locked', why:'The other doors were locked, the front door is a door, and it was not locked.'},
  {tier:5, k:'exc',  s:'All the windows except one were broken', why:'The other windows were broken, the one excepted is a window, and it was not broken.'},
  {tier:3, k:'cop',  s:'Peter and John went up to the temple', why:'Each went up, so the joined subject hides a copulative: Peter went up to the temple and John went up to the temple.'},
  {tier:3, k:'cop',  s:'Plato and Aristotle were Greeks', why:'Each was a Greek, so the proposition divides into two: Plato was a Greek and Aristotle was a Greek.'},
  {tier:3, k:'cop',  s:'The sun and the moon rise in the east', why:'Each rises in the east, so the joined subject hides a copulative.'},
  {tier:4, k:'cop',  s:'Cicero and Caesar were Romans', why:'Each was a Roman, so the proposition divides into two and is copulative.'},
  {tier:4, k:'cop',  s:'Salt and pepper stood on the table', why:'Each stood on the table, so the proposition divides into two and is copulative.'},
  {tier:3, k:'simp', s:'Two and three make five', why:'Making five is said of two and three together; neither makes five alone, so the proposition is simple.'},
  {tier:3, k:'simp', s:'Rome and Carthage were at war', why:'Being at war is said of the two together, so the proposition has one joined subject and is simple.'},
  {tier:4, k:'simp', s:'The bricks and the mortar make a wall', why:'Making a wall is said of the two together; neither makes a wall alone.'},
  {tier:4, k:'simp', s:'James and his brother are alike', why:'Being alike is a relation said of the two together, so the proposition is simple.'},
  {tier:5, k:'simp', s:'Athens and Sparta fought a long war', why:'Fighting a war with each other is said of the two together, so the proposition is simple.'},
  {tier:4, k:'simp', s:'Every number is either even or odd', why:'The “or” joins two terms in one predicate, not two propositions, so the proposition is categorical with a disjunct predicate.'},
  {tier:4, k:'redup', s:'The judge, as judge, must be impartial', why:'“As judge” names the office that is the reason for the duty.'},
  {tier:4, k:'redup', s:'Fire, as hot, warms what is near it', why:'“As hot” names the feature by reason of which fire warms.'},
  {tier:5, k:'redup', s:'The teacher, as teacher, seeks the learning of the student', why:'“As teacher” names the reason for the aim.'},
  {tier:5, k:'redup', s:'Man, as animal, is mortal', why:'“As animal” names the feature by reason of which man is mortal.'},
  {tier:5, k:'redup', s:'The soldier, as soldier, obeys his officer', why:'“As soldier” names the reason for the obedience.'}
];
const COMP_KIND_WHY = {
  cop:'The parts are joined by “and,” and each is asserted.', disj:'The parts are joined by “or,” and at least one is asserted to be true.',
  conj:'It denies that two propositions are true together.', cond:'The parts are joined by “if,” and only the sequence is asserted.',
  caus:'It asserts both parts and that the one causes the other.', excl:'“Only” or “alone” makes it two propositions.',
  exc:'“Except” makes it three propositions.', redup:'“As” names the feature that is the reason for the predicate.',
  simp:'The predicate is said of the subject taken as one.'};
const capFirst = s=> s.charAt(0).toUpperCase()+s.slice(1);
function compKindsFor(d){
  return d<=1 ? ['cop','disj','conj','cond'] : d===2 ? ['cop','disj','conj','cond','caus','simp']
       : ['cop','disj','conj','cond','caus','simp','excl','exc','redup'];
}
function genCompClassifyQ(d){
  const kinds = compKindsFor(d);
  const tiers = d<=1 ? [1] : d===2 ? [1,2] : d===3 ? [1,2,3] : d===4 ? [2,3,4] : [3,4,5];
  const pool = COMP_ITEMS.filter(x=>kinds.indexOf(x.k)>=0 && tiers.indexOf(x.tier)>=0);
  const it = advPick('comp-k', pool, x=>x.s);
  const near = {cop:['simp','disj','caus'], simp:['cop','disj','conj'], disj:['conj','cop'], conj:['disj','cop'],
    cond:['caus','disj'], caus:['cond','cop'], excl:['exc','redup'], exc:['excl','cop'], redup:['excl','caus']}[it.k];
  const opts = [it.k].concat(advDistract(it.k, near.filter(k=>kinds.indexOf(k)>=0), kinds));
  return mc4Make({prompt:it.s, options:opts.map(k=>COMP_KIND[k]), correct:COMP_KIND[it.k],
    why:(it.why || COMP_KIND_WHY[it.k]), rules:COMP_RULES, mcInstr:'What kind of proposition is this?'});
}
function genCompTruthQ(d){
  const pool = COMP_ITEMS.filter(x=>COMP_TRUE[x.k] && !x.strict && x.tier<=Math.max(3,d) && (d>=4 || ['excl','exc'].indexOf(x.k)<0));
  const it = advPick('comp-t', pool, x=>x.s);
  const keys = Object.keys(COMP_TRUE);
  const near = {cop:['disj','caus'], disj:['cop','conj'], conj:['disj','cop'], cond:['caus','cop'], caus:['cond','cop'], excl:['exc','cop'], exc:['excl','cop']}[it.k];
  const opts = [it.k].concat(advDistract(it.k, near, keys));
  return mc4Make({prompt:it.s, options:opts.map(k=>COMP_TRUE[k]), correct:COMP_TRUE[it.k],
    why:`It is ${COMP_KIND[it.k].toLowerCase()}. ${COMP_KIND_WHY[it.k]}`, rules:COMP_RULES, mcInstr:'On exactly what condition is this proposition true?'});
}
function genCompContraQ(){
  const pool = COMP_ITEMS.filter(x=>x.p && ['cop','disj','cond'].indexOf(x.k)>=0);
  const it = advPick('comp-c', pool, x=>x.s);
  let right, wrong, why;
  if(it.k==='cop'){
    right = `${capFirst(it.np)}, or ${it.nq}`;
    wrong = [`${capFirst(it.np)}, and ${it.nq}`, `${capFirst(it.p)}, or ${it.q}`, `If ${it.p}, ${it.nq}`];
    why = 'The contradictory of a copulative is a disjunctive of the contradictories of its parts, since the copulative is false if either part is false.';
  } else if(it.k==='disj'){
    right = `${capFirst(it.np)}, and ${it.nq}`;
    wrong = [`${capFirst(it.np)}, or ${it.nq}`, `${capFirst(it.p)}, and ${it.q}`, `If ${it.p}, ${it.nq}`];
    why = 'A disjunctive in the broad sense is false only when both parts are false, so its contradictory is a copulative of the contradictories.';
  } else {
    right = `It is not the case that if ${it.p}, ${it.q}`;
    wrong = [`If ${it.p}, ${it.nq}`, `If ${it.q}, ${it.p}`, `${capFirst(it.p)}, and ${it.q}`];
    why = 'The contradictory of a conditional denies the sequence, not its parts; “if it is so, then not” is a contrary claim, not the contradictory.';
  }
  return mc4Make({prompt:it.s, options:[right].concat(wrong), correct:right, why, rules:COMP_RULES,
    mcInstr:'Which is its contradictory?'});
}
function genCompResolveQ(d){
  const pool = COMP_ITEMS.filter(x=>COMP_RESOLVE[x.k] && (x.k!=='redup' || d>=5) && x.tier>=3);
  const it = advPick('comp-r', pool, x=>x.s);
  const opts = [it.k].concat(Object.keys(COMP_RESOLVE).filter(k=>k!==it.k));
  return mc4Make({prompt:it.s, options:opts.map(k=>COMP_RESOLVE[k]), correct:COMP_RESOLVE[it.k],
    why:(it.why || COMP_KIND_WHY[it.k]), rules:COMP_RULES, mcInstr:'Into what does this proposition resolve?'});
}
/* Generated compound propositions (Dec 2026). Two plain facts, each with its
   contradictory and its truth, are joined by rule; the truth of the whole and its
   contradictory are computed from the parts (Maritain, Formal Logic, pp. 99 to 110). */
const CG_FACTS = [
  ['Rome is in Italy','Rome is not in Italy',true], ['Paris is in France','Paris is not in France',true],
  ['the sun rises in the east','the sun does not rise in the east',true], ['a triangle has three sides','a triangle does not have three sides',true],
  ['seven is a prime number','seven is not a prime number',true], ['whales breathe air','whales do not breathe air',true],
  ['some bees make honey','no bee makes honey',true], ['Euclid wrote the Elements','Euclid did not write the Elements',true],
  ['Virgil wrote the Aeneid','Virgil did not write the Aeneid',true], ['ten is an even number','ten is not an even number',true],
  ['the moon shines by reflected light','the moon does not shine by reflected light',true], ['oaks grow from acorns','oaks do not grow from acorns',true],
  ['ice floats on water','ice does not float on water',true], ['a square has four sides','a square does not have four sides',true],
  ['Madrid is in Italy','Madrid is not in Italy',false], ['nine is a prime number','nine is not a prime number',false],
  ['the sun rises in the west','the sun does not rise in the west',false], ['a square has five sides','a square does not have five sides',false],
  ['snow is black','snow is not black',false], ['spiders have six legs','spiders do not have six legs',false],
  ['Cicero wrote the Iliad','Cicero did not write the Iliad',false], ['lead floats on water','lead does not float on water',false],
  ['eleven is an even number','eleven is not an even number',false], ['the Thames flows through Rome','the Thames does not flow through Rome',false],
  ['horses have wings','horses do not have wings',false], ['a circle has corners','a circle does not have corners',false]
];
const CG_COND = [
  ['a figure is a square','it has four sides','it does not have four sides'], ['a number is divisible by six','it is divisible by three','it is not divisible by three'],
  ['the moon is full','it is opposite the sun','it is not opposite the sun'], ['water is heated enough','it boils','it does not boil'],
  ['a man is a father','he has a child','he has no child'], ['a metal is heated','it expands','it does not expand'],
  ['a number is even','it is divisible by two','it is not divisible by two'], ['a triangle is equilateral','its angles are equal','its angles are not all equal'],
  ['the wind is from the north','the air turns cold','the air does not turn cold'], ['a man is a priest','he is baptized','he is not baptized'],
  ['the lamp is lit','the room is not dark','the room is dark'], ['the sun has set','the day is over','the day is not over']
];
const CG_TV = {
  tEach:'True, since each of its parts is true', tOne:'True, since at least one part is true', tExactly:'True, since exactly one part is true',
  tNotBoth:'True, since the parts are not both true', fOne:'False, since one of its parts is false', fBoth:'False, since both of its parts are false',
  fBothTrue:'False, since both of its parts are true'
};
/* kind and the truth of the parts give the key and three options that are each wrong in fact or in rule */
const CG_TRUTH = {
  'cop:TT':['tEach','fOne','fBoth','fBothTrue'], 'cop:TF':['fOne','tOne','tExactly','fBoth'],
  'disj:TF':['tOne','fOne','tEach','fBoth'], 'disj:TT':['tOne','fBothTrue','fOne','fBoth'], 'disj:FF':['fBoth','tOne','tNotBoth','tEach'],
  'strict:TT':['fBothTrue','tOne','tEach','fBoth'], 'strict:TF':['tExactly','fOne','fBoth','tEach'],
  'conj:TT':['fBothTrue','tNotBoth','tOne','fBoth'], 'conj:TF':['tNotBoth','fOne','fBoth','tEach'], 'conj:FF':['tNotBoth','fBoth','tEach','fBothTrue']
};
const CG_TRUTH_WHY = {
  cop:'A copulative is true only when each of its parts is true.', disj:'A disjunctive in the broad sense is true when at least one part is true, and false only when both are false.',
  strict:'A strict disjunctive (“but not both”) is true when exactly one part is true.', conj:'A conjunctive denies only that the parts are true together, so it is true unless both are true.'
};
function cgPair(){
  const a = sample(CG_FACTS, 2);
  return a;
}
function cgSentence(k, a, b){
  if(k==='cop') return `${cap(a[0])}, and ${b[0]}`;
  if(k==='disj') return `Either ${a[0]}, or ${b[0]}`;
  if(k==='strict') return `Either ${a[0]} or ${b[0]}, but not both`;
  return `It is not true both that ${a[0]} and that ${b[0]}`;
}
function genCompTruthGenQ(d){
  const kinds = d<=1 ? ['cop'] : ['cop','disj','strict','conj'];
  for(let t=0; t<40; t++){
    const k = rand(kinds), pr = cgPair(), a = pr[0], b = pr[1];
    const tv = (a[2]&&b[2]) ? 'TT' : (!a[2]&&!b[2]) ? 'FF' : 'TF';
    const row = CG_TRUTH[k+':'+tv];
    if(!row) continue;
    const parts = `“${cap(a[0])}” is ${a[2]?'true':'false'}, and “${cap(b[0])}” is ${b[2]?'true':'false'}.`;
    return mc4Make({promptRaw:`“${cgSentence(k,a,b)}.” Is this proposition true or false?`, options:row.map(x=>CG_TV[x]), correct:CG_TV[row[0]],
      why:`${parts} ${CG_TRUTH_WHY[k]}`, rules:COMP_RULES, mcInstr:'Is this proposition true or false?'});
  }
  return genCompTruthQ(d);
}
function genCompKindGenQ(d){
  const k = rand(['cop','disj','conj','cond']);
  let s;
  if(k==='cond'){ const c = rand(CG_COND); s = `If ${c[0]}, ${c[1]}`; }
  else { const pr = cgPair(); s = cgSentence(k==='conj' ? 'conj' : k, pr[0], pr[1]); }
  const kinds = compKindsFor(d);
  const near = {cop:['simp','disj','caus'], disj:['conj','cop'], conj:['disj','cop'], cond:['caus','disj']}[k];
  const opts = [k].concat(advDistract(k, near.filter(x=>kinds.indexOf(x)>=0), kinds));
  return mc4Make({prompt:s, options:opts.map(x=>COMP_KIND[x]), correct:COMP_KIND[k],
    why:COMP_KIND_WHY[k], rules:COMP_RULES, mcInstr:'What kind of proposition is this?'});
}
function genCompContraGenQ(){
  const k = rand(['cop','disj','cond']);
  let s, right, wrong, why;
  if(k==='cond'){
    const c = rand(CG_COND);
    s = `If ${c[0]}, ${c[1]}`;
    right = `It is not the case that if ${c[0]}, ${c[1]}`;
    wrong = [`If ${c[0]}, ${c[2]}`, `It is not the case that if ${c[0]}, ${c[2]}`, Math.random()<0.5 ? `It is not the case that ${c[0]}` : `${cap(c[0])}, and ${c[1]}`];
    why = `The contradictory of a conditional denies the sequence, not its parts. “If ${c[0]}, ${c[2]}” asserts a sequence of its own, and the two conditionals can be false together, so it is not the contradictory.`;
  } else {
    const pr = cgPair(), a = pr[0], b = pr[1];
    s = cgSentence(k, a, b);
    const deny1 = `It is not the case that ${a[0]}`;
    if(k==='cop'){
      right = `${cap(a[1])}, or ${b[1]}`;
      wrong = [`${cap(a[1])}, and ${b[1]}`, `Either ${a[0]}, or ${b[0]}`, Math.random()<0.5 ? deny1 : `If ${a[0]}, ${b[1]}`];
      why = 'The copulative is false if either part is false, so its contradictory is a disjunctive of the contradictories of its parts. Denying both parts says more than the contradictory needs, and so it is a contrary.';
    } else {
      right = `${cap(a[1])}, and ${b[1]}`;
      wrong = [`${cap(a[1])}, or ${b[1]}`, Math.random()<0.5 ? `${cap(a[0])}, and ${b[0]}` : `${cap(a[1])}, and ${b[0]}`, Math.random()<0.5 ? deny1 : `If ${a[1]}, ${b[1]}`];
      why = 'A disjunctive in the broad sense is false only when both parts are false, so its contradictory is a copulative of the contradictories of its parts.';
    }
  }
  return mc4Make({prompt:s, options:[right].concat(wrong), correct:right, why, rules:COMP_RULES, mcInstr:'Which is its contradictory?'});
}
/* exponibles judged against a yard of animals whose features everyone knows */
const CG_YARD = {
  dog:['barks','has fur','has four legs'], cat:['purrs','has fur','has four legs'], horse:['neighs','has a mane','has four legs'],
  cow:['chews the cud','has horns','has four legs'], goose:['has feathers','has webbed feet','lays eggs','has two legs'],
  duck:['has feathers','has webbed feet','lays eggs','has two legs'], hen:['has feathers','lays eggs','has two legs']
};
const CG_YARD_PRED = ['barks','has fur','has four legs','purrs','neighs','has a mane','chews the cud','has horns','has feathers','has webbed feet','lays eggs','has two legs'];
const CG_EXCL = {ok:'True, since it has the feature and nothing else in the yard does', other:'False, since something else in the yard has it too',
  lacks:'False, since it does not have the feature', loose:'True, since it has the feature, whatever the others have'};
const CG_EXC = {ok:'True, since the others have it, and the one excepted is in the yard and lacks it', other:'False, since one of the others lacks it',
  has:'False, since the one excepted has it too', absent:'False, since the one excepted is not in the yard'};
const cgList = xs => xs.slice(0,-1).map(x=>'a '+x).join(', ') + ', and a ' + xs[xs.length-1];
function genCompExponGenQ(){
  const names = Object.keys(CG_YARD);
  for(let t=0; t<200; t++){
    const yard = sample(names, 4), intro = `In the yard are ${cgList(yard)}.`;
    const has = (x,p) => CG_YARD[x].indexOf(p)>=0;
    if(Math.random()<0.5){
      const x = rand(yard), p = rand(CG_YARD_PRED);
      const xh = has(x,p), others = yard.filter(y=>y!==x && has(y,p)).length;
      const key = xh && !others ? 'ok' : xh && others ? 'other' : !xh && !others ? 'lacks' : null;
      if(!key) continue;
      if(key==='lacks' && Math.random()<0.5) continue;
      const why = `“Only the ${x} ${p}” resolves into two propositions: the ${x} ${p}, and nothing else in the yard does. ` +
        (key==='ok' ? 'Both are true.' : key==='other' ? 'The second is false.' : 'The first is false.');
      return mc4Make({promptRaw:`${intro} Is “Only the ${x} ${p}” true or false?`, options:['ok','other','lacks','loose'].map(k=>CG_EXCL[k]),
        correct:CG_EXCL[key], why, rules:COMP_RULES, mcInstr:'Is this exclusive proposition true or false?'});
    }
    const p = rand(CG_YARD_PRED);
    const absent = Math.random()<0.2;
    const x = absent ? rand(names.filter(n=>yard.indexOf(n)<0)) : rand(yard);
    const rest = yard.filter(y=>y!==x), allRest = rest.every(y=>has(y,p)), xh = has(x,p);
    let key;
    if(absent){ if(!allRest || xh) continue; key = 'absent'; }
    else if(allRest && !xh) key = 'ok';
    else if(allRest && xh) key = 'has';
    else if(!xh && rest.filter(y=>!has(y,p)).length===1) key = 'other';
    else continue;
    const why = `“Every animal in the yard except the ${x} ${p}” resolves into three propositions: the others ${p.replace(/^has /,'have ').replace(/^(\w+)s\b/,'$1')}, the ${x} is in the yard, and the ${x} does not. ` +
      ({ok:'All three are true.', other:'The first is false.', has:'The third is false.', absent:'The second is false.'})[key];
    return mc4Make({promptRaw:`${intro} Is “Every animal in the yard except the ${x} ${p}” true or false?`, options:['ok','other','has','absent'].map(k=>CG_EXC[k]),
      correct:CG_EXC[key], why, rules:COMP_RULES, mcInstr:'Is this exceptive proposition true or false?'});
  }
  return genCompResolveQ(5);
}
function genCompResolveGenQ(){
  const names = Object.keys(CG_YARD), x = rand(names), p = rand(CG_YARD[x]);
  const k = rand(['excl','exc','simp']);
  const s = k==='excl' ? `Only the ${x} ${p}` : k==='exc' ? `Every animal in the yard except the ${x} ${p}` : `The ${x} ${p}`;
  const opts = ['excl','exc','simp','redup'];
  return mc4Make({prompt:s, options:opts.map(k2=>COMP_RESOLVE[k2]), correct:COMP_RESOLVE[k],
    why:COMP_KIND_WHY[k], rules:COMP_RULES, mcInstr:'Into what does this proposition resolve?'});
}
function genCompoundPropQ(d){
  const r = Math.random();
  /* Level I: kinds of the open compounds and the truth of a copulative; II adds the truth
     of disjunctives and conjunctives; III the rule for each kind, the hidden copulatives,
     and contradictories; IV and V the exponibles judged against a yard of animals. */
  if(d<=1) return r<0.3 ? genCompKindGenQ(d) : r<0.5 ? genCompClassifyQ(d) : genCompTruthGenQ(d);
  if(d===2) return r<0.2 ? genCompKindGenQ(d) : r<0.45 ? genCompClassifyQ(d) : genCompTruthGenQ(d);
  if(d===3) return r<0.3 ? genCompClassifyQ(d) : r<0.45 ? genCompTruthQ(d) : r<0.7 ? genCompTruthGenQ(d) : genCompContraGenQ();
  if(r<0.22) return genCompClassifyQ(d);
  if(r<0.34) return genCompTruthGenQ(d);
  if(r<0.48) return Math.random()<0.75 ? genCompContraGenQ() : genCompContraQ();
  if(r<0.8) return genCompExponGenQ();
  return Math.random()<0.6 ? genCompResolveGenQ() : genCompResolveQ(d);
}

/* ---------------- XXIV. FIGURES, MOODS, AND REDUCTION (Maritain, pp. 185–205) ---------------- */
const RED_RULES = 'The figure is fixed by the place of the middle term: subject of the major and predicate of the minor in the first figure; predicate of both in the second; subject of both in the third; predicate of the major and subject of the minor in the fourth figure of the later account, which the Aristotelian and Thomist tradition does not count as a distinct figure but treats as the indirect first figure, that is, the first figure concluding indirectly by the transposition of the premises. The mood names the propositions by A, E, I, O. An imperfect mood is reduced to the first-figure mood that begins with the same letter: B to Barbara, C to Celarent, D to Darii, F to Ferio. In the name, s means convert the preceding proposition simply, p convert it by limitation, m transpose the premises, and c reduce to the impossible.';
const FIG_ORD = {1:'first', 2:'second', 3:'third', 4:'fourth'};
const PERFECT_OF = {Barbara:'AAA', Celarent:'EAE', Darii:'AII', Ferio:'EIO'};
const RED_TABLE = {
  '2EAE':{to:'Celarent', op:'smaj'}, '2AEE':{to:'Celarent', op:'mscs'}, '2EIO':{to:'Ferio', op:'smaj'}, '2AOO':{to:'Barbara', op:'cmin'},
  '3AAI':{to:'Darii', op:'pmin'}, '3IAI':{to:'Darii', op:'smajmsc'}, '3AII':{to:'Darii', op:'smin'}, '3EAO':{to:'Ferio', op:'pmin'},
  '3OAO':{to:'Barbara', op:'cmaj'}, '3EIO':{to:'Ferio', op:'smin'},
  '4AAI':{to:'Barbara', op:'mpc'}, '4AEE':{to:'Celarent', op:'msc'}, '4IAI':{to:'Darii', op:'msc'}, '4EAO':{to:'Ferio', op:'smajpmin'}, '4EIO':{to:'Ferio', op:'smajsmin'}
};
const RED_OP = {
  smaj:'Convert the major premise simply', smin:'Convert the minor premise simply', pmin:'Convert the minor premise by limitation',
  mscs:'Convert the minor premise simply, transpose the premises, then convert the conclusion simply', smajmsc:'Convert the major simply, transpose, and convert the conclusion simply',
  cmin:'Reduce it to the impossible, replacing the minor premise', cmaj:'Reduce it to the impossible, replacing the major premise',
  mpc:'Transpose the premises and convert the conclusion by limitation', msc:'Transpose the premises and convert the conclusion simply',
  smajpmin:'Convert the major simply and the minor by limitation', smajsmin:'Convert both premises simply'
};
function moodLabel(fig, mood){ return `${mood} in the ${FIG_ORD[fig]} figure (${VALID[fig][mood]})`; }
function syllHtml(fig, mood, mode){
  const roles = makeTerms(mode||'letters', null);
  const p1 = propText(mood[0], ...premiseTerms(fig, 0, roles));
  const p2 = propText(mood[1], ...premiseTerms(fig, 1, roles));
  const c = propText(mood[2], roles.S, roles.P);
  return `<div class="syllogism">${p1}.<br>${p2}.<br><div class="concl"><span class="therefore">∴</span>${c}.</div></div>`;
}
function moodPool(figs, weakened){
  const out = [];
  figs.forEach(f=>Object.keys(VALID[f]).forEach(m=>{ if(weakened || !SUBALTERN.has(f+m)) out.push({fig:f, mood:m}); }));
  return out;
}
function genFigureNameQ(d){
  const it = advPick('red-fig', moodPool(d<=1 ? [1,2,3] : [1,2,3,4], false), x=>x.fig+x.mood);
  const labs = [1,2,3,4].map(f=> f===4 ? 'The fourth figure (in the later account)' : `The ${FIG_ORD[f]} figure`);
  return mc4Make({promptRaw:syllHtml(it.fig, it.mood, Math.random()<0.5?'words':'letters'), options:labs, correct:labs[it.fig-1],
    why:`The middle term is ${{1:'the subject of the major premise and the predicate of the minor',2:'the predicate of both premises',3:'the subject of both premises',4:'the predicate of the major premise and the subject of the minor'}[it.fig]}.`,
    rules:RED_RULES, mcInstr:'Name the figure.'});
}
function genMoodNameQ(d){
  const figs = d<=2 ? [1,2] : d===3 ? [1,2,3] : [1,2,3,4];
  const it = advPick('red-mood', moodPool(figs, d>=5), x=>x.fig+x.mood);
  const right = moodLabel(it.fig, it.mood);
  const others = moodPool(figs, d>=5).filter(x=>!(x.fig===it.fig && x.mood===it.mood));
  const near = others.filter(x=>x.fig===it.fig || x.mood===it.mood);
  const pick = sample(near, Math.min(3, near.length));
  while(pick.length<3){ const x = rand(others); if(pick.indexOf(x)<0) pick.push(x); }
  return mc4Make({promptRaw:syllHtml(it.fig, it.mood, d<=3 && Math.random()<0.5?'words':'letters'), options:[right].concat(pick.map(x=>moodLabel(x.fig, x.mood))), correct:right,
    why:`The premises and conclusion are ${it.mood.split('').join(', ')}, and the middle term stands as in the ${FIG_ORD[it.fig]} figure.`,
    rules:RED_RULES, mcInstr:'Name the mood and figure.'});
}
function genReduceToQ(d){
  const keys = Object.keys(RED_TABLE).filter(k=> d>=4 || (k[0]!=='4' && RED_TABLE[k].op[0]!=='c'));
  const k = advPick('red-to', keys, x=>x);
  const fig = +k[0], mood = k.slice(1), r = RED_TABLE[k];
  const opts = Object.keys(PERFECT_OF).map(n=>moodLabel(1, PERFECT_OF[n]));
  return mc4Make({promptRaw:syllHtml(fig, mood), options:opts, correct:moodLabel(1, PERFECT_OF[r.to]),
    why:`Its name, ${VALID[fig][mood]}, begins with ${r.to[0]}, so it goes to ${r.to}.`,
    rules:RED_RULES, mcInstr:'To which mood of the first figure is it reduced?'});
}
function genReduceOpQ(d){
  const keys = Object.keys(RED_TABLE).filter(k=> d>=5 || RED_TABLE[k].op[0]!=='c');
  const k = advPick('red-op', keys, x=>x);
  const fig = +k[0], mood = k.slice(1), r = RED_TABLE[k];
  /* any mood can be reduced to the impossible, but only Baroco and Bocardo are named for it; one such option
     may stand among the wrong ones for any mood, so that its presence gives nothing away */
  let wrong = sample(Object.keys(RED_OP).filter(o=>o!==r.op && o[0]!=='c'), 3);
  if(r.op[0]!=='c' && Math.random()<0.35) wrong[2] = rand(['cmin','cmaj']);
  if(r.op[0]==='c') wrong[2] = r.op==='cmin' ? 'cmaj' : 'cmin';
  return mc4Make({promptRaw:syllHtml(fig, mood), options:[RED_OP[r.op]].concat(wrong.map(o=>RED_OP[o])), correct:RED_OP[r.op],
    why:`The letters of ${VALID[fig][mood]} call for this, and the result is a syllogism in ${r.to}.` + (r.op[0]==='c' ? '' : ' Any mood can be reduced to the impossible, but the name directs it only for Baroco and Bocardo.'),
    rules:RED_RULES, mcInstr:'How does the name of this mood direct that it be reduced to the first figure?'});
}
function genMoodReductionQ(d){
  const r = Math.random();
  if(d<=1) return genFigureNameQ(d);
  if(d===2) return r<0.5 ? genFigureNameQ(d) : genMoodNameQ(d);
  if(d===3) return r<0.25 ? genFigureNameQ(d) : r<0.6 ? genMoodNameQ(d) : genReduceToQ(d);
  if(d===4) return r<0.3 ? genMoodNameQ(d) : r<0.6 ? genReduceToQ(d) : genReduceOpQ(d);
  return r<0.3 ? genMoodNameQ(d) : r<0.5 ? genReduceToQ(d) : genReduceOpQ(d);
}

/* ---------------- XXV. COMPOUND ARGUMENTS (Maritain, pp. 247–258; Oesterle, ch. 18) ---------------- */
const CARG_RULES = 'An epicheirema has a premise joined to its proof. A polysyllogism states each conclusion and uses it as a premise of the next; a sorites leaves them unstated. In the Aristotelian sorites the predicate of each premise is the subject of the next, only the first premise may be particular, and only the last may be negative; the Goclenian sorites runs the other way, and its rules are reversed. A dilemma draws one conclusion from both members of a disjunction; it holds only if the disjunction is complete, each consequence follows, and the conclusion is the only one possible. A disjunctive syllogism removes one member and posits the other.';
const CARG_KIND = {epi:'An epicheirema', poly:'A polysyllogism', arist:'An Aristotelian sorites', gocl:'A Goclenian sorites',
  dil:'A dilemma', disj:'A disjunctive syllogism', enth:'An enthymeme'};
const CARG_ITEMS = [
  {tier:1, k:'epi', t:'Every tyrant is unjust, since he rules for his own good and not for the common good; Nero was a tyrant; so Nero was unjust.'},
  {tier:2, k:'epi', t:'Every virtue is praiseworthy, for it makes its possessor good; courage is a virtue; so courage is praiseworthy.'},
  {tier:3, k:'epi', t:'Every metal conducts heat; copper is a metal, as its luster and hardness show; so copper conducts heat.'},
  {tier:4, k:'epi', t:'No liar can be trusted, because trust rests on truthfulness; some witnesses are liars, since they contradicted themselves; so some witnesses cannot be trusted.'},
  {tier:1, k:'poly', t:'Every square is a rectangle; every rectangle is a parallelogram; so every square is a parallelogram. Every parallelogram is a quadrilateral; so every square is a quadrilateral.'},
  {tier:3, k:'poly', t:'Every man is an animal; every animal is mortal; so every man is mortal. Socrates is a man; so Socrates is mortal.'},
  {tier:1, k:'arist', t:'Fido is a dog; every dog is a mammal; every mammal is an animal; every animal is a living thing; so Fido is a living thing.'},
  {tier:2, k:'arist', t:'Whoever is prudent is temperate; whoever is temperate is constant; whoever is constant is untroubled; so whoever is prudent is untroubled.'},
  {tier:3, k:'arist', t:'Some birds are songbirds; every songbird has a syrinx; whatever has a syrinx has lungs; so some birds have lungs.'},
  {tier:4, k:'arist', t:'This stream is running water; all running water is water; all water is a body; every body occupies a place; so this stream occupies a place.'},
  {tier:2, k:'gocl', t:'Every living thing is a body; every animal is a living thing; every dog is an animal; Fido is a dog; so Fido is a body.'},
  {tier:3, k:'gocl', t:'No substance is a quality; every body is a substance; every stone is a body; so no stone is a quality.'},
  {tier:4, k:'gocl', t:'Whatever is spiritual is incorruptible; whatever understands universals is spiritual; the human soul understands universals; so the human soul is incorruptible.'},
  {tier:1, k:'dil', t:'Either the witness lied or he told the truth. If he lied, he is a perjurer; if he told the truth, he has confessed his own crime. Either way he is condemned.'},
  {tier:2, k:'dil', t:'Either we fight or we surrender. If we fight, we lose men; if we surrender, we lose the city. Either way we suffer loss.'},
  {tier:3, k:'dil', t:'Every man either has power or lacks it. If he has it, he is tempted to abuse it; if he lacks it, he is tempted to envy those who have it. So every man is tempted.'},
  {tier:1, k:'disj', t:'Either the pump is broken or the well is dry. The pump is not broken. So the well is dry.'},
  {tier:2, k:'disj', t:'The number is either odd or even. It is not odd. So it is even.'},
  {tier:3, k:'disj', t:'Either the letter was delayed or it was lost. It was not lost. So it was delayed.'},
  {tier:1, k:'enth', t:'He must be ill, since he is feverish.'},
  {tier:2, k:'enth', t:'Every metal conducts heat; so copper conducts heat.'},
  {tier:3, k:'enth', t:'She is a judge, so she must be impartial.'}
];
const DIL_LABEL = {
  incomplete:'It fails: the disjunction is incomplete (escape between the horns)',
  nofollow:'It fails: a consequence does not follow (take it by the horns)',
  retort:'It fails: it can be retorted, since its conclusion is not the only one',
  sound:'It holds: the disjunction is complete and each consequence follows',
  supposition:'It holds only on a supposition he can remove'
};
const DIL_ITEMS = [
  {k:'incomplete', reply:'Someone replies, “One may disagree with you without being a fool.”', t:'Either you agree with me or you are a fool. If you agree, you must vote my way; if you are a fool, your vote should not count. So your vote must go my way or not count.', why:'One may disagree without being a fool, so the disjunction is incomplete.'},
  {k:'incomplete', reply:'Someone replies, “Some students neither love the subject nor are forced to study it.”', t:'Every student either loves the subject or is forced to study it. If he loves it, rules are unnecessary; if he is forced, rules are useless. So rules are useless or unnecessary.', why:'Some students are indifferent and may be moved by rules, so the disjunction leaves out a third case.'},
  {k:'incomplete', holds:true, reply:'Someone replies, “The Aristotelian holds neither of the two.”', t:'Every philosopher holds either that ideas are innate or that all knowledge is sensation. Either way he falls into error. So every philosopher errs.', why:'The Aristotelian tradition holds neither view, so the disjunction is incomplete.'},
  {k:'nofollow', holds:true, reply:'Someone replies, “A book that agrees with another is not superfluous for that reason.”', t:'The books either agree with the Koran or they do not. If they agree, they are superfluous; if not, they are harmful. So they should be burned.', why:'A book that agrees with another is not thereby superfluous, so the first consequence does not follow.'},
  {k:'nofollow', holds:true, reply:'Someone replies, “The full strength need not kill the patient when the dose is right.”', t:'Either the medicine is given at full strength or it is not. If it is given at full strength, it will kill the patient; if it is not, it will do nothing. So the medicine is useless.', why:'A medicine at full strength need not kill the patient when the dose is right, and a weaker dose may still help, so the consequences do not follow.'},
  {k:'retort', reply:'Someone replies, “If you govern honestly, you will displease men; if dishonestly, you will displease God. So either way it is not to your advantage.”', t:'Either you will govern honestly or dishonestly. If honestly, you will please God; if dishonestly, you will please men. Either way it is to your advantage.', why:'It is retorted: honestly, you will displease men; dishonestly, God. The members support the opposite conclusion as well.'},
  {k:'retort', reply:'Someone replies, “If I marry a beautiful woman, she will delight me; if a plain one, I will have no cause for jealousy. So I should marry.”', t:'If you marry a beautiful woman, you will be jealous; if a plain one, you will be bored. You must marry one or the other, or not at all. So do not marry.', why:'It is retorted: a beautiful wife will delight you, and a plain one will give you no cause for jealousy.'},
  {k:'sound', t:'Either the man was guilty or innocent. If guilty, the decree forbidding a search for him is unjust; if innocent, his punishment is unjust. Either way the decree is unjust.', why:'This is Tertullian’s dilemma: the disjunction is complete and each consequence follows.'},
  {k:'supposition', t:'Through his own fault this man has formed his conscience badly. Either he will obey it or he will not. If he obeys it, he acts against the eternal law; if not, against his conscience. Either way he does wrong.', why:'Obeying and not obeying are contradictories, so the disjunction is complete, and each consequence follows. But he is caught only on the supposition that he keeps his error, which he can and should lay aside (ST I-II q.19 a.6 ad 3).'},
  {k:'sound', t:'Either we must philosophize or we need not. If we must, then we must philosophize; if we need not, we must still philosophize in order to show that we need not. So in either case we must philosophize.', why:'This is the dilemma of Aristotle’s Protrepticus: the disjunction is complete, since it is between a thing and its contradictory, and each consequence follows.'}
];
const SOR_LABEL = {
  valid:'Valid, since every link keeps the rules',
  part:'Invalid, since a premise after the first is particular',
  neg:'Invalid, since a premise before the last is negative',
  concl:'Invalid, since the first premise is particular but the conclusion universal'
};
function genCargKindQ(d){
  const tiers = d<=1?[1]:d===2?[1,2]:d===3?[1,2,3]:[2,3,4];
  const it = advPick('carg-k', CARG_ITEMS.filter(x=>tiers.indexOf(x.tier)>=0), x=>x.t);
  const near = {epi:['enth','poly'], poly:['arist','epi'], arist:['gocl','poly'], gocl:['arist','poly'], dil:['disj','epi'], disj:['dil','enth'], enth:['epi','disj']}[it.k];
  const opts = [it.k].concat(advDistract(it.k, near, Object.keys(CARG_KIND)));
  return mc4Make({promptRaw:`<div class="disp-block">${it.t}</div>`, options:opts.map(k=>CARG_KIND[k]), correct:CARG_KIND[it.k],
    why:{epi:'A premise is joined to its own proof.', poly:'Each conclusion is stated and used as a premise of the next.',
         arist:'The predicate of each premise is the subject of the next, and the intermediate conclusions are unstated.',
         gocl:'It begins with the premise that contains the predicate of the conclusion and runs toward its subject.',
         dil:'The same conclusion is drawn from each member of a disjunction.', disj:'One member of the disjunction is removed, and the other is concluded.',
         enth:'A premise is left unstated.'}[it.k],
    rules:CARG_RULES, mcInstr:'What kind of argument is this?'});
}
/* Generated questions for set XXV (Dec 15 2026): kinds of argument from term chains,
   Aristotelian and Goclenian sorites, the letter forms of the dilemma, and a larger
   bank of real dilemmas written for the exercises (none taken from the cards). */
const CA_CHAINS = [
  {ind:'Fido', t:['dog','mammal','animal','living thing','body'], not:'spirit'},
  {ind:'Bucephalus', t:['horse','mammal','animal','sentient being','living thing'], not:'stone'},
  {t:['sparrow','bird','animal','living thing'], not:'mineral'},
  {t:['salmon','fish','vertebrate','animal'], not:'plant'},
  {t:['oak','tree','plant','living thing','body'], not:'spirit'},
  {t:['square','rectangle','parallelogram','quadrilateral','plane figure'], not:'solid'},
  {t:['equilateral triangle','triangle','polygon','plane figure'], not:'solid'},
  {ind:'Socrates', t:['man','animal','living thing','body','substance'], not:'quality'},
  {t:['rose','flowering plant','plant','living thing'], not:'stone'},
  {t:['violin','stringed instrument','musical instrument','instrument','artifact'], not:'living thing'},
  {t:['bee','insect','animal','living thing'], not:'mineral'},
  {t:['eagle','bird of prey','bird','animal','living thing'], not:'stone'},
  {t:['whale','mammal','vertebrate','animal'], not:'plant'},
  {t:['cube','prism','solid figure','figure'], not:'number'},
  {t:['multiple of six','multiple of three','whole number','number'], not:'figure'},
  {ind:'Aristotle', t:['philosopher','man','animal','living thing'], not:'stone'},
  {t:['oboe','woodwind','wind instrument','musical instrument'], not:'animal'},
  {t:['robin','songbird','bird','animal'], not:'plant'},
  {ind:'Leo', t:['lion','cat','mammal','animal','living thing'], not:'mineral'},
  {t:['sonnet','poem','literary work','work of art'], not:'animal'}
];
const caA = w => art(w)+' '+w;
/* "Every X is a Y" or "Fido is a Y"; neg gives "No X is a Y" or "Fido is not a Y". */
function caProp(s, p, ind, neg){
  if(ind) return neg ? `${s} is not ${caA(p)}` : `${s} is ${caA(p)}`;
  return neg ? `No ${s} is ${caA(p)}` : `Every ${s} is ${caA(p)}`;
}
const caLow = s => /^(Fido|Bucephalus|Socrates|Aristotle|Leo)\b/.test(s) ? s : s.charAt(0).toLowerCase()+s.slice(1);
/* A chain of premises: terms[0] (or the individual) up to the last, optionally ending in a negative. */
function caChain(minLen){
  for(let tries=0;tries<20;tries++){ const ch = caChain1(minLen); if((ch.ind?1:0)+ch.terms.length-1+(ch.neg?1:0) >= 3) return ch; }
  return caChain1(minLen+1);
}
function caChain1(minLen){
  const c = rand(CA_CHAINS);
  const max = c.t.length;
  const len = Math.max(minLen, Math.min(max, minLen + Math.floor(Math.random()*(max-minLen+1))));
  const useNot = Math.random()<0.3;
  /* a negative last premise is safe only when the chain runs to the top term */
  const start = useNot ? max-len : Math.floor(Math.random()*(max-len+1));
  const terms = c.t.slice(start, start+len);
  const useInd = !!c.ind && start===0 && Math.random()<0.4;
  return {c, terms, ind: useInd ? c.ind : null, neg: useNot ? c.not : null};
}
/* Premises in Aristotelian order: subject first. */
function caArPrem(ch){
  const out = [];
  if(ch.ind) out.push(caProp(ch.ind, ch.terms[0], true));
  for(let i=0;i<ch.terms.length-1;i++) out.push(caProp(ch.terms[i], ch.terms[i+1]));
  if(ch.neg) out.push(caProp(ch.terms[ch.terms.length-1], ch.neg, false, true));
  return out;
}
function caConcl(ch){
  const subj = ch.ind || ch.terms[0], ind = !!ch.ind;
  return ch.neg ? caProp(subj, ch.neg, ind, true) : caProp(subj, ch.terms[ch.terms.length-1], ind);
}
function caJoin(prem, concl){
  return prem.map((p,i)=>i ? caLow(p) : p).join('; ') + '; so ' + caLow(concl) + '.';
}
const DISJ_BANK = [
  {a:'the key is in the drawer', na:'it is not in the drawer', b:'it is in the coat pocket', nb:'it is not in the coat pocket', a2:'it is in the drawer'},
  {a:'the letter was sent to the wrong house', na:'it was not sent to the wrong house', b:'it was lost on the way', nb:'it was not lost on the way', a2:'it was sent to the wrong house'},
  {a:'the lamp has no oil', na:'it does not lack oil', b:'its wick is burned out', nb:'its wick is not burned out', a2:'it has no oil'},
  {a:'the treaty was signed at Ghent', na:'it was not signed at Ghent', b:'it was signed at Paris', nb:'it was not signed at Paris', a2:'it was signed at Ghent'},
  {a:'the sum was added wrongly', na:'it was not added wrongly', b:'one of the figures was copied wrongly', nb:'none of the figures was copied wrongly', a2:'the sum was added wrongly'},
  {a:'the horse is lame', na:'it is not lame', b:'it is unwilling', nb:'it is not unwilling', a2:'it is lame'},
  {a:'the manuscript was copied in Italy', na:'it was not copied in Italy', b:'it was copied in France', nb:'it was not copied in France', a2:'it was copied in Italy'},
  {a:'the bread was taken by the dog', na:'it was not taken by the dog', b:'it was taken by the boy', nb:'it was not taken by the boy', a2:'it was taken by the dog'},
  {a:'the clock is slow', na:'it is not slow', b:'the train is early', nb:'the train is not early', a2:'the clock is slow'},
  {a:'the angle is right', na:'it is not right', b:'it is oblique', nb:'it is not oblique', a2:'it is right'},
  {a:'the soup was left on the fire too long', na:'it was not left on the fire too long', b:'it was salted twice', nb:'it was not salted twice', a2:'it was left on the fire too long'},
  {a:'the witness was mistaken', na:'he was not mistaken', b:'he was lying', nb:'he was not lying', a2:'he was mistaken'},
  {a:'the ship put in at Malta', na:'it did not put in at Malta', b:'it put in at Crete', nb:'it did not put in at Crete', a2:'it put in at Malta'},
  {a:'the seed was planted too deep', na:'it was not planted too deep', b:'it was eaten by birds', nb:'it was not eaten by birds', a2:'it was planted too deep'},
  {a:'the poem was written by Horace', na:'it was not written by Horace', b:'it was written by one of his imitators', nb:'it was not written by one of his imitators', a2:'it was written by Horace'},
  {a:'the fever comes from the wound', na:'it does not come from the wound', b:'it comes from the bad water', nb:'it does not come from the bad water', a2:'it comes from the wound'}
];
function caDisjText(){
  const x = rand(DISJ_BANK);
  const removeA = Math.random()<0.5;
  const disj = `Either ${x.a} or ${x.b}.`;
  return removeA ? `${cap(disj)} But ${x.na}. So ${x.b}.` : `${cap(disj)} But ${x.nb}. So ${x.a2}.`;
}
/* One generated argument of the given kind, in English. */
function caKindText(k){
  if(k==='disj') return caDisjText();
  if(k==='arist'){ const ch = caChain(3); return caJoin(caArPrem(ch), caConcl(ch)); }
  if(k==='gocl'){ const ch = caChain(3); return caJoin(caArPrem(ch).reverse(), caConcl(ch)); }
  if(k==='poly'){
    const ch = caChain(3); const pr = caArPrem(ch); const subj = ch.ind || ch.terms[0], ind = !!ch.ind;
    /* state each intermediate conclusion and use it as the next premise */
    let s = `${pr[0]}; ${caLow(pr[1])}`;
    for(let i=2;i<pr.length;i++){
      const mid = ch.ind ? ch.terms[i-1] : ch.terms[i];
      s += `; so ${caLow(caProp(subj, mid, ind))}. ${pr[i]}`;
    }
    return s + `; so ${caLow(caConcl(ch))}.`;
  }
  if(k==='epi'){
    const c = rand(CA_CHAINS.filter(x=>x.t.length>=4));
    const st = Math.floor(Math.random()*(c.t.length-3));
    const [a,b,m,d] = c.t.slice(st, st+4);
    if(Math.random()<0.5)
      return `${caProp(b,d)}, since ${caLow(caProp(b,m))} and ${caLow(caProp(m,d))}; ${caLow(caProp(a,b))}; so ${caLow(caProp(a,d))}.`;
    return `${caProp(m,d)}; ${caLow(caProp(a,m))}, since ${caLow(caProp(a,b))} and ${caLow(caProp(b,m))}; so ${caLow(caProp(a,d))}.`;
  }
  if(k==='enth'){
    const c = rand(CA_CHAINS); const useInd = !!c.ind && Math.random()<0.5;
    const st = useInd ? 0 : Math.floor(Math.random()*(c.t.length-2));
    const subj = useInd ? c.ind : c.t[st], mid = useInd ? c.t[0] : c.t[st+1], top = useInd ? c.t[1] : c.t[st+2];
    const r = Math.random();
    if(r<0.35) return `${caProp(subj, mid, useInd)}; so ${caLow(caProp(subj, top, useInd))}.`;
    if(r<0.65) return `${caProp(mid, top)}; so ${caLow(caProp(subj, top, useInd))}.`;
    return `${caProp(subj, top, useInd)}, since ${caLow(caProp(subj, mid, useInd))}.`;
  }
  return null;
}
const CARG_KIND_WHY = {epi:'A premise is joined to its own proof.', poly:'Each conclusion is stated and used as a premise of the next.',
  arist:'The predicate of each premise is the subject of the next, and the intermediate conclusions are unstated.',
  gocl:'It begins with the premise that contains the predicate of the conclusion and runs toward its subject, with the intermediate conclusions unstated.',
  dil:'The same conclusion is drawn from each member of a disjunction.', disj:'One member of the disjunction is removed, and the other is concluded.',
  enth:'A premise is left unstated.'};
const CARG_NEAR = {epi:['enth','poly'], poly:['arist','epi'], arist:['gocl','poly'], gocl:['arist','poly'], dil:['disj','epi'], disj:['dil','enth'], enth:['epi','disj']};
function genCargKindGenQ(d){
  const kinds = d<=1 ? ['arist','poly','epi','enth','disj'] : d===2 ? ['arist','gocl','poly','epi','enth','disj'] : ['arist','gocl','poly','epi','enth','disj','dil'];
  const k = rand(kinds);
  let t, key;
  if(k==='dil'){ const it = advPick('carg-kd', DIL_ALL.filter(x=>x.lvl<=d), x=>x.t); t = it.t; }
  else { for(let i=0;i<8;i++){ t = caKindText(k); if(!ADV_RECENT['carg-kg'] || ADV_RECENT['carg-kg'].indexOf(t)<0) break; } }
  const rec = ADV_RECENT['carg-kg'] || (ADV_RECENT['carg-kg'] = []); rec.push(t); if(rec.length>20) rec.shift();
  const opts = [k].concat(advDistract(k, CARG_NEAR[k], Object.keys(CARG_KIND)));
  return mc4Make({promptRaw:`<div class="disp-block">${t}</div>`, options:opts.map(x=>CARG_KIND[x]), correct:CARG_KIND[k],
    why:CARG_KIND_WHY[k], rules:CARG_RULES, mcInstr:'What kind of argument is this?'});
}

/* ---- Sorites in letters, Aristotelian and Goclenian ---- */
const GSOR_LABEL = {
  valid:'Valid, since every link keeps the rules',
  part:'Invalid, since a premise before the last is particular',
  neg:'Invalid, since a premise after the first is negative',
  concl:'Invalid, since the last premise is particular but the conclusion universal'
};
/* Aristotelian: premise i joins L[i] to L[i+1]; only the first may be particular, only the last negative.
   Goclenian: premise i joins L[n-1-i] to L[n-i]; only the first may be negative, only the last particular. */
function soritesItem2(gocl){
  const n = 3 + Math.floor(Math.random()*2);
  const L = sample(LETTERS, n+1);
  const fault = rand(['valid','part','neg','concl']);
  const types = Array(n).fill('A');
  const pIdx = gocl ? n-1 : 0, nIdx = gocl ? 0 : n-1;      /* where a particular, and a negative, may stand */
  if(Math.random()<0.5) types[pIdx] = 'I';
  if(Math.random()<0.5) types[nIdx] = types[nIdx]==='I' ? 'O' : 'E';
  const others = k => [...Array(n).keys()].filter(i=>i!==k);
  if(fault==='part'){ const i = rand(others(pIdx)); types[i] = (types[i]==='E') ? 'O' : 'I'; }
  if(fault==='neg'){ const i = rand(others(nIdx)); types[i] = (types[i]==='I') ? 'O' : 'E'; }
  const particular = isPart(types[pIdx]), negative = types[nIdx]==='E' || types[nIdx]==='O';
  let ct = particular ? (negative?'O':'I') : (negative?'E':'A');
  if(fault==='concl'){
    if(!particular) types[pIdx] = negative ? 'O' : 'I';
    if(types[pIdx]==='O' && pIdx!==nIdx){ /* O only where a negative may stand */ types[pIdx]='I'; }
    ct = negative ? 'E' : 'A';
  }
  const S = i => ({kind:'L', l:L[i]});
  const prem = types.map((t,i)=> gocl ? propText(t, S(n-1-i), S(n-i)) : propText(t, S(i), S(i+1)));
  const concl = propText(ct, S(0), S(n));
  return {fault, types, ct, n, L, gocl, html:`<div class="syllogism">${prem.join('.<br>')}.<div class="concl"><span class="therefore">∴</span>${concl}.</div></div>`};
}
const SOR_WHY = {
  valid:'Only the first premise is particular, if any, and only the last is negative, if any, and the conclusion claims no more than they allow.',
  part:'A particular premise after the first leaves a middle term undistributed.',
  neg:'A negative premise before the last becomes, directly or through the conclusion it yields, the negative minor of the next link, and the first figure concludes nothing from a negative minor.',
  concl:'With a particular first premise the conclusion must be particular.'};
const GSOR_WHY = {
  valid:'Only the first premise is negative, if any, and only the last is particular, if any, and the conclusion claims no more than they allow.',
  part:'Each premise but the last becomes the major of a later link, or yields its major, and in the first figure the major must be universal.',
  neg:'Each premise after the first is the minor of a link, and in the first figure the minor must be affirmative.',
  concl:'With a particular last premise the conclusion must be particular.'};
function genSoritesQ(d){
  const gocl = d>=4 && Math.random()<0.5;
  const it = soritesItem2(gocl);
  const lab = gocl ? GSOR_LABEL : SOR_LABEL, why = gocl ? GSOR_WHY : SOR_WHY;
  return mc4Make({promptRaw:it.html, options:['valid','part','neg','concl'].map(k=>lab[k]), correct:lab[it.fault],
    why:why[it.fault], rules:CARG_RULES, mcInstr: gocl ? 'Is this Goclenian sorites valid?' : 'Is this Aristotelian sorites valid?'});
}

/* ---- Sorites in English: conclusion, number of syllogisms, first unstated conclusion ---- */
function genSoritesEnQ(d){
  const r = Math.random();
  const gocl = d>=3 && Math.random()<0.5;
  if(r<0.4){
    const ch = caChain(3); let pr = caArPrem(ch); if(gocl) pr = pr.slice().reverse();
    const subj = ch.ind || ch.terms[0], ind = !!ch.ind, top = ch.terms[ch.terms.length-1];
    const correct = caConcl(ch);
    let wrong;
    if(ch.neg) wrong = [caProp(subj, ch.neg, ind), `Every ${ch.neg} is ${caA(ch.terms[0])}`, caProp(subj, top, ind, true)];
    else wrong = [caProp(subj, top, ind, true), `Every ${top} is ${caA(ch.terms[ch.ind?0:1])}`, ind ? `${ch.ind} is not ${caA(ch.terms[1])}` : `Every ${top} is ${caA(ch.terms[0])}`];
    return mc4Make({promptRaw:`<div class="disp-block">${pr.map((p,i)=>i?caLow(p):p).join('; ')}.</div>`,
      options:[correct].concat(wrong).map(s=>s+'.'), correct:correct+'.',
      why: gocl ? `The conclusion joins the last subject, ${subj}, to the first predicate, ${ch.neg||top}${ch.neg?', and it is negative because the first premise is negative':''}.`
                : `The conclusion joins the first subject, ${subj}, to the last predicate, ${ch.neg||top}${ch.neg?', and it is negative because the last link is negative':''}.`,
      rules:CARG_RULES, mcInstr:'What does this sorites conclude?'});
  }
  if(r<0.65){
    const ch = caChain(3); let pr = caArPrem(ch); if(gocl) pr = pr.slice().reverse();
    const n = pr.length, W = ['one','two','three','four','five','six','seven'];
    const opts = [n-2, n-1, n, n+1].filter(x=>x>=1).slice(0,4); while(opts.length<4) opts.push(opts[opts.length-1]+1);
    return mc4Make({promptRaw:`<div class="disp-block">${caJoin(pr, caConcl(ch))}</div>`,
      options:opts.map(x=>cap(W[x-1])+(x===1?' syllogism':' syllogisms')), correct:cap(W[n-2])+(n-1===1?' syllogism':' syllogisms'),
      why:`A sorites of ${W[n-1]} premises contains ${W[n-2]} syllogisms, one fewer than its premises, since each link after the first adds one premise to the conclusion before it.`,
      rules:CARG_RULES, mcInstr:'How many syllogisms does this sorites contain?'});
  }
  /* first unstated conclusion */
  let ch; do { ch = caChain(3); } while(ch.terms.length + (ch.ind?1:0) + (ch.neg?1:0) < 4);
  const pr = caArPrem(ch);
  const nn = pr.length;
  /* term list in order, with the individual first and the negative term last */
  const T = (ch.ind?[ch.ind]:[]).concat(ch.terms).concat(ch.neg?[ch.neg]:[]);
  const mk = (i,j) => { const s=T[i], p=T[j]; const ind = !!ch.ind && i===0; const neg = !!ch.neg && j===T.length-1; return caProp(s, p, ind, neg); };
  const arFirst = mk(0,2), gcFirst = mk(nn-2, nn), finalC = caConcl(ch);
  const correct = gocl ? gcFirst : arFirst, other = gocl ? arFirst : gcFirst;
  const conv = (ch.ind && !gocl) ? `Every ${T[2]} is ${caA(T[1])}` : `Every ${T[gocl?nn:2]} is ${caA(T[gocl?nn-2:0])}`;
  const opts = [correct, other, finalC, conv];
  if(new Set(opts).size<4) return genSoritesEnQ(d);
  const shown = gocl ? pr.slice().reverse() : pr;
  return mc4Make({promptRaw:`<div class="disp-block">${caJoin(shown, finalC)}</div>`, options:opts.map(s=>s+'.'), correct:correct+'.',
    why: gocl ? 'In the Goclenian order the first two premises give the first unstated conclusion: the subject of the second premise is joined to the predicate of the first.'
              : 'In the Aristotelian order the first two premises give the first unstated conclusion: the subject of the first premise is joined to the predicate of the second.',
    rules:CARG_RULES, mcInstr:'What is the first conclusion this sorites leaves unstated?'});
}

/* ---- The forms of the dilemma, in letters ---- */
const DFORM_LABEL = {sc:'A simple constructive dilemma', cc:'A complex constructive dilemma', sd:'A simple destructive dilemma', cd:'A complex destructive dilemma'};
const DCONC_LABEL = {con:'It concludes, since it posits the antecedents', des:'It concludes, since it removes the consequents',
  ac:'It does not conclude, since it posits the consequents', da:'It does not conclude, since it removes the antecedents'};
function dlText(form){
  const [p,q,r,s] = sample(['p','q','r','s','t','u'],4).map(x=>`<i>${x}</i>`);
  const nt = x => `not ${x}`;
  let cond, disj, concl;
  if(form==='sc'){ cond=[`If ${p}, then ${r}`,`if ${q}, then ${r}`]; disj=`Either ${p} or ${q}`; concl=`${r}`; }
  if(form==='cc'){ cond=[`If ${p}, then ${r}`,`if ${q}, then ${s}`]; disj=`Either ${p} or ${q}`; concl=`either ${r} or ${s}`; }
  if(form==='sd'){ cond=[`If ${p}, then ${q}`,`if ${p}, then ${r}`]; disj=`Either ${nt(q)} or ${nt(r)}`; concl=`${nt(p)}`; }
  if(form==='cd'){ cond=[`If ${p}, then ${r}`,`if ${q}, then ${s}`]; disj=`Either ${nt(r)} or ${nt(s)}`; concl=`either ${nt(p)} or ${nt(q)}`; }
  if(form==='ac'){ cond=[`If ${p}, then ${r}`,`if ${q}, then ${s}`]; disj=`Either ${r} or ${s}`; concl=`either ${p} or ${q}`; }
  if(form==='da'){ cond=[`If ${p}, then ${r}`,`if ${q}, then ${s}`]; disj=`Either ${nt(p)} or ${nt(q)}`; concl=`either ${nt(r)} or ${nt(s)}`; }
  const first = Math.random()<0.5;
  const body = first ? `${cond[0]}; ${cond[1]}. ${disj}.` : `${disj}. ${cap(cond[0])}; ${cond[1]}.`;
  return `<div class="disp-block">${body} So ${concl}.</div>`;
}
const DFORM_WHY = {sc:'Different antecedents lead to one consequent, and the disjunction posits the antecedents, so one simple conclusion follows.',
  cc:'Different antecedents lead to different consequents, and the disjunction posits the antecedents, so the conclusion is itself a disjunction.',
  sd:'One antecedent leads to two consequents, and the disjunction removes the consequents, so the one antecedent is removed.',
  cd:'Different antecedents lead to different consequents, and the disjunction removes the consequents, so the conclusion removes one antecedent or the other.'};
const DCONC_WHY = {con:'Positing the antecedent posits the consequent, so whichever member is true, its consequent follows.',
  des:'Removing the consequent removes the antecedent, so whichever consequent is false, its antecedent is false.',
  ac:'Positing a consequent does not posit its antecedent, since the consequent may be true for another reason.',
  da:'Removing an antecedent does not remove its consequent, since the consequent may follow from something else.'};
function genDilFormQ(d){
  if(d<=3 || Math.random()<0.4){
    const f = rand(['sc','cc','sd','cd']);
    return mc4Make({promptRaw:dlText(f), options:['sc','cc','sd','cd'].map(k=>DFORM_LABEL[k]), correct:DFORM_LABEL[f],
      why:DFORM_WHY[f], rules:CARG_RULES+' A constructive dilemma posits the antecedents; a destructive dilemma removes the consequents.', mcInstr:'Which form of dilemma is this?'});
  }
  const f = rand(['sc','cc','sd','cd','ac','da']);
  const k = (f==='sc'||f==='cc') ? 'con' : (f==='sd'||f==='cd') ? 'des' : f;
  return mc4Make({promptRaw:dlText(f), options:['con','des','ac','da'].map(x=>DCONC_LABEL[x]), correct:DCONC_LABEL[k],
    why:DCONC_WHY[k], rules:CARG_RULES+' A constructive dilemma posits the antecedents; a destructive dilemma removes the consequents.', mcInstr:'Does this dilemma conclude?'});
}

/* ---- Real dilemmas written for the exercises ---- */
const DIL_NEW = [
  {k:'incomplete', holds:true, reply:'Someone replies, “The meeting may be held on another day.”', t:'Either the meeting will be on Monday or on Friday. If it is on Monday, I cannot come, since I teach all day; if it is on Friday, I cannot come, since I am traveling. So I cannot come to the meeting.', why:'The meeting may be held on another day, so the disjunction leaves something out.'},
  {k:'incomplete', reply:'Someone replies, “A merchant passing through is neither a friend nor an enemy.”', t:'Every stranger at the gate is either a friend or an enemy. If he is a friend, he will gladly wait while we learn his name; if he is an enemy, he must be kept waiting until we learn it. So every stranger must wait at the gate.', why:'A stranger may be neither friend nor enemy, such as a merchant passing through, so the disjunction is incomplete.'},
  {k:'incomplete', reply:'Someone replies, “Many guests neither love music nor hate it.”', t:'Every guest either loves music or hates it. If he loves it, he will stay to the end of the concert; if he hates it, he will leave before it begins. So no guest will leave in the middle of the concert.', why:'Many guests neither love nor hate music, and they may leave when they tire of it, so the disjunction leaves out a third case.'},
  {k:'incomplete', reply:'Someone replies, “Most harvests are neither the best in ten years nor the worst.”', t:'The harvest will be either the best in ten years or the worst. If it is the best, grain will be cheap and not worth storing; if it is the worst, there will be no grain to store. So we need not build a granary.', why:'Most harvests are neither the best nor the worst, so the disjunction is incomplete.'},
  {k:'incomplete', reply:'Someone replies, “A beginner is neither a master of Greek nor wholly ignorant of it.”', t:'This grammar is written for beginners in Greek. Every reader of it either is a master of Greek or knows no Greek at all. If he is a master, he does not need it; if he knows none, he cannot read its Greek examples. So the grammar helps no one.', why:'The beginners for whom it was written are neither masters nor wholly ignorant, so the disjunction leaves them out.'},
  {k:'incomplete', holds:true, reply:'Someone replies, “Many acts are neither commanded by the law nor forbidden by it.”', t:'Every act is either commanded by the law or forbidden by it. If it is commanded, we must do it; if it is forbidden, we must not do it. So the law alone settles everything we do.', why:'Many acts are neither commanded nor forbidden by the law but are left free, so the disjunction is incomplete.'},
  {k:'incomplete', holds:true, reply:'Someone replies, “Zero is neither positive nor negative.”', t:'Every number is either positive or negative. If it is positive, its square is positive; if it is negative, its square is positive. So the square of every number is positive.', why:'Zero is neither positive nor negative, and its square is not positive, so the disjunction leaves out a case.'},
  {k:'incomplete', holds:true, reply:'Someone replies, “An acute-angled triangle is neither.”', t:'Every triangle is either right-angled or obtuse-angled. If it is right-angled, its greatest angle is a right angle; if it is obtuse-angled, its greatest angle is greater than a right angle. So the greatest angle of every triangle is at least a right angle.', why:'An acute-angled triangle is neither, so the disjunction is incomplete.'},
  {k:'incomplete', holds:true, reply:'Someone replies, “There may be a bridge or a ferry.”', t:'Either we cross the river at the ford or we turn back. If we cross at the ford, the current will carry away the cart; if we turn back, we lose a day. So we must lose either the cart or a day.', why:'There may be another way across, such as a bridge or a ferry, so the disjunction is not shown to be complete.'},
  {k:'nofollow', holds:true, reply:'Someone replies, “A man may know a thing in part and look for the rest, so he can recognize it when he finds it.”', t:'Either a man knows what he is looking for or he does not. If he knows it, he need not look for it; if he does not know it, he will not recognize it when he finds it. So no one can look for knowledge.', why:'A man may know a thing in part or in general and look for what he does not yet know of it, so neither consequence follows. This is Meno’s puzzle in Plato.'},
  {k:'nofollow', holds:true, reply:'Someone replies, “Men often do what the law commands because the law commands it, so a law that is obeyed may still be necessary.”', t:'Either a law is obeyed or it is not. If it is obeyed, it is unnecessary, since men already do what it commands; if it is not obeyed, it is useless. So every law is unnecessary or useless.', why:'Men often do what the law commands because the law commands it, so the first consequence does not follow.'},
  {k:'nofollow', holds:true, reply:'Someone replies, “If I recover, I may recover through the doctor’s care.”', t:'Either you are fated to recover from this illness or you are not. If you are, you will recover whether you call the doctor or not; if you are not, you will not recover even if you call him. So it is useless to call the doctor.', why:'The disjunction is complete, but the consequences do not follow: if recovery comes, it may come through the doctor’s care. Cicero calls this the idle argument.'},
  {k:'nofollow', holds:true, reply:'Someone replies, “A short essay can say much.”', t:'Either this essay is longer than ten pages or it is not. If it is longer, no one will read it; if it is not, it can say nothing of value. So the essay is worthless.', why:'Long essays are read and short ones say much, so neither consequence follows.'},
  {k:'nofollow', holds:true, reply:'Someone replies, “A costly gift may be given freely.”', t:'Either the gift cost a great deal or it did not. If it cost a great deal, the giver wants something from me; if it did not, he thinks little of me. So I should refuse the gift.', why:'A costly gift may be given freely, and a modest one may be given with great regard, so the consequences do not follow.'},
  {k:'nofollow', holds:true, reply:'Someone replies, “Study helps with a hard examination.”', t:'Either the examination will be easy or it will not. If it is easy, there is no need to study; if it is not easy, study will not help. So there is no need to study.', why:'Study helps with a hard examination, so the second consequence does not follow.'},
  {k:'nofollow', holds:true, reply:'Someone replies, “A second explanation often brings understanding.”', t:'Either the pupil already understands the proof or he does not. If he understands it, explaining it again is useless; if he does not, explaining it again will only confuse him. So a master should never explain a proof twice.', why:'A second explanation often brings understanding, so the second consequence does not follow.'},
  {k:'nofollow', holds:true, reply:'Someone replies, “The man who recovers may have recovered because of the doctor.”', t:'Either the sick man recovers or he does not. If he recovers, he did not need the doctor; if he does not, the doctor did not help him. So no sick man profits from a doctor.', why:'A man who recovers may have recovered because of the doctor, so the first consequence does not follow.'},
  {k:'retort', reply:'Euathlus replies, “If I win, I need not pay by the court’s judgment; if I lose, I need not pay by our agreement. So I need not pay.”', t:'Protagoras agreed to teach Euathlus law for a fee to be paid when Euathlus won his first case. When no fee came, Protagoras sued him and argued: “Either you win this case or you lose it. If you win it, you must pay me by our agreement; if you lose it, you must pay me by the court’s judgment. So you must pay me.”', why:'Euathlus retorted: “If I win, I need not pay by the court’s judgment; if I lose, I need not pay by our agreement. So I need not pay.” Lorenzo Valla objects, however, that Euathlus in each case denied only the ground that Protagoras had not named.'},
  {k:'retort', reply:'Someone replies, “If you study, you will be tired; if you rest, you will not know the material. So either way you will do badly.”', t:'If I study tonight, I will know the material for the examination; if I rest tonight, I will be fresh for it. I must either study or rest. So either way I will do well.', why:'It is retorted: if I study, I will be tired; if I rest, I will not know the material. So either way I will do badly.'},
  {k:'retort', reply:'Someone replies, “If it rains, the hay will rot; if it does not, the grass will wither. So either way the farmer loses.”', t:'Either it will rain this summer or it will not. If it rains, the grass will grow well; if it does not, the hay will dry well. So either way the farmer gains.', why:'It is retorted: if it rains, the hay will rot; if it does not, the grass will wither. So either way the farmer loses.'},
  {k:'retort', reply:'Someone replies, “If it raises the tax, the merchants will suffer; if it does not, the treasury will stay empty. So either way the city loses.”', t:'Either the city raises the tax or it does not. If it raises it, the treasury will fill; if it does not, the merchants will prosper. So either way the city gains.', why:'It is retorted: if it raises the tax, the merchants will suffer; if it does not, the treasury will stay empty. So either way the city loses.'},
  {k:'retort', reply:'Someone replies, “If you lend it, he will learn nothing; if you do not, he will resent it. So either way it is bad for him.”', t:'Either I lend my brother the money or I do not. If I lend it, he will be grateful; if I do not, he will learn to manage on his own. So either way it is good for him.', why:'It is retorted: if I lend it, he will learn nothing; if I do not, he will resent it. So either way it is bad for him.'},
  {k:'retort', reply:'Someone replies, “If we sell it, we lose a home we love; if we keep it, we face a year of repairs. So either way we are worse off.”', t:'Either we sell the house this year or we keep it. If we sell it, we escape a year of repairs; if we keep it, we keep a home we love. So either way we are better off.', why:'It is retorted: if we sell it, we lose a home we love; if we keep it, we face a year of repairs. So either way we are worse off.'},
  {k:'retort', reply:'Someone replies, “If he punishes them, he will be called cruel; if he pardons them, he will be called weak. So either way he loses honor.”', t:'Either the king punishes the rebels or he pardons them. If he punishes them, he shows his strength; if he pardons them, he shows his mercy. So either way he wins honor.', why:'It is retorted: if he punishes them, he will be called cruel; if he pardons them, he will be called weak. So either way he loses honor.'},
  {k:'retort', reply:'Someone replies, “If he goes, he will not learn the farmer’s work; if he stays, he will not learn his letters. So either way he will be worse off.”', t:'Either the boy goes to school in the city or he stays on the farm. If he goes, he will learn his letters; if he stays, he will learn the farmer’s work. So either way he will be better off.', why:'It is retorted: if he goes, he will not learn the farmer’s work; if he stays, he will not learn his letters. So either way he will be worse off.'},
  {k:'sound', t:'The accused swore that he was in Capua all through the night of the crime, and a witness swore that he saw him in Rome that night. Either the accused was in Rome that night or he was not. If he was, the accused swore falsely; if he was not, the witness swore falsely. So someone in this court has sworn falsely.', why:'The disjunction is between contradictories, so it is complete, and each consequence follows from what was sworn.'},
  {k:'sound', t:'The merchant sold the grain as sixty pounds, but it weighed less on the miller’s scale, and nothing was lost on the way. Either the miller’s scale is true or it is not. If it is true, the merchant gave short measure; if it is not, the miller keeps a false scale. So either the merchant or the miller deals falsely.', why:'The disjunction is between contradictories, and each consequence follows from the facts given, so the dilemma holds.'},
  {k:'sound', t:'Every whole number is either even or odd. If it is even, its square is even; if it is odd, its square is odd. So every whole number has a square that is even or odd as the number itself is.', why:'Every whole number is even or odd, and each consequence follows, so the dilemma holds.'},
  {k:'sound', t:'Every number greater than one is either prime or composite. If it is prime, it is measured by a prime, namely itself; if it is composite, it is measured by some prime that measures one of its parts. So every number greater than one is measured by some prime.', why:'The disjunction is complete for numbers greater than one, and each consequence follows (Euclid, Elements VII, 31 and 32).'},
  {k:'sound', t:'Either the patient takes the medicine or he does not. If he takes it, he must keep to his bed for a week while it works; if he does not, he must keep to his bed for a week with the fever. So he must keep to his bed for a week.', why:'The disjunction is between contradictories, each consequence is granted, and no opposite conclusion can be drawn from them.'},
  {k:'sound', t:'The captain was ordered to hold the outpost, and he withdrew from it at dawn. The messenger was bound to bring him the orders before dawn. Either the orders reached him before dawn or they did not. If they did, the captain disobeyed them; if they did not, the messenger failed in his duty. So either the captain or the messenger failed in his duty.', why:'The disjunction is between contradictories, and each consequence follows from the facts given, so the dilemma holds.'},
  {k:'sound', t:'Every man who hears the law either keeps it or breaks it. If he keeps it, he owes his obedience to the lawgiver; if he breaks it, he owes the penalty. So every man who hears the law owes the lawgiver something.', why:'Keeping and breaking the law are contradictories for one who hears it, and each consequence follows, so the dilemma holds.'},
  {k:'sound', t:'Either the ship sails tonight or it does not. If it sails, it will be at sea when the storm comes, since the crossing takes three days and the storm is two days away; if it does not sail, the cargo will miss the market, which is held in three days. So the merchant must accept either danger or loss.', why:'The disjunction is complete, each consequence follows from the facts given, and the conclusion is the only one they allow.'}
];
const DIL_ALL = DIL_ITEMS.map(x=>Object.assign({lvl:4, old:true}, x)).concat(DIL_NEW.map(x=>Object.assign({lvl:3}, x)));
const DIL_ANS = {
  incomplete:'Escape between the horns, showing a case the disjunction leaves out',
  nofollow:'Take it by the horns, denying that a consequence follows',
  retort:'Retort it, drawing the opposite conclusion from its members',
  sound:'Grant it, since it cannot be answered in any of these ways'
};
function genDilemmaQ(d){
  const pool = DIL_ALL.filter(x=>x.lvl<=d);
  const it = advPick('carg-d', pool, x=>x.t);
  const keys = it.k==='supposition' ? ['supposition','incomplete','nofollow','sound'] : ['incomplete','nofollow','retort','sound'];
  /* with the reply stated, only one of the answers is right; a dilemma that more than one answer would meet is asked only with its reply */
  if(it.reply && (!it.holds || (d>=5 && Math.random()<0.5)))
    return mc4Make({promptRaw:`<div class="disp-block">${it.t}</div><div class="disp-block">${it.reply}</div>`, options:keys.map(k=>DIL_ANS[k]), correct:DIL_ANS[it.k],
      why:it.why, rules:CARG_RULES, mcInstr:'Which answer to the dilemma is this?'});
  return mc4Make({promptRaw:`<div class="disp-block">${it.t}</div>`, options:keys.map(k=>DIL_LABEL[k]), correct:DIL_LABEL[it.k],
    why:it.why, rules:CARG_RULES, mcInstr:'Does this dilemma hold?'});
}
function genCompoundArgQ(d){
  const r = Math.random();
  if(d<=1) return r<0.8 ? genCargKindGenQ(d) : genCargKindQ(d);
  if(d===2) return r<0.55 ? genCargKindGenQ(d) : r<0.7 ? genCargKindQ(d) : genSoritesEnQ(d);
  if(d===3) return r<0.3 ? genCargKindGenQ(d) : r<0.4 ? genCargKindQ(d) : r<0.6 ? genSoritesQ(d) : r<0.75 ? genSoritesEnQ(d) : r<0.88 ? genDilFormQ(d) : genDilemmaQ(d);
  if(d===4) return r<0.2 ? genCargKindGenQ(d) : r<0.42 ? genSoritesQ(d) : r<0.54 ? genSoritesEnQ(d) : r<0.68 ? genDilFormQ(d) : genDilemmaQ(d);
  return r<0.12 ? genCargKindGenQ(d) : r<0.34 ? genSoritesQ(d) : r<0.44 ? genSoritesEnQ(d) : r<0.58 ? genDilFormQ(d) : genDilemmaQ(d);
}

/* ---------------- XXVI. DEMONSTRATION (St. Thomas, Expositio Posteriorum I, lect. 4, 10, 23–25) ---------------- */
const DEMO_RULES = 'A demonstration of the reasoned fact (propter quid) proceeds through the proper cause; a demonstration of the fact (quia) proceeds through an effect, or through a cause that is remote and does not convert with the effect. Its premises must be true, first and immediate, better known, prior, and causes of the conclusion, and proper to the science. A predicate is said per se in the first way when it is the definition of the subject or part of it; in the second way when the subject enters its definition; in the fourth way when the subject causes it; otherwise it is said per accidens.';
const DEMO_KIND = {pq:'Of the reasoned fact, through the proper cause', eff:'Of the fact, through an effect', rem:'Of the fact, through a remote cause', none:'No demonstration, since a premise is only probable'};
const DEMO_ITEMS = [
  {tier:1, k:'pq', t:'Whatever is near does not twinkle; the planets are near; so the planets do not twinkle.', why:'Nearness is the cause of not twinkling, so this shows why.'},
  {tier:1, k:'eff', t:'Whatever does not twinkle is near; the planets do not twinkle; so the planets are near.', why:'Not twinkling is the effect of nearness, so this shows only that the planets are near.'},
  {tier:1, k:'eff', t:'Wherever there is smoke there is fire; there is smoke in the valley; so there is fire in the valley.', why:'Smoke is an effect of fire, so the argument shows the fact, not the reason.'},
  {tier:2, k:'pq', t:'Every body screened from its source of light loses its light; the moon is screened by the earth from the sun; so the moon loses its light.', why:'The screening is the cause of the eclipse, so this gives the reason.'},
  {tier:2, k:'eff', t:'Whatever casts a round shadow in every eclipse of the moon is a sphere; the earth casts a round shadow on the moon in every eclipse; so the earth is a sphere.', why:'The round shadow follows from the earth’s shape, so it shows that, not why.'},
  {tier:2, k:'rem', t:'Every breathing thing is an animal; no wall is an animal; so no wall breathes.', why:'“Animal” is wider than “breathing thing,” since many animals do not breathe in this way; so not being an animal is not the proper reason. Aristotle notes that the middle term is placed outside, as the predicate of both premises.'},
  {tier:3, k:'pq', t:'Whatever figure has angles equal to the angles about one point on one side of a straight line has angles equal to two right angles; every triangle has angles equal to the angles about its vertex on one side of the line drawn through it parallel to its base; so every triangle has angles equal to two right angles.', why:'The middle term, the angles about one point on one side of a straight line, is the proper cause of the property, as Aristotle shows (Metaphysics IX.9), so this shows why every triangle has it.'},
  {tier:3, k:'rem', t:'Whatever is not an animal does not fly; a stone is not an animal; so a stone does not fly.', why:'“Animal” is wider than “flying thing,” since most animals do not fly; so not being an animal is not the proper reason a stone does not fly.'},
  {tier:3, k:'rem', t:'Whoever has no vines has no flute players; the Scythians have no vines; so the Scythians have no flute players.', why:'This is Anacharsis’ explanation, which Aristotle cites: lacking vines takes away wine and the feasts where flutes are played, so it is a cause only at a distance, not the proper and proximate cause.'},
  {tier:3, k:'eff', t:'Every woman who has milk has given birth; this woman has milk; so she has given birth.', why:'Having milk is a sign and effect of having given birth, so this shows the fact.'},
  {tier:3, k:'none', t:'Every mother loves her children; Anna is a mother; so Anna loves her children.', why:'The major holds only for the most part, since some mothers fail in love, so the argument is probable, not a demonstration.'},
  {tier:4, k:'none', t:'What the experts agree on is true; the experts agree that the bridge is safe; so the bridge is safe.', why:'Agreement of the experts gives a probable premise, which belongs to dialectic.'},
  {tier:4, k:'pq', t:'Whatever is rational can laugh; every man is rational; so every man can laugh.', why:'Rationality is the proper cause of the power to laugh.'},
  {tier:4, k:'none', t:'Whatever has a fever has an infection; this patient has a fever; so he has an infection.', why:'Fever has many causes, so the major holds only for the most part.'},
  {tier:5, k:'none', t:'Every politician seeks power; this man is a politician; so he seeks power.', why:'The major is a common opinion, true for the most part at best, so the argument is probable.'}
];
const PERSE_LABEL = {p1:'Per se in the first way: part of the definition', p2:'Per se in the second way: the subject defines it', p4:'Per se in the fourth way: the subject names the event that caused it', pa:'Per accidens: neither defines the other'};
const PERSE_ITEMS = [
  {tier:1, k:'p1', t:'A triangle is a figure'}, {tier:1, k:'p1', t:'Man is an animal'}, {tier:2, k:'p1', t:'A line is bounded by points'},
  {tier:2, k:'p1', t:'A circle is a plane figure'}, {tier:3, k:'p1', t:'Man is rational'},
  {tier:1, k:'p2', t:'A number is odd or even'}, {tier:2, k:'p2', t:'A nose is snub'}, {tier:2, k:'p2', t:'A line is straight or curved'},
  {tier:3, k:'p2', t:'Man is capable of laughter'}, {tier:3, k:'p2', t:'A number is prime or composite'},
  {tier:3, k:'p4', t:'The man who was beheaded died'}, {tier:4, k:'p4', t:'What is struck by lightning is burned'}, {tier:4, k:'p4', t:'The glass that was struck shattered'},
  {tier:1, k:'pa', t:'The animal is musical'}, {tier:2, k:'pa', t:'The man is white'}, {tier:3, k:'pa', t:'While he walked, it thundered'},
  {tier:4, k:'pa', t:'The builder is a flute player'}
];
const PERSE_WHY = {p1:'The predicate is the definition of the subject or part of it.', p2:'The subject enters the definition of the predicate, as its proper subject.',
  p4:'The subject is the cause of what is predicated.', pa:'Neither term enters the definition of the other, and neither causes the other.'};
const DEMO_FAULT_LABEL = {false:'A premise is false', probable:'A premise is only probable, not necessary', notcause:'The middle term is not the cause', alien:'It proceeds from principles of another science or common to all'};
const DEMO_FAULTS = [
  {k:'false', t:'Every metal is liquid; iron is a metal; so iron is liquid.'},
  {k:'false', t:'Every planet shines by its own light; Mars is a planet; so Mars shines by its own light.'},
  {k:'probable', t:'As a rule, whoever studies logic reasons well; Paul studies logic; so Paul reasons well.'},
  {k:'probable', t:'As a rule, whoever has long experience of a harbor judges it well; this pilot has long experience of the harbor; so he judges it well.'},
  {k:'notcause', t:'Whatever does not twinkle is near; the planets do not twinkle; so the planets are near.'},
  {k:'notcause', t:'Every breathing thing is an animal; no wall is an animal; so no wall breathes.'},
  {k:'alien', t:'In any kind where there is something greater and something less, there is something equal; there are squares greater and less than a circle; so there is a square equal to it.'},
  {k:'alien', t:'Every line can be divided without end; the number seven can be drawn as a line seven inches long; so the number seven can be divided without end.',
   why:'A demonstration must proceed from principles proper to its own science, and this one uses a principle of geometry about a number. Also, the line stands for the number and is not the number, so the middle term is not the same in both premises.'}
];
const DEMO_FAULT_WHY = {false:'A demonstration must proceed from true premises.', probable:'The premises of a demonstration must be necessary, not true only for the most part.',
  notcause:'The middle term is true but is not the proper cause of the conclusion, so this shows only the fact.',
  alien:'A demonstration must proceed from principles proper to its own science, not from principles common to many.'};
function genDemoKindQ(d){
  const tiers = d<=1?[1]:d===2?[1,2]:d===3?[1,2,3]:[2,3,4,5];
  const it = advPick('demo-k', DEMO_ITEMS.filter(x=>tiers.indexOf(x.tier)>=0 && (d>=3 || x.k!=='none')), x=>x.t);
  const keys = ['pq','eff','rem','none'];
  return mc4Make({promptRaw:`<div class="disp-block">${it.t}</div>`, options:keys.map(k=>DEMO_KIND[k]), correct:DEMO_KIND[it.k],
    why:it.why, rules:DEMO_RULES, mcInstr:'What kind of argument is this?'});
}
function genPerseQ(d){
  const tiers = d<=2?[1,2]:d===3?[1,2,3]:[2,3,4];
  const it = advPick('demo-p', PERSE_ITEMS.filter(x=>tiers.indexOf(x.tier)>=0 && (d>=3 || x.k!=='p4')), x=>x.t);
  return mc4Make({prompt:it.t, options:['p1','p2','p4','pa'].map(k=>PERSE_LABEL[k]), correct:PERSE_LABEL[it.k],
    why:PERSE_WHY[it.k], rules:DEMO_RULES, mcInstr:'How is the predicate said of the subject?'});
}
/* Generated and added questions for set XXVI (Dec 15 2026). */
/* Per se and per accidens from the predicables bank: genus and difference are said per se in the
   first way, the property in the second way, the accident per accidens. */
const PERSE_SKIP = /has no body|is not sentient|This number is even|has three angles$/;
const PERSE_GEN = [].concat(
  PRED_ITEMS.gen.map(x=>({k:'p1', t:x.t, src:'gen'})),
  PRED_ITEMS.diff.map(x=>({k:'p1', t:x.t, src:'diff'})),
  PRED_ITEMS.prop.map(x=>({k:'p2', t:x.t, src:'prop'})),
  PRED_ITEMS.acc.map(x=>({k:'pa', t:x.t, src:'acc'}))
).filter(x=>!PERSE_SKIP.test(x.t));
const PERSE_GEN_WHY = {gen:'The predicate is the genus of the subject, a part of its definition, so it is said per se in the first way.',
  diff:'The predicate is the difference of the subject, a part of its definition, so it is said per se in the first way.',
  prop:'The predicate is a property of the subject, and the subject enters its definition, so it is said per se in the second way.',
  acc:'The predicate is an accident: neither term enters the definition of the other, and the subject does not cause it, so it is said per accidens.'};
const PERSE_MORE = [
  {tier:3, k:'p4', t:'The ice that was heated melted'}, {tier:3, k:'p4', t:'The bell that was struck rang'},
  {tier:3, k:'p4', t:'The wood that was set on fire burned'}, {tier:4, k:'p4', t:'The man who was stabbed bled'},
  {tier:4, k:'p4', t:'The paper that was torn was divided'}, {tier:4, k:'p4', t:'The tree that was struck by lightning was split'},
  {tier:3, k:'pa', t:'While the king slept, the moon rose'}, {tier:4, k:'pa', t:'As he sat down, the lamp went out'},
  {tier:4, k:'pa', t:'The man who was struck by lightning was a baker'}, {tier:3, k:'p2', t:'A number is even or odd'},
  {tier:2, k:'p1', t:'A square is a quadrilateral'}, {tier:2, k:'p1', t:'A dog is sentient'},
];
function genPerseGenQ(d){
  const usePa = d>=3 ? 1 : 0.8;
  let pool = PERSE_GEN.concat(PERSE_ITEMS.filter(x=>x.tier<=Math.max(2,d)).map(x=>({k:x.k, t:x.t})))
                      .concat(PERSE_MORE.filter(x=>x.tier<=d).map(x=>({k:x.k, t:x.t})));
  if(d<=2) pool = pool.filter(x=>x.k!=='p4');
  /* keep the accidents from crowding out the rest */
  const k = rand(d<=2 ? ['p1','p1','p2','pa'] : ['p1','p2','p4','pa']);
  const sub = pool.filter(x=>x.k===k);
  const it = advPick('demo-pg', sub, x=>x.t);
  const why = it.src ? PERSE_GEN_WHY[it.src] : PERSE_WHY[it.k];
  return mc4Make({prompt:it.t, options:['p1','p2','p4','pa'].map(x=>PERSE_LABEL[x]), correct:PERSE_LABEL[it.k],
    why, rules:DEMO_RULES, mcInstr:'How is the predicate said of the subject?'});
}
/* Twins: the same pair of terms argued through the cause (propter quid) and through the effect (quia). */
const DEMO_TWINS = [
  {lvl:1, pq:'Whatever is a sphere lit from one side waxes in a curved line; the moon is a sphere lit from one side by the sun; so the moon waxes in a curved line.',
   eff:'Whatever waxes in a curved line is a sphere lit from one side; the moon waxes in a curved line; so the moon is a sphere lit from one side.',
   cause:'being a sphere lit from one side', effect:'waxing in a curved line'},
  {lvl:1, pq:'Whatever vibrates sounds; the bell vibrates; so the bell sounds.',
   eff:'Whatever sounds vibrates; the bell sounds; so the bell vibrates.', cause:'vibrating', effect:'sounding'},
  {lvl:1, pq:'Whatever is magnetized draws iron to itself; this bar is magnetized; so this bar draws iron to itself.',
   eff:'Whatever draws iron to itself is magnetized; this bar draws iron to itself; so this bar is magnetized.', cause:'being magnetized', effect:'drawing iron'},
  {lvl:2, pq:'When the sun is at its highest, a post casts its shortest shadow; the sun is now at its highest; so the post now casts its shortest shadow.',
   eff:'When a post casts its shortest shadow, the sun is at its highest; the post now casts its shortest shadow; so the sun is now at its highest.', cause:'the height of the sun', effect:'the shortness of the shadow'},
  {lvl:2, pq:'A string stretched tighter, its length and thickness being the same, sounds a higher note; this string has been stretched tighter; so it sounds a higher note.',
   eff:'A string that sounds a higher note, its length and thickness being the same, has been stretched tighter; this string sounds a higher note; so it has been stretched tighter.', cause:'being stretched tighter', effect:'sounding a higher note'},
  {lvl:3, pq:'Every triangle with three equal sides has three equal angles; this triangle has three equal sides; so it has three equal angles.',
   eff:'Every triangle with three equal angles has three equal sides; this triangle has three equal angles; so it has three equal sides.', cause:'the equality of the sides', effect:'the equality of the angles'}
];
const DEMO_MORE = [
  {lvl:2, k:'rem', t:'Whatever is not an animal does not see; a tree is not an animal; so a tree does not see.', why:'“Animal” is wider than “seeing thing,” since some animals do not see; so not being an animal is not the proper reason; the proper reason is that a tree has no power of sight.'},
  {lvl:2, k:'rem', t:'Whatever is not a plant does not bear fruit; a lion is not a plant; so a lion does not bear fruit.', why:'“Plant” is wider than “thing that bears fruit,” since many plants bear none; so not being a plant is only a remote cause.'},
  {lvl:3, k:'rem', t:'Whatever is not alive feels no pain; a stone is not alive; so a stone feels no pain.', why:'Not being alive is a remote reason, since plants are alive and feel no pain; the proper reason is that a stone has no senses.'},
  {lvl:3, k:'rem', t:'Whatever is not a body does not move itself from place to place; a number is not a body; so a number does not move itself from place to place.', why:'“Body” is wider than “thing that moves itself,” since many bodies do not move themselves; so not being a body is only a remote cause.'},
  {lvl:3, k:'none', t:'Whoever is rich is happy; this merchant is rich; so this merchant is happy.', why:'The major is at best a common opinion, so the argument is probable, not a demonstration.'},
  {lvl:3, k:'none', t:'Whatever costs much is well made; this cloak cost much; so this cloak is well made.', why:'The major holds only for the most part, so the argument is probable.'},
  {lvl:4, k:'none', t:'A red sky at evening brings a fair day after it; the sky is red this evening; so tomorrow will be fair.', why:'The major is a sign that holds for the most part, so the argument is probable, not necessary.'},
  {lvl:4, k:'none', t:'Whoever is silent consents; the bishop was silent; so the bishop consents.', why:'Silence often but not always means consent, so the major is only probable.'},
  {lvl:4, k:'none', t:'What is new is better than what is old; this method is new; so this method is better.', why:'The major is not even generally true, so the argument is at most probable.'}
];
const DEMO_FAULTS_MORE = [
  {k:'false', t:'Every bird can fly; the ostrich is a bird; so the ostrich can fly.'},
  {k:'false', t:'Every whale is a fish; the blue whale is a whale; so the blue whale is a fish.'},
  {k:'probable', t:'As a rule, seed sown in good soil comes up; this seed was sown in good soil; so it will come up.'},
  {k:'probable', t:'As a rule, whoever practices a craft every day does it well; this smith practices his craft every day; so he does it well.'},
  {k:'notcause', t:'Whatever sounds vibrates; the bell sounds; so the bell vibrates.'},
  {k:'notcause', t:'Whatever is not alive feels no pain; a stone is not alive; so a stone feels no pain.'}
];
const DEMO_ALL_FAULTS = DEMO_FAULTS.concat(DEMO_FAULTS_MORE);
function demoTwinItem(d){
  const tw = advPick('demo-tw', DEMO_TWINS.filter(x=>x.lvl<=Math.max(2,d)), x=>x.pq);
  const asPq = Math.random()<0.5;
  if(asPq) return {k:'pq', t:tw.pq, why:`The middle term, ${tw.cause}, is the cause, so the argument shows why the conclusion holds.`};
  return {k:'eff', t:tw.eff, why:`The middle term, ${tw.effect}, is an effect, so the argument shows that the conclusion holds, not why.`};
}
function genDemoKindGenQ(d){
  let it;
  const r = Math.random();
  if(d<=1 || r<0.55) it = demoTwinItem(d);
  else it = advPick('demo-km', DEMO_MORE.filter(x=>x.lvl<=d), x=>x.t);
  return mc4Make({promptRaw:`<div class="disp-block">${it.t}</div>`, options:['pq','eff','rem','none'].map(k=>DEMO_KIND[k]), correct:DEMO_KIND[it.k],
    why:it.why, rules:DEMO_RULES, mcInstr:'What kind of argument is this?'});
}
function genDemoFaultQ(){
  const it = advPick('demo-f', DEMO_ALL_FAULTS, x=>x.t);
  return mc4Make({promptRaw:`<div class="disp-block">${it.t}</div>`, options:['false','probable','notcause','alien'].map(k=>DEMO_FAULT_LABEL[k]),
    correct:DEMO_FAULT_LABEL[it.k], why:it.why||DEMO_FAULT_WHY[it.k], rules:DEMO_RULES, mcInstr:'Why is this not a demonstration of the reasoned fact?'});
}
/* Level V: pick the one demonstration of the reasoned fact among four arguments. */
function genDemoPickQ(){
  const tw = advPick('demo-pk', DEMO_TWINS, x=>x.pq);
  const rem = rand(DEMO_MORE.filter(x=>x.k==='rem')), prob = rand(DEMO_MORE.filter(x=>x.k==='none'));
  const pq = tw.pq;
  return mc4Make({promptRaw:'', options:[pq, tw.eff, rem.t, prob.t], correct:pq,
    why:`It proceeds through ${tw.cause}, the proper cause. Its twin argues from the effect, and the others proceed from a remote cause or a probable premise.`,
    rules:DEMO_RULES, mcInstr:'Which of these argues through the proper cause (propter quid)?'});
}
function genDemonstrationQ(d){
  const r = Math.random();
  if(d<=1) return r<0.45 ? genDemoKindGenQ(d) : r<0.55 ? genDemoKindQ(d) : genPerseGenQ(d);
  if(d===2) return r<0.4 ? genDemoKindGenQ(d) : r<0.5 ? genDemoKindQ(d) : genPerseGenQ(d);
  if(d===3) return r<0.3 ? genDemoKindGenQ(d) : r<0.45 ? genDemoKindQ(d) : r<0.8 ? genPerseGenQ(d) : genDemoFaultQ();
  if(d===4) return r<0.25 ? genDemoKindGenQ(d) : r<0.4 ? genDemoKindQ(d) : r<0.7 ? genPerseGenQ(d) : genDemoFaultQ();
  return r<0.2 ? genDemoKindGenQ(d) : r<0.35 ? genDemoKindQ(d) : r<0.55 ? genPerseGenQ(d) : r<0.75 ? genDemoFaultQ() : genDemoPickQ();
}

/* one entry point for the Advanced Studies sets, used by the exercise page
   and by the teacher's quiz */
function genAdvancedQ(setId, d){
  if(setId===22) return genSuppositionQ(d);
  if(setId===23) return genCompoundPropQ(d);
  if(setId===24) return genMoodReductionQ(d);
  if(setId===25) return genCompoundArgQ(d);
  if(setId===26) return genDemonstrationQ(d);
  return null;
}

/* ==================== ADVANCED STUDIES SETS: END ==================== */

/* ==================== EXERCISE: THE CATEGORICAL PROPOSITION (id 27) ==================== */
const CATPROP_RULES = 'Every categorical proposition has a quality (affirmative or negative) and a quantity (universal or particular), giving four forms: A (All S are P), E (No S are P), I (Some S are P), and O (Some S are not P). A term is distributed when the proposition speaks of every member of its class: A distributes the subject only, E distributes both terms, I distributes neither, and O distributes the predicate only. Singular propositions are treated as universal, and indefinite propositions take their quantity from their matter.';

const CATPROP_QQ_LABEL = {
  A: 'Universal affirmative',
  E: 'Universal negative',
  I: 'Particular affirmative',
  O: 'Particular negative'
};
const CATPROP_FORM_LABEL = {
  A: 'A (universal affirmative)',
  E: 'E (universal negative)',
  I: 'I (particular affirmative)',
  O: 'O (particular negative)'
};
const CATPROP_DIST_KEY = { A: 'subj', E: 'both', I: 'none', O: 'pred' };
const CATPROP_DIST_PLAIN = {
  subj: 'Subject only',
  pred: 'Predicate only',
  both: 'Both subject and predicate',
  none: 'Neither subject nor predicate'
};

/* Curated subject-predicate pairs, kept apart by the matter of the proposition,
   so that no standard-form sentence is false or absurd.
   Affirmative pairs (A and I): the predicate belongs to the subject in necessary
   matter (every oak is a tree) or in contingent matter (some philosophers are teachers).
   Negative pairs (E and O): the predicate is excluded from the subject.
   Only the indefinite items of Levels IV and V, which are deliberately about matter,
   use impossible matter ("Man is not a stone"). */
const CATPROP_AFF_PAIRS = [
  ['oaks', 'trees'],
  ['eagles', 'birds'],
  ['sparrows', 'birds'],
  ['whales', 'mammals'],
  ['triangles', 'polygons'],
  ['squares', 'rectangles'],
  ['horses', 'quadrupeds'],
  ['hounds', 'dogs'],
  ['cats', 'felines'],
  ['flowers', 'plants'],
  ['pines', 'evergreens'],
  ['circles', 'curved figures'],
  ['planets', 'heavenly bodies'],
  ['dogs', 'domestic animals'],
  ['rivers', 'bodies of water'],
  ['wolves', 'carnivores'],
  ['songbirds', 'creatures with wings'],
  ['violinists', 'musicians'],
  ['painters', 'artists'],
  ['sculptors', 'artists'],
  ['geometers', 'mathematicians'],
  ['wooden ships', 'vessels'],
  ['philosophers', 'teachers'],
  ['sailors', 'navigators'],
  ['librarians', 'readers'],
  ['historians', 'scholars'],
  ['carpenters', 'craftsmen'],
  ['astronomers', 'observers of the sky'],
  ['botanists', 'naturalists'],
  ['archers', 'marksmen'],
  ['mariners', 'travelers'],
  ['shepherds', 'herdsmen'],
  ['poets', 'teachers'],
  ['bakers', 'singers'],
  ['metals', 'precious objects'],
  ['gold coins', 'precious objects']
];

const CATPROP_NEG_PAIRS = [
  ['stones', 'living things'],
  ['reptiles', 'mammals'],
  ['circles', 'squares'],
  ['triangles', 'circles'],
  ['oaks', 'animals'],
  ['whales', 'birds'],
  ['rivers', 'mountains'],
  ['horses', 'birds'],
  ['trees', 'metals'],
  ['dogs', 'reptiles'],
  ['sparrows', 'fish'],
  ['planets', 'animals'],
  ['flowers', 'stones'],
  ['squares', 'triangles'],
  ['eagles', 'mammals'],
  ['cats', 'birds'],
  ['birds', 'songbirds'],
  ['dogs', 'brown things'],
  ['metals', 'precious objects'],
  ['sailors', 'tall people'],
  ['flowers', 'red things'],
  ['poems', 'rhyming poems'],
  ['promises', 'things that are kept'],
  ['students', 'diligent pupils'],
  ['rivers', 'rivers that flow north'],
  ['books', 'books with leather covers'],
  ['ships', 'ships that return to harbor'],
  ['musicians', 'violinists'],
  ['artists', 'sculptors'],
  ['trees', 'evergreens']
];

const CATPROP_PAIRS = CATPROP_AFF_PAIRS.concat(CATPROP_NEG_PAIRS);

function catPropPairFor(type, key){
  const aff = (type==='A' || type==='I');
  return catPropPick(key + (aff ? '-aff' : '-neg'), aff ? CATPROP_AFF_PAIRS : CATPROP_NEG_PAIRS, p => p[0] + '|' + p[1]);
}
/* One fitting pair for each of the four forms, for questions whose options are propositions. */
function catPropOptionPairs(schema){
  const sch = schema ? rand(CATPROP_SCHEMAS) : null;
  return TYPES.map(t => schema ? sch : catPropPairFor(t, 'cp-opt'));
}
function catPropOptionTexts(schema){
  return catPropOptionPairs(schema).map((pr, k) => catPropStdText(TYPES[k], pr[0], pr[1]));
}

const CATPROP_SCHEMAS = [
  ['S', 'P'], ['M', 'P'], ['S', 'M'], ['A', 'B'], ['B', 'C'], ['P', 'M']
];

function catPropStdText(type, s, p){
  if(type==='A') return 'All ' + s + ' are ' + p + '.';
  if(type==='E') return 'No ' + s + ' are ' + p + '.';
  if(type==='I') return 'Some ' + s + ' are ' + p + '.';
  return 'Some ' + s + ' are not ' + p + '.';
}

function catPropQQWhy(type, text){
  const q = text.replace(/\.$/, '');
  if(type==='A') return '“' + q + '” speaks of every member of the subject and affirms the predicate of it, so it is universal affirmative (A).';
  if(type==='E') return '“' + q + '” speaks of every member of the subject and denies the predicate of it, so it is universal negative (E).';
  if(type==='I') return '“' + q + '” speaks of only some members of the subject and affirms the predicate of them, so it is particular affirmative (I).';
  return '“' + q + '” speaks of only some members of the subject and denies the predicate of them, so it is particular negative (O).';
}

function catPropDistWhy(type, text, subj, pred){
  const q = text.replace(/\.$/, '');
  if(type==='A') return '“' + q + '” is an A proposition: it speaks of every member of “' + subj + ',” but not of every member of “' + pred + '.” Therefore only the subject (“' + subj + '”) is distributed.';
  if(type==='E') return '“' + q + '” is an E proposition: it excludes every member of “' + subj + '” from the whole class of “' + pred + '.” Therefore both subject and predicate are distributed.';
  if(type==='I') return '“' + q + '” is an I proposition: it speaks of only some members of “' + subj + '” and of only some members of “' + pred + '.” Therefore neither term is distributed.';
  return '“' + q + '” is an O proposition: it speaks of only some members of “' + subj + ',” but excludes them from the whole class of “' + pred + '.” Therefore only the predicate (“' + pred + '”) is distributed.';
}

/* Ordinary-speech items for Level IV and Level V.
   Every item follows the app's own cards and standard traditional doctrine:
   - "Not every / Not all" -> O (Prae Contradic)
   - "Only / None but" -> A with terms reversed (All P are S)
   - Singular propositions -> treated as universal (A or E)
   - Indefinite propositions -> quantity judged by matter (necessary -> A, contingent -> I, impossible negative -> E)
   - "Whoever / Whatever / Each / No one / Nothing" -> universal (A or E)
   - "Many / Most / Several / Certain" -> particular (I or O)
   - Equipollent negatives (John of St. Thomas: Post Contra, Prae postque Subalter)
*/
const CATPROP_ORDINARY = [
  /* Not every / Not all -> O */
  {lvl:4, cat:'notEvery', type:'O', text:'Not every bird flies.',
   subj:'birds', pred:'things that fly', std:'Some birds are not things that fly',
   note:'“Not every” negates a universal affirmative and yields its contradictory, “Some birds are not things that fly,” which is particular negative (O).'},
  {lvl:4, cat:'notEvery', type:'O', text:'Not all metals are heavy.',
   subj:'metals', pred:'heavy things', std:'Some metals are not heavy things',
   note:'“Not all” denies the universal affirmative and equals “Some metals are not heavy,” which is particular negative (O).'},
  {lvl:4, cat:'notEvery', type:'O', text:'Not every poem rhymes.',
   subj:'poems', pred:'things that rhyme', std:'Some poems are not things that rhyme',
   note:'“Not every” contradicts “All poems rhyme,” giving “Some poems do not rhyme,” which is particular negative (O).'},
  {lvl:4, cat:'notEvery', type:'O', text:'Not all snakes are venomous.',
   subj:'snakes', pred:'venomous creatures', std:'Some snakes are not venomous creatures',
   note:'“Not all” denies the universal affirmative and has the force of “Some snakes are not venomous,” which is particular negative (O).'},
  {lvl:4, cat:'notEvery', type:'O', text:'Not every promise is wise.',
   subj:'promises', pred:'wise things', std:'Some promises are not wise things',
   note:'“Not every” contradicts the universal affirmative and equals “Some promises are not wise,” which is particular negative (O).'},
  {lvl:5, cat:'notEvery', type:'O', text:'Not every ship that sails returns to harbor.',
   subj:'ships that sail', pred:'things that return to harbor', std:'Some ships that sail are not things that return to harbor',
   note:'Placing “not” before “every” contradicts the universal affirmative and gives a particular negative (O).'},

  /* Only / None but -> A with terms reversed (All P are S) */
  {lvl:4, cat:'exclusive', type:'A', text:'Only the brave deserve the fair.',
   subj:'those who deserve the fair', pred:'the brave', std:'All who deserve the fair are brave',
   note:'“Only” reverses the order of the terms in standard form: “All who deserve the fair are brave,” which is universal affirmative (A).'},
  {lvl:4, cat:'exclusive', type:'A', text:'Only citizens may vote.',
   subj:'those who may vote', pred:'citizens', std:'All who may vote are citizens',
   note:'“Only” puts “those who may vote” as the logical subject: “All who may vote are citizens,” which is universal affirmative (A).'},
  {lvl:4, cat:'exclusive', type:'A', text:'Only mammals nurse their young.',
   subj:'animals that nurse their young', pred:'mammals', std:'All animals that nurse their young are mammals',
   note:'In standard form “Only mammals nurse their young” becomes “All animals that nurse their young are mammals,” which is universal affirmative (A).'},
  {lvl:4, cat:'exclusive', type:'A', text:'None but the diligent pass the examination.',
   subj:'those who pass the examination', pred:'the diligent', std:'All who pass the examination are diligent',
   note:'“None but” works like “only” and translates into “All who pass the examination are diligent,” which is universal affirmative (A).'},
  {lvl:4, cat:'exclusive', type:'A', text:'None but members may enter the library.',
   subj:'those who may enter the library', pred:'members', std:'All who may enter the library are members',
   note:'“None but” reverses the terms into “All who may enter the library are members,” which is universal affirmative (A).'},
  {lvl:5, cat:'exclusive', type:'A', text:'None but rational animals laugh.',
   subj:'animals that laugh', pred:'rational animals', std:'All animals that laugh are rational animals',
   note:'“None but” translates into “All animals that laugh are rational animals,” a universal affirmative (A) whose logical subject is “animals that laugh.”'},
  {lvl:5, cat:'exclusive', type:'A', text:'Only squares are regular four-sided figures.',
   subj:'regular four-sided figures', pred:'squares', std:'All regular four-sided figures are squares',
   note:'“Only” reverses the terms into “All regular four-sided figures are squares,” a universal affirmative (A) distributing “regular four-sided figures.”'},

  /* Singular propositions -> universal (A or E) */
  {lvl:4, cat:'singular', type:'A', text:'Socrates is wise.',
   subj:'Socrates', pred:'wise beings', std:'Socrates is wise',
   note:'“Socrates” is a singular term, and because a singular proposition speaks of the whole of its subject, it is treated as universal affirmative (A).'},
  {lvl:4, cat:'singular', type:'A', text:'Aristotle is a philosopher.',
   subj:'Aristotle', pred:'philosophers', std:'Aristotle is a philosopher',
   note:'A singular affirmative proposition speaks of its whole subject, so it is treated as universal affirmative (A).'},
  {lvl:4, cat:'singular', type:'A', text:'Rome is in Italy.',
   subj:'Rome', pred:'places in Italy', std:'Rome is in Italy',
   note:'Because “Rome” is a single individual taken as a whole, this affirmative singular proposition is treated as universal affirmative (A).'},
  {lvl:4, cat:'singular', type:'E', text:'Socrates is not a poet.',
   subj:'Socrates', pred:'poets', std:'Socrates is not a poet',
   note:'A singular negative proposition speaks of the whole of its subject and denies the predicate, so it is treated as universal negative (E).'},
  {lvl:4, cat:'singular', type:'E', text:'This stone is not alive.',
   subj:'this stone', pred:'living things', std:'This stone is not alive',
   note:'“This stone” is a singular subject taken as a whole, and the copula is negative, so the proposition is treated as universal negative (E).'},
  {lvl:5, cat:'singular', type:'E', text:'Cicero was not a Greek.',
   subj:'Cicero', pred:'Greeks', std:'Cicero was not a Greek',
   note:'A singular negative proposition speaks of the whole of its individual subject and excludes it from the entire class of Greeks, so it is treated as universal negative (E).'},

  /* Indefinite propositions -> quantity judged by matter */
  {lvl:4, cat:'indef', type:'A', text:'Man is mortal.',
   subj:'men', pred:'mortal beings', std:'All men are mortal',
   note:'This proposition has no sign of quantity (it is indefinite). Because mortality belongs to man in necessary matter, it is taken as universal affirmative (A).'},
  {lvl:4, cat:'indef', type:'A', text:'A triangle has three sides.',
   subj:'triangles', pred:'three-sided figures', std:'All triangles are three-sided figures',
   note:'In necessary matter, where the predicate belongs to the subject by what it is, an indefinite affirmative proposition is taken as universal affirmative (A).'},
  {lvl:4, cat:'indef', type:'A', text:'Gold is a metal.',
   subj:'gold', pred:'metals', std:'All gold is metal',
   note:'Being a metal belongs to gold in necessary matter, so this indefinite affirmative proposition is taken as universal affirmative (A).'},
  {lvl:4, cat:'indef', type:'I', text:'Man is wise.',
   subj:'men', pred:'wise beings', std:'Some men are wise',
   note:'This proposition is indefinite. Because wisdom belongs to man in contingent matter (it may belong or not), it is taken as particular affirmative (I).'},
  {lvl:4, cat:'indef', type:'I', text:'Dogs are brown.',
   subj:'dogs', pred:'brown things', std:'Some dogs are brown',
   note:'Being brown belongs to dogs in contingent matter, so this indefinite proposition is taken as particular affirmative (I).'},
  {lvl:4, cat:'indef', type:'I', text:'Sailors are tall.',
   subj:'sailors', pred:'tall people', std:'Some sailors are tall',
   note:'Height belongs to sailors in contingent matter, so this indefinite proposition is taken as particular affirmative (I).'},
  {lvl:4, cat:'indef', type:'E', text:'Man is not a stone.',
   subj:'men', pred:'stones', std:'No men are stones',
   note:'Being a stone is impossible for man; in impossible matter, an indefinite negative proposition holds universally and is universal negative (E).'},
  {lvl:5, cat:'indef', type:'E', text:'A circle is not square.',
   subj:'circles', pred:'square figures', std:'No circles are square figures',
   note:'Being square is impossible for a circle, so this indefinite negative proposition in impossible matter is taken as universal negative (E).'},
  {lvl:5, cat:'indef', type:'A', text:'Fire is hot.',
   subj:'fire', pred:'hot things', std:'All fire is hot',
   note:'Heat belongs to fire in necessary matter, so this indefinite affirmative proposition is taken as universal affirmative (A).'},

  /* Whoever / Whatever / Each / No one / Nothing -> universal */
  {lvl:4, cat:'univ', type:'A', text:'Whoever seeks wisdom welcomes correction.',
   subj:'those who seek wisdom', pred:'those who welcome correction', std:'All who seek wisdom are those who welcome correction',
   note:'“Whoever” speaks of every person in the subject class and affirms the predicate, so the proposition is universal affirmative (A).'},
  {lvl:4, cat:'univ', type:'A', text:'Whatever breathes is alive.',
   subj:'things that breathe', pred:'living things', std:'All things that breathe are living things',
   note:'“Whatever” is a universal sign, making this a universal affirmative (A) proposition.'},
  {lvl:4, cat:'univ', type:'A', text:'Each oak grows from an acorn.',
   subj:'oaks', pred:'trees that grow from an acorn', std:'All oaks are trees that grow from an acorn',
   note:'“Each” refers to every individual member of the class, so the proposition is universal affirmative (A).'},
  {lvl:4, cat:'univ', type:'E', text:'No one who lies is trustworthy.',
   subj:'those who lie', pred:'trustworthy people', std:'No people who lie are trustworthy',
   note:'“No one” excludes the entire subject class from the predicate, so the proposition is universal negative (E).'},
  {lvl:4, cat:'univ', type:'E', text:'Nothing mortal endures forever.',
   subj:'mortal things', pred:'things that endure forever', std:'No mortal things are things that endure forever',
   note:'“Nothing” denies the predicate of every member of the subject class, so the proposition is universal negative (E).'},
  {lvl:5, cat:'univ', type:'E', text:'Not a single witness spoke against him.',
   subj:'witnesses', pred:'people who spoke against him', std:'No witnesses are people who spoke against him',
   note:'“Not a single” excludes every member of the subject class from the predicate, giving a universal negative (E).'},

  /* Many / Most / Several / Certain -> particular */
  {lvl:4, cat:'part', type:'I', text:'Many birds migrate in autumn.',
   subj:'birds', pred:'creatures that migrate in autumn', std:'Some birds are creatures that migrate in autumn',
   note:'“Many” speaks of only part of the class of birds, so in standard form this is particular affirmative (I).'},
  {lvl:4, cat:'part', type:'I', text:'Several pupils finished early.',
   subj:'pupils', pred:'people who finished early', std:'Some pupils are people who finished early',
   note:'“Several” marks a part of the class, not the whole, so the proposition is particular affirmative (I).'},
  {lvl:4, cat:'part', type:'I', text:'Certain metals melt at low heat.',
   subj:'metals', pred:'things that melt at low heat', std:'Some metals are things that melt at low heat',
   note:'“Certain” picks out some members of the class without speaking of all, so it is particular affirmative (I).'},
  {lvl:4, cat:'part', type:'O', text:'Many promises are not kept.',
   subj:'promises', pred:'things that are kept', std:'Some promises are not things that are kept',
   note:'“Many” is particular and “are not” is negative, so the proposition is particular negative (O).'},
  {lvl:4, cat:'part', type:'O', text:'Most rivers do not flow north.',
   subj:'rivers', pred:'things that flow north', std:'Some rivers are not things that flow north',
   note:'“Most” speaks of less than the whole class and denies the predicate, so in categorical form it is particular negative (O).'},
  {lvl:5, cat:'part', type:'I', text:'There are stars brighter than the sun.',
   subj:'stars', pred:'bodies brighter than the sun', std:'Some stars are bodies brighter than the sun',
   note:'“There are” asserts that at least some members of the subject class have the predicate, so it is particular affirmative (I).'},

  /* Equipollent negatives (John of St. Thomas: Post Contra & Prae postque Subalter) */
  {lvl:5, cat:'equip', type:'A', text:'No man is not mortal.',
   subj:'men', pred:'mortal beings', std:'All men are mortal',
   note:'By equipollence (a negative placed after “no”), “No man is not mortal” has the same force as “All men are mortal,” which is universal affirmative (A).'},
  {lvl:5, cat:'equip', type:'I', text:'Not every man is not wise.',
   subj:'men', pred:'wise beings', std:'Some men are wise',
   note:'By equipollence (negatives placed both before and after “every”), “Not every man is not wise” has the same force as “Some men are wise,” which is particular affirmative (I).'},
  /* “Every ... is not ...”: in the traditional Thomistic reading a negative placed after
     the subject and before the copula makes contraries equipollent, so the proposition is E. */
  {lvl:4, cat:'everyNot', type:'E', text:'Every man is not just.',
   subj:'men', pred:'just men', std:'No men are just',
   note:'In the traditional reading, “not” placed after “every” and before the verb gives the contrary, so “Every man is not just” has the same meaning as “No man is just,” which is universal negative (E).'},
  {lvl:4, cat:'everyNot', type:'E', text:'Every bird is not a fish.',
   subj:'birds', pred:'fish', std:'No birds are fish',
   note:'In the traditional reading, “not” placed after “every” and before the verb gives the contrary, so “Every bird is not a fish” has the same meaning as “No bird is a fish,” which is universal negative (E).'},
  {lvl:5, cat:'everyNot', type:'E', text:'Every promise is not kept.',
   subj:'promises', pred:'things that are kept', std:'No promises are things that are kept',
   note:'In the traditional reading, “Every promise is not kept” has the same meaning as “No promise is kept,” which is universal negative (E). “Not every promise is kept” would instead be particular negative (O).'},
  {lvl:5, cat:'everyNot', type:'E', text:'Every tree is not an animal.',
   subj:'trees', pred:'animals', std:'No trees are animals',
   note:'In the traditional reading, “not” placed after “every” and before the verb gives the contrary, so “Every tree is not an animal” has the same meaning as “No tree is an animal,” which is universal negative (E).'},
  {lvl:5, cat:'equip', type:'E', text:'Every stone is not alive.',
   subj:'stones', pred:'living things', std:'No stones are living things',
   note:'In the traditional reading, “not” placed after “every” and before the verb gives the contrary, so “Every stone is not alive” has the same meaning as “No stone is alive,” which is universal negative (E).'}
];

const _catPropHist = {};
function catPropPick(key, arr, idFn){
  const seen = _catPropHist[key] || (_catPropHist[key] = []);
  const fresh = arr.filter(x => seen.indexOf(idFn(x)) < 0);
  const pool = fresh.length ? fresh : arr;
  const pick = pool[Math.floor(Math.random() * pool.length)];
  seen.push(idFn(pick));
  const cap = Math.min(12, Math.max(4, Math.floor(arr.length * 0.55)));
  if(seen.length > cap) seen.shift();
  return pick;
}

/* Level 1: Quality and quantity of standard-form propositions */
function genCatPropL1(){
  const type = rand(TYPES);
  const pair = catPropPairFor(type, 'cp-pair');
  if(Math.random() < 0.6){
    const text = catPropStdText(type, pair[0], pair[1]);
    return mc4Make({
      prompt: text,
      options: TYPES.map(t => CATPROP_QQ_LABEL[t]),
      correct: CATPROP_QQ_LABEL[type],
      why: catPropQQWhy(type, text),
      rules: CATPROP_RULES,
      mcInstr: 'What are the quality and quantity of this proposition?'
    });
  }
  const opts = catPropOptionTexts(false);
  const correct = opts[TYPES.indexOf(type)];
  return mc4Make({
    promptRaw: '',
    options: opts,
    correct: correct,
    why: catPropQQWhy(type, correct),
    rules: CATPROP_RULES,
    mcInstr: 'Which proposition is ' + CATPROP_QQ_LABEL[type].toLowerCase() + '?'
  });
}

/* Level 2: Naming the form as A, E, I, or O */
function genCatPropL2(){
  const useSchema = Math.random() < 0.22;
  const type = rand(TYPES);
  const pair = useSchema
    ? catPropPick('cp-sch', CATPROP_SCHEMAS, p => p[0] + '|' + p[1])
    : catPropPairFor(type, 'cp-pair');
  if(Math.random() < 0.65){
    const text = catPropStdText(type, pair[0], pair[1]);
    return mc4Make({
      prompt: text,
      options: TYPES.map(t => CATPROP_FORM_LABEL[t]),
      correct: CATPROP_FORM_LABEL[type],
      why: catPropQQWhy(type, text),
      rules: CATPROP_RULES,
      mcInstr: 'Which form (A, E, I, or O) is this proposition?'
    });
  }
  const opts = catPropOptionTexts(useSchema);
  const correct = opts[TYPES.indexOf(type)];
  return mc4Make({
    promptRaw: '',
    options: opts,
    correct: correct,
    why: catPropQQWhy(type, correct),
    rules: CATPROP_RULES,
    mcInstr: 'Which proposition is an ' + type + ' proposition?'
  });
}

/* Level 3: Distribution of subject and predicate */
function genCatPropL3(){
  const r = Math.random();
  const useSchema = Math.random() < 0.22;
  const type = rand(TYPES);
  const pair = useSchema
    ? catPropPick('cp-sch', CATPROP_SCHEMAS, p => p[0] + '|' + p[1])
    : catPropPairFor(type, 'cp-pair');
  if(r < 0.58){
    const text = catPropStdText(type, pair[0], pair[1]);
    const optSubj = 'Only the subject (“' + pair[0] + '”)';
    const optPred = 'Only the predicate (“' + pair[1] + '”)';
    const optBoth = 'Both subject and predicate';
    const optNone = 'Neither subject nor predicate';
    const ans = type==='A' ? optSubj : type==='E' ? optBoth : type==='I' ? optNone : optPred;
    return mc4Make({
      prompt: text,
      options: [optSubj, optPred, optBoth, optNone],
      correct: ans,
      why: catPropDistWhy(type, text, pair[0], pair[1]),
      rules: CATPROP_RULES,
      mcInstr: 'Which terms are distributed in this proposition?'
    });
  }
  if(r < 0.82){
    const pairs = catPropOptionPairs(useSchema);
    const opts = pairs.map((pr, k) => catPropStdText(TYPES[k], pr[0], pr[1]));
    const right = pairs[TYPES.indexOf(type)];
    const correct = opts[TYPES.indexOf(type)];
    const ask = type==='A' ? 'its subject only'
              : type==='E' ? 'both its subject and its predicate'
              : type==='I' ? 'neither its subject nor its predicate'
              : 'its predicate only';
    return mc4Make({
      promptRaw: '',
      options: opts,
      correct: correct,
      why: catPropDistWhy(type, correct, right[0], right[1]),   /* the terms of the right answer itself */
      rules: CATPROP_RULES,
      mcInstr: 'Which proposition distributes ' + ask + '?'
    });
  }
  const ask = type==='A' ? 'its subject only'
            : type==='E' ? 'both its subject and its predicate'
            : type==='I' ? 'neither its subject nor its predicate'
            : 'its predicate only';
  const whyRule = type==='A' ? 'An A proposition (“All S are P”) speaks of every S, but not every P, so it distributes its subject only.'
                : type==='E' ? 'An E proposition (“No S are P”) excludes every S from every P, so it distributes both its subject and its predicate.'
                : type==='I' ? 'An I proposition (“Some S are P”) speaks of only some S and some P, so it distributes neither term.'
                : 'An O proposition (“Some S are not P”) speaks of only some S, but excludes them from every P, so it distributes its predicate only.';
  return mc4Make({
    promptRaw: '',
    options: TYPES.map(t => CATPROP_FORM_LABEL[t]),
    correct: CATPROP_FORM_LABEL[type],
    why: whyRule,
    rules: CATPROP_RULES,
    mcInstr: 'Which categorical form distributes ' + ask + '?'
  });
}

/* Level 4: Ordinary speech (quality, quantity, form, distribution) */
function genCatPropOrdItem(maxLvl, forceAspect){
  const pool = CATPROP_ORDINARY.filter(x => x.lvl <= maxLvl);
  const it = catPropPick('cp-ord-' + maxLvl, pool, x => x.text);
  const aspect = forceAspect || rand(['form', 'qq', 'dist']);
  if(aspect === 'qq'){
    return mc4Make({
      prompt: it.text,
      options: TYPES.map(t => CATPROP_QQ_LABEL[t]),
      correct: CATPROP_QQ_LABEL[it.type],
      why: it.note,
      rules: CATPROP_RULES,
      mcInstr: 'In standard categorical form, what are the quality and quantity of this proposition?'
    });
  }
  if(aspect === 'form'){
    return mc4Make({
      prompt: it.text,
      options: TYPES.map(t => CATPROP_FORM_LABEL[t]),
      correct: CATPROP_FORM_LABEL[it.type],
      why: it.note,
      rules: CATPROP_RULES,
      mcInstr: 'In standard categorical form, which form (A, E, I, or O) does this proposition have?'
    });
  }
  /* distribution */
  if(it.cat === 'exclusive'){
    const optSubj = 'Only “' + it.subj + '”';
    const optPred = 'Only “' + it.pred + '”';
    const optBoth = 'Both terms';
    const optNone = 'Neither term';
    return mc4Make({
      prompt: it.text,
      options: [optSubj, optPred, optBoth, optNone],
      correct: optSubj,
      why: it.note + ' Because “' + it.subj + '” is the subject of this A proposition, only “' + it.subj + '” is distributed.',
      rules: CATPROP_RULES,
      mcInstr: 'Which term is distributed when this proposition is put in standard categorical form?'
    });
  }
  const dk = CATPROP_DIST_KEY[it.type];
  const distTail = it.type==='A' ? ' As an A proposition, it distributes its subject only.'
                 : it.type==='E' ? ' As an E proposition, it distributes both its subject and its predicate.'
                 : it.type==='I' ? ' As an I proposition, it distributes neither term.'
                 : ' As an O proposition, it distributes its predicate only.';
  return mc4Make({
    prompt: it.text,
    options: ['subj', 'pred', 'both', 'none'].map(k => CATPROP_DIST_PLAIN[k]),
    correct: CATPROP_DIST_PLAIN[dk],
    why: it.note + distTail,
    rules: CATPROP_RULES,
    mcInstr: 'In standard categorical form, which terms are distributed in this proposition?'
  });
}

/* Level 5 contrast: pick one ordinary-speech proposition of a target form or distribution */
function genCatPropContrast(){
  const byType = {A:[], E:[], I:[], O:[]};
  CATPROP_ORDINARY.forEach(x => byType[x.type].push(x));
  const picks = {
    A: rand(byType.A),
    E: rand(byType.E),
    I: rand(byType.I),
    O: rand(byType.O)
  };
  const target = rand(TYPES);
  const chosen = picks[target];
  const opts = TYPES.map(t => picks[t].text);
  if(Math.random() < 0.5){
    return mc4Make({
      promptRaw: '',
      options: opts,
      correct: chosen.text,
      why: '“' + chosen.text.replace(/\.$/, '') + '” is the ' + target + ' proposition. ' + chosen.note,
      rules: CATPROP_RULES,
      mcInstr: 'Which of these propositions has the form ' + CATPROP_FORM_LABEL[target] + '?'
    });
  }
  const ask = target==='A' ? 'its subject only'
            : target==='E' ? 'both its subject and its predicate'
            : target==='I' ? 'neither its subject nor its predicate'
            : 'its predicate only';
  const distTail = target==='A' ? ' As an A proposition, it distributes its subject only.'
                 : target==='E' ? ' As an E proposition, it distributes both its subject and its predicate.'
                 : target==='I' ? ' As an I proposition, it distributes neither term.'
                 : ' As an O proposition, it distributes its predicate only.';
  return mc4Make({
    promptRaw: '',
    options: opts,
    correct: chosen.text,
    why: '“' + chosen.text.replace(/\.$/, '') + '” is the right choice. ' + chosen.note + distTail,
    rules: CATPROP_RULES,
    mcInstr: 'Which of these propositions distributes ' + ask + ' when put in standard form?'
  });
}

function genCatPropQ(d){
  if(d <= 1) return genCatPropL1();
  if(d === 2) return genCatPropL2();
  if(d === 3) return genCatPropL3();
  if(d === 4) return genCatPropOrdItem(4);
  /* Level V: all skills mixed with harder ordinary-speech and contrast cases */
  const r = Math.random();
  if(r < 0.42) return genCatPropOrdItem(5);
  if(r < 0.68) return genCatPropContrast();
  if(r < 0.84) return genCatPropL3();
  if(r < 0.92) return genCatPropL2();
  return genCatPropL1();
}

const QUIZ_MODE_SETS = new Set([5,6,7,8,11,12,13,14,16,19]);

function generateQuizQuestion(setId, diff, mode){
  const d = Math.max(1, Math.min(5, diff|0));
  const m = mode==='english' ? 'english' : 'letters';
  if(typeof resetSessionOneShots==='function'){ /* keep one-shots available across a quiz */ }
  if(ADVANCED_SET_IDS.indexOf(setId)>=0) return genAdvancedQ(setId, d);
  if(setId===20) return genDialecticQ(d);
  if(setId===21) return genFallacyQ(d);
  if(setId===1) return genPredicableQ(d);
  if(setId===2) return genCategoryQ(d);
  if(setId===3) return genDivQ(d);
  if(setId===4) return genDefQ(d);
  if(setId===27) return genCatPropQ(d);
  if(setId===5) return (Math.random()<0.45 && d>=2) ? genVenn2Q(d, m) : genVennQ(d, m);
  if(setId===6) return genImmediateQ(d, m);
  if(setId===7){
    const r = Math.random();
    if(r<0.4) return genModalEquipQ(d, m);
    if(r<0.75) return genModalSquareQ(d, m);
    return genModalSenseQ();
  }
  if(setId===8) return genVennSyllQ(d, m);
  if(setId===9) return genValidityQ(d, 'letters');
  if(setId===10) return genValidityQ(d, 'english');
  if(setId===11) return genConclusionQ(d, m);
  if(setId===12) return genHypQ(d, m, rand(['conj','disjS','disjI']));
  if(setId===13) return genHypQ(d, m, 'cond');
  if(setId===14) return genHypConclQ(d, m);
  if(setId===15){
    const r = Math.random();
    if(r<0.45) return genOrdinaryQ(d);
    if(r<0.72) return genWildHypQ(d);
    return genWildModalQ(d);
  }
  if(setId===16) return genModalSyllQ(d, m);
  if(setId===17) return genChainQ(d);
  if(setId===18) return genSoundnessQ(d);
  if(setId===19) return Math.random()<0.55 ? genEnthQ(d, m) : genEnthCuratedQ(d);
  return genValidityQ(d, m);
}

/* Two questions are the same when they print the same: the same instruction, the same question, and the same
   choices in any order. The printed form is compared, because the kinds of question keep their matter in
   different fields (an immediate inference in pr, p1 and p2, a chain in html), and a list of fields that
   misses one takes every question of that kind for a repeat (Dec 22, 2026). */
function quizFingerprint(q){
  if(!q) return '';
  const f = formatQuizItem(q);
  const plain = x => String(x||'').replace(/<svg[\s\S]*?<\/svg>/g,' ').replace(/<[^>]+>/g,' ').replace(/\s+/g,' ').trim();
  return [plain(f.instr), plain(f.stemHtml)].concat((f.choices||[]).map(c=>plain(c.text)).sort()).join('::');
}

function _shuffle(arr){
  const a = arr.slice();
  for(let i=a.length-1;i>0;i--){ const j=Math.floor(Math.random()*(i+1)); const t=a[i]; a[i]=a[j]; a[j]=t; }
  return a;
}
function _letters(){ return ['a','b','c','d','e','f']; }

/** Turn a generated question into printable stem + answer key fields. */
function formatQuizItem(q){
  const out = {
    kind: q.kind,
    sub: q.sub||'',
    instr: '',
    stemHtml: '',
    choices: null,       // [{letter, text}] or null
    workClass: '',       // s1/s2/s3 blank work area
    answerText: '',
    explainHtml: '',
    diagramHtml: ''      // for answer key (filled Venn)
  };
  const L = _letters();

  if(q.kind==='mc4'){
    out.instr = q.mcInstr || 'Choose the best answer.';
    if(q.ruleShow) out.stemHtml += `<div class="qrule">${q.ruleShow}</div>`;
    if(q.promptRaw) out.stemHtml += `<div class="qprompt">${q.promptRaw}</div>`;
    else if(q.prompt) out.stemHtml += `<div class="qprompt">“${q.prompt}”</div>`;
    const opts = _shuffle(q.options.slice());
    const ci = opts.indexOf(q.options[q.correctIdx]);
    // correctIdx is index into shuffled options array from mc4Make — but options
    // on q are already shuffled and correctIdx points into them. Re-shuffle for print.
    // Use the correct *string* as source of truth:
    const correctStr = q.options[q.correctIdx];
    const printOpts = _shuffle(q.options.slice());
    out.choices = printOpts.map((t,i)=>({letter:L[i], text:t}));
    const correctStrs = (q.correctIdxs||[q.correctIdx]).map(i=>q.options[i]);
    const anss = out.choices.filter(c=>correctStrs.indexOf(c.text)>=0);
    out.answerText = anss.length ? anss.map(a=>`(${a.letter}) ${a.text}`).join('; or ') : correctStr;
    out.explainHtml = q.why || '';
    return out;
  }

  if(q.kind==='validity' || q.kind==='ordinary' || q.kind==='wildmod' || q.kind==='chain' ||
     (q.kind==='hyp' && !q.prose)){
    out.instr = 'Is the following syllogism valid or invalid?';
    if(q.kind==='ordinary' || q.kind==='wildmod') out.instr = 'Is the argument below a valid syllogism?';
    if(q.kind==='chain') out.instr = 'Is the whole chain valid, or does some link fail?';
    if(q.prose) out.stemHtml = `<div class="qprompt">“${q.prose}”</div>`;
    else if(q.html) out.stemHtml = `<div class="argblock">${q.html}</div>`;
    else if(q.lines) out.stemHtml = `<div class="argblock">${q.lines.map(l=>l+'.').join('<br>')}<br><span class="therefore">∴</span> ${q.concl}.</div>`;
    out.choices = [{letter:'a', text:'Valid'},{letter:'b', text:'Invalid'}];
    out.answerText = q.valid ? '(a) Valid' : '(b) Invalid';
    if(!q.valid && typeof mistakeNoteValidity==='function'){
      try{ out.explainHtml = mistakeNoteValidity(q, 'english') || ''; }catch(e){}
    } else if(q.valid) out.explainHtml = 'The form is valid.';
    return out;
  }

  if(q.kind==='hyp' && q.prose){
    out.instr = 'Is this syllogism valid or invalid?';
    out.stemHtml = `<div class="qprompt">“${q.prose}”</div>`;
    out.choices = [{letter:'a', text:'Valid'},{letter:'b', text:'Invalid'}];
    out.answerText = q.valid ? '(a) Valid' : '(b) Invalid';
    return out;
  }

  if(q.kind==='soundness'){
    out.instr = 'Is the argument valid in form, and are its premises in fact true?';
    out.stemHtml = `<div class="argblock">${q.lines[0]}.<br>${q.lines[1]}.<br><span class="therefore">∴</span> ${q.concl}.</div>`;
    out.choices = [
      {letter:'a', text:'Valid & sound'},
      {letter:'b', text:'Valid, unsound'},
      {letter:'c', text:'Invalid'}
    ];
    const map = {sound:'(a) Valid & sound', unsound:'(b) Valid, unsound', invalid:'(c) Invalid'};
    out.answerText = map[q.answer] || q.answer;
    try{ out.explainHtml = mistakeNoteSound(q, q.answer) || ''; }catch(e){ out.explainHtml = ''; }
    return out;
  }

  if(q.kind==='modsyll'){
    out.instr = 'In what mode, if any, does the conclusion follow?';
    out.stemHtml = `<div class="argblock">${q.mlines[0]}.<br>${q.mlines[1]}.<br><span class="therefore">∴</span> ${q.concl} <em>(in what mode?)</em></div>`;
    out.choices = MODSYLL_LABELS.map((t,i)=>({letter:L[i], text:t}));
    const ix = MODSYLL_VALUES.indexOf(q.answer);
    out.answerText = ix>=0 ? `(${L[ix]}) ${MODSYLL_LABELS[ix]}` : q.answer;
    return out;
  }

  if(q.kind==='modal'){
    if(q.sub==='equip'){
      out.instr = 'Are these two expressions equipollent, that is, equal in force and in the same corner of the square?';
      out.stemHtml = `<div class="qprompt">“${q.t1}.”<br><em>and</em><br>“${q.t2}.”</div>`;
      out.choices = [{letter:'a', text:'Equipollent'},{letter:'b', text:'Not equipollent'}];
      out.answerText = q.valid ? '(a) Equipollent' : '(b) Not equipollent';
      out.explainHtml = q.valid
        ? `Both reduce to <strong>${CORNER_NAME[q.c1]}</strong>.`
        : `First → <strong>${CORNER_NAME[q.c1]}</strong>; second → <strong>${CORNER_NAME[q.c2]}</strong>.`;
    } else if(q.sub==='msq'){
      out.instr = 'What does the modal square determine?';
      out.stemHtml = `<div class="qprompt">Suppose it is <strong>${q.given==='T'?'true':'false'}</strong> that:<br>“${q.t1}.”<br>What then of:<br>“${q.t2}”?</div>`;
      out.choices = [{letter:'a',text:'True'},{letter:'b',text:'False'},{letter:'c',text:'Undetermined'}];
      const map = {T:'(a) True', F:'(b) False', U:'(c) Undetermined'};
      out.answerText = map[q.answer] || q.answer;
    } else {
      out.instr = 'In which sense is this proposition true?';
      out.stemHtml = `<div class="qprompt">“${q.item.sent}.”</div>`;
      out.choices = SENSE_LABELS.map((t,i)=>({letter:L[i], text:t}));
      const ix = SENSE_VALUES.indexOf(q.answer);
      out.answerText = ix>=0 ? `(${L[ix]}) ${SENSE_LABELS[ix]}` : q.answer;
      out.explainHtml = q.item.why || '';
    }
    return out;
  }

  if(q.kind==='imm'){
    if(q.sub==='op'){
      /* every equipollence item gets the same instruction, so the wording does not tell which have none */
      out.instr = q.op==='equipollent'
        ? 'Does this placing of the negative make an equipollent of an opposed proposition? If it does, give it in standard form; if not, write “none.”'
        : `Give the ${immOpName(q)} in standard form (or “none”).`;
      out.stemHtml = `<div class="qprompt">${q.note ? q.note+' ' : ''}${q.stem || immPropText(q.pr)}.</div>`;
      out.workClass = 's1';
      out.answerText = q.expected ? immPropText(q.expected) : 'none';
      if(q.perAcc) out.explainHtml = 'Per accidens (quantity weakens).';
    } else {
      out.instr = 'What truth-value does the square of opposition assign?';
      out.stemHtml = `<div class="qprompt">Suppose it is <strong>${q.given==='T'?'true':'false'}</strong> that:<br>“${immPropText(q.p1)}.”<br>What then of:<br>“${immPropText(q.p2)}”?</div>`;
      out.choices = [{letter:'a',text:'True'},{letter:'b',text:'False'},{letter:'c',text:'Undetermined'}];
      const map = {T:'(a) True', F:'(b) False', U:'(c) Undetermined'};
      out.answerText = map[q.answer] || q.answer;
    }
    return out;
  }

  if(q.kind==='conclusion' || q.kind==='hypc'){
    out.instr = 'What conclusion, if any, follows? (Standard form, or “none”.)';
    out.stemHtml = `<div class="argblock">${q.lines[0]}.<br>${q.lines[1]}.<br><span class="therefore">∴</span> <em>?</em></div>`;
    out.workClass = 's1';
    if(q.kind==='hypc') out.answerText = hcNothing(q) ? 'none'
      : q.style==='prop' ? pPropText(q.expectedProp) : hcCompText(q, q.expected);
    else if(q.none || !q.accepted || !q.accepted.length) out.answerText = 'none';
    else out.answerText = q.accepted.map(a=>a.text || a).join('; or ');
    return out;
  }

  if(q.kind==='enth'){
    out.instr = 'What premise is left unsaid? (Standard form, or “none”.)';
    out.stemHtml = `<div class="qprompt">“${q.prose}”</div>`;
    out.workClass = 's2';
    if(q.none || !q.accepted || !q.accepted.length) out.answerText = 'none';
    else out.answerText = q.accepted.map(a=>a.text || a).join('; or ');
    if(q.why) out.explainHtml = q.why;
    return out;
  }

  if(q.kind==='venn'){
    out.instr = 'Diagram what the proposition asserts (shade empty regions; place an × in the region a particular proposition marks).';
    const labels = {A:termLabel(q.left), B:termLabel(q.right)};
    out.stemHtml = `<div class="qprompt">${q.sentence}.</div>` + _blankVenn2(labels);
    out.workClass = '';
    const cm = vennStateToMarks(q.correct);
    out.diagramHtml = _keyVenn(V2, labels, cm.shaded, cm.xs);
    const DESC = {A:'shade subject outside predicate', E:'shade the overlap', I:'× in the overlap', O:'× in subject outside predicate'};
    out.answerText = `Form ${q.type}: ${DESC[q.type]}.`;
    return out;
  }

  if(q.kind==='venn3'){
    out.instr = q.sub==='pair'
      ? 'Diagram what the two premises together assert.'
      : 'Diagram the full syllogism (shade universals; mark × or ⊗ where needed).';
    const lines = (q.lines||[]).map(l=>l+'.').join('<br>');
    const concl = q.concl ? `<br><span class="therefore">∴</span> ${q.concl}.` : '';
    const key = q.sub==='syll' ? `<div class="venn-key" style="font-size:12px; font-style:italic; color:#555">${VENN_KEY}</div>` : '';
    const labels = {S:termLabel(q.roles.S), P:termLabel(q.roles.P), M:termLabel(q.roles.M)};
    out.stemHtml = `<div class="argblock">${lines}${concl}</div>` + _blankVenn3(labels) + key;
    out.diagramHtml = _keyVenn(V3, labels, q.diag.shaded, q.diag.xs) + key;
    out.answerText = q.sub==='syll'
      ? `Valid ${q.name || (q.mood+'-'+q.fig)}.`
      : 'See diagram.';
    return out;
  }

  // fallback
  out.instr = 'Answer the question.';
  out.stemHtml = `<div class="qprompt">${q.prose || q.sentence || JSON.stringify(q.kind)}</div>`;
  out.workClass = 's1';
  out.answerText = '(See instructor.)';
  return out;
}

/* The marked diagram in a printed answer key (T, 23 Dec 2026). A printed page has none of the course's colours, and the
   dashboard's print page keeps only plain shapes (no masks, patterns or variables), so svgVenn came out there without
   its circles or solid black. This draws the same diagram, in the same places, from plain lines with their own colours:
   the hatching is worked out line by line, keeping only the stretches that lie in a shaded region. */
function _keyVenn(layout, labels, shaded, xs){
  const cs = layout.circles, keys = Object.keys(cs), off = Array.from(shaded).map(r=>keys.filter(k=>r.includes(k)).join());
  const cell = (x,y)=>keys.filter(k=>(x-cs[k].x)**2+(y-cs[k].y)**2 < cs[k].r**2).join();
  const n = v=>Math.round(v*10)/10;
  let d = '';
  for(let c=10; off.length && c<layout.W+layout.H; c+=10){        // the lines x + y = c
    let from = null;
    for(let x=Math.max(0,c-layout.H); ; x+=0.5){
      const on = x<=Math.min(layout.W,c) && off.includes(cell(x,c-x));
      if(on && from===null) from = x;
      if(!on && from!==null){ if(x-from>1) d += `M${n(from)} ${n(c-from)}L${n(x-0.5)} ${n(c-x+0.5)}`; from = null; }
      if(x>Math.min(layout.W,c)) break;
    }
  }
  const text = (x,y,size,s,more)=>`<text x="${x}" y="${y}" font-size="${size}" text-anchor="middle" ${more}>${s}</text>`;
  const labs = keys.map(k=>{
    const s = String(labels[k]), p = layout.lab[k];
    return text(p[0], p[1], s.length>18 ? 14 : s.length>13 ? 17 : 22, s, 'font-style="italic" fill="#333"');
  }).join('');
  const marks = (xs||[]).map(x=>{
    const regs = (x.regions||[]).filter(r=>layout.cent[r]);
    const open = regs.length>1 || x.kind==='ambig' || x.kind==='border', imp = x.kind==='import';
    return regs.map(r=>text(layout.cent[r][0], layout.cent[r][1]+(open?6:9), open ? 20 : imp ? 24 : 28,
      (imp?'⊗':'×')+(open?'?':''), 'font-weight="bold" fill="#111"')).join('');
  }).join('');
  return `<svg class="venn" viewBox="0 0 ${layout.W} ${layout.H}" xmlns="http://www.w3.org/2000/svg">`
    + (d ? `<path d="${d}" fill="none" stroke="#777" stroke-width="1.6"/>` : '')
    + keys.map(k=>`<circle cx="${cs[k].x}" cy="${cs[k].y}" r="${cs[k].r}" fill="none" stroke="#222" stroke-width="2"/>`).join('')
    + labs + marks + '</svg>';
}

/* the blank circles carry the question's own terms, each circle named as in the key (T, 23 Dec 2026) */
function _blankVenn2(labels){
  return `<svg class="blank-venn" viewBox="0 0 440 290" xmlns="http://www.w3.org/2000/svg">
    <circle cx="170" cy="150" r="90" fill="none" stroke="#333" stroke-width="1.5"/>
    <circle cx="270" cy="150" r="90" fill="none" stroke="#333" stroke-width="1.5"/>
    <text x="110" y="40" font-size="14" font-style="italic" text-anchor="middle" fill="#555">${labels.A}</text>
    <text x="330" y="40" font-size="14" font-style="italic" text-anchor="middle" fill="#555">${labels.B}</text>
  </svg>`;
}
function _blankVenn3(labels){
  return `<svg class="blank-venn" viewBox="0 0 420 358" xmlns="http://www.w3.org/2000/svg">
    <circle cx="155" cy="138" r="95" fill="none" stroke="#333" stroke-width="1.5"/>
    <circle cx="265" cy="138" r="95" fill="none" stroke="#333" stroke-width="1.5"/>
    <circle cx="210" cy="233" r="95" fill="none" stroke="#333" stroke-width="1.5"/>
    <text x="92" y="28" font-size="14" font-style="italic" text-anchor="middle" fill="#555">${labels.S}</text>
    <text x="328" y="28" font-size="14" font-style="italic" text-anchor="middle" fill="#555">${labels.P}</text>
    <text x="210" y="348" font-size="14" font-style="italic" text-anchor="middle" fill="#555">${labels.M}</text>
  </svg>`;
}

/* export for testing in Node */
if(typeof module!=='undefined' && module.exports){
  module.exports = {VALID, SUBALTERN, FIG_POS, isValidSyll, violations, moodName,
    genValidityQ, genConclusionQ, genOrdinaryQ, parseAnswer, normTerm,
    checkConclusionAnswer, acceptedConclusions, pickValid, pickInvalid,
    makeTerms, propText, premiseTerms, singularOption, DIFF, TYPES,
    diagram3, diagramSyllogism, conclSatisfiedFor, tryImport, svgVenn, V2, V3, REGIONS3,
    genVennQ, checkVenn, vennMistake, vennStateToMarks, termKey,
    mistakeNoteValidity, mistakeNoteConclusion, termLabel,
    diagToState, genVenn2Q, genVennSyllQ, checkVenn3, vennMistake3,
    VENN_KEY, VENN_KEY1, vennKeyHtml, importPremise, importExplain, modalConclusion, modalRuleClause, modalPairs, MODAL_NONE_NOTE,
    KB_ATOMS, MATH_TERMS, MATH_KEYS, MATH_EXT, propTruth, counterexample,
    genSoundnessQ, mistakeNoteSound,
    KB_DOMAINS, DOM_KEYS, DOM_EXT, ETH_ATOMS, ETH_TERMS, SOUL_ATOMS, SOUL_TERMS,
    genDefQ, genDivQ, genDivComputedQ, divVerdict, divFaults, DIV_SOUND_LIST, DIV_OPTS, DIV_OPT_OF,
    mc4Make, divText, DEF_ITEMS, DEF_RULE_META, DEF_KIND_STOCK, genDefRuleQ, genDefKindQ,
    DIV_STOCK, DIV_RULE_META, DIVKIND_STOCK, genDivRuleQ, genDivKindQ,
    genPredicableQ, genPredIdentifyQ, genPredPrincipleQ, genPredSortQ, PRED_ITEMS, PRED_DOCTRINE, PRED_NAME, PRED_PRINCIPLES, PRED_SWAP, PRED_PAIRS, PRED_SORT_OPTS,
    genCategoryQ, genCatNameQ, genCatWhichWordQ, genCatPrincipleQ, CAT_WORDS, CAT_KEYS, CAT_NAME, CAT_DOCTRINE, CAT_PRINCIPLES,
    resetSessionOneShots, genChainQ,
    genFallacyQ, genFalNameQ, genFalSideQ, genFalAppearQ, genFalDefectQ, genFalAnswerQ,
    genFalPrincipleQ, genFalDoctrineQ, genFalDisputationQ, genFalMetaQ,
    FAL_KINDS, FAL_ITEMS, FAL_KEYS, DISP_ITEMS, META_ITEMS, FAL_PRINCIPLES, FAL_DOCTRINE,
    genDialecticQ, genDialTopicQ, genDialEndoxQ, genDialResponseQ, genDialDoctrineQ,
    genDialInventQ, genDialMaximQ, INVENT_ITEMS,
    TOPICS, DIAL_TOPICS, ENDOX_ITEMS, RESP_ITEMS, DIAL_DOCTRINE,
    immProp, immPropText, applyImmOp, SQ_PAIR, sqAnswer, genImmediateQ,
    parseImmAnswer, checkImm, immOpName, relText, immMarks, immMistakeOp, immMistakeTruth,
    readout2, readout3, cellDesc3, spConsequences,
    hcCells, hcExcluded, hcOpen, hcConcl, hcMinorConcl, hcBuild, genHypQ, genHypConclQ,
    checkHypAnswer, hypMistake, hypcMistake, HYP_MOODS, HYP_INFO, hypMoodKey, hcCompText,
    hcBuildProp, contraProp, pPropText, hcNothing,
    cornerOf, exprText, cornerClean, cornerPhrase, genModalEquipQ, genModalSquareQ,
    genModalSenseQ, genModalSyllQ, modalEquipMistake, modalSquareMistake, modalSyllMistake,
    modalSenseNote, MODAL_GLOSS,
    enthCandidates, genEnthQ, checkEnthAnswer, enthMistake, genEnthCuratedQ, ENTH_POOL,
    MSQ_PAIR, SENSE_POOL, MOD_RANK, M_CORNERS, modalSquareSvg, SENSE_VALUES, MODSYLL_VALUES,
    proseWrap, genWildHypQ, genWildModalQ,
    BURIDAN_NOTE, EMPTY_KINDS, ADVANCED_SET_IDS, genAdvancedQ, genSuppositionQ, SUPP_ITEMS,
    genCatPropQ, CATPROP_ORDINARY, CATPROP_PAIRS, CATPROP_AFF_PAIRS, CATPROP_NEG_PAIRS,
    QUIZ_MODE_SETS, generateQuizQuestion, quizFingerprint, formatQuizItem};
}

