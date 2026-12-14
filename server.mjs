// Optional private preview: node server.mjs. Requires Node 22.13+.
// Only aggregate time-zone counts are persisted. Static hosting uses local counts.
import {createServer} from 'node:http';
import {readFileSync,readdirSync} from 'node:fs';
import {DatabaseSync} from 'node:sqlite';
import {fileURLToPath} from 'node:url';
const root=new URL('./',import.meta.url);
const db=new DatabaseSync(fileURLToPath(new URL('visits.sqlite',root)));
db.exec('CREATE TABLE IF NOT EXISTS counts(zone TEXT PRIMARY KEY, views INTEGER NOT NULL)');
const add=db.prepare('INSERT INTO counts VALUES (?,1) ON CONFLICT(zone) DO UPDATE SET views=views+1');
const zones=JSON.parse(readFileSync(new URL('zones.js',root),'utf8').split(' = ')[1].split(';')[0]);
const types={html:'text/html; charset=utf-8',css:'text/css',js:'text/javascript',jpg:'image/jpeg',svg:'image/svg+xml',png:'image/png'};
const files=['index.html','style.css','main.js','zones.js','visits.js',...readdirSync(new URL('assets/',root)).filter(x=>/\.(jpg|png|svg)$/.test(x)).map(x=>'assets/'+x)];
const port=Number(process.env.PORT||4173);
createServer(async(req,res)=>{
 const fail=status=>{res.writeHead(status);res.end()};
 if(!['localhost:'+port,'127.0.0.1:'+port].includes(req.headers.host))return fail(403);
 try{
  if(req.url==='/api/visits'&&req.method==='POST'){
   if(req.headers.origin!=='http://'+req.headers.host||req.headers['content-type']!=='application/json')return fail(403);
   let body='';
   for await(const chunk of req){body+=chunk;if(body.length>128)return fail(413)}
   const {zone}=JSON.parse(body);
   if(typeof zone!=='string'||(zone!=='Unknown'&&!Object.hasOwn(zones,zone)))return fail(400);
   add.run(zone);
   res.writeHead(200,{'Content-Type':'application/json','Cache-Control':'no-store'});
   return res.end(JSON.stringify(Object.fromEntries(db.prepare('SELECT * FROM counts').all().map(x=>[x.zone,x.views]))));
  }
  const file=req.url==='/'?'index.html':req.url.slice(1).split('?')[0];
  if(req.method!=='GET'||!files.includes(file))return fail(404);
  const data=readFileSync(new URL(file,root));
  res.writeHead(200,{'Content-Type':types[file.split('.').pop()]});res.end(data);
 }catch{fail(400)}
}).listen(port,'127.0.0.1',()=>console.log('http://127.0.0.1:'+port));
