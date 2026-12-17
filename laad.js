'use strict';
// haalt hek.bin op, pakt het uit en start daarna de weergave
(async()=>{const l=document.querySelector('#l'),fout=t=>{l.textContent=t};
try{
if(!document.createElement('canvas').getContext('webgl2')||typeof DecompressionStream=='undefined')return fout('Deze browser is te oud voor de 3D-weergave. Probeer een recente versie van Safari, Chrome of Edge.');
const r=await fetch('hek.bin?v=29f022cc');if(!r.ok)throw Error(r.status);const tot=10413516;let n=0;
const tel=new TransformStream({transform(c,k){n+=c.length;l.textContent='Laden… '+Math.min(99,Math.round(n/tot*100))+'%';k.enqueue(c)}});
const B=await new Response(r.body.pipeThrough(tel).pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();
l.textContent='Bijna klaar…';await new Promise(r=>setTimeout(r,30));
const hl=new DataView(B).getUint32(0,true),M=JSON.parse(new TextDecoder().decode(new Uint8Array(B,4,hl)));let p=4+hl;for(const[i,k]of['vb','ib','kk'].entries()){M[k]=new Uint8Array(B.slice(p,p+M.len[i]));p+=M.len[i]}
const N=M.N,S=[];for(let i=0;i<16;i++){S.push(new Uint8Array(B,p,N));p+=N}
const U=new Uint32Array(N*8),F=new Float32Array(U.buffer),H=new Uint16Array(U.buffer),C=new Uint8Array(U.buffer),f1=new Float32Array(1),i1=new Int32Array(f1.buffer);
const half=v=>{f1[0]=v;const x=i1[0],s=x>>16&0x8000,e=(x>>23&255)-112;if(e<=0){if(e<-10)return s;const m=x&0x7fffff|0x800000;return s|m>>14-e}return e>30?s|0x7bff:s|e<<10|x>>13&0x3ff};
const L=new Float32Array(256);for(let i=0;i<256;i++)L[i]=1e-4*2**(i/6);const q=[0,0,0];let kl=0,rest=M.kl[0];
for(let i=0;i<N;i++){while(rest==0)rest=M.kl[++kl];rest--;
for(let a=0;a<3;a++){const z=S[a][i]|S[a+3][i]<<8,d=z>>>1^-(z&1);q[a]=(q[a]+d)<<16>>16;F[8*i+a]=Math.sinh(q[a]/M.kp)*M.s0+M.mid[a]}
const g=S[6][i]*2+1,k8=v=>v<0?0:v>255?255:v;C[32*i+12]=k8((S[7][i]<<24>>22)+g);C[32*i+13]=g;C[32*i+14]=k8((S[8][i]<<24>>22)+g);C[32*i+15]=S[9][i]*255/31;
const b2=S[10][i],b1=b2-S[11][i],b0=Math.max(0,b1-S[12][i]),s0=L[b0]**2*4,s1=L[b1]**2*4,s2=L[b2]**2*4;
const x=(S[13][i]-32)/31,y=(S[14][i]-32)/31,z=(S[15][i]-32)/31,w=Math.sqrt(Math.max(0,1-x*x-y*y-z*z));
const a0=1-2*(y*y+z*z),a1=2*(x*y-z*w),a2=2*(x*z+y*w),e0=2*(x*y+z*w),e1=1-2*(x*x+z*z),e2=2*(y*z-x*w),c0=2*(x*z-y*w),c1=2*(y*z+x*w),c2=1-2*(x*x+y*y),h=16*i+8;
H[h]=half(a0*a0*s0+a1*a1*s1+a2*a2*s2);H[h+1]=half(a0*e0*s0+a1*e1*s1+a2*e2*s2);H[h+2]=half(a0*c0*s0+a1*c1*s1+a2*c2*s2);H[h+3]=half(e0*e0*s0+e1*e1*s1+e2*e2*s2);H[h+4]=half(e0*c0*s0+e1*c1*s1+e2*c2*s2);H[h+5]=half(c0*c0*s0+c1*c1*s1+c2*c2*s2);U[8*i+7]=kl}
window.MODEL=M;window.SPLAT_N=N;window.SPLAT_B64=C;window.POSE={};const s=document.createElement('script');s.src='viewer.js?v=49c4d71c';s.onerror=()=>fout('Laden lukt niet. Ververs de pagina.');document.body.append(s)}
catch(e){console.error(e);fout('Laden lukt niet. Controleer de verbinding en ververs de pagina.')}})();
