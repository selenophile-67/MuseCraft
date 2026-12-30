import {api} from "./api.mjs";
export default async function handler(req,res){
 try{
  const host=req.headers.host||"localhost";const protocol=req.headers["x-forwarded-proto"]||"https";
  const url=protocol+"://"+host+req.url;
  const method=req.method||"GET";
  const body=method==="GET"||method==="HEAD"?undefined:typeof req.body==="string"?req.body:JSON.stringify(req.body||{});
  const r=await api(new Request(url,{method,headers:req.headers,...(body!==undefined?{body}:{})}),process.env);
  res.status(r.status);r.headers.forEach((v,k)=>res.setHeader(k,v));res.send(await r.text());
 }catch{res.status(500).json({error:"Server unavailable."})}
}
