import fs from "node:fs";
import path from "node:path";
const files={};
const root="dist/client";
function walk(dir){for(const e of fs.readdirSync(dir,{withFileTypes:true})){const f=path.join(dir,e.name);if(e.isDirectory())walk(f);else files["/"+path.relative(root,f)]=fs.readFileSync(f).toString("base64");}}
walk(root);
const api=fs.readFileSync("server/api.mjs","utf8");
const code=api+"\nconst ASSETS="+JSON.stringify(files)+";\n"+`
const types={html:"text/html; charset=utf-8",js:"text/javascript; charset=utf-8",css:"text/css; charset=utf-8",svg:"image/svg+xml",png:"image/png",webp:"image/webp",woff2:"font/woff2"};
export default {async fetch(request,env){const u=new URL(request.url);if(u.pathname.startsWith("/api/"))return api(request,env);let path=u.pathname==="/"?"/index.html":u.pathname;if(!ASSETS[path]){if(path.includes("."))return new Response("Not found",{status:404});path="/index.html";}const bytes=Uint8Array.from(atob(ASSETS[path]),c=>c.charCodeAt(0));return new Response(bytes,{headers:{"Content-Type":types[path.split(".").pop()]||"application/octet-stream","X-Content-Type-Options":"nosniff","Cache-Control":path.startsWith("/assets/")?"public,max-age=31536000,immutable":"no-cache"}});}};
`;
fs.mkdirSync("dist/server",{recursive:true});fs.writeFileSync("dist/server/index.js",code);
fs.mkdirSync("dist/.openai",{recursive:true});if(fs.existsSync(".openai/hosting.json"))fs.copyFileSync(".openai/hosting.json","dist/.openai/hosting.json");
