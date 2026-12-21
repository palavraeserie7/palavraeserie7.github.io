/* exportar.js — módulo 14: WAV, legenda SRT, pasta no navegador (IndexedDB), projeto .narr,
   analisador de espectro, lote em ZIP e registro do service worker. */

function bufferParaWav(buf){
  var nc=buf.numberOfChannels,taxa=buf.sampleRate,n=buf.length,bytes=44+n*nc*2,ab=new ArrayBuffer(bytes),v=new DataView(ab);
  function txt(o,s){for(var i=0;i<s.length;i++)v.setUint8(o+i,s.charCodeAt(i));}
  txt(0,'RIFF');v.setUint32(4,bytes-8,true);txt(8,'WAVEfmt ');v.setUint32(16,16,true);
  v.setUint16(20,1,true);v.setUint16(22,nc,true);v.setUint32(24,taxa,true);
  v.setUint32(28,taxa*nc*2,true);v.setUint16(32,nc*2,true);v.setUint16(34,16,true);
  txt(36,'data');v.setUint32(40,n*nc*2,true);
  var ch=[];for(var c=0;c<nc;c++)ch.push(buf.getChannelData(c));
  var o=44;for(var i=0;i<n;i++)for(c=0;c<nc;c++){var s=Math.max(-1,Math.min(1,ch[c][i]));v.setInt16(o,s*32767,true);o+=2;}
  return new Blob([ab],{type:'audio/wav'});
}
window.bufferParaWav=bufferParaWav;

/* ---- pasta de arquivos (IndexedDB) ---- */
function abrirDB(){
  return new Promise(function(res,rej){
    if(!window.indexedDB){rej(new Error('Este navegador não permite guardar arquivos.'));return;}
    var r=indexedDB.open('narracao-propria',1);
    r.onupgradeneeded=function(){r.result.createObjectStore('audios',{keyPath:'id',autoIncrement:true});};
    r.onsuccess=function(){res(r.result);};
    r.onerror=function(){rej(r.error);};
  });
}
function dbOp(modo,fn){
  return abrirDB().then(function(db){
    return new Promise(function(res,rej){
      var tx=db.transaction('audios',modo),rq=fn(tx.objectStore('audios'));
      tx.oncomplete=function(){db.close();res(rq?rq.result:undefined);};
      tx.onerror=tx.onabort=function(){db.close();rej(tx.error||new Error('Falha ao acessar a pasta.'));};
    });
  });
}
function nomeLimpo(n){return n.replace(/[\\\/:*?"<>|]+/g,'').trim();}
function autoNome(){
  var t=($('texto').value||$('bruto').value||''),w=(t.match(/[\p{L}\p{N}]+/gu)||['narracao']).slice(0,5).join('-');
  var d=new Date(),z=function(n){return ('0'+n).slice(-2);};
  return w+'-'+d.getFullYear()+z(d.getMonth()+1)+z(d.getDate())+'-'+z(d.getHours())+z(d.getMinutes());
}
function nomeEscolhido(){return nomeLimpo($('nomeArq').value)||autoNome();}
function fmtDur(s){s=Math.round(s);return ('0'+Math.floor(s/60)).slice(-2)+':'+('0'+s%60).slice(-2);}
function salvarNaPasta(blob,dur,nome){
  return dbOp('readwrite',function(st){return st.add({nome:nome,data:Date.now(),tamanho:blob.size,duracao:dur,blob:blob});}).then(function(){salvoPasta=true;return listarPasta();});
}
function listarPasta(){
  return dbOp('readonly',function(st){return st.getAll();}).then(function(itens){
    var corpo=$('pastaCorpo');corpo.innerHTML='';
    itens.sort(function(a,b){return b.data-a.data;});
    if(!itens.length){var tr=document.createElement('tr'),td=document.createElement('td');td.colSpan=5;td.textContent='A pasta está vazia.';tr.appendChild(td);corpo.appendChild(tr);return;}
    itens.forEach(function(it){
      var tr=document.createElement('tr');
      function td(t){var d=document.createElement('td');d.textContent=t;tr.appendChild(d);return d;}
      td(it.nome);td(new Date(it.data).toLocaleString('pt-BR'));td(fmtDur(it.duracao||0));td((it.tamanho/1048576).toFixed(1).replace('.',',')+' MB');
      var ac=document.createElement('td');
      function bt(rot,fn){var b=document.createElement('button');b.type='button';b.className='p';b.textContent=rot;b.style.marginRight='4px';b.onclick=function(){fn(b);};ac.appendChild(b);return b;}
      bt('ABRIR',function(){
        if(urlPasta)URL.revokeObjectURL(urlPasta);
        urlPasta=URL.createObjectURL(it.blob);
        var pl=$('previaPasta');pl.src=urlPasta;pl.style.display='block';pl.play();
        $('pastaNome').textContent='Aberto: '+it.nome;
      });
      bt('BAIXAR',function(){
        var u=URL.createObjectURL(it.blob),a=document.createElement('a');a.href=u;a.download=it.nome+'.wav';document.body.appendChild(a);a.click();a.remove();
        setTimeout(function(){URL.revokeObjectURL(u);},60000);
      });
      bt('EXCLUIR',function(b){
        if(b.dataset.c!=='1'){b.dataset.c='1';b.textContent='CONFIRMAR';setTimeout(function(){b.dataset.c='';b.textContent='EXCLUIR';},4000);return;}
        dbOp('readwrite',function(st){return st.delete(it.id);}).then(listarPasta);
      });
      tr.appendChild(ac);corpo.appendChild(tr);
    });
  }).catch(function(e){$('pastaNome').textContent='Pasta indisponível: '+e.message;});
}
$('salvarPasta').onclick=function(){
  if(!blobAtual){$('status').textContent='Ainda não há áudio ajustado para salvar.';return;}
  var nome=nomeEscolhido();
  salvarNaPasta(blobAtual,duracaoAtual,nome).then(function(){$('status').textContent='Salvo na pasta de arquivos: '+nome;},function(e){$('status').textContent='Não consegui salvar na pasta: '+e.message;});
};
$('baixar').addEventListener('click',function(){
  var nome=nomeEscolhido();this.download=nome+'.wav';
  if($('guardarAoBaixar').checked&&blobAtual)salvarNaPasta(blobAtual,duracaoAtual,nome).catch(function(e){$('status').textContent='Baixado, mas não consegui guardar na pasta: '+e.message;});
});
listarPasta();

function limparTudo(msg,revogarDepois){
  if(typeof pararTele==='function')pararTele();
  ['bruto','texto','arquivo'].forEach(function(id){$(id).value='';});
  var p=$('previa');p.pause();p.removeAttribute('src');p.load();
  var pg=$('previaGrav');pg.pause();
  if(pg.src&&pg.src.indexOf('blob:')===0)URL.revokeObjectURL(pg.src);
  pg.removeAttribute('src');pg.style.display='none';
  $('baixar').removeAttribute('href');$('painel').style.display='none';
  $('roteiro').innerHTML='';$('areaRoteiro').style.display='none';
  $('recTempo').textContent='00:00';
  var u=urlAtual;urlAtual=null;
  if(u){if(revogarDepois)setTimeout(function(){URL.revokeObjectURL(u);},60000);else URL.revokeObjectURL(u);}
  estado=null;gravacaoBlob=null;roteiroTxt='';blobAtual=null;
  $('status').textContent=msg;
}
$('descartar').onclick=function(){limparTudo('Tudo foi descartado e removido da memória.',false);};
$('baixar').addEventListener('click',function(){
  if(!$('limparAposBaixar').checked)return;
  setTimeout(function(){
    limparTudo('Download iniciado e área de trabalho limpa. Se o arquivo não aparecer na pasta Downloads, será preciso processar de novo.',true);
  },1500);
});

/* ---- legenda SRT ---- */
window.gerarSrt=function(blocos){
  function fmt(t){var ms=Math.max(0,Math.round(t*1000));var h=String(Math.floor(ms/3600000)).padStart(2,'0');var m=String(Math.floor(ms%3600000/60000)).padStart(2,'0');var sg=String(Math.floor(ms%60000/1000)).padStart(2,'0');var mm=String(ms%1000).padStart(3,'0');return h+':'+m+':'+sg+','+mm;}
  return blocos.map(function(b,i){return (i+1)+'\n'+fmt(b.inicio)+' --> '+fmt(b.fim)+'\n'+b.texto+'\n';}).join('\n');
};
function __tempoSaida(S,tOrig){
  if(!S||!S.mapaSaida||!S.mapaSaida.length)return tOrig;
  var alvo=Math.round(tOrig*S.taxa),ultimo=S.mapaSaida[S.mapaSaida.length-1];
  for(var i=0;i<S.mapaSaida.length;i++){
    var m=S.mapaSaida[i];
    if(alvo<m.inicio)return m.saida/S.taxa;
    if(alvo<=m.fim)return (m.saida+(alvo-m.inicio))/S.taxa;
  }
  return (ultimo.saida+(ultimo.fim-ultimo.inicio))/S.taxa+ultimo.pausa;
}
document.getElementById('baixarSrt').onclick=function(){
  var st=window.__narrEstado&&window.__narrEstado();
  var status=document.getElementById('status');
  if(!st){status.textContent='Ajuste um áudio antes de baixar a legenda.';return;}
  var blocos=[];
  var palavras=(st.palavras||[]).filter(function(p){return !p.cortada;});
  if(palavras.length){
    var atual=[];
    palavras.forEach(function(p,i){
      atual.push(p);
      var prox=palavras[i+1];
      if(atual.length>=7||!prox||prox.inicio-p.fim>0.9){
        blocos.push({inicio:__tempoSaida(st,atual[0].inicio),fim:Math.max(__tempoSaida(st,atual[atual.length-1].fim),__tempoSaida(st,atual[0].inicio)+0.4),texto:atual.map(function(x){return x.texto;}).join(' ')});
        atual=[];
      }
    });
  }else{
    var anterior=0;
    (st.cortes||[]).forEach(function(c){
      if(c.saida===undefined)return;
      blocos.push({inicio:anterior,fim:c.saida,texto:(c.rotulo||'').replace(/^…/,'')});
      anterior=c.saida+(c.aplicada||0);
    });
  }
  if(!blocos.length){status.textContent='Sem tempos para montar a legenda: ajuste o áudio (com Whisper, a legenda sai palavra por palavra).';return;}
  var blob=new Blob([window.gerarSrt(blocos)],{type:'text/plain;charset=utf-8'});
  var a=document.createElement('a');a.href=URL.createObjectURL(blob);
  a.download=((document.getElementById('nomeArq').value||'narracao').replace(/[\\\/:*?"<>|]+/g,'').trim()||'narracao')+'.srt';
  a.click();setTimeout(function(){URL.revokeObjectURL(a.href);},60000);
  status.textContent='Legenda .SRT baixada com '+blocos.length+' bloco(s), sem as palavras cortadas.';
};

/* ---- analisador de espectro ---- */
var espectroCtx=null,espectroAnalyser=null,espectroAnim=null,picoRetido=0,picoTempo=0;
function desenharEspectro(){
  const audio=document.getElementById('previa'),canvas=document.getElementById('espectroCanvas');
  if(!audio||!canvas||audio.paused){cancelAnimationFrame(espectroAnim);return;}
  if(!espectroCtx){
    espectroCtx=new (window.AudioContext||window.webkitAudioContext)();
    const fonte=espectroCtx.createMediaElementSource(audio);
    espectroAnalyser=espectroCtx.createAnalyser();
    espectroAnalyser.fftSize=4096;espectroAnalyser.smoothingTimeConstant=0.82;
    fonte.connect(espectroAnalyser);espectroAnalyser.connect(espectroCtx.destination);
  }
  if(espectroCtx.state==='suspended')espectroCtx.resume();
  const dados=new Float32Array(espectroAnalyser.frequencyBinCount);
  espectroAnalyser.getFloatFrequencyData(dados);
  const ctx=canvas.getContext('2d'),W=canvas.width,H=canvas.height;
  ctx.clearRect(0,0,W,H);
  const nyquist=espectroCtx.sampleRate/2;
  for(let x=0;x<W-60;x++){
    const freq=20*Math.pow(1000,x/(W-60));
    const idx=Math.min(dados.length-1,Math.floor(freq/nyquist*dados.length));
    const db=Math.max(-90,Math.min(0,dados[idx]));
    const h=(db+90)/90*H;
    ctx.fillRect(x,H-h,1,h);
  }
  [85,300,3200,10000].forEach(function(f){
    const x=Math.log(f/20)/Math.log(1000)*(W-60);
    ctx.fillRect(x,0,1,H);
  });
  const tempo=new Float32Array(espectroAnalyser.fftSize);
  espectroAnalyser.getFloatTimeDomainData(tempo);
  let soma=0,pico=0;
  for(let i=0;i<tempo.length;i++){soma+=tempo[i]*tempo[i];pico=Math.max(pico,Math.abs(tempo[i]));}
  const rms=Math.sqrt(soma/tempo.length);
  const agora=performance.now();
  if(pico>=picoRetido||agora-picoTempo>1500){picoRetido=pico;picoTempo=agora;}
  ctx.fillRect(W-50,H-rms*H,18,rms*H);
  ctx.fillRect(W-25,H-picoRetido*H,18,2);
  espectroAnim=requestAnimationFrame(desenharEspectro);
}
document.addEventListener('play',function(e){if(e.target&&e.target.id==='previa')desenharEspectro();},true);
document.addEventListener('pause',function(e){if(e.target&&e.target.id==='previa')cancelAnimationFrame(espectroAnim);},true);

/* ---- lote em ZIP (ATENÇÃO: ainda só empacota os originais; não ajusta pausas) ---- */
async function zipLib(){return (await import('https://cdn.jsdelivr.net/npm/jszip@3.10.1/+esm')).default;}
document.getElementById('processarLote').onclick=async function(){
  const audios=Array.from(document.getElementById('loteAudios').files||[]);
  const textos=Array.from(document.getElementById('loteTextos').files||[]);
  const progresso=document.getElementById('loteProgresso');
  if(!audios.length){progresso.textContent='Escolha os áudios do lote.';return;}
  const JSZip=await zipLib();
  const zip=new JSZip();
  let i=0;
  for(const arquivo of audios){
    i++;progresso.textContent='Processando arquivo '+i+' de '+audios.length+'...';
    const base=arquivo.name.replace(/\.[^.]+$/,'');
    const txt=textos.find(function(t){return t.name.replace(/\.[^.]+$/,'')===base;});
    zip.file(base+'.wav',arquivo);
    if(txt)zip.file(base+'.txt',txt);
    await new Promise(function(r){setTimeout(r,0);});
  }
  const blob=await zip.generateAsync({type:'blob',compression:'STORE'});
  const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='lote-narracoes-estudio.zip';a.click();
  progresso.textContent='Lote pronto: '+audios.length+' arquivo(s).';
};

/* ---- projeto .narr ---- */
document.getElementById('salvarProjeto').onclick=async function(){
  const JSZip=await zipLib();const zip=new JSZip();
  const meta={versao:1,data:new Date().toISOString(),
    bruto:(document.getElementById('bruto')||{}).value||'',
    texto:(document.getElementById('texto')||{}).value||'',
    nomeArq:(document.getElementById('nomeArq')||{}).value||'',
    cfg:(window.lerCfg?window.lerCfg():{}),
    opcoes:{}};
  ['cenario','perfilVoz','usarRT','encurtar','limparFundo','master','usarWhisper','supressaoNeural','forcaLimpeza','removerEco','forcaEco','volFala','volPausa'].forEach(function(id){
    const e=document.getElementById(id);if(e)meta.opcoes[id]=e.type==='checkbox'?e.checked:e.value;
  });
  const st=window.__narrEstado&&window.__narrEstado();
  if(st&&st.cortes)meta.cortes=st.cortes.map(function(c){return {pos:c.pos,depois:c.depois,pad:c.pad,pausa:c.pausa,prevista:c.prevista,rotulo:c.rotulo,tipo:c.tipo,conf:c.conf,idx:c.idx};});
  if(st&&st.palavras)meta.palavras=st.palavras;
  zip.file('projeto.json',JSON.stringify(meta,null,2));
  if(st&&(st.bufOriginal||st.buf)&&window.bufferParaWav)zip.file('audio_original.wav',window.bufferParaWav(st.bufOriginal||st.buf));
  const trilhaArq=document.getElementById('trilhaArq');
  if(trilhaArq&&trilhaArq.files[0])zip.file('trilha_original',trilhaArq.files[0]);
  else if(st&&st.trilhaBuf&&window.bufferParaWav)zip.file('trilha_original',window.bufferParaWav(st.trilhaBuf));
  const blob=await zip.generateAsync({type:'blob',compression:'STORE'});
  const a=document.createElement('a');a.href=URL.createObjectURL(blob);
  a.download=((meta.nomeArq||'meu-video').replace(/[\\\/:*?"<>|]+/g,'').trim()||'meu-video')+'.narr';a.click();
  const stEl=document.getElementById('status');
  if(stEl)stEl.textContent=(st&&st.buf)
    ?'Projeto salvo no HD (.narr): textos, tempos, opções, cortes, palavras do editor, trilha (se houver) e áudio original dentro do pacote.'
    :'Projeto salvo no HD (.narr) só com textos, tempos e opções: ainda não havia áudio ajustado, então áudio e cortes não entraram.';
};
document.getElementById('abrirProjeto').onclick=function(){document.getElementById('arquivoProjeto').click();};
document.getElementById('arquivoProjeto').onchange=async function(){
  const file=this.files[0];if(!file)return;
  const stEl=document.getElementById('status');
  try{
    const JSZip=await zipLib();const zip=await JSZip.loadAsync(file);
    const meta=JSON.parse(await zip.file('projeto.json').async('string'));
    if(document.getElementById('bruto'))document.getElementById('bruto').value=meta.bruto||'';
    if(document.getElementById('texto'))document.getElementById('texto').value=meta.texto||'';
    if(document.getElementById('nomeArq'))document.getElementById('nomeArq').value=meta.nomeArq||'';
    Object.keys(meta.cfg||{}).forEach(function(k){
      const e=document.getElementById('cfg-'+k);if(e)e.value=meta.cfg[k];
    });
    Object.keys(meta.opcoes||{}).forEach(function(id){
      const e=document.getElementById(id);if(!e)return;
      if(e.type==='checkbox')e.checked=!!meta.opcoes[id];else e.value=meta.opcoes[id];
    });
    ['forcaLimpeza','forcaEco','volFala','volPausa'].forEach(function(id){
      const e=document.getElementById(id),v=document.getElementById(id+'Val');
      if(e&&v)v.textContent=e.value+'%';
    });
    document.dispatchEvent(new Event('input',{bubbles:true}));
    const arqAudio=zip.file('audio_original.wav');
    if(arqAudio&&window.__narrReconstruir){
      if(stEl)stEl.textContent='Abrindo o projeto: decodificando o áudio original e restaurando os cortes…';
      const blobAudio=await arqAudio.async('blob');
      const arqTrilha=zip.file('trilha_original');
      const blobTrilha=arqTrilha?await arqTrilha.async('blob'):null;
      const n=await window.__narrReconstruir(new Blob([blobAudio],{type:'audio/wav'}),meta.cortes||[],meta.palavras||[],blobTrilha);
      if(stEl)stEl.textContent='Projeto aberto (.narr): textos, tempos, opções, áudio original e '+n+' corte(s) restaurados, painel pronto.';
    }else if(stEl){
      stEl.textContent='Projeto aberto (.narr) só com textos, tempos e opções: este pacote não tinha áudio original dentro.';
    }
  }catch(e){
    if(stEl)stEl.textContent='Não consegui abrir este projeto (.narr): '+e.message;
  }
  this.value='';
};

window.__narrReconstruir=async function(blobAudio,cortesSalvos,palavrasSalvas,trilhaBlob){
  var ac=(estado&&estado.ac)||new (window.AudioContext||window.webkitAudioContext)();
  var bufOriginal=await ac.decodeAudioData(await blobAudio.arrayBuffer());
  var prep=await window.__prepararFonte(bufOriginal,null);
  var buf=prep.buf;
  var taxa=buf.sampleRate,nc=buf.numberOfChannels,len=buf.length,canais=[],c;
  for(c=0;c<nc;c++)canais.push(buf.getChannelData(c));
  function mix(i){var s=0;for(var c2=0;c2<nc;c2++)s+=Math.abs(canais[c2][i]);return s/nc;}
  var janela=Math.round(taxa*0.02),env=[];
  for(var i=0;i<len;i+=janela){var s2=0,f=Math.min(i+janela,len);for(var j=i;j<f;j++)s2+=mix(j);env.push(s2/janela);}
  var ord=env.slice().sort(function(a,b){return a-b;});
  var ruido=ord[Math.floor(ord.length*0.10)],voz=ord[Math.floor(ord.length*0.95)];
  var limiar=Math.max(0.003,ruido+(voz-ruido)*0.10);
  var trechos=[],ini=null,sil=0;
  for(var k=0;k<env.length;k++){var p0=k*janela;
    if(env[k]>limiar){if(ini===null)ini=p0;sil=0;}
    else if(ini!==null){sil+=janela;if(sil>taxa*0.25){trechos.push([ini,p0-sil+janela]);ini=null;sil=0;}}}
  if(ini!==null)trechos.push([ini,len]);
  trechos=trechos.filter(function(t){return t[1]-t[0]>taxa*0.12;});
  if(!trechos.length)throw new Error('Não achei voz no áudio do projeto.');
  var analise=analisarTexto($('texto').value||'',lerCfg());
  var cortes=(cortesSalvos&&cortesSalvos.length)?cortesSalvos.map(function(c3){
    return {pos:c3.pos,depois:c3.depois,pad:c3.pad||0,pausa:c3.pausa,prevista:c3.prevista,rotulo:c3.rotulo,tipo:c3.tipo,conf:c3.conf,idx:c3.idx};
  }):escolherCortes(mix,taxa,trechos,analise,limiar);
  var cvs=$('onda'),dpr=window.devicePixelRatio||1;
  cvs.width=Math.min(3200,Math.max(600,Math.round((document.querySelector('.caixa').clientWidth-44)*dpr)));cvs.height=Math.round(110*dpr);
  var W=cvs.width,picos=[],passo=Math.max(1,Math.floor(len/W/200));
  for(var x=0;x<W;x++){var a=Math.floor(x*len/W),b=Math.floor((x+1)*len/W),mx=0;for(var q=a;q<b;q+=passo){var v=Math.abs(canais[0][q]);if(v>mx)mx=v;}picos.push(mx);}
  var pm=Math.max.apply(null,picos)||1;
  gravacaoBlob=blobAudio;
  estado={tokens:analise.tokens,arq:blobAudio,buf:buf,bufOriginal:bufOriginal,avisos:prep.avisos,ac:ac,rt:capturarRT(canais,env,janela,len,limiar),taxa:taxa,nc:nc,len:len,canais:canais,trechos:trechos,cortes:cortes,picos:picos,pm:pm,
    extras:trechos.length-1-cortes.filter(function(c4){return c4.tipo==='existente';}).length};
  lerInfoArquivo(blobAudio,'Áudio do projeto (.narr)');
  $('painel').style.display='block';
  if(palavrasSalvas&&palavrasSalvas.length&&window.mostrarPalavras)window.mostrarPalavras(palavrasSalvas);
  if(trilhaBlob){try{estado.trilhaBuf=await ac.decodeAudioData(await trilhaBlob.arrayBuffer());estado.trilhaNome='trilha do projeto (.narr)';}catch(eTr){estado.avisos.push('A trilha guardada no projeto não abriu: '+eTr.message);}}
  await renderizar();
  atualizarLuzes();
  return cortes.length;
};

/* ---- service worker (modo offline) ---- */
if('serviceWorker' in navigator){
  navigator.serviceWorker.register('./sw.js').then(function(){
    document.getElementById('statusOffline').textContent='🟢 Offline Pronto';
  }).catch(function(){});
}
