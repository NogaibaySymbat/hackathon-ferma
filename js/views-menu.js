'use strict';
/* Главный экран, мини-урок, правила и термины */
function isHome(){return S.step===0&&!S.help&&(S.lesson===null||S.lesson===undefined);}
function hud(){
  if(isHome()){$l.innerHTML='<span>'+t('menu')+'</span>';$p.innerHTML='';document.getElementById('tag').textContent=t('tag');document.getElementById('homeBtn').textContent=t('menu').toUpperCase();[].forEach.call(document.querySelectorAll('.lg'),function(b){b.classList.toggle('on',b.getAttribute('data-v')===LANGS[LI]);});return;}
  document.getElementById('homeBtn').textContent=t('menu').toUpperCase();
  var n=S.step+1; $l.innerHTML='<button class="bkbtn" data-act="back" aria-label="'+esc(t('back'))+'"'+(H.length?'':' disabled style="visibility:hidden"')+'>'+spr(ARR.left,2)+'<span>'+t('back')+'</span></button><span>'+t('step',n)+'</span>';
  var h='';for(var i=1;i<=6;i++)h+='<span class="pip '+(i<n?'done':i===n?'now':'')+'"></span>';
  $p.innerHTML=h;
  document.getElementById('tag').textContent=t('tag');
  [].forEach.call(document.querySelectorAll('.lg'),function(b){b.classList.toggle('on',b.getAttribute('data-v')===LANGS[LI]);});
}

function vIntro(){
  $v.innerHTML='<div style="display:flex;flex-direction:column;align-items:center;gap:14px;text-align:center">'+
   '<h1>'+t('title1')+'<br><em>'+t('title2')+'</em></h1>'+
   '<div class="meadow"><span class="sun"></span>'+hen(8)+'<span class="e1">'+spr(EGG,4)+'</span><span class="e2">'+spr(EGG,4)+'</span><span class="e3">'+spr(EGG,3)+'</span></div>'+
   '<div class="menu"><button class="btn" data-act="start">'+t('btnPlay')+'</button>'+
   '<button class="btn alt" data-act="help">'+t('btnHelp')+'</button>'+
   '<button class="btn alt" data-act="terms">'+t('tabTerms')+'</button></div>'+
   '<p class="small">'+t('introNote')+'</p></div>';
  $c.innerHTML='';
}

function lessonArt(i){
  var h='',k;
  if(i===0){for(k=0;k<6;k++)h+=spr(henRows(null),2);h+='<b class="artlab">1 / 100 = 1%</b>';}
  else if(i===1){h=[0,1,2].map(function(j){return '<div class="aitem">'+spr(BASKET,3)+'<span>'+bn(j)+'</span></div>';}).join('');}
  else if(i===2){h='<div class="aitem">'+spr(CRACK,5)+'<span>1</span></div><div class="aitem">'+spr(BASKET,4)+'<span>100</span></div>';}
  else{h='<div class="aitem">'+sparkHTML(COMPANIES[0].bars)+spr(ARR.up,3)+'</div><div class="aitem">'+sparkHTML(COMPANIES[0].bars.slice().reverse())+spr(ARR.down,3)+'</div>';}
  return '<div class="art px">'+h+'</div>';
}
function vLesson(){
  var i=S.lesson;
  $v.innerHTML='<h2 class="h">'+t('lsTitle')+' '+(i+1)+'/4</h2>'+lessonArt(i)+'<div class="card px"><h3>'+t('ls'+(i+1)+'t')+'</h3><p>'+t('ls'+(i+1))+'</p></div>';
  $c.innerHTML='<div class="ctaMsg"><button class="lnk" data-act="lskip">'+t('btnSkip')+'</button></div><div class="row"><button class="btn alt" data-act="back">'+t('back')+'</button><button class="btn" data-act="lnext">'+t(i<3?'btnNextL':'btnPlay')+'</button></div>';
}
function vHelp(){
  var tab=S.helpTab||'rules';
  var tb='<div class="row" style="gap:8px">'+['rules','terms'].map(function(k){return '<button class="btn alt'+(tab===k?' pick':'')+'" data-act="tab" data-v="'+k+'">'+t(k==='rules'?'tabRules':'tabTerms')+'</button>';}).join('')+'</div>';
  var body='',i;
  if(tab==='rules'){
    var keys=[['h1t','h1'],['h2t','h2'],['h3t','h3'],['h4t','h4'],['h5t','h5'],['h6t','h6']];
    body=keys.map(function(k){return '<div class="card px"><h3>'+t(k[0])+'</h3><p>'+t(k[1])+'</p></div>';}).join('');
  }else{
    for(i=0;i<6;i++)body+='<div class="card px"><h3 style="display:flex;align-items:center;gap:8px">'+spr(EGG,2)+t('tmT'+i)+'</h3><p>'+t('tm'+i)+'</p>'+(i<3?'<p class="small" style="margin-top:8px"><b>'+t('tmG'+i)+'</b></p>':'')+'</div>';
  }
  $v.innerHTML='<h2 class="h">'+t(tab==='rules'?'helpTitle':'termsTitle')+'</h2>'+tb+body;
  $c.innerHTML='<div class="row"><button class="btn" data-act="helpClose">'+t('btnGotIt')+'</button></div>';
}

