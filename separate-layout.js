/* v0.62: independent character and environment views. No actor is drawn into a live environment canvas. */
(()=>{'use strict';
const pending=new Map(),versions=new WeakMap(),frames=new WeakMap();
function pathFor(key){
  if(!key)return null;
  const raw=String(key);if(/^(?:data:image\/|\.\/assets\/|assets\/)/.test(raw))return raw;
  const regional=typeof regionAsset27==='function'?regionAsset27(raw):raw;
  return window.SeasonMerge46Data?.art?.[raw]||window.SeasonArt38?.art?.[raw]||REGION_ART27[regional]||EMBEDDED_ASSETS[regional]||REGION_ART27[raw]||EMBEDDED_ASSETS[raw]||null;
}
function load(src){
  if(!src)return Promise.reject(Error('Missing artwork reference'));
  if(pending.has(src))return pending.get(src);
  const im=new Image();im.decoding='async';
  const task=new Promise((resolve,reject)=>{im.onload=()=>resolve(im);im.onerror=()=>reject(Error('Artwork could not load'));im.src=src;});
  pending.set(src,task);task.catch(()=>pending.delete(src));if(pending.size>32)pending.delete(pending.keys().next().value);return task;
}
function fit(c,im,x,y,w,h){const iw=im.naturalWidth||im.width,ih=im.naturalHeight||im.height,z=Math.min(w/iw,h/ih),dw=iw*z,dh=ih*z;const f={x:x+(w-dw)/2,y:y+(h-dh)/2,w:dw,h:dh};c.imageSmoothingEnabled=false;c.drawImage(im,f.x,f.y,dw,dh);return f;}
function canvas(w,h){const cv=document.createElement('canvas');cv.width=w;cv.height=h;return cv;}
function message(cv,text){const c=cv.getContext('2d');c.clearRect(0,0,cv.width,cv.height);c.fillStyle='#e7ded2';c.fillRect(0,0,cv.width,cv.height);c.fillStyle='#645a52';c.textAlign='center';c.font=`${Math.max(13,Math.round(cv.width/45))}px sans-serif`;c.fillText(text,cv.width/2,cv.height/2,cv.width*.92);}
async function backgroundFrame(key,width=960){width=width>=700?960:480;const out=canvas(width,width*9/16),im=await load(pathFor(key)),c=out.getContext('2d');c.fillStyle='#413d40';c.fillRect(0,0,out.width,out.height);fit(c,im,0,0,out.width,out.height);out.dataset.scene62=key;return out;}
async function paint(cv,key,p,width=960,withPortrait=false){
 if(!cv)return false;const seq=(versions.get(cv)||0)+1;versions.set(cv,seq);width=width>=700?960:480;
 cv.width=width;cv.height=width*9/16;cv.dataset.render39='loading';message(cv,'장면을 불러오는 중…');
 try{const im=await load(pathFor(key));if(!cv.isConnected||versions.get(cv)!==seq)return false;const c=cv.getContext('2d');c.fillStyle='#f3ede2';c.fillRect(0,0,cv.width,cv.height);
 const gap=withPortrait&&p?.appearance?Math.round(width*.018):0,side=gap?Math.round(width*.24):0;const bgX=side+gap; c.fillStyle='#403d40';c.fillRect(bgX,0,width-bgX,cv.height);fit(c,im,bgX,0,width-bgX,cv.height);
 if(side){let a=wardrobeNormalize(JSON.parse(JSON.stringify(p.appearance))),y=Math.max(0,Number(p.age)||0);const k=SeasonParts25.key(a,y);await SeasonParts25.load(k);if(!cv.isConnected||versions.get(cv)!==seq)return false;const actor=SeasonParts25.compose(k,a,y);if(actor){c.save();c.beginPath();c.rect(0,0,side,cv.height);c.clip();let cropped=cropActor14(actor);fit(c,cropped,side*.09,cv.height*.06,side*.82,cv.height*.82);c.restore();}}
 cv.dataset.render39='ready';cv.dataset.layout62=side?'record-split':'background-only';cv.dataset.visibleActors59='0';return true;
 }catch(e){if(cv.isConnected&&versions.get(cv)===seq){cv.dataset.render39='error';message(cv,'그림을 불러오지 못했습니다.');}console.warn('scene62 record load',key,e.message);return false;}
}
function clearOldActor(cv){delete cv._stage47;delete cv._actor18;delete cv.dataset.familyMotion;delete cv.dataset.pose;delete cv.dataset.activityPose28;delete cv.dataset.layout47;cv.dataset.visibleActors59='0';if(typeof family14!=='undefined'&&family14?.cv===cv)family14=null;}
function decorateRoom(cv){if(!cv?.isConnected||s?.phase!=='life')return;const host=cv.closest('.scene'),state=frames.get(cv);if(!host||!state||!window.SeasonRoom62?.slots[cv.dataset.scene])return;const scale=Math.min(host.clientWidth/cv.width,host.clientHeight/cv.height),ox=(host.clientWidth-cv.width*scale)/2,oy=(host.clientHeight-cv.height*scale)/2;const f=state.fit;window.SeasonRoom62.paint(host,cv.dataset.scene,{x:ox+f.x*scale,y:oy+f.y*scale,w:f.w*scale,h:f.h*scale});}
roomOverlay18=function(){decorateRoom(app.querySelector('#scene-composite'));};
composeScene=function(cv,key,a,y){if(!cv?.isConnected)return;const seq=(versions.get(cv)||0)+1;versions.set(cv,seq);clearOldActor(cv);cv.dataset.scene=key;cv.dataset.layout62='loading';cv.width=960;cv.height=540;cv.style.transform='none';cv.style.objectPosition='center';const host=cv.closest('.scene');if(host){host.style.backgroundImage='none';host.dataset.camera35='wide';host.dataset.shot35='wide';host.querySelectorAll('.room22-piece,.room18-decor').forEach(e=>e.remove());}message(cv,'장면을 불러오는 중…');
 const src=pathFor(key);
 load(src).then(im=>{if(!cv.isConnected||versions.get(cv)!==seq)return;const c=cv.getContext('2d');c.fillStyle='#413d40';c.fillRect(0,0,960,540);const f=fit(c,im,0,0,960,540);frames.set(cv,{fit:f,im});cv.dataset.layout62='background-only';cv.dataset.layout47='ready';cv.dataset.visibleActors59='0';cv.dataset.render39='ready';if(host){host.classList.remove('scene62-error');host.querySelector('.scene62-retry')?.remove();}decorateRoom(cv);}).catch(e=>{if(!cv.isConnected||versions.get(cv)!==seq)return;cv.dataset.layout62='error';cv.dataset.render39='error';message(cv,'배경 파일을 불러올 수 없습니다.');if(host&&!host.querySelector('.scene62-retry')){let b=document.createElement('button');b.type='button';b.className='scene62-retry';b.textContent='배경 다시 불러오기';b.onclick=()=>composeScene(cv,key,a,y);host.append(b);host.classList.add('scene62-error');}console.warn('scene62 missing asset',key,e.message);});
};
animateActor18=function(){};
// Preserve recorded appearances in a separate, neutral left compartment.
SeasonScene39.photo=function(cv,p){if(!p)return false;paint(cv,p.asset||p.scene||'bedroom',p,480,!!p.appearance);return true;};
SeasonLayout47.build=async function(k,p,width=960){const out=canvas(width>=700?960:480,width>=700?540:270);const im=await load(pathFor(k));const c=out.getContext('2d'),side=p?.appearance?Math.round(out.width*.25):0; c.fillStyle='#f3ede2';c.fillRect(0,0,out.width,out.height);c.fillStyle='#413d40';c.fillRect(side,0,out.width-side,out.height);fit(c,im,side,0,out.width-side,out.height);if(side){const a=wardrobeNormalize(JSON.parse(JSON.stringify(p.appearance))),y=Number(p.age)||0,key=SeasonParts25.key(a,y);await SeasonParts25.load(key);const actor=SeasonParts25.compose(key,a,y);if(actor)fit(c,cropActor14(actor),side*.1,out.height*.06,side*.8,out.height*.85);}return out;};
// Use a neutral wardrobe preview instead of a painted room under the sprite.
const oldWard=drawWardrobe;drawWardrobe=function(...args){const r=oldWard(...args);modal.querySelector('.studio24-figure')?.classList.add('separate62-character');return r;};
function decorate(){const titleVersion=app.querySelector('.titlebox>small');if(titleVersion&&titleVersion.textContent.includes('A LIFE IN SEASONS'))titleVersion.textContent='A LIFE IN SEASONS · 0.69';if(screen!=='game'||!s||s.ended||s.loss)return;const frame=app.querySelector('.frame'),host=app.querySelector('.scene'),profile=app.querySelector('.left .profile');if(!frame||!host||!profile)return;frame.classList.add('separate62');host.classList.add('separate62-place');profile.classList.add('separate62-character');const portrait=profile.querySelector('.portrait');if(portrait)portrait.setAttribute('aria-label','독립 캐릭터 표시 영역');const cv=host.querySelector('#scene-composite');if(cv){cv.setAttribute('aria-label','캐릭터와 분리된 장소 배경');clearOldActor(cv);}
 host.querySelectorAll('.camera35').forEach(b=>b.remove());const toggle=host.querySelector('.cg31-toggle'),cg=host.querySelector('.cg31-scene');if(toggle&&cg){const before=toggle.onclick;const update=()=>{toggle.textContent=cg.hidden?'특별 장소 보기':'생활 장소 보기';toggle.title='캐릭터는 왼쪽에 유지하고 오른쪽 배경만 변경합니다.';toggle.setAttribute('aria-pressed',String(!cg.hidden));const small=cg.querySelector('.cg31-caption small');if(small)small.textContent='독립 장소 원화';};toggle.onclick=()=>{before?.();update();};update();}
 let cap=app.querySelector('.scene22-caption');if(cap&&!cap.querySelector('.separate62-tag')){let tag=document.createElement('small');tag.className='separate62-tag';tag.textContent='장소';cap.prepend(tag);}
 if(s.phase==='prenatal'&&cv&&!cv.dataset.scene)composeScene(cv,'room-life43-prenatal_checkup',null,0);
 const brand=app.querySelector('.brand small');if(brand)brand.textContent='0.69';
}
const prev=render;render=function(...args){const r=prev(...args);decorate();return r;};
window.SeasonSeparate62={pathFor,backgroundFrame,paint,fit};
})();
