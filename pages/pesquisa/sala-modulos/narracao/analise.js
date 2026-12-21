
/* analise.js — módulos 6 e 7: detector de silêncios, alinhador de pausas e botão AJUSTAR. */

$('ajustar').onclick=async function(){
  var arq=$('arquivo').files[0]||gravacaoBlob, status=$('status');
  if(!arq){status.textContent='Grave a sua voz no passo 2 ou escolha um arquivo.';return;}
  status.textContent='Ouvindo a gravação e ajustando os silêncios...';processando=true;
  try{
    var ac=(estado&&estado.ac)||new (window.AudioContext||window.webkitAudioContext)();
    var bufOriginal=await ac.decodeAudioData(await arq.arrayBuffer());
    var prep=await window.__prepararFonte(bufOriginal,status);
    var buf=prep.buf, avisos=prep.avisos;
    var taxa=buf.sampleRate, nc=buf.numberOfChannels, len=buf.length, canais=[], c;
    for(c=0;c<nc;c++)canais.push(buf.getChannelData(c));
    function mix(i){var s=0;for(var c=0;c<nc;c++)s+=Math.abs(canais[c][i]);return s/nc;}
    var janela=Math.round(taxa*0.02), env=[];
    for(var i=0;i<len;i+=janela){var s=0,f=Math.min(i+janela,len);for(var j=i;j<f;j++)s+=mix(j);env.push(s/janela);}
    var ord=env.slice().sort(function(a,b){return a-b;});
    var ruido=ord[Math.floor(ord.length*0.10)], voz=ord[Math.floor(ord.length*0.95)];
    var limiar=Math.max(0.003,ruido+(voz-ruido)*0.10);
    var trechos=[], ini=null, sil=0;
    for(var k=0;k<env.length;k++){
      var p0=k*janela;
      if(env[k]>limiar){if(ini===null)ini=p0;sil=0;}
      else if(ini!==null){sil+=janela;if(sil>taxa*0.25){trechos.push([ini,p0-sil+janela]);ini=null;sil=0;}}
    }
    if(ini!==null)trechos.push([ini,len]);
    trechos=trechos.filter(function(t){return t[1]-t[0]>taxa*0.12;});
    if(!trechos.length)throw new Error('Não achei voz na gravação.');
    var analise=analisarTexto($('texto').value||'',lerCfg());
    var cortes=escolherCortes(mix,taxa,trechos,analise,limiar);
    var cvs=$('onda'),dpr=window.devicePixelRatio||1;
    cvs.width=Math.min(3200,Math.max(600,Math.round((document.querySelector('.caixa').clientWidth-44)*dpr)));cvs.height=Math.round(110*dpr);
    var W=cvs.width, picos=[], passo=Math.max(1,Math.floor(len/W/200));
    for(var x=0;x<W;x++){var a=Math.floor(x*len/W),b=Math.floor((x+1)*len/W),mx=0;for(var q=a;q<b;q+=passo){var v=Math.abs(canais[0][q]);if(v>mx)mx=v;}picos.push(mx);}
    var pm=Math.max.apply(null,picos)||1;
    estado={tokens:analise.tokens,arq:arq,buf:buf,bufOriginal:bufOriginal,avisos:avisos,ac:ac,rt:capturarRT(canais,env,janela,len,limiar),taxa:taxa,nc:nc,len:len,canais:canais,trechos:trechos,cortes:cortes,picos:picos,pm:pm,
      extras:trechos.length-1-cortes.filter(function(c){return c.tipo==='existente';}).length};
    $('painel').style.display='block';
    if($('usarWhisper').checked){
      status.textContent='Transcrevendo com Whisper local para o editor de palavras (na 1ª vez baixa o modelo)...';
      try{
        var chunksW=await window.alinharWhisper(buf,$('texto').value,function(){});
        var palavras=(chunksW||[]).filter(function(ch){return ch.timestamp&&isFinite(ch.timestamp[0]);}).map(function(ch){
          return {texto:String(ch.text||'').trim(),inicio:ch.timestamp[0],fim:(isFinite(ch.timestamp[1])?ch.timestamp[1]:ch.timestamp[0]+0.2),cortada:false};
        }).filter(function(p){return p.texto;});
        if(palavras.length&&window.mostrarPalavras)window.mostrarPalavras(palavras);
        else estado.avisos.push('Whisper não devolveu palavras com tempo; editor de palavras ficou vazio.');
      }catch(eW){estado.avisos.push('Whisper não rodou ('+eW.message+'); o ajuste de pausas seguiu sem o editor de palavras.');}
    }
    await renderizar();
  }catch(e){
    processando=false;status.textContent='Não consegui ajustar: '+e.message+(/decode|EncodingError/i.test(e.message+e.name)?' Tente enviar a gravação em .wav, .mp3 ou .m4a.':'');
  }
};

function escolherCortes(mix,taxa,trechos,analise,limiar){
  var totalVoz=trechos.reduce(function(s,t){return s+(t[1]-t[0]);},0);
  var totalTexto=analise.tamanhos.reduce(function(s,n){return s+n;},0)||1;
  var F=[], acum=0, k;
  for(k=0;k<trechos.length-1;k++){acum+=trechos[k][1]-trechos[k][0];F.push({voz:acum/taxa,pos:trechos[k][1],depois:trechos[k+1][0]});}
  var A=[], soma=0;
  analise.pausas.forEach(function(p,i){soma+=analise.tamanhos[i];A.push(soma/totalTexto*totalVoz/taxa);});
  var m=F.length,n=A.length,PEN=2,dp=[],op=[],i,j;
  for(i=0;i<=m;i++){dp.push(new Array(n+1).fill(0));op.push(new Array(n+1).fill(0));}
  for(i=1;i<=m;i++){dp[i][0]=i*PEN;op[i][0]=2;}
  for(j=1;j<=n;j++){dp[0][j]=j*PEN;op[0][j]=3;}
  for(i=1;i<=m;i++)for(j=1;j<=n;j++){
    var c1=dp[i-1][j-1]+Math.abs(F[i-1].voz-A[j-1]),c2=dp[i-1][j]+PEN,c3=dp[i][j-1]+PEN;
    if(c1<=c2&&c1<=c3){dp[i][j]=c1;op[i][j]=1;}else if(c2<=c3){dp[i][j]=c2;op[i][j]=2;}else{dp[i][j]=c3;op[i][j]=3;}
  }
  var casa=new Array(n).fill(-1);i=m;j=n;
  while(i>0||j>0){var o=op[i][j];if(o===1){casa[j-1]=i-1;i--;j--;}else if(o===2)i--;else j--;}
  var pad=Math.round(taxa*0.12), cortes=[];
  A.forEach(function(alvoSeg,idx){
    var base={idx:idx,pausa:analise.pausas[idx],rotulo:analise.rotulos[idx],prevista:analise.pausas[idx]};
    if(casa[idx]>=0){
      var f=F[casa[idx]], d=Math.abs(f.voz-alvoSeg);
      base.pos=f.pos;base.depois=f.depois;base.pad=Math.min(pad,Math.floor((f.depois-f.pos)/2));base.tipo='existente';
      base.conf=d<1.5?'alta':(d<4?'media':'baixa');cortes.push(base);return;
    }
    var resto=alvoSeg*taxa,abs=trechos[trechos.length-1][1],tr=trechos[trechos.length-1];
    for(var t=0;t<trechos.length;t++){var dur=trechos[t][1]-trechos[t][0];if(resto<=dur){abs=trechos[t][0]+resto;tr=trechos[t];break;}resto-=dur;}
    var mg=Math.round(taxa*0.25),jan=Math.round(taxa*0.04);
    var de=Math.max(tr[0]+mg,Math.round(abs-taxa*1.2)),ate=Math.min(tr[1]-mg,Math.round(abs+taxa*1.2));
    var corte=Math.max(tr[0],Math.min(tr[1],Math.round(abs))),menor=Infinity;
    for(var p=de;p<=ate;p+=Math.round(taxa*0.01)){var s=0;for(var q=p;q<p+jan;q++)s+=mix(q);if(s<menor){menor=s;corte=p;}}
    base.pos=corte;base.depois=corte;base.pad=0;base.tipo='inserido';
    base.conf=(isFinite(menor)&&menor/jan<limiar*1.5)?'media':'baixa';cortes.push(base);
  });
  cortes.sort(function(a,b){return a.pos-b.pos;});
  return cortes;
}

function capturarRT(canais,env,janela,len,limiar){
  var n=75;
  if(env.length<n)n=35;
  if(env.length<n)return null;
  var melhor=Infinity,k0=0,soma=0,k;
  for(k=0;k<n;k++)soma+=env[k];
  melhor=soma;
  for(k=n;k<env.length;k++){soma+=env[k]-env[k-n];if(soma<melhor){melhor=soma;k0=k-n+1;}}
  if(melhor/n>limiar)return null;
  var a=k0*janela,b=Math.min(len,a+n*janela);
  return canais.map(function(c){return c.slice(a,b);});
}
