
/* whisper.js — módulo 13: Whisper local (transformers.js) e editor de palavras com corte por clique. */

window.alinharWhisper=async function(buf,texto,progresso){
  const {pipeline}=await import('https://cdn.jsdelivr.net/npm/@huggingface/transformers@3');
  let device='webgpu';
  let transcritor;
  try{transcritor=await pipeline('automatic-speech-recognition','Xenova/whisper-small',{dtype:'q8',device:device,progress_callback:progresso});}
  catch(e){transcritor=await pipeline('automatic-speech-recognition','Xenova/whisper-small',{dtype:'q8',device:'wasm',progress_callback:progresso});}
  const oc=new OfflineAudioContext(1,Math.ceil(buf.duration*16000),16000);
  const src=oc.createBufferSource();src.buffer=buf;src.connect(oc.destination);src.start();
  const mono=await oc.startRendering();
  const saida=await transcritor(mono.getChannelData(0),{language:'portuguese',task:'transcribe',chunk_length_s:30,stride_length_s:5,return_timestamps:'word'});
  return saida.chunks||[];
};

window.mostrarPalavras=function(palavras){
  var st=window.__narrEstado&&window.__narrEstado();
  if(st){st.palavras=palavras;st.exclusoes=palavras.filter(function(p){return p.cortada;});}
  var box=document.getElementById('editorPalavras');
  var aviso=document.getElementById('avisoEditorPalavras');
  if(aviso)aviso.style.display=palavras.length?'none':'block';
  box.innerHTML='';
  palavras.forEach(function(p){
    var span=document.createElement('span');
    span.className='palavra-token'+(p.cortada?' cortada':'');
    span.textContent=p.texto+' ';
    span.title=p.inicio.toFixed(2)+'s – '+p.fim.toFixed(2)+'s';
    span.onclick=function(){
      p.cortada=!p.cortada;
      span.classList.toggle('cortada',p.cortada);
      if(st)st.exclusoes=palavras.filter(function(x){return x.cortada;});
      if(window.renderizar)window.renderizar();
    };
    box.appendChild(span);
  });
};
document.getElementById('restaurarPalavras').onclick=function(){
  var st=window.__narrEstado&&window.__narrEstado();
  if(st&&st.palavras){st.palavras.forEach(function(p){p.cortada=false;});st.exclusoes=[];window.mostrarPalavras(st.palavras);}
  if(window.renderizar)window.renderizar();
};
window.intervalosExclusao=function(palavras,taxa,len){
  var intervalos=(palavras||[]).filter(function(p){return p.cortada;}).map(function(p){
    return [Math.max(0,Math.floor((p.inicio-0.035)*taxa)),Math.min(len,Math.ceil((p.fim+0.035)*taxa))];
  }).sort(function(a,b){return a[0]-b[0];});
  var fundidos=[];
  intervalos.forEach(function(iv){
    var ultimo=fundidos[fundidos.length-1];
    if(ultimo&&iv[0]-ultimo[1]<0.08*taxa)ultimo[1]=Math.max(ultimo[1],iv[1]);
    else fundidos.push(iv.slice());
  });
  return fundidos;
};
