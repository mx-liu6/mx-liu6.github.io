(async function visitorMap(){
 const zone=Intl.DateTimeFormat().resolvedOptions().timeZone;
 const key=Object.hasOwn(zones,zone)?zone:'Unknown';
 let counts={},shared=false;
 if(/^https?:$/.test(location.protocol)){
  try{
   const r=await fetch('/api/visits',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({zone:key}),credentials:'omit',signal:AbortSignal.timeout(3500)});
   if(r.ok){counts=await r.json();shared=true}
  }catch{}
 }
 if(!shared){
  try{counts=JSON.parse(localStorage.getItem('homepage-visits')||'{}')}catch{}
  counts[key]=(counts[key]||0)+1;
  try{localStorage.setItem('homepage-visits',JSON.stringify(counts))}catch{}
 }
 const names=new Intl.DisplayNames(['en'],{type:'region'});
 let total=0;
 const regions=new Map();
 for(const [name,n] of Object.entries(counts)){
  if(!Number.isSafeInteger(n)||n<=0)continue;
  total+=n;
  const [code,lon,lat]=zones[name]||[];
  const region=code?names.of(code):'Unknown';
  regions.set(region,(regions.get(region)||0)+n);
  if(!code)continue;
  const pin=document.createElementNS('http://www.w3.org/2000/svg','circle');
  pin.setAttribute('cx',180+lon);
  pin.setAttribute('cy',90-lat);
  pin.setAttribute('r',Math.min(10,4+Math.log2(n)));
  const title=document.createElementNS(pin.namespaceURI,'title');
  title.textContent=region+' · '+n;
  pin.append(title);
  document.querySelector('#pins').append(pin);
 }
 document.querySelector('#totals').textContent=total+(total===1?' page view':' page views');
 document.querySelector('#scope').textContent=shared?'All visits · By time zone':'This browser · By time zone';
 for(const [region,n] of [...regions].sort((a,b)=>b[1]-a[1])){
  const row=document.createElement('div'),number=document.createElement('b');
  number.textContent=n;row.append(region,number);document.querySelector('#regions').append(row);
 }
})();
