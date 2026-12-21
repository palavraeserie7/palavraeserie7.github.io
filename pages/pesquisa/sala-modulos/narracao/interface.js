
/* interface.js — módulos 3, 4 e 5: roteiro e teleprompter, gravador, entrada de áudio,
   luzes de andamento e travas de aviso. Carregar POR ÚLTIMO. */

/* ---- teleprompter ---- */
function pararTele(){cancelAnimationFrame(teleAnim);teleAnim=null;$('teleBtn').textContent='▶ INICIAR ROLAGEM';}
function teleLoop(){
  var r=$('roteiro');telePos+=parseInt($('velTele').value,10)*0.3;r.scrollTop=telePos;
  if(r.scrollTop+r.clientHeight>=r.scrollHeight-1){pararTele();return;}
  teleAnim=requestAnimationFrame(teleLoop);
}
$('teleBtn').onclick=function(){
  if(teleAnim){pararTele();return;}
  telePos=$('roteiro').scrollTop;$('teleBtn').textContent='⏸ PAUSAR ROLAGEM';teleAnim=requestAnimationFrame(teleLoop);
};

/* ---- gravador ---- */
function fimGravacao(){
  if(teleAnim)pararTele();
  clearInterval(recTimer);cancelAnimationFrame(vuAnim);
  if(audioStream)audioStream.getTracks().forEach(function(t){t.stop();});
  if(vuCtx)vuCtx.close();
  $('vuBar').style.width='0';$('btnRec').disabled=false;$('btnStop').disabled=true;
}
$('btnRec').onclick=async function(){
  try{
    audioStream=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:false,noiseSuppression:false,autoGainControl:false}});
    vuCtx=new (window.AudioContext||window.webkitAudioContext)();
    var an=vuCtx.createAnalyser();an.fftSize=1024;vuCtx.createMediaStreamSource(audioStream).connect(an);
    var d=new Uint8Array(an.fftSize);
    (function vu(){
      an.getByteTimeDomainData(d);var m=0;for(var i=0;i<d.length;i++)m=Math.max(m,Math.abs(d[i]-128));
      var pct=Math.min(100,Math.round(m/128*100));$('vuBar').style.width=pct+'%';$('vuBar').style.background=pct>90?'#c62828':'#1c8a3a';
      vuAnim=requestAnimationFrame(vu);
    })();
    chunks=[];mediaRec=new MediaRecorder(audioStream);
    mediaRec.ondataavailable=function(e){if(e.data.size>0)chunks.push(e.data);};
    mediaRec.onstop=function(){
      gravacaoBlob=new Blob(chunks,{type:mediaRec.mimeType||'audio/webm'});
      lerInfoArquivo(gravacaoBlob,'Gravação feita no navegador');infoArq.fallback=recSeg;
      $('arquivo').value='';
      var pg=$('previaGrav');pg.src=URL.createObjectURL(gravacaoBlob);pg.style.display='block';
      fimGravacao();
      $('status').textContent='Gravação concluída ('+recSeg+' s). Confira no player e siga para o passo 3.';
    };
    mediaRec.start();recSeg=0;$('recTempo').textContent='00:00';
    if($('rolarAoGravar').checked&&$('areaRoteiro').style.display==='block'){
      $('roteiro').scrollTop=0;
      setTimeout(function(){if(mediaRec&&mediaRec.state==='recording'&&!teleAnim)$('teleBtn').click();},3000);
    }
    recTimer=setInterval(function(){recSeg++;$('recTempo').textContent=('0'+Math.floor(recSeg/60)).slice(-2)+':'+('0'+recSeg%60).slice(-2);},1000);
    $('btnRec').disabled=true;$('btnStop').disabled=false;
  }catch(e){$('status').textContent='Não consegui usar o microfone: '+e.message+'. Permita o acesso ou escolha um arquivo.';}
};
$('btnStop').onclick=function(){if(mediaRec&&mediaRec.state!=='inactive')mediaRec.stop();};

/* ---- roteiro com selos de pausa ---- */
function selo(seg,nome){
  var b=document.createElement('span');b.className='pz '+(seg>=3?'g':(seg>=1.5?'m':'p'));
  b.textContent='⏸ '+fmtS(seg)+(nome?' '+nome:'');return b;
}
$('gerar').onclick=function(){
  var cfg=lerCfg(),out=$('roteiro'),texto=$('bruto').value;out.innerHTML='';roteiroTxt='';
  var pars=texto.split(/\n\s*\n/).map(function(p){return p.trim();}).filter(function(p){return p!=='';});
  if(!pars.length){$('areaRoteiro').style.display='none';$('status').textContent='Cole primeiro o texto bruto.';return;}
  $('areaRoteiro').style.display='block';
  var fim=[],pular=[];
  pars.forEach(function(par,pi){
    var prox=pars[pi+1];
    if(prox===undefined||par==='==='||/^(\.{3}|…)$/.test(par)){fim[pi]=null;return;}
    var seg=cfg.paragrafo,nome='¶';
    if(prox==='==='){seg=cfg.marcador5;nome='transição';pular[pi+1]=true;}
    else if(/^(\.{3}|…)$/.test(prox)){seg=cfg.marcador4;nome='pausa longa';pular[pi+1]=true;}
    fim[pi]={seg:seg,nome:nome};
  });
  pars.forEach(function(par,pi){
    if(pular[pi])return;
    var div=document.createElement('p');
    if(par==='==='||/^(\.{3}|…)$/.test(par)){
      var m=par==='==='?['TRANSIÇÃO',cfg.marcador5]:['PAUSA LONGA',cfg.marcador4];
      div.className='marca';div.textContent=m[0]+' — '+fmtS(m[1]);out.appendChild(div);
      roteiroTxt+='['+m[0].toLowerCase()+' '+fmtS(m[1])+']\n\n';return;
    }
    var partes=par.replace(/(\d):(\d)/g,'$1\u0001$2').split(/((?:\.{3}|…|[.!?])+|[,;:—])/);
    for(var i=0;i<partes.length;i++){
      var t=partes[i].replace(/\u0001/g,':');
      if(i%2===0){if(t){div.appendChild(document.createTextNode(t));roteiroTxt+=t;}continue;}
      div.appendChild(document.createTextNode(t));roteiroTxt+=t;
      var ultimo=(i===partes.length-2&&partes[i+1]==='');
      var seg=valorSinal(t,cfg),nome='';
      if(ultimo&&fim[pi]){seg=fim[pi].seg;nome=fim[pi].nome;}
      else if(ultimo)continue;
      div.appendChild(selo(seg,nome));roteiroTxt+=' ['+fmtS(seg)+(nome?' '+nome:'')+'] ';
    }
    if(fim[pi]&&!/(\.{3}|…|[.!?,;:—])$/.test(par)){div.appendChild(selo(fim[pi].seg,fim[pi].nome));roteiroTxt+=' ['+fmtS(fim[pi].seg)+' '+fim[pi].nome+'] ';}
    roteiroTxt+='\n\n';out.appendChild(div);
  });
  out.style.fontSize=tamRot+'rem';
  roteiroDe=texto;
  $('status').textContent='Roteiro pronto. Ele está no passo 2, junto do gravador.';
  $('areaRoteiro').scrollIntoView({behavior:'smooth',block:'start'});
};
$('fmais').onclick=function(){tamRot=Math.min(3,tamRot+0.2);$('roteiro').style.fontSize=tamRot+'rem';};
$('fmenos').onclick=function(){tamRot=Math.max(0.9,tamRot-0.2);$('roteiro').style.fontSize=tamRot+'rem';};
$('imprimir').onclick=function(){window.print();};
$('copiarLimpo').onclick=function(){
  var s=$('status');
  var limpo=$('bruto').value.split(/\n\s*\n/).map(function(x){return x.trim();}).filter(function(x){return x!==''&&x!=='==='&&!/^(\.{3}|…)$/.test(x);}).join('\n\n');
  if(!limpo){s.textContent='Cole primeiro o texto bruto.';return;}
  if(navigator.clipboard)navigator.clipboard.writeText(limpo).then(function(){s.textContent='Texto sem marcas copiado.';},function(){s.textContent='Não consegui copiar. Selecione o texto do campo e copie com Ctrl+C.';});
  else s.textContent='Seu navegador não permite copiar daqui. Selecione o texto do campo e copie com Ctrl+C.';
};
$('usar').onclick=function(){$('texto').value=$('bruto').value;$('status').textContent='Texto copiado para o passo 3.';};
$('copiar').onclick=function(){
  var s=$('status');
  if(navigator.clipboard)navigator.clipboard.writeText(roteiroTxt.trim()).then(function(){s.textContent='Roteiro com marcas copiado.';},function(){s.textContent='Não consegui copiar. Selecione o roteiro e copie com Ctrl+C.';});
  else s.textContent='Seu navegador não permite copiar daqui. Selecione o roteiro e copie com Ctrl+C.';
};

/* ---- entrada de áudio ---- */
$('arquivo').onchange=function(){
  gravacaoBlob=null;$('previaGrav').style.display='none';
  var f=this.files[0];if(f)lerInfoArquivo(f,f.name);else infoArq=null;
  atualizarLuzes();
};

/* ---- luzes de andamento ---- */
function lerInfoArquivo(f,nome){
  var info={nome:nome,tam:f.size,dur:null,estado:'lendo'};infoArq=info;
  var u=URL.createObjectURL(f),a=new Audio();a.preload='metadata';
  a.onloadedmetadata=function(){info.dur=isFinite(a.duration)?a.duration:(info.fallback||null);info.estado='ok';URL.revokeObjectURL(u);};
  a.onerror=function(){info.estado='erro';URL.revokeObjectURL(u);};
  a.src=u;
}
function luz(id,cls){$(id).className='luz '+cls;}
function atualizarLuzes(){
  var bruto=$('bruto').value,gerado=$('areaRoteiro').style.display==='block';
  var gravando=!!(mediaRec&&mediaRec.state==='recording');
  var temArq=!!($('arquivo').files[0]||gravacaoBlob);
  if(!temArq&&!gravando)infoArq=null;
  luz('l1',bruto.trim()?'ok':'');
  luz('l2',!gerado?'':(roteiroDe===bruto?'ok':'aviso'));
  var est=infoArq?infoArq.estado:'';
  var arq=!temArq?'':(est==='erro'?'erro':(est==='lendo'?'aviso':'ok'));
  luz('l3',gravando?'rec':arq);luz('lArq',gravando?'rec':arq);
  luz('l4',$('texto').value.trim()?'ok':'');
  luz('l5',processando?'aviso':(estado&&blobAtual?'ok':''));
  luz('l6',(salvoPasta&&blobAtual)?'ok':'');
  var t;
  if(gravando)t='Gravando… '+$('recTempo').textContent;
  else if(!infoArq)t='Nenhum áudio carregado.';
  else if(est==='lendo')t='Lendo o arquivo…';
  else if(est==='erro')t='Não consegui ler este arquivo. Tente .wav, .mp3 ou .m4a.';
  else t='Áudio carregado: '+infoArq.nome+(infoArq.dur?' — '+fmtDur(infoArq.dur):'')+' — '+(infoArq.tam/1048576).toFixed(1).replace('.',',')+' MB';
  if($('infoArq').textContent!==t)$('infoArq').textContent=t;
}
setInterval(atualizarLuzes,400);atualizarLuzes();

/* ---- travas de aviso, semáforo das opções e cenários ---- */
(function(){
  function campo(id){return document.getElementById(id);}
  function vazio(id){var e=campo(id);return !e||!String(e.value||'').trim();}
  function aviso(msg,idFoco){
    var el=campo('avisoTrava');
    if(!el){
      el=document.createElement('p');el.id='avisoTrava';
      el.style.cssText='color:#b71c1c;font-weight:bold;border:1px solid #b71c1c;border-radius:6px;padding:8px 10px;background:#fdf0f0';
      var st=campo('status');
      if(st&&st.parentNode)st.parentNode.insertBefore(el,st);else document.body.appendChild(el);
    }
    el.textContent='⚠ '+msg;
    el.scrollIntoView({behavior:'smooth',block:'center'});
    var f=idFoco&&campo(idFoco);
    if(f)setTimeout(function(){f.focus();},350);
  }
  function limparAviso(){var el=campo('avisoTrava');if(el)el.textContent='';}
  function barrar(ev,msg,idFoco){ev.preventDefault();ev.stopPropagation();aviso(msg,idFoco);semaforo();}
  document.addEventListener('click',function(ev){
    var t=ev.target.closest?ev.target.closest('button,a'):ev.target;
    if(!t||!t.id)return;
    if(t.id==='gerar'&&vazio('bruto'))return barrar(ev,'Falta o texto bruto no passo 1. Cola o texto antes de gerar o roteiro.','bruto');
    if(t.id==='usar'&&vazio('bruto'))return barrar(ev,'Falta o texto bruto no passo 1. Cola o texto antes de usar este botão.','bruto');
    if(t.id==='ajustar'){
      if(vazio('texto'))return barrar(ev,'Falta o texto da gravação no passo 3. Usa o botão USAR O TEXTO BRUTO DO PASSO 1 ou cola o texto.','texto');
      var arq=campo('arquivo');
      if((!arq||!arq.files.length)&&!window.gravacaoBlob)
        return barrar(ev,'Falta o áudio. Grava no passo 2 ou escolhe o arquivo no passo 3.','arquivo');
    }
    limparAviso();
  },true);
  function semaforo(){
    document.querySelectorAll('input[type="checkbox"]').forEach(function(c){
      c.style.accentColor=c.checked?'#1c8a3a':'#c9a227';
      var p=c.parentNode&&c.parentNode.querySelector('.pontoSemaforo');
      if(!p&&c.parentNode){p=document.createElement('span');p.className='pontoSemaforo';
        p.style.cssText='display:inline-block;width:9px;height:9px;border-radius:50%;margin-right:6px;vertical-align:middle';
        c.parentNode.insertBefore(p,c);}
      if(p)p.style.background=c.checked?'#1c8a3a':'#c9a227';
    });
    [['bruto'],['texto']].forEach(function(par){
      var e=campo(par[0]);if(!e)return;
      e.style.border='2px solid '+(vazio(par[0])?'#b71c1c':'#1c8a3a');
    });
  }
  function aplicarCenario(){
    var c=campo('cenario');if(!c)return;
    var v=c.value;
    function marca(id,on){var e=campo(id);if(e)e.checked=on;}
    if(v==='celular'){marca('usarRT',false);marca('limparFundo',true);marca('master',true);marca('supressaoNeural',true);marca('removerEco',true);campo('perfilVoz').value='celularFix';}
    else if(v==='quarto'){marca('usarRT',true);marca('limparFundo',false);marca('master',true);marca('supressaoNeural',false);marca('removerEco',true);campo('perfilVoz').value='biblica';}
    else if(v==='estudio'){marca('usarRT',true);marca('limparFundo',false);marca('master',false);marca('supressaoNeural',false);marca('removerEco',false);campo('perfilVoz').value='flat';}
    semaforo();
  }
  document.addEventListener('change',function(ev){
    if(ev.target&&ev.target.id==='cenario')aplicarCenario();else semaforo();
  });
  document.addEventListener('input',semaforo);
  aplicarCenario();semaforo();
})();
