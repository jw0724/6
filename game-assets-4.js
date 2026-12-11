
(()=>{'use strict';
Object.assign(CG31,{"springstudy":{"title":"벚꽃빛 공부방","src":"./assets/backgrounds/game-assets-4-001-d9d6881400.webp"},"familyplay":{"title":"가족과 노는 오후","src":"./assets/backgrounds/game-assets-4-002-dd71afa620.webp"},"summerwalk":{"title":"여름날의 산책","src":"./assets/backgrounds/game-assets-4-003-3bff237d57.webp"},"relay":{"title":"이어달리기의 순간","src":"./assets/backgrounds/game-assets-4-004-139f81b6c6.webp"},"autumnfair":{"title":"가을 축제의 추억","src":"./assets/backgrounds/game-assets-4-005-16f0d29ca6.webp"},"springcloset":{"title":"봄날의 옷장","src":"./assets/backgrounds/game-assets-4-006-8e749f78e7.webp"},"winterlibrary":{"title":"겨울 도서관의 저녁","src":"./assets/backgrounds/game-assets-4-007-34c2ce0b69.webp"},"rainfriend":{"title":"비 오는 날의 우산","src":"./assets/backgrounds/game-assets-4-008-910238af68.webp"},"familydinner":{"title":"가족과 함께한 저녁","src":"./assets/backgrounds/game-assets-4-009-ff8673c317.webp"}});
const keys36=new Set(["springstudy", "familyplay", "summerwalk", "relay", "autumnfair", "springcloset", "winterlibrary", "rainfriend", "familydinner"]);
const beforeKey=artKey31;
function context36(){let host=app.querySelector('.scene');let fixed={day:'낮',sunset:'저녁',night:'밤',dawn:'새벽'};return {season:seasonAt(s.date)[0],age:age()[0],weather:weather18(),time:fixed[settings.dayCycle16]||host?.dataset.time16||'낮',family:s.family};}
function select36(name,scene,ctx,p=null){
 const {age:y,season:k,time:t,weather:w,family:f}=ctx;let n=String(name||'');let evening=t==='저녁'||t==='밤';
 if(y<1||s?.phase!=='life')return null;
 if(y>=12&&k==='autumn'&&(p?.id==='school'&&p.kind==='festival'||/학교 축제|축제 부스|축제 주방|축제 전날/.test(n)))return 'autumnfair';
 if(y>=12&&k==='autumn'&&(p?.id==='school'&&p.kind==='sport'||/계주|이어달리기|체육대회/.test(n)))return 'relay';
 if(y>=12&&k==='winter'&&evening&&(/도서관|독서|책 읽/.test(n)||scene==='library32'))return 'winterlibrary';
 if(y>=12&&k==='spring'&&w==='비'&&/친구|우산|등굣길/.test(n)&&/친구|우산/.test(n))return 'rainfriend';
 if(y>=12&&k==='summer'&&t==='낮'&&/산책|동네 탐험/.test(n))return 'summerwalk';
 if(y>=12&&k==='spring'&&t==='낮'&&/공부|학습|자습|복습|오답|예습/.test(n)&&!['library32','classroom32','classroom','computer32','lab32'].includes(scene))return 'springstudy';
 if(y>=1&&y<6&&k==='spring'&&t==='낮'&&f==='양부모'&&/부모|가족|보호자/.test(n)&&/놀이|놀|시간/.test(n))return 'familyplay';
 if(y>=12&&k==='spring'&&evening&&f==='양부모'&&/가족/.test(n)&&/식사|저녁|시간/.test(n))return 'familydinner';
 return null;
}
// Context-specific activities use the original growth system and expose the illustrations in actual play.
const moments36=[
 ['springstudy','봄날 창가에서 공부하기','spring',12,19,'bedroom','지능','학습',3],
 ['familyplay','가족과 장난감 놀이','spring',1,5,'nursery','사회성','소통',-2],
 ['summerwalk','여름 동네 산책','summer',12,19,'seasonwalk','신체','운동',-2],
 ['relay','가을 이어달리기 연습','autumn',12,19,'track','신체','운동',2],
 ['autumnfair','가을 축제 부스 준비','autumn',12,19,'festival','사회성','소통',1],
 ['winterlibrary','겨울 도서관 독서','winter',12,19,'classroom','지능','학습',1],
 ['rainfriend','친구와 우산을 쓰고 걷기','spring',12,19,'seasonwalk','사회성','소통',-2],
 ['familydinner','가족과 저녁 식사','spring',12,19,'living','사회성','소통',-2]
].map(([key,name,season,min,max,scene,primary,skill,stress])=>({id:'moment36-'+key,name,desc:'계절 한정 활동',season,ageMin:min,ageMax36:max,stages:min<6?['영유아기']:['중학교','고등학교'],scene,primary,secondary:primary==='지능'?'창의성':'매력',skill,min:0,min2:0,stageActivity:true,moment36:key,effects:{stat:{[primary]:1.7},skill:{[skill]:1.4},stress,...(key.startsWith('family')?{relation:2}:{})},resultGood:name+' · 소중한 일상의 한 장면이 되었다.',resultBad:name+' · 천천히 일정을 마무리했다.'}));
ACT.push(...moments36);STAGE_ACTIVITY.push(...moments36);
const oldAvailable=available17;available17=function(a){if(!oldAvailable(a))return false;if(!a.moment36)return true;let ctx=context36();return ctx.age<=a.ageMax36&&select36(a.name,a.scene,ctx)===a.moment36;};
const oldOptions=options;options=function(){let fresh=!!s&&!(s.offers||[]).length,arr=oldOptions();if(!fresh||!s||s.phase!=='life'||s.pending||s.health29?.recovery>0||arr.length!==4||s.actions%3!==0)return arr;let pool=moments36.filter(a=>available17(a)&&!arr.includes(a));if(!pool.length)return arr;let w=SeasonWorld30.state(),notFound=pool.filter(a=>!(w.cg31Found||[]).includes(a.moment36));let candidates=notFound.length?notFound:pool;arr[3]=candidates[Math.floor(s.actions/3)%candidates.length];s.offers=arr.map(a=>a.id);return arr;};
// Important events use the original automatic CG renderer; normal results only show a newly discovered CG once.
artKey31=function(title,scene='',p=null){if(s?.phase==='life'&&p){let k=select36(title,scene,context36(),p);if(k)return k;}return beforeKey(title,scene,p)};
function capture36(key,title,desc,scene,ctx){if(!keys36.has(key)||!s||s.phase!=='life')return;let w=SeasonWorld30.state(),first=!(w.cg31Found||[]).includes(key);unlockCG31(w,key);let photo={title,cg31:key,scene:sceneVariant(scene||'bedroom'),region:s.region,date:koreanDate(s.date),age:age()[0],desc:String(desc||''),appearance:JSON.parse(JSON.stringify(s.appearance)),season36:ctx.season,time36:ctx.time,weather36:ctx.weather};photo.asset=regionAsset27(photo.scene);if(first)w.photos.push(photo);w.photos=w.photos.slice(-30);return first;}
const oldComplete=completeActivity;
completeActivity=function(a,...args){let q=s,turn=q?.turns,ctx=q?.phase==='life'?context36():null;let k=ctx?select36(a?.name,a?.scene,ctx):null;let r=oldComplete(a,...args);if(q===s&&ctx&&k&&s.turns>turn&&!s.ended&&!s.loss&&s.result){let first=capture36(k,s.result.title,s.result.desc,s.result.scene,ctx);s.result.moment36=k;s.result.momentNew36=first;if(first)s.result.cg31=k;save();if(screen==='game'&&!modal.open){if(first&&!s.pending)render();else decorate36();}}return r;};
const oldResolve=resolveEvent;
resolveEvent=function(i,r){let q=s,p=q?.pending,v=p?pendingView():null,ctx=q?.phase==='life'?context36():null,k=ctx&&v?.choices?.[i]?select36(v.title,v.scene,ctx,p):null,before=q?.result;let out=oldResolve(i,r);if(q===s&&k&&s.result&&s.result!==before){capture36(k,s.result.title,s.result.desc,v.scene,ctx);s.result.moment36=k;s.result.cg31=k;let w=SeasonWorld30.state();let photo=w.photos.findLast(x=>x.title===s.result.title||x.title===v.title);if(photo)photo.cg31=k;save();if(screen==='game'&&!modal.open)render();}return out;};
const oldAction=onAction;
onAction=function(act,b){let valid=act==='custom-save'&&s?.phase==='life'&&age()[0]>=12&&modal.querySelector('.studio24')&&wardrobeDraft&&$('cname')&&seasonAt(s.date)[0]==='spring'&&b.dataset.birth!=='1';let q=s,ctx=valid?context36():null;let r=oldAction(act,b);if(valid&&s===q&&!modal.open){let first=capture36('springcloset','봄날의 새 코디','봄에 선택한 나만의 외형을 기록했다.','bedroom',ctx);if(first&&s.result)s.result.moment36='springcloset';save();if(screen==='game')decorate36();}return r;};
function decorate36(){if(screen!=='game'||!s||s.phase!=='life'||s.ended||s.loss)return;let res=app.querySelector('.result'),host=app.querySelector('.scene');if(!res||!host||s.pending)return;for(const b of app.querySelectorAll('.actions button[data-act=activity]')){let a=moments36.find(x=>x.id===b.dataset.id),pic=b.querySelector('.activity35-art,.activity32-art');if(a&&pic)pic.style.backgroundImage=`url('${CG31[a.moment36].src}')`;}let k=s.result?.moment36;let cap=app.querySelector('.scene22-caption');if(!keys36.has(k)||!cap||cap.querySelector('.moment36'))return;let el=document.createElement('button');el.type='button';el.className='moment36';el.dataset.act='cg31-view';el.dataset.cg=k;el.textContent=s.result.momentNew36?'새 추억 그림':'추억 그림';el.title=CG31[k].title+' · 실제 외형과 다른 이야기 삽화';cap.append(el);}
const oldRender=render;render=function(){let r=oldRender();decorate36();return r};
// A compact, scrollable gallery: group existing/new artwork without downloading external resources.
const oldGallery=gallery31;gallery31=function(w){return oldGallery(w).replaceAll('<img src=','<img loading="lazy" decoding="async" src=')};
const style=document.createElement('style');style.textContent=`#app .scene:has(.cg31-scene:not([hidden])) .camera35{display:none!important}#app .scene .cg31-scene img{position:absolute;inset:0;min-height:0;min-width:0;max-height:100%;max-width:100%;object-fit:contain!important}#app .scene22-caption{flex-wrap:wrap}#app .moment36{align-self:center;flex-shrink:0;font-size:.85em;line-height:1.4;white-space:normal;overflow-wrap:anywhere;min-height:2em;max-width:100%;padding:.25em .65em;border:1px solid var(--edge);background:var(--paper2);color:var(--ink);border-radius:6px}#app .moment36:hover{border-color:var(--strong)}#modal .cg31-view img{max-height:65vh;width:100%;object-fit:contain;image-rendering:auto}.cg31-grid .cg31-thumb img{object-fit:contain;background:#f1e6d2}.cg31-grid .cg31-thumb b{overflow-wrap:anywhere;line-height:1.4}`;document.head.append(style);
window.SeasonArt36={keys:[...keys36],select:select36,context:context36,activities:moments36};
})();
