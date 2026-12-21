
/* master.js — módulo 11: EQ por perfil, de-esser, dupla compressão e normalização a -14 LUFS. */

async function masterizar(buf){
  var nc=buf.numberOfChannels, len=buf.length, taxa=buf.sampleRate;
  var perfil=($('perfilVoz')&&$('perfilVoz').value)||'biblica';
  var eqCfg={
    biblica:{hp:80,bodyF:150,bodyG:2.2,boxF:300,boxG:-3.0,presF:3000,presG:1.8,airG:2.0},
    doc:{hp:90,bodyF:140,bodyG:1.0,boxF:320,boxG:-3.5,presF:3500,presG:3.5,airG:2.5},
    celularFix:{hp:100,bodyF:160,bodyG:1.5,boxF:280,boxG:-4.5,presF:3200,presG:3.2,airG:3.0},
    flat:{hp:85,bodyF:150,bodyG:0.0,boxF:300,boxG:0.0,presF:3200,presG:0.0,airG:0.0}
  }[perfil]||{hp:85,bodyF:150,bodyG:0,boxF:300,boxG:0,presF:3200,presG:0,airG:0};
  var oc=new OfflineAudioContext(nc,len,taxa);
  var src=oc.createBufferSource();src.buffer=buf;
  var hp=oc.createBiquadFilter();hp.type='highpass';hp.frequency.value=eqCfg.hp;hp.Q.value=0.707;
  var body=oc.createBiquadFilter();body.type='peaking';body.frequency.value=eqCfg.bodyF;body.Q.value=1.1;body.gain.value=eqCfg.bodyG;
  var box=oc.createBiquadFilter();box.type='peaking';box.frequency.value=eqCfg.boxF;box.Q.value=1.4;box.gain.value=eqCfg.boxG;
  var pres=oc.createBiquadFilter();pres.type='peaking';pres.frequency.value=eqCfg.presF;pres.Q.value=1.2;pres.gain.value=eqCfg.presG;
  var air=oc.createBiquadFilter();air.type='highshelf';air.frequency.value=10000;air.gain.value=eqCfg.airG;
  var cp1=oc.createDynamicsCompressor();cp1.threshold.value=-16;cp1.knee.value=10;cp1.ratio.value=3.5;cp1.attack.value=0.004;cp1.release.value=0.12;
  var cp2=oc.createDynamicsCompressor();cp2.threshold.value=-22;cp2.knee.value=18;cp2.ratio.value=2.0;cp2.attack.value=0.025;cp2.release.value=0.30;
  src.connect(hp);hp.connect(body);body.connect(box);box.connect(pres);pres.connect(air);
  air.connect(cp1);cp1.connect(cp2);cp2.connect(oc.destination);src.start();
  var out=await oc.startRendering();
  if(perfil!=='flat'){
    var ocS=new OfflineAudioContext(nc,len,taxa);
    var srcS=ocS.createBufferSource();srcS.buffer=out;
    var bp=ocS.createBiquadFilter();bp.type='bandpass';bp.frequency.value=6500;bp.Q.value=2.5;
    srcS.connect(bp);bp.connect(ocS.destination);srcS.start();
    var sibBuf=await ocS.startRendering();
    var winS=Math.round(taxa*0.005);
    for(var c=0;c<nc;c++){
      var dOut=out.getChannelData(c),dSib=sibBuf.getChannelData(c);
      for(var i=0;i<len;i+=winS){
        var fim=Math.min(len,i+winS),rmsS=0,rmsT=0;
        for(var j=i;j<fim;j++){rmsS+=dSib[j]*dSib[j];rmsT+=dOut[j]*dOut[j];}
        rmsS=Math.sqrt(rmsS/(fim-i));rmsT=Math.sqrt(rmsT/(fim-i));
        if(rmsS>0.025&&rmsS>rmsT*0.35){
          var red=Math.max(0.55,0.025/rmsS);
          for(var j=i;j<fim;j++)dOut[j]-=dSib[j]*(1-red);
        }
      }
    }
  }
  var ocK=new OfflineAudioContext(nc,len,taxa);
  var srcK=ocK.createBufferSource();srcK.buffer=out;
  var kShelf=ocK.createBiquadFilter();kShelf.type='highshelf';kShelf.frequency.value=1500;kShelf.gain.value=4.0;
  var kHp=ocK.createBiquadFilter();kHp.type='highpass';kHp.frequency.value=38;kHp.Q.value=0.5;
  srcK.connect(kShelf);kShelf.connect(kHp);kHp.connect(ocK.destination);srcK.start();
  var kBuf=await ocK.startRendering();
  var blkSize=Math.round(taxa*0.4),stepSize=Math.round(taxa*0.1),blocos=[];
  for(var p=0;p+blkSize<=len;p+=stepSize){
    var eBlk=0;
    for(var c=0;c<nc;c++){
      var kd=kBuf.getChannelData(c),sCh=0;
      for(var q=p;q<p+blkSize;q++)sCh+=kd[q]*kd[q];
      eBlk+=sCh/blkSize;
    }
    var lufsBlk=-0.691+10*Math.log10(Math.max(1e-12,eBlk));
    if(lufsBlk>-70)blocos.push({e:eBlk,l:lufsBlk});
  }
  var lufsIntegrado=-14.0;
  if(blocos.length>0){
    var mediaAbs=blocos.reduce(function(s,b){return s+b.e;},0)/blocos.length;
    var gateRel=(-0.691+10*Math.log10(Math.max(1e-12,mediaAbs)))-10.0;
    var validos=blocos.filter(function(b){return b.l>=gateRel;});
    if(validos.length>0){
      var mediaFinal=validos.reduce(function(s,b){return s+b.e;},0)/validos.length;
      lufsIntegrado=-0.691+10*Math.log10(Math.max(1e-12,mediaFinal));
    }
  }
  var diffDB=Math.max(-12,Math.min(18,-14.0-lufsIntegrado));
  var ganhoLUFS=Math.pow(10,diffDB/20);
  var ceiling=Math.pow(10,-1.0/20);
  for(var c=0;c<nc;c++){
    var d=out.getChannelData(c);
    for(var i=0;i<len;i++){
      var v=d[i]*ganhoLUFS;
      if(Math.abs(v)>ceiling){
        var sign=v<0?-1:1,over=Math.abs(v)-ceiling;
        v=sign*(ceiling+over/(1+over*4)*0.08);
        if(Math.abs(v)>0.98)v=sign*0.98;
      }
      d[i]=v;
    }
  }
  if(estado)estado.lufsInfo=' [Broadcast: '+lufsIntegrado.toFixed(1)+' LUFS → -14.0 LUFS | Perfil: '+perfil.toUpperCase()+']';
  return out;
}
