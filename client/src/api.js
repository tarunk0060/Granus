const B=import.meta.env.VITE_API_URL||'http://localhost:5001/api';
export async function api(path,{method='GET',body,token}={}){
 const r=await fetch(B+path,{method,headers:{'Content-Type':'application/json',...(token&&{Authorization:'Bearer '+token})},body:body&&JSON.stringify(body)});
 const d=await r.json().catch(()=>({}));if(!r.ok)throw Object.assign(new Error(d.message||'Request failed'),{errors:d.errors});return d;
}
