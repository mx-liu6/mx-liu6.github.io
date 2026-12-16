// Local preview: node server.mjs
import {createServer} from 'node:http';
import {readFileSync,readdirSync} from 'node:fs';
const root=new URL('./',import.meta.url);
const types={html:'text/html; charset=utf-8',css:'text/css',js:'text/javascript',jpg:'image/jpeg',svg:'image/svg+xml',png:'image/png'};
const files=['index.html','style.css','main.js',...readdirSync(new URL('assets/',root)).filter(x=>/\.(jpg|png|svg)$/.test(x)).map(x=>'assets/'+x)];
const port=Number(process.env.PORT||4173);
createServer((req,res)=>{
 const fail=status=>{res.writeHead(status);res.end()};
 if(!['localhost:'+port,'127.0.0.1:'+port].includes(req.headers.host))return fail(403);
 try{
  const file=req.url==='/'?'index.html':req.url.slice(1).split('?')[0];
  if(req.method!=='GET'||!files.includes(file))return fail(404);
  const data=readFileSync(new URL(file,root));
  res.writeHead(200,{'Content-Type':types[file.split('.').pop()]});res.end(data);
 }catch{fail(400)}
}).listen(port,'127.0.0.1',()=>console.log('http://127.0.0.1:'+port));
