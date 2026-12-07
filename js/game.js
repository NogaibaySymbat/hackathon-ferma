'use strict';
/* Ферма с курицей, событие сезона и его анимация */
var MW=180,MH=130,NEST={x:90,y:100},ST=[{x:30,y:36},{x:90,y:36},{x:150,y:36}],ZR=20;
var ARR={up:["...K...","..KKK..",".KKKKK.","KKKKKKK"],down:["KKKKKKK",".KKKKK.","..KKK..","...K..."],
  left:["...K","..KK",".KKK","KKKK",".KKK","..KK","...K"],right:["K...","KK..","KKK.","KKKK","KKK.","KK..","K..."]};
var G={on:false,x:90,y:100,tx:null,ty:null,face:1,t:0,acc:0,moving:false,keys:{},dp:{},raf:0,last:0,ctx:null,cvs:null,bg:null};
function pool(){return 100-sum(S.cur)-S.carry;}
function stopGame(){G.on=false;if(G.raf)cancelAnimationFrame(G.raf);G.raf=0;G.keys={};G.dp={};}
function pxCircle(x,cx,cy,r){for(var dy=-r;dy<=r;dy++){var w=Math.floor(Math.sqrt(r*r-dy*dy));x.fillRect(cx-w,cy+dy,2*w+1,1);}}
function makeBg(){
  var c=document.createElement('canvas');c.width=MW;c.height=MH;var x=c.getContext('2d'),tx,ty,i;
  for(ty=0;ty<MH/10;ty++)for(tx=0;tx<MW/10;tx++){x.fillStyle=(tx+ty)%2?'#5cbb57':'#66c760';x.fillRect(tx*10,ty*10,10,10);}
  x.fillStyle='#3d9a45';for(i=0;i<46;i++){var px=(i*53)%MW,py=(i*97)%MH;x.fillRect(px,py,3,1);x.fillRect(px+1,py-1,1,1);}
  x.fillStyle='#cfa86e';ST.forEach(function(s){x.fillRect(s.x-22,s.y-12,44,34);});
  pxCircle(x,NEST.x,NEST.y,17);
  x.fillStyle='#b8905a';pxCircle(x,NEST.x,NEST.y,12);
  x.fillStyle='#10291a';for(i=0;i<MW;i+=9){x.fillRect(i,0,5,6);}x.fillRect(0,5,MW,1);
  return c;
}
function newsLine(){return [t('n1',bn(0)),t('n2',bn(1)),t('n3',bn(2)),t('n4'),t('n5')].join('  •  ');}
function vDist(){
  var again=S.runs.length>0;
  var labs=ST.map(function(s,i){return '<span class="lab" style="left:'+(s.x/MW*100)+'%;top:'+((s.y-27)/MH*100)+'%">'+bn(i)+'<b id="lv'+i+'">0</b></span>';}).join('')+
    '<span class="lab" style="left:'+(NEST.x/MW*100)+'%;top:'+((NEST.y+17)/MH*100)+'%">'+t('nest')+'<b id="lp">100</b></span><span id="carry"></span>';
  var rows=[0,1,2].map(function(i){
    return '<div class="srow"><span>'+bn(i)+'</span><span class="cnt" id="sv'+i+'">0</span>'+
      '<button class="sbtn" data-act="dec" data-i="'+i+'" aria-label="'+esc(t('ariaDec',bn(i)))+'">−</button>'+
      '<button class="sbtn" data-act="inc" data-i="'+i+'" aria-label="'+esc(t('ariaInc',bn(i)))+'">+</button>'+
      '<div class="bar"><i id="sb'+i+'" style="width:0%"></i></div></div>';
  }).join('');
  var dirs={left:'goL',up:'goU',down:'goD',right:'goR'};
  $v.innerHTML='<h2 class="h">'+t(again?'distTitle2':'distTitle1')+'</h2>'+
   '<div class="ticker"><span class="tt">'+t('newsTag')+'</span><div class="tw"><span class="tm">'+esc(newsLine())+'</span></div></div>'+
   '<div class="map" id="map"><canvas id="cv" width="'+MW+'" height="'+MH+'" aria-label="'+esc(t('mapAria'))+'"></canvas>'+labs+'</div>'+
   '<p class="small">'+t('mapHint')+(again?t('mapAgain'):'')+'</p>'+
   '<div class="dpad">'+['left','up','down','right'].map(function(d){return '<button class="dp" data-dir="'+d+'" aria-label="'+esc(t(dirs[d]))+'">'+spr(ARR[d],4)+'</button>';}).join('')+'</div>'+
   '<div class="strip px card"><div class="shd"><span>'+t('portfolio')+'</span><b id="mt"></b></div>'+rows+'</div>';
  $c.innerHTML='<div class="ctaMsg" id="ctaMsg"></div><div class="row"><button class="btn alt" data-act="reset">'+t('btnReset')+'</button><button class="btn" id="runBtn" data-act="run" disabled>'+t('btnRun')+'</button></div>';
  S.carry=0;G.x=NEST.x;G.y=NEST.y-26;G.tx=null;G.face=1;G.on=true;G.last=0;G.cvs=document.getElementById('cv');G.ctx=G.cvs.getContext('2d');G.ctx.imageSmoothingEnabled=false;G.bg=G.bg||makeBg();
  hud2();G.raf=requestAnimationFrame(loop);
}
function hud2(){
  var p=pool(),i;
  var lp=document.getElementById('lp');if(!lp)return;lp.textContent=p;
  for(i=0;i<3;i++){document.getElementById('lv'+i).textContent=S.cur[i];document.getElementById('sv'+i).textContent=S.cur[i];document.getElementById('sb'+i).style.width=S.cur[i]+'%';}
  var mt=document.getElementById('mt'),mx=Math.max.apply(null,S.cur),tot=sum(S.cur);
  if(mt)mt.textContent=S.runs.length===0?'':(tot===0?t('meterEmpty'):t('meterVal',Math.round(mx/tot*100),t(mx/tot<=0.4?'lvLow':mx/tot<=0.6?'lvMid':'lvHigh')));
  var msg=document.getElementById('ctaMsg'),btn=document.getElementById('runBtn');
  msg.textContent=S.carry>0?t('ctaCarry'):(p>0?t('ctaLeft',p):t('ctaDone'));
  btn.disabled=!(p===0&&S.carry===0);
}
function loop(ts){
  if(!G.on)return;
  if(!G.last)G.last=ts;var dt=Math.min(.05,(ts-G.last)/1000);G.last=ts;G.t+=dt;
  var dx=0,dy=0,k=G.keys,d=G.dp;
  if(k.ArrowLeft||k.KeyA||d.left)dx-=1;if(k.ArrowRight||k.KeyD||d.right)dx+=1;
  if(k.ArrowUp||k.KeyW||d.up)dy-=1;if(k.ArrowDown||k.KeyS||d.down)dy+=1;
  if(dx||dy)G.tx=null;
  else if(G.tx!==null){var ex=G.tx-G.x,ey=G.ty-G.y,dd=Math.hypot(ex,ey);if(dd<1.5)G.tx=null;else{dx=ex/dd;dy=ey/dd;}}
  G.moving=!!(dx||dy);
  if(G.moving){var l=Math.hypot(dx,dy)||1;G.x+=dx/l*64*dt;G.y+=dy/l*64*dt;if(dx)G.face=dx>0?1:-1;}
  G.x=Math.max(10,Math.min(MW-10,G.x));G.y=Math.max(24,Math.min(MH-3,G.y));
  G.acc+=dt;
  if(G.acc>=.06){
    G.acc=0;var did=false,i;
    if(Math.hypot(G.x-NEST.x,G.y-NEST.y)<16){if(pool()>0&&S.carry<30){S.carry++;did=true;}}
    else for(i=0;i<3;i++){if(S.carry>0&&Math.hypot(G.x-ST[i].x,G.y-(ST[i].y+10))<ZR){S.cur[i]++;S.carry--;did=true;break;}}
    if(did)hud2();
  }
  draw();
  G.raf=requestAnimationFrame(loop);
}
function draw(){
  var x=G.ctx,i;if(!x)return;
  x.drawImage(G.bg,0,0);
  for(i=0;i<3;i++){
    var s=ST[i],near=Math.hypot(G.x-s.x,G.y-(s.y+10))<ZR&&S.carry>0;
    if(near){x.fillStyle='rgba(255,207,63,.45)';pxCircle(x,s.x,s.y+10,ZR-4);}
    x.drawImage(cv(BASKET),Math.round(s.x-18),Math.round(s.y-12),36,18);
    var ne=Math.min(5,Math.ceil(S.cur[i]/20));for(var j=0;j<ne;j++)x.drawImage(cv(EGG),Math.round(s.x-14+j*6),Math.round(s.y-17+(j%2)*2));
  }
  var np=pool(),nn=Math.min(6,Math.ceil(np/17)),off=[[-9,-2],[0,-4],[9,-2],[-4,3],[5,3],[0,0]];
  if(Math.hypot(G.x-NEST.x,G.y-NEST.y)<16&&np>0&&S.carry<30){x.fillStyle='rgba(255,207,63,.45)';pxCircle(x,NEST.x,NEST.y,13);}
  for(i=0;i<nn;i++)x.drawImage(cv(EGG),NEST.x-4+off[i][0],NEST.y-9+off[i][1]);
  if(G.tx!==null){x.fillStyle='#ffcf3f';var tx=Math.round(G.tx),ty=Math.round(G.ty);x.fillRect(tx-2,ty,5,1);x.fillRect(tx,ty-2,1,5);}
  var hc=cv(henRows(S.acc)),bob=G.moving?(Math.floor(G.t*10)%2):0;
  x.save();x.translate(Math.round(G.x),Math.round(G.y));
  x.fillStyle='rgba(16,41,26,.3)';x.fillRect(-6,-1,12,2);
  if(G.face<0)x.scale(-1,1);
  x.drawImage(hc,-8,-20-bob);
  x.restore();
  var cn=Math.min(3,Math.ceil(S.carry/10));for(i=0;i<cn;i++)x.drawImage(cv(EGG),Math.round(G.x-4),Math.round(G.y-34-i*5));
  var cl=document.getElementById('carry');
  if(cl){if(S.carry>0){cl.style.display='block';cl.textContent='×'+S.carry;cl.style.left=(G.x/MW*100)+'%';cl.style.top=((G.y-24-cn*5)/MH*100)+'%';}else cl.style.display='none';}
}
function mapTap(e){
  var r=G.cvs.getBoundingClientRect();
  G.tx=Math.max(10,Math.min(MW-10,(e.clientX-r.left)/r.width*MW));G.ty=Math.max(24,Math.min(MH-3,(e.clientY-r.top)/r.height*MH));
}

function fmtN(n){return String(Math.round(n));}
function scene(r){
  var pos=((r.aff*2+1)/6*100)+'%';
  return '<div class="scene px"><div class="cloud" style="--x:'+pos+'">'+spr(CLOUD,5)+'<span class="bolt">'+spr(BOLT,4)+'</span></div><div class="cols">'+
   [0,1,2].map(function(i){
     return '<div class="col'+(i===r.aff?' hit':'')+'">'+spr(BASKET,4,'b')+(i===r.aff?'<span class="crack">'+spr(CRACK,3)+'</span>':'')+
      '<div class="amt">'+spr(EGG,2)+'<span data-amt="'+i+'">'+fmtN(r.after[i])+'</span></div><div class="nm">'+bn(i)+'</div></div>';
   }).join('')+'</div></div>';
}
function eventText(r){
  var share=r.alloc[r.aff],nm=bn(r.aff);
  if(share===100)return t('ev100',nm);
  if(share>50)return t('evMajor',nm,fmtN(r.final));
  return t('evMinor',nm,fmtN(share-r.after[r.aff]),fmtN(r.final));
}
function breakdown(r){
  var h='<div class="bk"><span class="hd">'+t('bkBasket')+'</span><span class="hd">'+t('bkWas')+'</span><span class="hd">'+t('bkNow')+'</span>';
  [0,1,2].forEach(function(i){
    var lost=r.after[i]<r.alloc[i];
    h+='<span>'+bn(i)+'</span><span>'+r.alloc[i]+'</span><span class="'+(lost?'loss':'')+'">'+fmtN(r.after[i])+'</span>';
  });
  return h+'</div>';
}
function vEvent(idx,compare){
  var r=S.runs[idx];
  var h='<h2 class="h">'+t(compare?'cmpTitle':'evTitle')+'</h2>'+'<div class="news"><span class="pill2">'+t('urgent')+'</span>'+t('urgentText',bn(r.aff))+'</div>'+scene(r)+
    '<div class="total px"><span class="lbl">'+t('eggsLeft')+'</span><span class="big'+(r.final<70?' bad':'')+'" id="tot">'+fmtN(r.final)+'</span><span class="lbl">'+t('outOf')+'</span></div>'+
    '<p class="note">'+t('note')+'</p>';
  if(compare){
    var first=S.runs[0].final,last=r.final;
    h+=bubble(t(last>first?'cmpUp':last<first?'cmpDown':'cmpSame'))+'<div class="card px"><h3>'+t('attempts')+'</h3>'+S.runs.map(function(x,i){
      var cls=x.final<60?'low':x.final<85?'mid':'';
      return '<div class="cmp"><span>'+t('attemptN',i+1)+'</span><div class="bar"><i class="'+cls+'" style="width:'+x.final+'%"></i></div><b>'+fmtN(x.final)+'</b></div>'+
        '<div class="cmp" style="margin-top:-6px"><span></span><span class="small">'+x.alloc.join(' / ')+'</span><span></span></div>';
    }).join('')+'</div>';
  }else h+=bubble(eventText(r));
  h+='<div class="card px" id="bk" hidden><h3>'+t('bkTitle')+'</h3>'+breakdown(r)+'</div>';
  $v.innerHTML=h;
  $c.innerHTML='<div class="row"><button class="btn alt" data-act="bk">'+t('btnBreak')+'</button>'+
    (compare?'<button class="btn alt" data-act="again">'+t('btnAgain')+'</button>':'')+
    '<button class="btn" data-act="'+(compare?'to5':'to3')+'">'+t(compare?'btnNext':(r.alloc[r.aff]>50?'btnRedo':'btnTryElse'))+'</button></div>';
  playEvent(r);
}
function tween(from,to,ms,fn){
  var t0=null;
  function f(ts){if(!t0)t0=ts;var k=Math.min(1,(ts-t0)/ms);fn(from+(to-from)*k);if(k<1)requestAnimationFrame(f);}
  requestAnimationFrame(f);
}
function playEvent(r){
  if(reduced())return;
  var tot=document.getElementById('tot'),amt=document.querySelector('[data-amt="'+r.aff+'"]');
  if(tot)tot.textContent='100'; if(amt)amt.textContent=fmtN(r.alloc[r.aff]);
  setTimeout(function(){
    tween(100,r.final,900,function(v){if(tot)tot.textContent=fmtN(v);});
    tween(r.alloc[r.aff],r.after[r.aff],900,function(v){if(amt)amt.textContent=fmtN(v);});
  },1850);
}

