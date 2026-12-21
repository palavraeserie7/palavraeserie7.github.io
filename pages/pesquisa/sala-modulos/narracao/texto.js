
/* texto.js — módulos 1 e 2: tempos das pausas, estado compartilhado e analisador de texto.
   Carregar PRIMEIRO: os demais arquivos usam $, estado, lerCfg, analisarTexto etc. */

var CFG_DEF={virgula:0.5,travessao:0.8,doispontos:1,pontovirgula:1,reticencias:1,ponto:1.5,interrogacao:2,exclamacao:2,paragrafo:1,marcador4:4,marcador5:5};
var CFG_NOMES={virgula:'Vírgula',travessao:'Travessão',doispontos:'Dois-pontos',pontovirgula:'Ponto e vírgula',reticencias:'Reticências',ponto:'Ponto final',interrogacao:'Interrogação',exclamacao:'Exclamação',paragrafo:'Parágrafo',marcador4:'Linha só com ...',marcador5:'Linha só com ==='};

/* ---- estado compartilhado entre todos os arquivos ---- */
var estado=null, urlAtual=null, parar=null;
var mediaRec=null,chunks=[],recTimer=null,recSeg=0,audioStream=null,vuAnim=null,vuCtx=null,gravacaoBlob=null;
var infoArq=null,processando=false,salvoPasta=false,roteiroDe='';
var roteiroTxt='', tamRot=1.5;
var blobAtual=null,duracaoAtual=0,urlPasta=null;
var teleAnim=null,telePos=0;
window.__narrEstado=function(){return estado;};window.__narrSetEstado=function(v){estado=v;};
var $=function(id){return document.getElementById(id);};

(function(){var g=$('grade');for(var k in CFG_DEF){var l=document.createElement('label');l.textContent=CFG_NOMES[k]+' ';var i=document.createElement('input');i.type='number';i.step='0.1';i.min='0';i.id='cfg-'+k;i.value=CFG_DEF[k];l.appendChild(i);g.appendChild(l);}})();
function lerCfg(){var c={};for(var k in CFG_DEF){var v=parseFloat($('cfg-'+k).value);c[k]=isFinite(v)&&v>=0?v:CFG_DEF[k];}return c;}
window.lerCfg=lerCfg;
function liberarUrl(){if(urlAtual){URL.revokeObjectURL(urlAtual);urlAtual=null;}}

function fmtS(s){return s.toFixed(1).replace('.',',')+' s';}
function valorSinal(s,cfg){
  if(s===',')return cfg.virgula;if(s==='—')return cfg.travessao;if(s===':')return cfg.doispontos;if(s===';')return cfg.pontovirgula;
  if(s.indexOf('...')>=0||s.indexOf('…')>=0)return cfg.reticencias;
  if(s.indexOf('?')>=0)return cfg.interrogacao;if(s.indexOf('!')>=0)return cfg.exclamacao;return cfg.ponto;
}

function analisarTexto(texto,cfg){
  var pausas=[], tamanhos=[], rotulos=[], tokens=[], atual=0;
  var RE=/((?:\.{3}|…|[.!?])+|[,;:—])/;
  function letras(s){return (s.match(/[\p{L}\p{N}]/gu)||[]).length;}
  function valor(s){
    if(s===',')return cfg.virgula;
    if(s==='—')return cfg.travessao;
    if(s===':')return cfg.doispontos;
    if(s===';')return cfg.pontovirgula;
    if(s.indexOf('...')>=0||s.indexOf('…')>=0)return cfg.reticencias;
    if(s.indexOf('?')>=0)return cfg.interrogacao;
    if(s.indexOf('!')>=0)return cfg.exclamacao;
    return cfg.ponto;
  }
  function rot(t,s){var w=t.trim().split(/\s+/).slice(-4).join(' ');return (w?'…'+w:'')+s;}
  var pars=texto.split(/\n\s*\n/).map(function(p){return p.trim();}).filter(function(p){return p!=='';});
  pars.forEach(function(par,pi){
    if(par==='===')return;
    if(/^(\.{3}|…)$/.test(par)){
      if(pausas.length){pausas[pausas.length-1]=Math.max(pausas[pausas.length-1],cfg.marcador4);rotulos[rotulos.length-1]+=' (...)';}
      return;
    }
    var limpo=par.replace(/\d+:\d+/g,'').replace(/\b(Sr|Dr|cap|Mt|Gn|Jo|Pe)\./g,'$1');
    var partes=limpo.split(RE), sinais=0;
    var prot=par.replace(/(\d):(\d)/g,'$1\u0001$2').replace(/\b(Sr|Dr|cap|Mt|Gn|Jo|Pe)\./g,'$1\u0002').split(RE);
    var pt=prot.length===partes.length?prot:partes;
    for(var i=0;i<partes.length;i++){
      if(i%2===0){atual+=letras(partes[i]);if(pt[i])tokens.push({t:pt[i]});continue;}
      sinais++;tamanhos.push(atual);atual=0;pausas.push(valor(partes[i]));rotulos.push(rot(partes[i-1],partes[i]));
      tokens.push({t:pt[i]});tokens.push({p:pausas.length-1});
    }
    var prox=pars[pi+1];
    if(prox!==undefined){
      var alvo=prox==='==='?cfg.marcador5:cfg.paragrafo;
      if(sinais&&atual===0){pausas[pausas.length-1]=alvo;rotulos[rotulos.length-1]+=' ¶';}
      else{tamanhos.push(atual);atual=0;pausas.push(alvo);rotulos.push(rot(partes[partes.length-1],' ¶'));tokens.push({p:pausas.length-1});}
      tokens.push({t:'\n\n'});
    }
  });
  if(atual>0||!pausas.length)tamanhos.push(atual);
  else{
    pausas.pop();rotulos.pop();
    for(var q=tokens.length-1;q>=0;q--)if(tokens[q].p!==undefined){tokens.splice(q,1);break;}
  }
  return {pausas:pausas,tamanhos:tamanhos,rotulos:rotulos,tokens:tokens};
}

function textoAjustado(){
  var S=estado;if(!S||!S.tokens)return '';
  var ap={};S.cortes.forEach(function(c){ap[c.idx]=c.aplicada;});
  var out='',trim=false;
  S.tokens.forEach(function(k){
    if(k.p!==undefined){if(ap[k.p]!==undefined){out+=' ['+fmtS(ap[k.p])+'] ';trim=true;}return;}
    var v=k.t.replace(/\u0001/g,':').replace(/\u0002/g,'.');
    if(v==='\n\n'){out=out.replace(/[ \t]+$/,'')+'\n\n';trim=false;return;}
    if(trim)v=v.replace(/^\s+/,'');
    out+=v;if(v)trim=false;
  });
  return out.trim();
}
function copiarTexto(txt,ok){
  var st=$('status');
  if(navigator.clipboard)navigator.clipboard.writeText(txt).then(function(){st.textContent=ok;},function(){st.textContent='Não consegui copiar. Selecione o texto e copie com Ctrl+C.';});
  else st.textContent='Seu navegador não permite copiar daqui. Selecione o texto e copie com Ctrl+C.';
}
$('copiarAjustado').onclick=function(){
  var t=textoAjustado();
  if(!t){$('status').textContent='Ainda não há áudio ajustado.';return;}
  copiarTexto(t,'Texto ajustado copiado, com as pausas realmente aplicadas no áudio.');
};
$('copiarColado').onclick=function(){
  var t=$('texto').value||$('bruto').value;
  if(!t.trim()){$('status').textContent='Não há texto colado para copiar.';return;}
  copiarTexto(t,'Texto colado copiado, sem nenhuma alteração.');
};
