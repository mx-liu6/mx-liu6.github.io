const papers=[
['Under Review','AnyGeo: Any Scene, Any Horizon, Any Prior for Streaming 3D Reconstruction','Muxin Liu, Xiaoyang Lyu, Muleilan Pei, Tianbo Liu, Ziling Ji, Bo Wang, Shaoshuai Shi, Xiaojuan Qi','AnyGeo reconstructs static and dynamic scenes from a stream of video frames. It supports long sequences and can incorporate available depth or camera intrinsics.',null,'AnyGeo'],
['ECCV 2026','FoundationGeo: Learning Spatial Pixel-Wise Fields for Monocular Metric Geometry','Muxin Liu*, Xiaoyang Lyu*, Tianhe Ren, Peng Dai, Xiaoshan Wu, Zhiyue Zhang, Jiaqi Zhang, Jiehong Lin, Shaoshuai Shi, Xiaojuan Qi','FoundationGeo learns a spatial field at each pixel to recover the geometry of a scene in metric units from one image.','2607.11588','FoundationGeo'],
['CoRL 2026','OptiGeo: Efficient Monocular Geometry for Embodied Perception in Optically Challenging Scenes','Muxin Liu*, Tianbo Liu*, Jing Xia*, Xiaoyang Lyu, Xiaoshan Wu, Bo Wang, Peng Dai, Zhongrui Wang, Shaoshuai Shi, Xiaojuan Qi','Glass and mirrors can bias the very depth measurements used to train a model. OptiGeo corrects these local errors during training so robots can better estimate the depth of transparent and reflective surfaces.','2608.29881','OptiGeo'],
['CVMJ 2026','Monocular Depth Estimation from a Single Image: Progress and Opportunities','Muxin Liu*, Xiaoyang Lyu*, Yang-Tian Sun*, Yi-Hua Huang, Ziyi Yang, Peng Dai, Xiaojuan Qi','This survey traces monocular depth estimation from early learning-based methods to foundation models. We compare relative and metric depth, review datasets and evaluation methods, and examine applications in robotics and 3D reconstruction.',null,'Survey'],
['CVPR 2026','Stabilizing Streaming Video Geometry via Dynamic Feature Normalization','Xiaoyang Lyu*, Muxin Liu*, Xiaoshan Wu, Ruicheng Wang, Yi-Hua Huang, Yang-Tian Sun, Shaoshuai Shi, Xiaojuan Qi','Depth predictions made independently for each frame can drift in scale and shift. Dynamic Feature Normalization (DyFN) keeps those predictions consistent as frames arrive, so they can be stitched into a coherent point cloud.',null,'DyFN'],
['AAAI 2026','ARStereo: Rethinking Monocular Geometry Priors for Zero-Shot Non-Lambertian Stereo Matching','Zhiyue Zhang*, Muxin Liu*†, Xiaoyang Lyu, Xiaojuan Qi','Reflections look different in the left and right cameras, making pixel matching ambiguous. ARStereo adapts features from a frozen monocular model to give a stereo matcher additional geometric cues.']
];
const joint=['Shaoshuai Shi','Xiaojuan Qi'];
const corresponding={
 anygeo:joint, foundationgeo:joint, optigeo:joint,
 survey:['Xiaojuan Qi'], dyfn:['Xiaojuan Qi'], arstereo:['Xiaojuan Qi']
};
function authorLine(authors,key){
 return authors.split(', ').map(author=>{
  const name=author.replace(/[*†]+$/,'');
  const suffix=author.slice(name.length);
  const label=name==='Muxin Liu'?'<strong>'+name+'</strong>':name;
  const mail=corresponding[key].includes(name)?'<sup class="mail" title="Corresponding author" aria-label="Corresponding author">✉</sup>':'';
  return '<span class="author">'+label+(suffix?'<sup>'+suffix+'</sup>':'')+mail+'</span>';
 }).join(', ');
}
const $=s=>document.querySelector(s);
for(const [venue,title,authors,en,id,project] of papers){
 const key=(project||'ARStereo').toLowerCase();
 const figure='assets/'+key+(key==='anygeo'?'.jpg':'.png');
 const scholar='https://scholar.google.com/scholar?q='+encodeURIComponent('"'+title+'"');
 const url=id?'https://arxiv.org/abs/'+id:key==='dyfn'?'https://shawlyu.github.io/DyFN/':key==='anygeo'?figure:scholar;
 const links=id?paperLinks(id,project):key==='anygeo'?'':'<a href="'+url+'">'+(key==='dyfn'?'Project':'Scholar')+'</a>';
 $('#list').insertAdjacentHTML('beforeend',`
  <article id="${key}"><a class="figure" href="${figure}" target="_blank" rel="noopener" aria-label="Open ${project||'ARStereo'} figure">
  <span>${venue}</span><img src="${figure}" alt="${project||'ARStereo'} results"></a>
  <div><h3>${key==="anygeo"?title:`<a href="${url}">${title}</a>`}</h3>
  <p>${authorLine(authors,key)}</p>
  <div class="actions">${links}<details><summary>Summary</summary><p>${en}</p></details></div>
  </div></article>`);
}
function paperLinks(id,name){
 return '<a href="https://arxiv.org/abs/'+id+'">Paper</a><a href="https://mx-liu6.github.io/'+name+'-web/">Project</a><a href="https://github.com/mx-liu6/'+name+'">Code</a>';
}
const navLinks=[...document.querySelectorAll('nav a')].slice(1);
function updateNavigation(){
 const current=navLinks.filter(link=>$(link.hash).getBoundingClientRect().top<=110).pop()||navLinks[0];
 for(const link of navLinks)link.classList.toggle('current',link===current);
}
window.addEventListener('scroll',updateNavigation,{passive:true});
updateNavigation();
