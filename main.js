const papers=[
['ECCV 2026','FoundationGeo: Learning Spatial Pixel-Wise Fields for Monocular Metric Geometry','Muxin Liu*, Xiaoyang Lyu*, Tianhe Ren, Peng Dai, Xiaoshan Wu, Zhiyue Zhang, Jiaqi Zhang, Jiehong Lin, Shaoshuai Shi, Xiaojuan Qi','FoundationGeo learns a spatial field at each pixel to recover the geometry of a scene in metric units from one image. Explore three of its predictions below.','2607.11588','FoundationGeo'],
['CoRL 2026','OptiGeo: Efficient Monocular Geometry for Embodied Perception in Optically Challenging Scenes','Muxin Liu*, Tianbo Liu*, Jing Xia*, Xiaoyang Lyu, Xiaoshan Wu, Bo Wang, Peng Dai, Zhongrui Wang, Shaoshuai Shi, Xiaojuan Qi','Glass and mirrors can bias the very depth measurements used to train a model. OptiGeo corrects these local errors during training so robots can better estimate the depth of transparent and reflective surfaces.','2608.29881','OptiGeo'],
['CVPR 2026','Stabilizing Streaming Video Geometry via Dynamic Feature Normalization','Xiaoyang Lyu*, Muxin Liu*, Xiaoshan Wu, Ruicheng Wang, Yi-Hua Huang, Yang-Tian Sun, Shaoshuai Shi, Xiaojuan Qi','Depth predictions made independently for each frame can drift in scale and shift. Dynamic Feature Normalization (DyFN) keeps those predictions consistent as frames arrive, so they can be stitched into a coherent point cloud.',null,'DyFN'],
['AAAI 2026','ARStereo: Rethinking Monocular Geometry Priors for Zero-Shot Non-Lambertian Stereo Matching','Zhiyue Zhang*, Muxin Liu*†, Xiaoyang Lyu, Xiaojuan Qi','Reflections look different in the left and right cameras, making pixel matching ambiguous. ARStereo adapts features from a frozen monocular model to give a stereo matcher additional geometric cues.']
];
const $=s=>document.querySelector(s);
for(const [venue,title,authors,en,id,project] of papers){
 const links=id?paperLinks(id,project):project?'<a href="https://shawlyu.github.io/DyFN/">Project</a>':'<a href="https://scholar.google.com/scholar?q='+encodeURIComponent('"'+title+'"')+'">Scholar</a>';
 const key=(project||'ARStereo').toLowerCase();
 const url=links.split('"')[1];
 const figure='assets/'+key+'.png';
 $('#list').insertAdjacentHTML('beforeend',`
  <article id="${key}"><a class="figure" href="${figure}" target="_blank" rel="noopener" aria-label="Open ${project||'ARStereo'} figure">
  <span>${venue}</span><img src="${figure}" alt="${project||'ARStereo'} results"></a>
  <div><h3><a href="${url}">${title}</a></h3>
  <p>${authors.replace('Muxin Liu','<strong>Muxin Liu</strong>')}</p>
  <div class="actions">${links}<details><summary>Summary</summary><p>${en}</p></details></div>
  </div></article>`);
}
function paperLinks(id,name){
 return '<a href="https://arxiv.org/abs/'+id+'">Paper</a><a href="https://mx-liu6.github.io/'+name+'-web/">Project</a><a href="https://github.com/mx-liu6/'+name+'">Code</a>';
}
const canvas=$('canvas'),ctx=canvas.getContext('2d'),tabs=[...document.querySelectorAll('.tabs button')];
let points,angle,tilt,drag,pending=false;
function selectScene(i){
 const bytes=Uint8Array.from(atob(clouds[i]),s=>s.charCodeAt(0)),v=new DataView(bytes.buffer);
 points=[];
 for(let j=0;j<bytes.length;j+=9){
  points.push([v.getInt16(j,true)/5200,v.getInt16(j+2,true)/5200,v.getInt16(j+4,true)/5200,'rgb('+bytes[j+6]+','+bytes[j+7]+','+bytes[j+8]+')']);
 }
 tabs.forEach((b,k)=>b.setAttribute('aria-pressed',k===i));
 $('.caption small').textContent='0'+(i+1)+' / 03';
 reset();
}
function reset(){angle=-.18;tilt=.07;render()}
function render(){
 if(pending)return;
 pending=true;requestAnimationFrame(()=>{
 pending=false;
 const w=canvas.clientWidth,h=canvas.clientHeight,m=w<=640,d=Math.min(2,devicePixelRatio);
 canvas.width=w*d;canvas.height=h*d;ctx.scale(d,d);
 const cx=w*(m?.5:.68),cy=h*(m?.55:.5),f=m?Math.min(w*.68,330):Math.min(w*.47,430);
 const ca=Math.cos(angle),sa=Math.sin(angle),ct=Math.cos(tilt),st=Math.sin(tilt);
 for(const [x,y,z,color] of points){
 const a=x*ca+(z-1)*sa,b=(z-1)*ca-x*sa,depth=1.13+b*ct+y*st;
 if(depth<.12)continue;
 const u=cx+a*f/depth,t=cy-(y*ct-b*st)*f/depth;
 if(u<0||u>w||t<0||t>h)continue;
 ctx.fillStyle=color;ctx.fillRect(u,t,m?1.65:2.15,m?1.65:2.15);
 }
 const gradient=m?ctx.createLinearGradient(0,0,0,h):ctx.createLinearGradient(0,0,w,0);
 for(const [loc,alpha] of [[0,1],[m?.22:.24,.98],[m?.39:.46,0],[.83,0],[1,m?.92:.3]])gradient.addColorStop(loc,'rgba(13,32,40,'+alpha+')');
 ctx.fillStyle=gradient;ctx.fillRect(0,0,w,h);
 });
}
tabs.forEach((b,i)=>b.onclick=()=>selectScene(i));
$('#reset').onclick=reset;
canvas.onpointerdown=e=>{drag=[e.clientX,e.clientY,angle,tilt];canvas.setPointerCapture(e.pointerId)};
canvas.onlostpointercapture=()=>drag=null;
canvas.onpointermove=e=>{if(drag){angle=drag[2]+(e.clientX-drag[0])*.005;tilt=drag[3]+(e.clientY-drag[1])*.005;render()}};
canvas.onkeydown=e=>{if(e.key.startsWith('Arrow')){e.preventDefault();angle+=.08*((e.key==='ArrowRight')-(e.key==='ArrowLeft'));tilt+=.08*((e.key==='ArrowDown')-(e.key==='ArrowUp'));render()}};
window.addEventListener('resize',render);selectScene(0);
const navLinks=[...document.querySelectorAll('nav a')].slice(1);
function updateNavigation(){
 const current=navLinks.filter(link=>$(link.hash).getBoundingClientRect().top<=110).pop()||navLinks[0];
 for(const link of navLinks)link.classList.toggle('current',link===current);
}
window.addEventListener('scroll',updateNavigation,{passive:true});
updateNavigation();
