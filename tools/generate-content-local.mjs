import fs from "node:fs/promises";
const title=(process.env.VIDEO_TITLE||"").trim(), raw=(process.env.VIDEO_CAPTION||"").trim();
if(!title||!raw) throw new Error("Judul dan Caption wajib diisi.");
const paragraphs=raw.split(/\r?\n\s*\r?\n/g).map(x=>x.replace(/\s+/g," ").trim()).filter(Boolean);
let captions=paragraphs;
if(captions.length===1){const sentences=captions[0].match(/[^.!?]+[.!?]+|[^.!?]+$/g)||[captions[0]];captions=[];let group="";for(const sentence of sentences){const next=[group,sentence.trim()].filter(Boolean).join(" ");if(group&&next.length>115){captions.push(group);group=sentence.trim();}else group=next;}if(group)captions.push(group);}
if(captions.length>12||captions.some(x=>x.length>150))throw new Error("Maksimal 12 scene dan 150 karakter per caption. Pisahkan paragraf yang panjang.");
const all=(title+" "+captions.join(" ")).toLowerCase();
const mood=/sedih|kehilangan|rindu|lelah|gagal|sendiri|cemas|takut|resah|kecewa/.test(all)?"melancholic":/semangat|berani|bangkit|harapan|mimpi|berhasil|berubah|optimis/.test(all)?"hopeful":/marah|kritik|sindir|kesal|muak|ketidakadilan/.test(all)?"satirical":"reflective";
const bg=/kantor|kerja|rapat|bos|komputer|meja/.test(all)?"office":/rumah|keluarga|kamar|dapur/.test(all)?"interior":/jalan|kota|halte|hujan|taman|perjalanan/.test(all)?"exterior":"symbolic";
const palettes={melancholic:["#293443","#65717A","#D0A58B"],hopeful:["#304D4B","#9B9B72","#F2C98B"],satirical:["#3B3544","#92745E","#E3B56B"],reflective:["#303B4B","#78818A","#D6B99A"]};
const scenes=captions.map((caption,i)=>{const t=(title+" "+caption).toLowerCase();const expression=/bahagia|senang|tersenyum|harapan|berhasil/.test(t)?"happy":/sedih|kehilangan|kecewa|menangis/.test(t)?"sad":/lelah|capek|burnout|penat/.test(t)?"tired":/berpikir|mungkin|bertanya|memilih|merenung/.test(t)?"thinking":/terkejut|ternyata|tiba-tiba/.test(t)?"surprised":"neutral";const pose=/pergi|berjalan|melangkah|menuju/.test(t)?"walking":/duduk|menunggu|istirahat/.test(t)?"sitting":/menyapa|melambaikan/.test(t)?"waving":/bersandar|menyerah/.test(t)?"leaning":"standing";return{id:`scene-${i+1}`,caption,expression,pose,background:bg,palette:palettes[mood]};});
const project={id:"peroot-caption-story",title,theme:mood,background:bg,format:"portrait",visualStyle:"minimal-2d-cartoon",fps:30,durationSeconds:45,scenes};
await fs.mkdir("projects",{recursive:true});await fs.writeFile("projects/active.json",JSON.stringify(project,null,2)+"\n");
console.log(`Story siap: ${scenes.length} scene; mood ${mood}; latar ${bg}; durasi 45 detik.`);
