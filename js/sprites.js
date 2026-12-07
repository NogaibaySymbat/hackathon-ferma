'use strict';
/* Пиксельные спрайты и их отрисовка через canvas */
var PAL={K:'#10291a',C:'#fff4d1',B:'#e8d79f',R:'#d4493a',Y:'#f2a33a',W:'#ffffff',O:'#d89b59',L:'#a96a30',D:'#6f8f7b',S:'#ffd23f',G:'#2f8f4a'};
var HEN=[
"........RR......",
".......RRRR.....",
"......KKKKKK....",
".....KCCCCCCK...",
".....KCCCKCCKYY.",
".....KCCCCCCKYY.",
"......KCCCCKRK..",
".K..KKCCCCCCK...",
"KCK.KCCCCCCCCK..",
"KCCKCCCCCCCCCK..",
".KCCCCCBBCCCCK..",
"..KCCCBBBBCCK...",
"..KCCCCBBBCCK...",
"...KCCCCCCCK....",
"....KKKKKKK.....",
"....YY...YY....."];
var EGG=["...KK...","..KCCK..",".KCWCCK.",".KCCCCK.","KCCCCCCK","KCCCCBBK","KCCCCBBK",".KCCBBK.","..KKKK.."];
var CRACK=["...KK...","..KCCK..",".KCCKCK.","KCCKKCCK","KCCCKCCK","KKSSSSKK","KSSSSSSK",".KKKKKK."];
var BASKET=[
".KKKKKKKKKKKKKKKK.",
"KOOOOOOOOOOOOOOOOK",
"KOLOLOLOLOLOLOLOLK",
"KLOLOLOLOLOLOLOLOK",
"KOLOLOLOLOLOLOLOLK",
"KLOLOLOLOLOLOLOLOK",
".KOLOLOLOLOLOLOLK.",
".KLOLOLOLOLOLOLOK.",
"..KKKKKKKKKKKKKK.."];
var CLOUD=[
"....KKKK........",
"..KKDDDDKKK.....",
".KDDDDDDDDDKK...",
"KDDDDDDDDDDDDK..",
"KDDDDDDDDDDDDDK.",
".KKKKKKKKKKKKK.."];
var BOLT=["..SS..",".SS...","SSSSS.","..SS..",".SS...","S....."];
var ACC={
  hat:{x:4,y:3,rows:["...KKKK...","..KSSSSK..","..KGGGGK..","KKKKKKKKKK"]},
  crown:{x:5,y:3,rows:["K..KK..K","KSKSSKSK","KSSSSSSK","KKKKKKKK"]},
  shades:{x:7,y:8,rows:["KWKKKK"]}
};
var cache={};
var ccache={};
function cv(rows){
  var key=rows.join('|'); if(ccache[key])return ccache[key];
  var w=0,i,j; for(i=0;i<rows.length;i++)w=Math.max(w,rows[i].length);
  var c=document.createElement('canvas'); c.width=w; c.height=rows.length;
  var x=c.getContext('2d');
  for(i=0;i<rows.length;i++)for(j=0;j<rows[i].length;j++){var ch=rows[i][j]; if(ch!=='.'&&PAL[ch]){x.fillStyle=PAL[ch];x.fillRect(j,i,1,1);}}
  return ccache[key]=c;
}
function url(rows){var key=rows.join('|');if(cache[key])return cache[key];return cache[key]=cv(rows).toDataURL();}
function spr(rows,scale,cls){
  var w=0,i; for(i=0;i<rows.length;i++)w=Math.max(w,rows[i].length);
  return '<img class="spr '+(cls||'')+'" alt="" src="'+url(rows)+'" width="'+w*scale+'" height="'+rows.length*scale+'">';
}
function henRows(acc){
  var g=[],i,j;
  for(i=0;i<20;i++){g.push([]);for(j=0;j<16;j++)g[i].push('.');}
  for(i=0;i<HEN.length;i++)for(j=0;j<16;j++)g[i+4][j]=HEN[i][j]||'.';
  if(acc&&ACC[acc]){var a=ACC[acc];for(i=0;i<a.rows.length;i++)for(j=0;j<a.rows[i].length;j++){if(a.rows[i][j]!=='.')g[a.y+i][a.x+j]=a.rows[i][j];}}
  return g.map(function(r){return r.join('');});
}

