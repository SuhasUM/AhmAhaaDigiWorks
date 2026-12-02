import { createServer } from 'node:http';
import { createReadStream, statSync } from 'node:fs';
import { resolve, sep, extname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root=fileURLToPath(new URL('../out/',import.meta.url));
const port=Number(process.env.PORT||3000);
const types={'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8','.json':'application/json','.txt':'text/plain; charset=utf-8','.xml':'application/xml','.svg':'image/svg+xml','.png':'image/png','.ico':'image/x-icon','.woff2':'font/woff2'};
function file(path){try{return statSync(path).isFile()}catch{return false}}
createServer((req,res)=>{
  if(req.method!=='GET'&&req.method!=='HEAD'){res.writeHead(405,{Allow:'GET, HEAD'});res.end();return}
  let path;
  try{path=decodeURIComponent(new URL(req.url,'http://localhost').pathname)}catch{res.writeHead(400);res.end();return}
  let target=resolve(root,'.'+path);
  if(target!==resolve(root)&&!target.startsWith(resolve(root)+sep)){res.writeHead(403);res.end();return}
  if(!file(target))target=resolve(target,'index.html');
  let status=200;
  if(!file(target)){target=resolve(root,'404.html');status=404}
  if(!file(target)){res.writeHead(404);res.end('Build first with npm run build.');return}
  res.writeHead(status,{'Content-Type':types[extname(target)]||'application/octet-stream','X-Content-Type-Options':'nosniff'});
  if(req.method==='HEAD'){res.end();return}
  createReadStream(target).pipe(res);
}).listen(port,'127.0.0.1',()=>console.log(`Static preview: http://127.0.0.1:${port}`));
