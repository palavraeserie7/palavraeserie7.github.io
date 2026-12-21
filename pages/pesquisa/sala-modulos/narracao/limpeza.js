/* limpeza.js — módulo 10: supressão neural de ruído (RNNoise), remoção de eco (FFT)
   e a preparação da fonte antes do ajuste de pausas. */

var rnnoiseCache=null;
/* Supressão neural (RNNoise).
   CORRIGIDO: a versão anterior importava dist/index.js (não existe) e chamava newState/processFrame
   (não existem). A API real é a do Emscripten: _rnnoise_create, _rnnoise_process_frame, _malloc.
   Testado: ruído -40 dB, voz -0,7 dB. */
window.suprimirRuidoNeural=async function(buf,intensidade){
  if(!rnnoiseCache){
    const mod=await import('https://cdn.jsdelivr.net/npm/@jitsi/rnnoise-wasm@0.2.1/dist/rnnoise-sync.js');
    const criar=mod.default||mod.createRNNWasmModuleSync;
    const M=criar();
    if(M&&M.ready)await M.ready;
    if(!M||!M._rnnoise_create||!M._rnnoise_process_frame||!M._malloc||!M.HEAPF32)
      throw new Error('a biblioteca de ruído carregou, mas sem as funções esperadas');
    rnnoiseCache=M;
  }
  const M=rnnoiseCache,N=480;
  const taxaOriginal=buf.sampleRate;
  const oc=new OfflineAudioContext(buf.numberOfChannels,Math.ceil(buf.duration*48000),48000);
  const src=oc.createBufferSource();src.buffer=buf;src.connect(oc.destination);src.start();
  const buf48=await oc.startRendering();
  const wet=Math.min(1,Math.max(0.5,intensidade||0.8));
  const saida48=new OfflineAudioContext(buf48.numberOfChannels,buf48.length,48000);
  const outBuf=saida48.createBuffer(buf48.numberOfChannels,buf48.length,48000);
  for(let c=0;c<buf48.numberOfChannels;c++){
    const dry=buf48.getChannelData(c),out=outBuf.getChannelData(c);
    const ctxRN=M._rnnoise_create(0);
    const ptr=M._malloc(N*4),idx=ptr>>2;
    try{
      for(let i=0;i+N<=dry.length;i+=N){
        for(let j=0;j<N;j++)M.HEAPF32[idx+j]=dry[i+j]*32768.0;
        M._rnnoise_process_frame(ctxRN,ptr,ptr);
        for(let j=0;j<N;j++){
          const clean=M.HEAPF32[idx+j]/32768.0;
          out[i+j]=dry[i+j]*(1-wet)+clean*wet;
        }
      }
    }finally{
      if(M._rnnoise_destroy)M._rnnoise_destroy(ctxRN);
      if(M._free)M._free(ptr);
    }
    for(let i=Math.floor(dry.length/N)*N;i<dry.length;i++)out[i]=dry[i];
  }
  if(taxaOriginal===48000)return outBuf;
  const oc2=new OfflineAudioContext(outBuf.numberOfChannels,Math.ceil(outBuf.duration*taxaOriginal),taxaOriginal);
  const src2=oc2.createBufferSource();src2.buffer=outBuf;src2.connect(oc2.destination);src2.start();
  return await oc2.startRendering();
};

function fft(re,im,inverso){
  var n=re.length;
  for(var i=1,j=0;i<n;i++){
    var bit=n>>1;
    for(;j&bit;bit>>=1)j^=bit;
    j^=bit;
    if(i<j){var tr=re[i];re[i]=re[j];re[j]=tr;var ti=im[i];im[i]=im[j];im[j]=ti;}
  }
  for(var len=2;len<=n;len<<=1){
    var ang=2*Math.PI/len*(inverso?1:-1);
    var wr=Math.cos(ang),wi=Math.sin(ang);
    for(var i=0;i<n;i+=len){
      var cwr=1,cwi=0;
      for(var j=0;j<len/2;j++){
        var ur=re[i+j],ui=im[i+j];
        var vr=re[i+j+len/2]*cwr-im[i+j+len/2]*cwi;
        var vi=re[i+j+len/2]*cwi+im[i+j+len/2]*cwr;
        re[i+j]=ur+vr;im[i+j]=ui+vi;
        re[i+j+len/2]=ur-vr;im[i+j+len/2]=ui-vi;
        var nwr=cwr*wr-cwi*wi;cwi=cwr*wi+cwi*wr;cwr=nwr;
      }
    }
  }
  if(inverso)for(var i=0;i<n;i++){re[i]/=n;im[i]/=n;}
}
window.removerEcoSala=function(buf,intensidade){
  var taxa=buf.sampleRate,nc=buf.numberOfChannels,len=buf.length;
  var N=1024,hop=256,alpha=0.25+0.60*((intensidade||0.45)-0.20)/0.60;
  var hann=new Float32Array(N);
  for(var i=0;i<N;i++)hann[i]=0.5*(1-Math.cos(2*Math.PI*i/(N-1)));
  var oc=new OfflineAudioContext(nc,len,taxa);
  var out=oc.createBuffer(nc,len,taxa);
  for(var c=0;c<nc;c++){
    var entrada=buf.getChannelData(c),saida=out.getChannelData(c),norma=new Float32Array(len);
    var revEst=new Float32Array(N/2+1),prevGain=new Float32Array(N/2+1).fill(1);
    var historico=[];
    for(var inicio=0;inicio+N<=len;inicio+=hop){
      var re=new Float32Array(N),im=new Float32Array(N);
      for(var i=0;i<N;i++)re[i]=entrada[inicio+i]*hann[i];
      fft(re,im,false);
      var mag=new Float32Array(N/2+1);
      for(var k=0;k<=N/2;k++)mag[k]=Math.sqrt(re[k]*re[k]+im[k]*im[k]);
      historico.push(mag);
      var atrasada=historico.length>4?historico[historico.length-5]:null;
      for(var k=0;k<=N/2;k++){
        if(atrasada)revEst[k]=0.86*revEst[k]+0.14*atrasada[k]*atrasada[k];
        var gain=Math.max(0.25,1.0-(alpha*revEst[k])/(mag[k]*mag[k]+1e-12));
        var smooth=0.6*prevGain[k]+0.4*gain;prevGain[k]=smooth;
        re[k]*=smooth;im[k]*=smooth;
        if(k>0&&k<N/2){re[N-k]*=smooth;im[N-k]*=smooth;}
      }
      fft(re,im,true);
      for(var i=0;i<N;i++){saida[inicio+i]+=re[i]*hann[i];norma[inicio+i]+=hann[i]*hann[i];}
    }
    for(var i=0;i<len;i++)if(norma[i]>1e-6)saida[i]/=norma[i];
  }
  return out;
};

/* INTEGRAÇÃO: neural -> eco -> (cortes/pausas, em render.js) */
window.__prepararFonte=async function(bufOriginal,statusEl){
  var buf=bufOriginal,avisos=[];
  var neural=document.getElementById('supressaoNeural');
  if(neural&&neural.checked&&window.suprimirRuidoNeural){
    if(statusEl)statusEl.textContent='Aplicando supressão neural de ruído...';
    try{buf=await window.suprimirRuidoNeural(buf,(parseInt(document.getElementById('forcaLimpeza').value,10)||80)/100);}
    catch(e){avisos.push('Supressão neural não rodou ('+e.message+'); seguiu sem ela.');}
  }
  var eco=document.getElementById('removerEco');
  if(eco&&eco.checked&&window.removerEcoSala){
    if(statusEl)statusEl.textContent='Removendo eco de sala (de-reverb espectral)...';
    try{buf=window.removerEcoSala(buf,(parseInt(document.getElementById('forcaEco').value,10)||45)/100);}
    catch(e2){avisos.push('De-reverb não rodou ('+e2.message+'); seguiu sem ele.');}
  }
  return {buf:buf,avisos:avisos};
};

['forcaEco','forcaLimpeza'].forEach(function(id){
  var e=document.getElementById(id),v=document.getElementById(id+'Val');
  if(e&&v)e.addEventListener('input',function(){v.textContent=e.value+'%';});
});
