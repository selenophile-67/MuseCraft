import { defineConfig,loadEnv } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import {api} from "./server/api.mjs";
export default defineConfig(({mode})=>{
 const env={...process.env,...loadEnv(mode,process.cwd(),"GEMINI_")};
 const middleware=(server)=>{server.middlewares.use(async(req,res,next)=>{
  if(!req.url?.startsWith("/api/"))return next();
  try{let body="";for await(const c of req)body+=c;const url="http://"+req.headers.host+req.url;const r=await api(new Request(url,{method:req.method,headers:req.headers,...(req.method==="GET"?{}:{body})}),env);res.statusCode=r.status;r.headers.forEach((v,k)=>res.setHeader(k,v));res.end(await r.text());}catch{res.statusCode=500;res.end('{"error":"Server error"}')}
 });};
 return {plugins:[react(),tailwindcss(),{name:"musecraft-api",configureServer:middleware,configurePreviewServer:middleware}],build:{outDir:"dist/client"}};
});
