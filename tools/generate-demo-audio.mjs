import fs from "node:fs";
const p=JSON.parse(fs.readFileSync("projects/active.json","utf8")),rate=22050,seconds=p.durationSeconds||45,count=rate*seconds,data=Buffer.alloc(count*4);
const chords={melancholic:[174.61,207.65,261.63],hopeful:[220,261.63,329.63],satirical:[196,246.94,293.66],reflective:[196,233.08,293.66]},notes=chords[p.theme]||chords.reflective;
for(let i=0;i<count;i++){const t=i/rate,fade=Math.min(1,t/2,(seconds-t)/2),pulse=.82+.18*Math.sin(2*Math.PI*.12*t);let v=0;notes.forEach((f,j)=>v+=Math.sin(2*Math.PI*f*t+j*.4)*(j===0?.55:.32));v=v/1.19*Math.max(0,fade)*pulse*.14;const n=Math.round(Math.max(-1,Math.min(1,v))*32767);data.writeInt16LE(n,i*4);data.writeInt16LE(n,i*4+2);}
for(let s=0;s<p.scenes.length;s++){
  const scene=p.scenes[s],start=Math.floor(seconds*s/p.scenes.length*rate),pose=scene.pose||"standing";
  const freq=pose==="walking"?105:pose==="sitting"?145:pose==="waving"?740:pose==="leaning"?190:520,length=Math.floor(rate*(pose==="walking"?.34:.24));
  for(let n=0;n<length&&start+n<count;n++){
    const t=n/rate,env=Math.exp(-t*(pose==="waving"?9:18)),fundamental=Math.sin(2*Math.PI*(freq-(pose==="leaning"?80:0)*t)*t);
    const overtone=pose==="waving"?.35*Math.sin(2*Math.PI*freq*1.5*t):.12*Math.sin(2*Math.PI*freq*2*t),tone=(fundamental+overtone)*env*(pose==="walking"?.055:.035),off=(start+n)*4;
    for(let channel=0;channel<2;channel++){const old=data.readInt16LE(off+channel*2)/32767;data.writeInt16LE(Math.round(Math.max(-1,Math.min(1,old+tone))*32767),off+channel*2);}
  }
}
const h=Buffer.alloc(44);h.write("RIFF",0);h.writeUInt32LE(36+data.length,4);h.write("WAVE",8);h.write("fmt ",12);h.writeUInt32LE(16,16);h.writeUInt16LE(1,20);h.writeUInt16LE(2,22);h.writeUInt32LE(rate,24);h.writeUInt32LE(rate*4,28);h.writeUInt16LE(4,32);h.writeUInt16LE(16,34);h.write("data",36);h.writeUInt32LE(data.length,40);fs.writeFileSync("public/peroot-story-audio.wav",Buffer.concat([h,data]));console.log("Audio original berhasil dibuat.");
