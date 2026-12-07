'use strict';
/* Рендер, навигация, обработчики событий и запуск */
function addBack(){}
function render(){
  renderView();addBack();
}
function renderView(){
  stopGame();hud();
  if(S.help){vHelp();return;}
  if(S.step===0&&S.lesson!==null&&S.lesson!==undefined){vLesson();return;}
  if(S.step===0)vIntro();
  else if(S.step===1)vDist();
  else if(S.step===2)vEvent(0,false);
  else if(S.step===3){if(S.phase==='play')vDist();else vEvent(S.runs.length-1,true);}
  else if(S.step===4){if(S.phase==='ask')vAsk();else vEnter();}
  else vResult();
}
function go(step,phase,ns){if(!ns)snap();S.step=step;S.phase=phase||'play';$v.scrollTop=0;render();}
function setLang(v){var i=LANGS.indexOf(v);if(i<0)return;LI=i;S.lang=v;document.documentElement.lang=v;try{localStorage.setItem('hen-lang',v);}catch(e){}var m=document.querySelector('.modal');if(m)m.remove();render();}

document.addEventListener('click',function(e){
  var t0=e.target.closest('[data-act]');if(!t0||t0.disabled)return;
  var a=t0.getAttribute('data-act'),i=parseInt(t0.getAttribute('data-i'),10);
  if(a==='lang'){setLang(t0.getAttribute('data-v'));}
  else if(a==='back'){back();}
  else if(a==='help'){snap();S.help=true;S.helpTab='rules';$v.scrollTop=0;render();}
  else if(a==='terms'){snap();S.help=true;S.helpTab='terms';$v.scrollTop=0;render();}
  else if(a==='tab'){S.helpTab=t0.getAttribute('data-v');$v.scrollTop=0;render();}
  else if(a==='helpClose'){if(H.length)back();else{S.help=false;$v.scrollTop=0;render();}}
  else if(a==='start'){snap();S.lesson=0;$v.scrollTop=0;render();}
  else if(a==='lnext'){if(S.lesson<3){snap();S.lesson++;$v.scrollTop=0;render();}else{snap();S.lesson=null;go(1,'play',true);}}
  else if(a==='lskip'){snap();S.lesson=null;go(1,'play',true);}
  else if(a==='inc'){var n=Math.min(10,pool()+S.carry);if(n>0){var fp=Math.min(n,pool());S.carry-=(n-fp);S.cur[i]+=n;hud2();}}
  else if(a==='dec'){var m0=Math.min(10,S.cur[i]);if(m0>0){S.cur[i]-=m0;hud2();}}
  else if(a==='reset'){S.cur=[0,0,0];S.carry=0;hud2();}
  else if(a==='run'){if(pool()===0&&S.carry===0){snap();S.runs.push(runEvent(S.cur));S.cur=[0,0,0];S.carry=0;if(S.step===1)go(2,'play',true);else go(3,'result',true);}}
  else if(a==='bk'){var b=document.getElementById('bk');b.hidden=!b.hidden;if(!b.hidden)b.scrollIntoView({block:'nearest'});}
  else if(a==='to3'||a==='again'){S.cur=[0,0,0];S.carry=0;go(3,'play');}
  else if(a==='to5'){go(4,'enter');}
  else if(a==='hint'){S.hint=true;modal('<h3>'+t('hintTitle')+'</h3><p>'+t('hintText')+'</p><p class="small">'+t('hintSmall')+'</p>');}
  else if(a==='close'){var m=document.querySelector('.modal');if(m)m.remove();}
  else if(a==='build'){
    var err=document.getElementById('err'),s=c5sum();
    if(s===0)err.textContent=t('errZero');
    else if(s>TOTAL)err.textContent=t('errOver',fmt(s-TOTAL));
    else if(s<TOTAL)err.textContent=t('errUnder',fmt(TOTAL-s));
    else{S.port=portfolio();S.qTries=0;S.qOk=false;S.qRev=false;go(4,'ask');}
  }
  else if(a==='check'){
    var raw=document.getElementById('qin').value.replace(/[\s ₸]/g,'').replace(',','.'),v=parseFloat(raw),p=S.port;
    if(!raw||isNaN(v)){showFb(t('fbNum'),false);return;}
    S.qTries++;
    if(Math.abs(v-p.exp)<=1){S.qOk=true;showFb('<b>'+t('fbOk')+'</b> '+calcText(p),true);}
    else if(S.qTries>=2){S.qRev=true;showFb('<b>'+t('fbTogether')+'</b> '+calcText(p),true);}
    else showFb(t('fbWrong'),false);
  }
  else if(a==='reveal'){S.qRev=true;showFb('<b>'+t('fbTogether')+'</b> '+calcText(S.port),true);}
  else if(a==='to6'){go(5);}
  else if(a==='mis'){S.mis=t0.getAttribute('data-v');drawChk();drawKv();}
  else if(a==='acc'){S.acc=t0.getAttribute('data-v');drawOpts();}
  else if(a==='home'){var kp=S.acc;var m=document.querySelector('.modal');if(m)m.remove();S=fresh();S.acc=kp;H=[];$v.scrollTop=0;render();}
  else if(a==='restart'){var keep=S.acc;S=fresh();S.acc=keep;H=[];$v.scrollTop=0;render();}
});
document.addEventListener('keydown',function(e){if(!G.on)return;if(/^(Arrow|Key[WASD])/.test(e.code)){G.keys[e.code]=true;if(e.code.indexOf('Arrow')===0)e.preventDefault();}});
document.addEventListener('keyup',function(e){delete G.keys[e.code];});
document.addEventListener('pointerdown',function(e){
  var b=e.target.closest&&e.target.closest('[data-dir]');
  if(b&&G.on){G.dp[b.getAttribute('data-dir')]=true;e.preventDefault();return;}
  if(G.on&&e.target.id==='cv')mapTap(e);
});
['pointerup','pointercancel'].forEach(function(n){document.addEventListener(n,function(){G.dp={};});});
document.addEventListener('input',function(e){
  var t1=e.target;
  if(t1.classList&&t1.classList.contains('amt-in')){
    var d=t1.value.replace(/\D/g,'').slice(0,7);t1.value=d;S.c5[parseInt(t1.getAttribute('data-i'),10)]=d;upSum();
    var er=document.getElementById('err');if(er)er.textContent='';
  }
});

var ck=document.getElementById('clock');if(ck){var nw=new Date();ck.textContent=nw.getHours()+':'+('0'+nw.getMinutes()).slice(-2);}

(function initLang(){
  var v=null;try{v=localStorage.getItem('hen-lang');}catch(e){}
  if(!v){var nl=(navigator.language||'ru').slice(0,2).toLowerCase();v=nl==='en'?'en':nl==='kk'?'kk':'ru';}
  LI=Math.max(0,LANGS.indexOf(v));S.lang=LANGS[LI];document.documentElement.lang=S.lang;
})();
function start(){render();}
start();
