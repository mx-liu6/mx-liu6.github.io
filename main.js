const papers=[
['Under Review','AnyGeo: Any Scene, Any Horizon, Any Prior for Streaming 3D Reconstruction','Muxin Liu, Xiaoyang Lyu, Muleilan Pei, Tianbo Liu, Ziling Ji, Bo Wang, Shaoshuai Shi, Xiaojuan Qi','AnyGeo reconstructs static and dynamic scenes from a stream of video frames. It supports long sequences and can incorporate available depth or camera intrinsics.',null,'AnyGeo'],
['ECCV 2026','FoundationGeo: Learning Spatial Pixel-Wise Fields for Monocular Metric Geometry','Muxin Liu*, Xiaoyang Lyu*, Tianhe Ren, Peng Dai, Xiaoshan Wu, Zhiyue Zhang, Jiaqi Zhang, Jiehong Lin, Shaoshuai Shi, Xiaojuan Qi','FoundationGeo learns a spatial field at each pixel to recover the geometry of a scene in metric units from one image.','2607.11588','FoundationGeo'],
['CoRL 2026','OptiGeo: Efficient Monocular Geometry for Embodied Perception in Optically Challenging Scenes','Muxin Liu*, Tianbo Liu*, Jing Xia*, Xiaoyang Lyu, Xiaoshan Wu, Bo Wang, Peng Dai, Zhongrui Wang, Shaoshuai Shi, Xiaojuan Qi','Glass and mirrors can bias the very depth measurements used to train a model. OptiGeo corrects these local errors during training so robots can better estimate the depth of transparent and reflective surfaces.','2608.29881','OptiGeo'],
['CVMJ 2026','Monocular Depth Estimation from a Single Image: Progress and Opportunities','Muxin Liu*, Xiaoyang Lyu*, Yang-Tian Sun*, Yi-Hua Huang, Ziyi Yang, Peng Dai, Xiaojuan Qi','This survey traces monocular depth estimation from early learning-based methods to foundation models. We compare relative and metric depth, review datasets and evaluation methods, and examine applications in robotics and 3D reconstruction.','2609.01172','Survey'],
['CVPR 2026','Stabilizing Streaming Video Geometry via Dynamic Feature Normalization','Xiaoyang Lyu*, Muxin Liu*, Xiaoshan Wu, Ruicheng Wang, Yi-Hua Huang, Yang-Tian Sun, Shaoshuai Shi, Xiaojuan Qi','Depth predictions made independently for each frame can drift in scale and shift. Dynamic Feature Normalization (DyFN) keeps those predictions consistent as frames arrive, so they can be stitched into a coherent point cloud.','2605.25308','DyFN'],
['AAAI 2027','ARStereo: Rethinking Monocular Geometry Priors for Zero-Shot Non-Lambertian Stereo Matching','Zhiyue Zhang*, Muxin Liu*†, Xiaoyang Lyu, Xiaojuan Qi','Reflections look different in the left and right cameras, making pixel matching ambiguous. ARStereo adapts features from a frozen monocular model to give a stereo matcher additional geometric cues.','2612.21621','ARStereo']
];
const collaborations=[
 // Use the paper byline for author order. Include public papers even when code is unavailable.
 ['arXiv 2026','RGB Anchors, Event Updates: High-Rate Streaming Metric Depth with Geometry Foundation Models','Tianbo Liu, Muxin Liu, Tao Wan, Xiaojuan Qi',null,'2612.14208','RGBAnchors'],
 ['arXiv 2026','LiFR v2: Completion-Augmented Event Propagation for High-Rate Dense Prediction','Tao Wan*, Xiaoshan Wu*†, Yifei Yu, Bo Wang, Xiaoyang Lyu, Muxin Liu, Aoxuan Pan, Zhongrui Wang, Xiaojuan Qi','LiFR v2 uses events between RGB frames to update depth and semantic predictions, including in regions that have just come into view.','2609.25803','LiFR'],
 ['arXiv 2026','PhysEditBench: A Protocol-Conditioned Benchmark for Dense Physical-Map Prediction with Image Editors','Jiaxin Yang*, Yu Hou*, Muxin Liu, Weixuan Liu, Ze Yuan, Zeming Chen, Zhongrui Wang, Xiaojuan Qi','PhysEditBench tests how accurately image editors can predict depth, surface normals, albedo, roughness and metallic properties from one image. Each task specifies the inputs, output format and scoring method.','2605.13493','PhysEditBench']
];
const resources={
 AnyGeo:{Project:'https://mx-liu6.github.io/AnyGeo-web/'},
 FoundationGeo:{Project:'https://mx-liu6.github.io/FoundationGeo-web/',Code:'https://github.com/mx-liu6/FoundationGeo'},
 OptiGeo:{Project:'https://mx-liu6.github.io/OptiGeo-web/',Code:'https://github.com/mx-liu6/OptiGeo'},
 DyFN:{Project:'https://shawlyu.github.io/DyFN/',Code:'https://github.com/shawLyu/Streaming_DyFN'},
 ARStereo:{Project:'https://alexxx-yyer.github.io/ARStereo-page/',Code:'https://github.com/alexxx-yyer/ARStereo',Dataset:'https://huggingface.co/datasets/AlexCheung1124/ARStereo-Dataset'},
 LiFR:{Code:'https://github.com/TaoWan0610/LiFR-v2'}
};
const joint=['Shaoshuai Shi','Xiaojuan Qi'];
const corresponding={
 anygeo:joint, foundationgeo:joint, optigeo:joint,
 survey:['Xiaojuan Qi'], dyfn:['Xiaojuan Qi'], arstereo:['Xiaojuan Qi'], lifr:['Zhongrui Wang','Xiaojuan Qi'],
 rgbanchors:['Xiaojuan Qi'],
 physeditbench:['Zhongrui Wang','Xiaojuan Qi']
};
function authorLine(authors,key){
 return authors.split(', ').map(author=>{
  const name=author.replace(/[*†]+$/,'');
  const suffix=author.slice(name.length);
  const label=name==='Muxin Liu'?'<strong>'+name+'</strong>':name;
  const mail=corresponding[key]?.includes(name)?'<sup class="mail" title="Corresponding author" aria-label="Corresponding author">✉</sup>':'';
  return '<span class="author">'+label+(suffix?'<sup>'+suffix+'</sup>':'')+mail+'</span>';
 }).join(', ');
}
const $=s=>document.querySelector(s);
function renderPapers(container,entries,showFigure){
 for(const [venue,title,authors,en,id,project] of entries){
  const key=project.toLowerCase();
  const figure='assets/'+key+(key==='anygeo'?'.jpg':'.png');
  const urls={...(id?{Paper:'https://arxiv.org/abs/'+id}:{}),...resources[project]};
  const links=Object.entries(urls).map(([label,href])=>`<a href="${href}">${label}</a>`).join('');
  const preview=showFigure?`<a class="figure" href="${figure}" target="_blank" rel="noopener" aria-label="Open ${project} figure">
    <span>${venue}</span><img src="${figure}" alt="${project} results"></a>`:`<span class="venue">${venue}</span>`;
  const summary=en?`<details><summary>Summary</summary><p>${en}</p></details>`:'';
  container.insertAdjacentHTML('beforeend',`
   <article id="${key}">${preview}
   <div><h3><a href="${urls.Paper||urls.Project}">${title}</a></h3>
   <p>${authorLine(authors,key)}</p>
   <div class="actions">${links}${summary}</div>
   </div></article>`);
 }
}
renderPapers($('#list'),papers,true);
renderPapers($('#collaborations'),collaborations,false);

const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const theme=$('#theme');
function setTheme(dark){
 document.documentElement.classList.toggle('dark',dark);
 theme.setAttribute('aria-pressed',String(dark));
}
try{setTheme(localStorage.getItem('appearance')==='dark')}catch{}
theme.onclick=()=>{
 setTheme(!document.documentElement.classList.contains('dark'));
 try{localStorage.setItem('appearance',document.documentElement.classList.contains('dark')?'dark':'light')}catch{}
};

const navLinks=[...document.querySelectorAll('nav a')];
let active,queued=false;
function updateNavigation(){
 queued=false;
 const length=document.documentElement.scrollHeight-innerHeight;
 const fraction=Math.min(1,Math.max(0,scrollY/Math.max(1,length)));
 $('#progress').style.transform='scaleX('+fraction+')';
 const current=fraction>=.999?navLinks.at(-1):navLinks.filter(link=>$(link.hash).getBoundingClientRect().top<=114).pop()||navLinks[0];
 if(current===active)return;
 active=current;
 for(const link of navLinks){
  link.classList.toggle('current',link===current);
  if(link===current)link.setAttribute('aria-current','location');
  else link.removeAttribute('aria-current');
 }
 const nav=$('nav');
 if(nav.scrollWidth>nav.clientWidth)nav.scrollLeft+=current.getBoundingClientRect().left-nav.getBoundingClientRect().left-(nav.clientWidth-current.clientWidth)/2;
}
function scheduleNavigation(){
 if(!queued){queued=true;requestAnimationFrame(updateNavigation)}
}
window.addEventListener('scroll',scheduleNavigation,{passive:true});
new ResizeObserver(scheduleNavigation).observe(document.body);
updateNavigation();

const viewer=$('#viewer'),figures=[...document.querySelectorAll('.figure')];
let selected=0;
function showFigure(index){
 selected=(index+figures.length)%figures.length;
 const figure=figures[selected],src=figure.getAttribute('href');
 $('#photo').src=src;
 $('#photo').alt=figure.querySelector('img').alt;
 $('#caption').textContent=figure.closest('article').querySelector('h3').textContent;
 $('#position').textContent=(selected+1)+' / '+figures.length;
 $('#original').href=src;
 if(!viewer.open)viewer.showModal();
 if(!reduced.matches)$('#photo').animate([{opacity:.3},{opacity:1}],{duration:200});
}
figures.forEach((figure,index)=>figure.onclick=e=>{
 if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||!viewer.showModal)return;
 e.preventDefault();showFigure(index);
});
$('#prev').onclick=()=>showFigure(selected-1);
$('#next').onclick=()=>showFigure(selected+1);
$('#close').onclick=()=>viewer.close();
viewer.addEventListener('click',e=>{if(e.target===viewer)viewer.close()});
viewer.addEventListener('keydown',e=>{
 if(e.key==='ArrowLeft')showFigure(selected-1);
 if(e.key==='ArrowRight')showFigure(selected+1);
});

const reveal=new IntersectionObserver(entries=>{
 for(const entry of entries)if(entry.isIntersecting){
  entry.target.classList.add('arrive');reveal.unobserve(entry.target);
 }
},{threshold:.08});
document.querySelectorAll('article,.timeline li,.career li').forEach(el=>reveal.observe(el));

// Project a height field onto the header illustration. Only redraw while settling.
const mesh=$('#mesh'),feature=$('.focus');
const field=Array.from({length:33},(_,j)=>Array.from({length:69},(_,i)=>{
 const x=(i-34)/29,z=(j-16)/15;
 const peak=(a,b,r)=>Math.exp(-((x-a)**2+(z-b)**2)/r);
 const y=1.15*peak(-.23,-.12,.18)+.67*peak(.5,.15,.125)+.39*peak(-.77,.45,.12)+.075*Math.sin(x*6+z*4);
 return [x,y,z];
}));
let target=0,angle=-.12,frame=0;
function draw(){
 frame=0;
 angle+=.11*(target-angle);
 const c=Math.cos(angle),s=Math.sin(angle);
 const rows=field.map(row=>row.map(([x,y,z])=>[(174+132*(c*x-s*z)).toFixed(1),(132+43*(s*x+c*z)-84*y).toFixed(1)].join(',')));
 let lines='';
 for(const row of rows)lines+='M'+row.join('L');
 let cross='';
 for(let i=0;i<rows[0].length;i+=2)cross+='M'+rows.map(r=>r[i]).join('L');
 mesh.innerHTML='<path opacity=".72" d="'+lines+'"/><path opacity=".32" d="'+cross+'"/>';
 if(Math.abs(target-angle)>.001)frame=requestAnimationFrame(draw);
}
function rotate(value){
 if(reduced.matches)return;
 target=value;
 if(!frame)frame=requestAnimationFrame(draw);
}
feature.addEventListener('pointermove',e=>{
 if(e.pointerType==='mouse')rotate((e.clientX-feature.getBoundingClientRect().left)/feature.clientWidth*.5-.37);
});
feature.addEventListener('pointerleave',()=>rotate(-.12));
target=angle;draw();
