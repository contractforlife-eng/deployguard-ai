import http from 'node:http';
import {readFileSync} from 'node:fs';
import {assess} from './risk.js';
const page=readFileSync(new URL('../public/index.html',import.meta.url));
http.createServer(async(req,res)=>{
const path=new URL(req.url,'http://localhost').pathname;
res.setHeader('X-Content-Type-Options','nosniff');
res.setHeader('Cache-Control','no-store');
const send=(status,data)=>{res.writeHead(status,{'Content-Type':'application/json'});res.end(JSON.stringify(data));};
if(req.method==='GET'&&path==='/health')return send(200,{status:'ok'});
if(req.method==='GET'&&(path==='/'||path==='/index.html')){res.writeHead(200,{'Content-Type':'text/html; charset=utf-8'});return res.end(page);}
if(req.method!=='POST'||path!=='/api/assess')return send(404,{error:'Not found'});
try{let body='';for await(const chunk of req){body+=chunk;if(Buffer.byteLength(body)>16384)return send(413,{error:'Too large'});}send(200,assess(JSON.parse(body)));}catch{return send(400,{error:'Invalid deployment context'});}
}).listen(Number(process.env.PORT||8080),'0.0.0.0');
