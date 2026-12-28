import {createServer} from 'node:http';
import {createReadStream} from 'node:fs';
import {stat} from 'node:fs/promises';
import {fileURLToPath} from 'node:url';
import {resolve, sep, extname} from 'node:path';

const root = fileURLToPath(new URL('.', import.meta.url));
const port = Number(process.env.PORT || 3000);
const mime = {'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8','.svg':'image/svg+xml','.jpg':'image/jpeg','.jpeg':'image/jpeg','.png':'image/png','.webp':'image/webp','.ico':'image/x-icon','.avif':'image/avif'};
createServer(async (req,res) => {
  const fail = (status) => {res.writeHead(status,{'Content-Type':'text/plain; charset=utf-8'}); res.end(req.method === 'HEAD' ? undefined : String(status));};
  if (!['GET','HEAD'].includes(req.method)) return fail(405);
  try {
    let path = decodeURIComponent(new URL(req.url,'http://localhost').pathname);
    if (path === '/') path = '/index.html';
    if (path.includes('\\') || path.split('/').some(p => p.startsWith('.'))) return fail(404);
    const file = resolve(root,'.'+path);
    const type = mime[extname(file).toLowerCase()];
    if (!file.startsWith(resolve(root)+sep) || !type) return fail(404);
    const info = await stat(file);
    if (!info.isFile()) return fail(404);
    res.writeHead(200,{'Content-Type':type,'Content-Length':info.size,'Cache-Control':'no-store','X-Content-Type-Options':'nosniff'});
    if (req.method === 'HEAD') return res.end();
    const stream = createReadStream(file);
    stream.on('error',()=>res.destroy());
    stream.pipe(res);
  } catch {if (!res.headersSent) fail(404); else res.destroy();}
}).listen(port,'0.0.0.0',()=>console.log('Finn\'s Lawns preview: http://localhost:'+port));
