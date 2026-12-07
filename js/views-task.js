'use strict';
/* Задача на деньгах, итоговый экран, подсказки и модальные окна */
function sparkHTML(b){var m=Math.max.apply(null,b);return '<div class="spark" aria-hidden="true">'+b.map(function(v){return '<i style="height:'+Math.round(v/m*28)+'px"></i>';}).join('')+'</div>';}
function c5sum(){return S.c5.reduce(function(s,x){return s+(parseInt(x,10)||0);},0);}
function vEnter(){
  var h='<h2 class="h">'+t('newTask')+'</h2>'+
   '<div class="news"><span class="pill2">'+t('newsTag')+'</span>'+t('news45',cn(0))+'</div>'+
   '<div class="term">'+t('termText')+'</div>'+
   COMPANIES.map(function(c,i){
     return '<div class="co px card"><div class="top"><span class="name">'+cn(i)+'</span><span class="pill">'+c.tk+'</span></div>'+
      '<div class="mid"><div>'+t('s'+i)+'<br>'+t('months')+' <b>'+c.ch+'</b></div>'+sparkHTML(c.bars)+'</div>'+
      '<label class="inwrap" for="c'+i+'"><input id="c'+i+'" class="amt-in" data-i="'+i+'" inputmode="numeric" autocomplete="off" placeholder="0" value="'+esc(S.c5[i])+'"><span>₸</span></label></div>';
   }).join('')+
   '<div class="sumbar"><span id="sumtxt"></span><div class="bar"><i id="sumbar" style="width:0%"></i></div></div><div class="rem" id="rem" aria-live="polite"></div><div class="err" id="err" role="alert"></div>';
  $v.innerHTML=h; upSum();
  $c.innerHTML='<div class="row"><button class="btn alt" data-act="hint">'+t('btnDont')+'</button><button class="btn" data-act="build">'+t('btnBuild')+'</button></div>';
}
function upSum(){
  var s=c5sum(),tx=document.getElementById('sumtxt'),b=document.getElementById('sumbar');
  if(tx)tx.textContent=t('distributed',fmt(s),fmt(TOTAL));
  if(b){b.style.width=Math.min(100,s/TOTAL*100)+'%';b.className=s>TOTAL?'over':'';}
  var r=document.getElementById('rem');
  if(r){if(s>TOTAL){r.className='rem over';r.textContent=t('over',fmt(s-TOTAL));}
    else if(s<TOTAL){r.className='rem';r.textContent=t('left',fmt(TOTAL-s));}
    else{r.className='rem ok';r.textContent=t('exact');}}
}
function portfolio(){
  var a=S.c5.map(function(x){return parseInt(x,10)||0;}),mi=0,i;
  for(i=1;i<3;i++)if(a[i]>a[mi])mi=i;
  return {a:a,mi:mi,max:a[mi],share:a[mi]/TOTAL*100,loss:a[mi]/2,exp:TOTAL-a[mi]/2};
}
function pct(n){var s=(Math.round(n*10)/10).toString();return LI===1?s:s.replace('.',',');}
function vAsk(){
  var p=S.port;
  var h='<h2 class="h">'+t('yourPf')+'</h2><div class="card px"><div class="pf"><span class="hd">'+t('colCompany')+'</span><span class="hd">'+t('colAmount')+'</span><span class="hd">'+t('colShare')+'</span>'+
   [0,1,2].map(function(i){return '<span>'+cn(i)+'</span><span>'+fmt(p.a[i])+' ₸</span><span>'+pct(p.a[i]/TOTAL*100)+'%</span>';}).join('')+'</div></div>'+
   '<div class="card px"><h3>'+t('question')+'</h3><p style="margin-bottom:10px">'+t('qText')+'</p>'+
   '<label class="inwrap" for="qin"><input id="qin" inputmode="numeric" autocomplete="off" placeholder="'+esc(t('qPh'))+'"><span>₸</span></label></div>'+
   '<div class="card px fb-ok" id="qfb" role="status" aria-live="polite" hidden></div>';
  $v.innerHTML=h;
  $c.innerHTML='<div class="row"><button class="btn alt" data-act="reveal">'+t('btnDK')+'</button><button class="btn" data-act="check">'+t('btnCheck')+'</button></div>';
}
function calcText(p){return t('calc',cn(p.mi),fmt(p.max),pct(p.share),fmt(p.loss),fmt(TOTAL),fmt(p.exp));}
function showFb(html,done){
  var f=document.getElementById('qfb'); f.hidden=false; f.innerHTML=html;
  if(done){$c.innerHTML='<div class="row"><button class="btn" data-act="to6">'+t('btnToResult')+'</button></div>';}
  f.scrollIntoView({block:'nearest'});
}
function vResult(){
  var p=S.port,lvl=p.share<=40?'low':p.share<=60?'mid':'high',lossPct=p.loss/TOTAL*100,txt;
  if(lvl==='low')txt=t('rLow',pct(lossPct));
  else if(lvl==='mid')txt=t('rMid',pct(p.share),pct(lossPct));
  else txt=t('rHigh',pct(p.share),pct(lossPct));
  var h='<h2 class="h">'+t('rTitle')+'</h2>'+
   '<div class="card px"><h3>'+t('rDep')+'</h3><p>'+t('rBig',cn(p.mi),fmt(p.max))+'</p>'+
   '<div class="meter" role="img" aria-label="'+esc(t('meterAria',pct(p.share)))+'"><span class="mk" style="left:'+Math.min(100,p.share)+'%"></span></div>'+
   '<div class="zones"><span>'+t('zUp40')+'</span><span>'+t('zMid')+'</span><span>'+t('zOver60')+'</span></div>'+
   '<p style="margin-top:12px">'+txt+'</p><p class="small" style="margin-top:8px">'+t('rNoIdeal')+'</p></div>'+
   '<div class="card px" id="chk"></div>'+
   '<div class="card px"><h3>'+t('rewardTitle')+'</h3><div class="reward"><div class="prev" id="prev">'+hen(6)+'</div><div class="opts" id="opts"></div></div>'+
   '<p class="small" style="margin-top:8px">'+t('rewardNote')+'</p></div>'+
   '<div class="card px"><h3>'+t('in7')+'</h3><p>'+t('in7Text',weekDate())+'</p></div>'+
   '<div class="card px"><h3>'+t('termsCardTitle')+'</h3><p>'+t('termsCardText')+'</p><div class="row" style="margin-top:8px"><button class="btn alt" data-act="terms">'+t('btnTerms')+'</button></div></div>'+
   '<details class="px"><summary>'+t('saved')+'</summary><div class="kv" id="kv"></div></details>';
  $v.innerHTML=h; drawChk(); drawOpts(); drawKv();
  $c.innerHTML='<div class="row"><button class="btn alt" data-act="restart">'+t('btnRestart')+'</button></div>';
}
function weekDate(){var d=new Date();d.setDate(d.getDate()+7);return d.toLocaleDateString(['ru-RU','en-US','kk-KZ'][LI],{day:'numeric',month:'long'});}
function drawChk(){
  var el=document.getElementById('chk');if(!el)return;
  var h='<h3>'+t('chkTitle')+'</h3><p>'+t('chkQ')+'</p>';
  if(S.mis===null)h+='<div class="choice"><button class="btn" data-act="mis" data-v="agree">'+t('btnTrue')+'</button><button class="btn" data-act="mis" data-v="disagree">'+t('btnFalse')+'</button></div>';
  else h+='<p style="margin-top:10px">'+t(S.mis==='disagree'?'chkRight':'chkWrong')+'</p>';
  el.innerHTML=h;
}
function drawOpts(){
  var o=document.getElementById('opts');if(!o)return;
  var list=[['hat','accHat'],['crown','accCrown'],['shades','accShades']];
  o.innerHTML=list.map(function(x){return '<button class="btn alt'+(S.acc===x[0]?' pick':'')+'" data-act="acc" data-v="'+x[0]+'">'+t(x[1])+'</button>';}).join('');
  var pv=document.getElementById('prev'); if(pv)pv.innerHTML=hen(6);
}
function drawKv(){
  var el=document.getElementById('kv');if(!el)return;
  var p=S.port,first=S.runs[0]?S.runs[0].alloc.join('/'):'—',last=S.runs.length?S.runs[S.runs.length-1].alloc.join('/'):'—';
  var q=S.qRev?t('kvQrev'):S.qOk?t('kvQok',S.qTries):'—';
  var rows=[[t('kvGroup'),t('kvGroupVal')],[t('kvAttempts'),S.runs.length],[t('kvFirst'),first],[t('kvLast'),last],
   [t('kvHint'),t(S.hint?'yes':'no')],[t('kvShare'),pct(p.share)+'%'],[t('kvQ'),q],
   [t('kvMis'),S.mis===null?t('kvMisNone'):t(S.mis==='agree'?'kvAgree':'kvDisagree')],[t('kvDone'),t('yes')],[t('kvWeek'),weekDate()]];
  el.innerHTML=rows.map(function(r){return '<span>'+r[0]+'</span><span>'+r[1]+'</span>';}).join('');
}
function modal(html){
  var m=document.createElement('div');m.className='modal';m.setAttribute('role','dialog');m.setAttribute('aria-modal','true');
  m.innerHTML='<div class="px">'+html+'<button class="btn" data-act="close">'+t('btnOk')+'</button></div>';
  $ph.appendChild(m);var b=m.querySelector('button');if(b)b.focus();
}

