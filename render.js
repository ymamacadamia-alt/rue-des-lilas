// Turns the vector scenes into crayon drawings or pixel art.
// Each piece (backdrop strips, objects, the player) becomes a small canvas inside #layer, which the camera moves as one.
const layer=$('layer');let cache=new Map(),drawing=0,frames=[],scale=1.4,fontCss=null;
const PIX=2.6; // world units per pixel in pixel mode
const TEX=(()=>{ // waxy stroke textures in three directions, 256 x 256, values 0..1
 let s=7;const r=()=>(s=(s*16807)%2147483647)/2147483647,n=256,base=Float32Array.from({length:n*n},r);
 const dirs=[[1,-1],[2,-1],[1,-2]].map(([dx,dy])=>{const o=new Float32Array(n*n);let lo=9,hi=-9;
  for(let y=0;y<n;y++)for(let x=0;x<n;x++){let v=0;for(let i=-7;i<=7;i++)v+=base[((y+dy*i+n*8)%n)*n+(x+dx*i+n*16)%n];v=v/15+base[y*n+x]*.12;o[y*n+x]=v;if(v<lo)lo=v;if(v>hi)hi=v}
  return o.map(v=>(v-lo)/(hi-lo))});
 const cell=16,g=Float32Array.from({length:cell*cell*2},()=>r()*2-1),wob=new Float32Array(n*n*2),sm=t=>t*t*(3-2*t);
 for(let y=0;y<n;y++)for(let x=0;x<n;x++)for(let c=0;c<2;c++){const u=x/16,v=y/16,i=u|0,j=v|0,a=sm(u-i),b=sm(v-j),q=(i,j)=>g[((j%cell)*cell+i%cell)*2+c];wob[(y*n+x)*2+c]=(q(i,j)*(1-a)+q(i+1,j)*a)*(1-b)+(q(i,j+1)*(1-a)+q(i+1,j+1)*a)*b}
 return{dirs,wob}})();
function crayon(ctx,w,h,ox,oy,flat){
 const a=ctx.getImageData(0,0,w,h),src=a.data,out=ctx.createImageData(w,h),d=out.data,{dirs,wob}=TEX,amp=1.9*scale;
 for(let y=0;y<h;y++){const ty=(y+oy)&255;for(let x=0;x<w;x++){const tx=(x+ox)&255,t=ty*256+tx;
  let sx=x+wob[t*2]*amp|0,sy=y+wob[t*2+1]*amp|0;if(sx<0)sx=0;else if(sx>=w)sx=w-1;if(sy<0)sy=0;else if(sy>=h)sy=h-1;
  const i=(sy*w+sx)*4,o=(y*w+x)*4,al=src[i+3];if(!al)continue;let R=src[i],G=src[i+1],B=src[i+2];
  const lum=(R*3+G*6+B)/10,k=dirs[lum<105?0:R>G+14?1:G>=B?0:2][t],dk=lum<95;
  // wax: strokes vary the pressure, and paper shows through where the pressure is low
  let gap=(dk?.40:.45)-k;gap=gap>0?Math.min(dk?.5:.62,gap*2.6):0;const m=1.06-(k-.5)*-.02-(k>.62?(k-.62)*.62:0);
  d[o]=Math.min(255,R*m)*(1-gap)+250*gap;d[o+1]=Math.min(255,G*m)*(1-gap)+242*gap;d[o+2]=Math.min(255,B*m)*(1-gap)+222*gap;d[o+3]=al}}
 ctx.putImageData(out,0,0)}
function pixels(ctx,w,h){const a=ctx.getImageData(0,0,w,h),d=a.data,q=v=>Math.min(255,Math.round(v/17)*17);
 for(let i=0;i<d.length;i+=4){if(d[i+3]<110){d[i+3]=0;continue}d[i+3]=255;const c=1.12,f=v=>q((v-128)*c+130);let r=f(d[i]),g=f(d[i+1]),b=f(d[i+2]);const m=(r+g+b)/3;d[i]=q(m+(r-m)*1.22);d[i+1]=q(m+(g-m)*1.22);d[i+2]=q(m+(b-m)*1.22)}
 ctx.putImageData(a,0,0)}
async function font(){if(fontCss==null)try{const b=await(await fetch('hand.woff2')).arrayBuffer();let s='';new Uint8Array(b).forEach(c=>s+=String.fromCharCode(c));fontCss=`<style>@font-face{font-family:Hand;src:url(data:font/woff2;base64,${btoa(s)})}</style>`}catch{fontCss=''}return fontCss}
// Draw the svg text into a canvas covering [x,y,w,h] in world units.
async function paint(svg,x,y,w,h){
 const px=S.art=='pixel',k=px?1/PIX:scale;if(px){x=Math.floor(x/PIX)*PIX;y=Math.floor(y/PIX)*PIX;svg=svg.replace(/stroke-width="(1\.\d|2)"/g,'stroke-width="3.1"')}else svg=svg.replace(/stroke-width="2"/g,'stroke-width="3.2"').replace(/stroke-width="1\.\d"/g,'stroke-width="2.4"');
 const cw=Math.max(1,Math.ceil(w*k)),ch=Math.max(1,Math.ceil(h*k));w=cw/k;h=ch/k;
 const txt=svg.includes('<text'),im=new Image();
 im.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="${cw}" height="${ch}" viewBox="${x} ${y} ${w} ${h}">${txt?await font():''}${svg}</svg>`);
 await(im.decode?im.decode().catch(()=>new Promise(r=>{im.onload=im.onerror=r;if(im.complete)r()})):new Promise(r=>im.onload=r));if(txt)await new Promise(r=>setTimeout(r,40));
 const c=document.createElement('canvas');c.width=cw;c.height=ch;const ctx=c.getContext('2d',{willReadFrequently:true});ctx.drawImage(im,0,0,cw,ch);
 try{px?pixels(ctx,cw,ch):crayon(ctx,cw,ch,Math.round((x+4000)*k),Math.round((y+4000)*k))}catch{}
 c.style.cssText=`left:${x}px;top:${y}px;width:${w}px;height:${h}px`;return c}
const probe=$('probe');
function bbox(svg){probe.innerHTML=svg;const b=probe.getBBox();return[b.x-7,b.y-7,b.width+14,b.height+14]}
const cached=async(key,f)=>{if(!cache.has(key))cache.set(key,f());return cache.get(key)};
let shown='';
async function renderLayer(bg,parts,change){
 const id=++drawing,r=st.getBoundingClientRect();scale=Math.max(1,Math.min(1.6,(devicePixelRatio||1)*r.width/VW));
 const y0=Math.floor((600-VH)*(VH>600?.55:.85))-12,y1=Math.ceil(y0+VH+318),sw=SC[S.scene].w,m=Math.max(0,Math.ceil((VW-sw)/2))+4,mode=S.art+scale.toFixed(2);
 if(change)layer.style.opacity=0;
 const used=new Set(),get=(k,f)=>{k=mode+k;used.add(k);return cached(k,f)};
 const strips=[];for(let x=-m;x<sw+m;x+=520)strips.push(x);const near=x=>x<S.x+VW&&x+520>S.x-VW;
 const strip=x=>get('bg'+x+'|'+y0+'|'+y1+bg,()=>paint(bg,x,y0,Math.min(520,sw+m-x)+(S.art=='pixel'?PIX:.8),y1-y0));
 const first=strips.filter(near),later=strips.filter(x=>!near(x)),objs=parts.map(p=>get(p,()=>{const b=bbox(p);return paint(p,...b)}));
 frames=await Promise.all([0,1,2].map(i=>get('me'+S.look+i,()=>{let q=0;const a=[0,20,-20][i],s=person(LOOKS[S.look]).replace(/<g class="l[12]">/g,()=>`<g transform="rotate(${q++?-a:a} ${q>1?9:-9} -20)">`);return paint(G(0,0,1.18,s),-78,-190,156,204)})));
 const a=await Promise.all(first.map(strip)),b=await Promise.all(objs);if(id!=drawing)return;
 const mebox=document.createElement('div');mebox.id='me';mebox.append(...frames);
 layer.replaceChildren(...a,...b,mebox);layer.classList.toggle('pixel',S.art=='pixel');layer.style.opacity=1;shown=S.scene;place();
 for(const x of later){const c=await strip(x);if(id!=drawing)return;layer.prepend(c);await new Promise(r=>setTimeout(r,0))}
 for(const k of cache.keys())if(!used.has(k))cache.delete(k)}
