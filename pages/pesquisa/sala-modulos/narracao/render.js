/* render.js — módulos 8 e 9: reconstrução do áudio com as pausas e conferência visual
   (forma de onda com pontos arrastáveis e tabela de confiança). */

var ridGlobal=0;
async function renderizar(){
  var S=estado;if(!S)return;
  var taxa=S.taxa,enc=$('encurtar').checked,fade=Math.round(taxa*0.004),usaRT=$('usarRT').checked,rid=++ridGlobal,fd=Math.round(taxa*0.01);
  S.cortes.sort(function(a,b){return a.pos-b.pos;});
  var cursor=Math.max(0,S.trechos[0][0]-Math.round(taxa*0.05)),pecas=[];
  var fimTotal=Math.min(S.len,S.trechos[S.trechos.length-1][1]+Math.round(taxa*0.05));
  S.cortes.forEach(function(c){
    var nat=(c.depois-c.pos)/taxa,fimP,prox,extra;
    if(c.tipo==='existente'&&!enc){fimP=c.depois;prox=c.depois;extra=Math.max(0,c.pausa-nat);c.aplicada=nat+extra;}
    else{fimP=c.pos+c.pad;prox=c.depois-c.pad;extra=Math.max(0,c.pausa-2*c.pad/taxa);c.aplicada=2*c.pad/taxa+extra;}
    fimP=Math.max(cursor,fimP);
    pecas.push({inicio:cursor,fim:fimP,pausa:extra,cut:c});cursor=Math.max(fimP,prox);
  });
  pecas.push({inicio:cursor,fim:Math.max(cursor,fimTotal),pausa:0});
  var intervalos=(window.intervalosExclusao&&S.palavras)?window.intervalosExclusao(S.palavras,taxa,S.len):[];
  if(intervalos.length){
    var sub=[];
    pecas.forEach(function(p){
      var segs=[[p.inicio,p.fim]],cortou=false;
      intervalos.forEach(function(iv){
        var novos=[];
        segs.forEach(function(sg){
          if(iv[1]<=sg[0]||iv[0]>=sg[1]){novos.push(sg);return;}
          cortou=true;
          if(iv[0]>sg[0])novos.push([sg[0],iv[0]]);
          if(iv[1]<sg[1])novos.push([iv[1],sg[1]]);
        });
        segs=novos;
      });
      segs.forEach(function(sg,i){
        sub.push({inicio:sg[0],fim:sg[1],pausa:(i===segs.length-1?p.pausa:0),cut:(i===segs.length-1?p.cut:null),excl:segs.length>1||cortou});
      });
      if(!segs.length&&p.pausa>0)sub.push({inicio:p.fim,fim:p.fim,pausa:p.pausa,cut:p.cut,excl:true});
    });
    pecas=sub;
  }
  var gF=$('limparFundo').checked?ganhoFundo(S):null;
  S.mapaSaida=[];
  var total=pecas.reduce(function(s,p){return s+(p.fim-p.inicio)+Math.round(p.pausa*taxa);},0);
  var saida=S.ac.createBuffer(S.nc,Math.max(1,total),taxa);
  for(var ch=0;ch<S.nc;ch++){
    var arr=saida.getChannelData(ch),pos=0,orig=S.canais[ch];
    pecas.forEach(function(p){
      var n=p.fim-p.inicio;
      var fdP=p.excl?Math.round(taxa*0.015):fade;
      for(var i=0;i<n;i++){var g=1;if(i<fdP)g=Math.sin(0.5*Math.PI*i/fdP);if(n-1-i<fdP)g=Math.min(g,Math.sin(0.5*Math.PI*(n-1-i)/fdP));var amostra=orig[p.inicio+i]; if(gF)amostra*=gF[p.inicio+i]; arr[pos+i]=amostra*g;}
      if(ch===0){S.mapaSaida.push({inicio:p.inicio,fim:p.fim,saida:pos,pausa:p.pausa});if(p.cut)p.cut.saida=(pos+n)/taxa;}
      var ns=Math.round(p.pausa*taxa);
      if(ns>0&&usaRT&&S.rt)preencherRT(arr,pos+n,ns,S.rt[ch],fd,$('limparFundo').checked?0.15:1);
      pos+=n+ns;
    });
  }
  liberarUrl();
  if($('master').checked){try{saida=await masterizar(saida);}catch(e){S.avisos=S.avisos||[];S.avisos.push('Masterização indisponível neste navegador: '+e.message);}}
  if(rid!==ridGlobal)return;
  S.comTrilha=false;
  if(window.__obterTrilha&&window.mixarComTrilha){
    try{
      var trilhaBuf=await window.__obterTrilha(saida);
      if(rid!==ridGlobal)return;
      if(trilhaBuf){saida=await window.mixarComTrilha(saida,trilhaBuf);S.comTrilha=true;}
    }catch(eT){S.avisos=S.avisos||[];S.avisos.push('Não consegui aplicar a trilha de fundo ('+eT.message+'); o áudio saiu só com a voz.');}
  }
  if(rid!==ridGlobal)return;
  salvoPasta=false;blobAtual=bufferParaWav(saida);duracaoAtual=saida.length/taxa;urlAtual=URL.createObjectURL(blobAtual);
  var prev=$('previa');prev.src=urlAtual;$('baixar').href=urlAtual;
  desenhar();tabela();processando=false;
  var cont={alta:0,media:0,baixa:0,manual:0};S.cortes.forEach(function(c){cont[c.conf]++;});
  var msg='Pronto: '+S.cortes.length+' pausas aplicadas ('+cont.alta+' com confiança alta, '+cont.media+' média, '+cont.baixa+' baixa'+(cont.manual?', '+cont.manual+' manual':'')+').';
  if(usaRT&&!S.rt)msg+=' Não achei um trecho de ruído de fundo limpo; as pausas acrescentadas ficaram em silêncio digital.';
  if(cont.baixa)msg+=' Confira as marcadas em vermelho: podem estar no lugar errado.';
  if(S.extras>0)msg+=' '+S.extras+' silêncio(s) da gravação não tinham pausa no texto (hesitação ou respiro) e foram mantidos.';
  var cortadas=(S.palavras||[]).filter(function(p){return p.cortada;}).length;
  if(cortadas)msg+=' '+cortadas+' palavra(s) cortada(s) pelo editor.';
  if(S.comTrilha)msg+=' Trilha de fundo mixada com auto-ducking.';
  if(S.avisos&&S.avisos.length)msg+=' Atenção: '+S.avisos.join(' ');
  $('status').textContent=msg+(($('master').checked&&S.lufsInfo)?S.lufsInfo:'');
}

/* Limpar ruído de fundo: abaixa só o que está FORA dos trechos de voz (as pausas).
   CORRIGIDO: antes zerava toda amostra abaixo de 0,03, o que apagava a voz em gravações baixas. */
function ganhoFundo(S){
  if(S.ganhoFundo&&S.ganhoFundo.length===S.len)return S.ganhoFundo;
  var taxa=S.taxa,g=new Float32Array(S.len),alvo=new Uint8Array(S.len),pad=Math.round(taxa*0.08),i;
  S.trechos.forEach(function(t){var a=Math.max(0,t[0]-pad),b=Math.min(S.len,t[1]+pad);for(i=a;i<b;i++)alvo[i]=1;});
  var k=1-Math.exp(-1/(taxa*0.01)),atual=0.05;
  for(i=0;i<S.len;i++){atual+=((alvo[i]?1:0.05)-atual)*k;g[i]=atual;}
  S.ganhoFundo=g;return g;
}

function preencherRT(arr,ini,n,rt,fd,ganhoRT){
  var L=rt.length;if(L<200)return;
  var win=Math.min(Math.floor(L*0.4),11025);
  var hop=Math.floor(win/2);
  var hann=new Float32Array(win);
  for(var i=0;i<win;i++)hann[i]=0.5*(1-Math.cos(2*Math.PI*i/(win-1)));
  var temp=new Float32Array(n+win);
  var maxStart=Math.max(1,L-win);
  for(var pos=0;pos<n;pos+=hop){
    var rndStart=Math.floor(Math.random()*maxStart);
    for(var j=0;j<win;j++)temp[pos+j]+=rt[rndStart+j]*hann[j];
  }
  for(var k=0;k<n;k++){
    var g=0.40*(ganhoRT==null?1:ganhoRT);
    if(k<fd)g*=k/fd;
    if(n-1-k<fd)g*=Math.min(1,(n-1-k)/fd);
    arr[ini+k]=temp[k]*g;
  }
}

function desenhar(){
  var S=estado,cv=$('onda'),g=cv.getContext('2d'),W=cv.width,H=cv.height,k=H/110;
  g.clearRect(0,0,W,H);g.fillStyle='#7a8aa5';
  for(var x=0;x<W&&x<S.picos.length;x++){var h=S.picos[x]/S.pm*(H/2-4*k);g.fillRect(x,H/2-h,1,Math.max(1,2*h));}
  var cor={alta:'#1c8a3a',media:'#d49a00',baixa:'#c62828',manual:'#1b5fbf'};
  g.font=Math.round(11*k)+'px sans-serif';
  S.cortes.forEach(function(c,i){
    var x=Math.round(c.pos/S.len*W);g.fillStyle=cor[c.conf];
    g.fillRect(x-Math.round(k),0,Math.max(2,Math.round(3*k)),H);
    g.fillText(String(i+1),x+Math.round(4*k),Math.round(11*k)*(1+(i%3)));
  });
}

function tabela(){
  var S=estado,corpo=$('corpo');corpo.innerHTML='';
  S.cortes.forEach(function(c,i){
    var tr=document.createElement('tr');
    function td(t){var d=document.createElement('td');if(t!==undefined)d.textContent=t;tr.appendChild(d);return d;}
    td(i+1);td(c.rotulo||'(sem texto)');
    var d3=td(),inp=document.createElement('input');inp.type='number';inp.step='0.1';inp.min='0';inp.value=c.pausa;
    inp.setAttribute('aria-label','Pausa prevista da pausa '+(i+1));
    inp.onchange=function(){var v=parseFloat(inp.value);if(isFinite(v)&&v>=0){c.pausa=v;renderizar();}};d3.appendChild(inp);
    var ap=c.aplicada.toFixed(1).replace('.',',')+' s';
    if(c.aplicada>c.pausa+0.05)ap+=' (natural, mais longa)';
    td(ap);td(c.tipo==='existente'?'Silêncio da gravação':(c.tipo==='manual'?'Ajustada por você':'Inserida'));
    var dc=td(c.conf==='manual'?'manual':c.conf);dc.className=c.conf;
    var db=td(),b=document.createElement('button');b.type='button';b.className='p';b.textContent='Ouvir';
    b.onclick=function(){
      var prev=$('previa');clearTimeout(parar);prev.currentTime=Math.max(0,c.saida-2.5);prev.play();
      parar=setTimeout(function(){prev.pause();},5500);
    };db.appendChild(b);
    corpo.appendChild(tr);
  });
}

(function(){
  var cv=$('onda'),arr=-1;
  function xAmostra(e){var r=cv.getBoundingClientRect();return (e.clientX-r.left)/r.width;}
  cv.addEventListener('pointerdown',function(e){
    if(!estado)return;var fx=xAmostra(e),melhor=-1,md=Infinity;
    estado.cortes.forEach(function(c,i){var d=Math.abs(c.pos/estado.len-fx)*cv.getBoundingClientRect().width;if(d<md){md=d;melhor=i;}});
    if(md<10){arr=melhor;cv.setPointerCapture(e.pointerId);}
  });
  cv.addEventListener('pointermove',function(e){
    if(arr<0)return;var c=estado.cortes[arr],p=Math.max(0,Math.min(estado.len-1,Math.round(xAmostra(e)*estado.len)));
    c.pos=p;c.depois=p;c.pad=0;c.tipo='manual';c.conf='manual';desenhar();
  });
  cv.addEventListener('pointerup',function(){if(arr>=0){arr=-1;renderizar();}});
})();
$('encurtar').onchange=function(){renderizar();};
$('usarRT').onchange=function(){renderizar();};
$('master').onchange=function(){renderizar();};
$('limparFundo').onchange=function(){renderizar();};
