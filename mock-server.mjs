import http from 'node:http';
const states = new Map([['shop',200],['clinic',301],['blog',502],['portfolio',200],['booking','timeout']]);
const port = Number(process.env.MOCK_PORT || 8766);
const server = http.createServer(async (req,res) => {
 const path = new URL(req.url,'http://127.0.0.1').pathname;
 if (req.method === 'POST' && path === '/control') {
   let body=''; for await (const chunk of req) {body+=chunk;if(body.length>2048){res.writeHead(413);return res.end('too large')}}
   try {const {site,status}=JSON.parse(body);if(!states.has(site)||![200,301,502,'timeout'].includes(status))throw Error('invalid');
   states.set(site,status);res.writeHead(200);return res.end('ok')} catch {res.writeHead(400);return res.end('invalid')}
 }
 const id=path.slice(1); if(req.method!=='GET'||!states.has(id)){res.writeHead(404);return res.end('not found')}
 const status=states.get(id);
 if(status==='timeout'){const timer=setTimeout(()=>{if(!res.destroyed){res.writeHead(200);res.end('delayed')}},12000);res.on('close',()=>clearTimeout(timer));return;}
 if(status===301){res.writeHead(301,{Location:'/shop'});return res.end('redirect')}
 res.writeHead(status,{'Content-Type':'text/plain'});res.end(status===200?'available':'unavailable');
});
server.listen(port,'127.0.0.1',()=>console.log('Local mock listening',port));
