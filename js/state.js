'use strict';
/* Состояние игры, история («Назад»), общие помощники и логика события */
var COMPANIES=[
  {tk:'STEP',ch:'+45%',bars:[8,9,9,11,12,14,15,18,20,22,26,28]},
  {tk:'ALMF',ch:'+12%',bars:[14,15,14,16,15,17,16,18,17,18,19,19]},
  {tk:'DALR',ch:'+6%',bars:[16,17,16,16,17,17,16,18,17,17,18,18]}
];
var TOTAL=100000;

function fresh(){return {step:0,phase:'play',cur:[0,0,0],runs:[],c5:['','',''],hint:false,qTries:0,qOk:false,qRev:false,mis:null,acc:null,port:null,help:false,helpTab:'rules',lesson:null,lang:LANGS[LI]};}
var S=fresh();
var H=[];
function snap(){H.push(JSON.stringify(S));if(H.length>60)H.shift();}
function back(){
  if(!H.length)return;
  var lg=S.lang,ac=S.acc,old=JSON.parse(H.pop());
  S=Object.assign(fresh(),old);S.lang=lg;S.acc=ac;
  var m=document.querySelector('.modal');if(m)m.remove();
  $v.scrollTop=0;render();
}

var $v=document.getElementById('view'),$c=document.getElementById('cta'),$l=document.getElementById('lbl'),$p=document.getElementById('pips'),$ph=document.getElementById('phone');
function fmt(n){return Math.round(n).toLocaleString(LI===1?'en-US':'ru-RU').replace(/[  ]/g,' ');}
function sum(a){return a.reduce(function(s,x){return s+x;},0);}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}
function reduced(){return window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;}

function hen(scale){return spr(henRows(S.acc),scale||3,'hen');}
function bubble(x){return '<div class="bubble">'+hen(3)+'<div class="say px">'+x+'</div></div>';}
function eggs(n,sc){var k=Math.round(n/10),s='',i;for(i=0;i<k;i++)s+=spr(EGG,sc||2);return s;}

function runEvent(alloc){
  var aff=0,i; for(i=1;i<3;i++)if(alloc[i]>alloc[aff])aff=i;
  var after=alloc.map(function(a,j){return j===aff?a*0.4:a;});
  return {alloc:alloc.slice(),aff:aff,after:after,final:sum(after)};
}

