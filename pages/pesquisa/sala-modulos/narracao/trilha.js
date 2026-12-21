
/* trilha.js — módulo 12: trilha sonora de fundo com auto-ducking. */

document.getElementById('removerTrilha').onclick=function(){document.getElementById('trilhaArq').value='';};
window.mixarComTrilha=async function(vozBuf,trilhaBuf){
  var taxa=vozBuf.sampleRate,nc=vozBuf.numberOfChannels;
  var cauda=Math.round(taxa*2.5),len=vozBuf.length+cauda;
  var oc=new OfflineAudioContext(nc,len,taxa);
  var out=oc.createBuffer(nc,len,taxa);
  var volFala=(parseInt(document.getElementById('volFala').value,10)||15)/100;
  var volPausa=(parseInt(document.getElementById('volPausa').value,10)||55)/100;
  var bloco=Math.round(taxa*0.02),nBlocos=Math.ceil(vozBuf.length/bloco);
  var ativa=new Array(nBlocos).fill(false);
  var mix=new Float32Array(vozBuf.length);
  for(var c=0;c<nc;c++){var d=vozBuf.getChannelData(c);for(var i=0;i<vozBuf.length;i++)mix[i]+=d[i]/nc;}
  for(var b=0;b<nBlocos;b++){
    var soma=0,inicio=b*bloco,fim=Math.min(vozBuf.length,inicio+bloco);
    for(var i=inicio;i<fim;i++)soma+=mix[i]*mix[i];
    var rms=Math.sqrt(soma/Math.max(1,fim-inicio));
    if(rms>0.0125)ativa[b]=true;
  }
  var lookahead=Math.round(150/20),hold=Math.round(650/20),expandida=ativa.slice();
  for(var b=0;b<nBlocos;b++)if(ativa[b]){
    for(var k=Math.max(0,b-lookahead);k<Math.min(nBlocos,b+hold);k++)expandida[k]=true;
  }
  var ganho=new Float32Array(len),g=volPausa;
  var attack=1-Math.exp(-1/(taxa*0.25)),release=1-Math.exp(-1/(taxa*0.8));
  for(var i=0;i<len;i++){
    var b=Math.min(nBlocos-1,Math.floor(i/bloco));
    var alvo=i<vozBuf.length&&expandida[b]?volFala:volPausa;
    g+=(alvo-g)*(alvo<g?attack:release);
    var fade=i>vozBuf.length?0.5*(1+Math.cos(Math.PI*(i-vozBuf.length)/cauda)):1;
    ganho[i]=0.35*g*fade;
  }
  var crossfade=Math.round(taxa*2.0);
  for(var c=0;c<nc;c++){
    var voz=vozBuf.getChannelData(c),trilha=trilhaBuf.getChannelData(Math.min(c,trilhaBuf.numberOfChannels-1));
    var saida=out.getChannelData(c);
    for(var i=0;i<len;i++){
      var pos=i%trilhaBuf.length;
      var amostra=trilha[pos];
      if(pos<crossfade&&i>=trilhaBuf.length){
        var anterior=trilha[(i-crossfade)%trilhaBuf.length];
        var t=pos/crossfade,curva=0.5*(1-Math.cos(Math.PI*t));
        amostra=anterior*(1-curva)+amostra*curva;
      }
      var v=(i<vozBuf.length?voz[i]:0)+amostra*ganho[i];
      var teto=0.89125;
      if(Math.abs(v)>teto){var sinal=v<0?-1:1,excesso=Math.abs(v)-teto;v=sinal*(teto+excesso/(1+excesso*4)*0.08);if(Math.abs(v)>0.98)v=sinal*0.98;}
      saida[i]=v;
    }
  }
  return out;
};

var __trilhaCache={arq:null,buf:null};
window.__obterTrilha=async function(vozBuf){
  var st=window.__narrEstado&&window.__narrEstado();
  var arq=document.getElementById('trilhaArq');
  var bruto=null;
  if(arq&&arq.files&&arq.files[0]){
    if(__trilhaCache.arq!==arq.files[0]){
      var ac=(st&&st.ac)||new (window.AudioContext||window.webkitAudioContext)();
      __trilhaCache={arq:arq.files[0],buf:await ac.decodeAudioData(await arq.files[0].arrayBuffer())};
    }
    bruto=__trilhaCache.buf;
  }else if(st&&st.trilhaBuf){bruto=st.trilhaBuf;}
  if(!bruto)return null;
  if(bruto.sampleRate===vozBuf.sampleRate&&bruto.numberOfChannels===vozBuf.numberOfChannels)return bruto;
  var oc=new OfflineAudioContext(vozBuf.numberOfChannels,Math.ceil(bruto.duration*vozBuf.sampleRate),vozBuf.sampleRate);
  var src=oc.createBufferSource();src.buffer=bruto;src.connect(oc.destination);src.start();
  return await oc.startRendering();
};
document.getElementById('removerTrilha').addEventListener('click',function(){
  __trilhaCache={arq:null,buf:null};
  var st=window.__narrEstado&&window.__narrEstado();
  if(st){st.trilhaBuf=null;st.trilhaNome=null;}
  if(window.renderizar&&st)window.renderizar();
});
['volFala','volPausa'].forEach(function(id){
  var e=document.getElementById(id),v=document.getElementById(id+'Val');
  if(e&&v)e.addEventListener('input',function(){v.textContent=e.value+'%';});
});
