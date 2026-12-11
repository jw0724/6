/* Our Seasons choice diversity v0.63. Pure selector, plus adapter for existing game. */
(function(root){
'use strict';
const norm=x=>String(x??'').trim();
function gameKey(a){const explicit=norm(a.gameFamily||a.minigameFamily);if(explicit)return explicit;const arc=norm(a.arc),match=/^s22-\d+-(\d+)$/.exec(arc);return match?'s22-mechanic-'+match[1]:arc;}
function clean(pool){let ids=new Set();return pool.filter(a=>a&&a.id&&!ids.has(a.id)&&ids.add(a.id));}
function valid(board,pool,n){const ids=new Set(),games=new Set(),by=new Set(pool.map(a=>a.id));return board.length===Math.min(n,pool.length)&&board.every(a=>{if(!a||!by.has(a.id)||ids.has(a.id))return false;const g=gameKey(a);if(g&&games.has(g))return false;ids.add(a.id);if(g)games.add(g);return true;});}
function select({pool,history=[],size=4,rest=null,focus=null,preferred=[],exposure={},gameExposure={},targetGames=null,random=Math.random}){
 pool=clean(pool).filter(a=>a.id!==rest?.id);history=history.slice(-12);const chosen=rest?[rest]:[], usedGames=new Set(), usedCats=new Set(), usedTopics=new Set();const capacity=Math.max(0,size-chosen.length);
 const prior=new Map(),gamePrior=new Map(),counts=new Map();history.forEach((b,i)=>{for(const id of b.ids||[]){prior.set(id,i);counts.set(id,(counts.get(id)||0)+1);}for(const g of b.games||[])gamePrior.set(g,i);});
 const age=id=>prior.has(id)?history.length-prior.get(id):99;
 const ga=g=>gamePrior.has(g)?history.length-gamePrior.get(g):99;
 const noise=new Map(pool.map(a=>[a.id,random()])); const prefs=new Set(preferred);
 for(let i=0;i<capacity;i++){
  let c=pool.filter(a=>!chosen.some(x=>x.id===a.id)&&(!gameKey(a)||!usedGames.has(gameKey(a)))); if(!c.length)break;
  // Never repeat a recent choice when a fully fresh alternative is available.
  const fresh=c.filter(a=>age(a.id)>3);if(fresh.length)c=fresh;else {const old=Math.max(...c.map(a=>age(a.id)));c=c.filter(a=>age(a.id)===old);}
  const gameFresh=c.filter(a=>!gameKey(a)||ga(gameKey(a))>1);if(gameFresh.length)c=gameFresh;
  if(targetGames!==null){const want=usedGames.size<targetGames;const mode=c.filter(a=>!!gameKey(a)===want);if(mode.length)c=mode;}
  const topicFresh=c.filter(a=>!a.topic64||!usedTopics.has(a.topic64));if(topicFresh.length)c=topicFresh;
  const least=Math.min(...c.map(a=>exposure[a.id]||0));const rare=c.filter(a=>(exposure[a.id]||0)===least);if(rare.length)c=rare;
  const catFresh=c.filter(a=>!usedCats.has(a.primary||a.category||a.id));if(catFresh.length)c=catFresh;
  function score(a){const g=gameKey(a);return Math.min(10,age(a.id))*5-(counts.get(a.id)||0)*4+(g?Math.min(5,ga(g))*2-Math.min(15,(gameExposure[g]||0)*.3):0)+(a.primary===focus?7:0)+(prefs.has(a.id)?6:0)+noise.get(a.id);}
  c.sort((a,b)=>score(b)-score(a));const a=c[0];chosen.push(a);const g=gameKey(a);if(g)usedGames.add(g);usedCats.add(a.primary||a.category||a.id);if(a.topic64)usedTopics.add(a.topic64);
 }
 return chosen;
}
function snapshot(board){const real=board.filter(a=>a.id!=='rest');return {ids:real.map(a=>a.id),games:real.map(gameKey).filter(Boolean)};}
root.SeasonChoice63={select,valid,gameKey,snapshot,clean};
if(typeof options!=='function'||typeof ACT==='undefined'||typeof PRE_ACT==='undefined')return;
const previous=options;
options=function(){
 if(!s)return [];
 if(s.phase==='life'&&s.health29?.recovery>0)return previous();
 const pre=s.phase==='prenatal',rest=pre?null:ACT.find(a=>a.id==='rest');
 const pool=clean(pre?PRE_ACT:ACT.filter(available17));const all=rest?[rest,...pool]:pool;
 const by=new Map(all.map(a=>[a.id,a]));const saved=(s.offers||[]).map(id=>by.get(id));
 // An unchanged valid board stays fixed across rendering and save/load. Short boards are valid only when no unique game slot remains.
 const key=JSON.stringify([s.phase,s.actions,s.turns,s.date]);
 const state=s.choiceDiversity63&&typeof s.choiceDiversity63==='object'?s.choiceDiversity63:(s.choiceDiversity63={history:[],key:null,board:[]});
 if(!Array.isArray(state.history))state.history=[];state.exposure??={};state.gameExposure??={};
 const maxSlots=Math.min(4,(rest?1:0)+pool.filter(a=>!gameKey(a)).length+new Set(pool.map(gameKey).filter(Boolean)).size);
 const stable=valid(saved,all,maxSlots)&&(!rest||saved[0]?.id===rest.id);
 if(stable&&state.key===key&&JSON.stringify(state.board)===JSON.stringify(s.offers))return saved;
 // Migrate an old save: retain its valid board; repair only invalid/duplicate boards.
 let board;
 if(stable&&state.key===null)board=saved;
 else {
  const oldHist=Array.isArray(s.recentOffers10)?s.recentOffers10.slice():[];
  let planned=[];
  if(!s.pending){try{planned=previous()||[];}catch(e){console.warn('choice63 previous',e);}}
  const history=state.history.slice(-12);
  if(!history.length&&oldHist.length){for(let j=0;j<oldHist.length;j+=3){const ids=oldHist.slice(j,j+3);history.push({ids,games:ids.map(id=>by.get(id)).filter(Boolean).map(gameKey).filter(Boolean)});}}
  board=select({pool,history,rest,focus:pre?null:state17()?.focus,exposure:state.exposure,gameExposure:state.gameExposure,targetGames:root.SeasonContent64Data?1:null,preferred:planned.filter(a=>a?.moment37||a?.season||a?.jointNpc).map(a=>a.id)});
 }
 s.offers=board.map(a=>a.id);s.recentOffers=board.filter(a=>a.id!=='rest').map(a=>a.id);
 const snap=snapshot(board);
 if(state.key===key&&state.history.length){const prior=state.history[state.history.length-1];for(const id of prior.ids||[])state.exposure[id]=Math.max(0,(state.exposure[id]||0)-1);for(const g of prior.games||[])state.gameExposure[g]=Math.max(0,(state.gameExposure[g]||0)-1);state.history[state.history.length-1]=snap;}else state.history.push(snap);
 for(const id of snap.ids)state.exposure[id]=(state.exposure[id]||0)+1;for(const g of snap.games)state.gameExposure[g]=(state.gameExposure[g]||0)+1;
 state.history=state.history.slice(-12);state.key=key;state.board=s.offers.slice();s.recentOffers10=state.history.flatMap(b=>b.ids).slice(-22);
 return board;
};
})(typeof window!=='undefined'?window:globalThis);
