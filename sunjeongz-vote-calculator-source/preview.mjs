import http from 'node:http';
import {readFile} from 'node:fs/promises';
const html=await readFile(new URL('./dist/index.html',import.meta.url));
const server=http.createServer((req,res)=>{
  if(new URL(req.url,'http://localhost').pathname==='/favicon.ico'){res.writeHead(204);res.end();return;}
  res.writeHead(200,{'Content-Type':'text/html; charset=utf-8','Cache-Control':'no-store'});res.end(html);
});
server.listen(4173,'127.0.0.1',()=>console.log('Local: http://127.0.0.1:4173/'));
