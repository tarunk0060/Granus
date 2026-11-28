import {useState} from 'react';import {Check} from 'lucide-react';import {api} from '../api.js';
const WHATSAPP='https://wa.me/918171627776';
const PRODUCTS=['Black Mustard Oil','Yellow Mustard Oil','Wheat','Mustard Seed','Bajra','Maize','Paddy','Arhar / Toor','Moong','Other'];
const blank=p=>({name:'',email:'',phone:'',product:p,message:''});
export default function EnquiryForm({defaultProduct=''}){
 const [f,setF]=useState(blank(defaultProduct)),[st,setSt]=useState({s:'idle',m:'',e:{}});
 const set=k=>e=>setF({...f,[k]:e.target.value});
 async function submit(e){e.preventDefault();setSt({s:'load',m:'',e:{}});
  try{const d=await api('/enquiries',{method:'POST',body:f});setSt({s:'ok',m:d.message,e:{},name:f.name.trim().split(' ')[0]});setF(blank(defaultProduct))}
  catch(err){setSt({s:'err',m:err.message==='Failed to fetch'?'Could not reach the server. Please try again.':err.message,e:err.errors||{}})}}
 const field=(k,label,el)=><label>{label}{el}{st.e[k]&&<small className="err">{st.e[k]}</small>}</label>;
 if(st.s==='ok')return <div className="enq-done" role="status">
  <span className="enq-icon"><Check size={30} strokeWidth={1.8} aria-hidden="true"/></span>
  <h3>Thank you{st.name?', '+st.name:''}!</h3>
  <p>Your enquiry has reached Granus. Our team will get back to you within 24 hours.</p>
  <p className="enq-wa">Need a quicker answer? <a href={WHATSAPP} target="_blank" rel="noreferrer">Message us on WhatsApp</a></p>
  <button type="button" className="btn ghost enq-again" onClick={()=>setSt({s:'idle',m:'',e:{}})}>Send another enquiry</button>
 </div>;
 return <form className="form" onSubmit={submit} noValidate>
  {field('name','Customer Name',<input value={f.name} onChange={set('name')}/>)}
  {field('email','Email Address',<input type="email" value={f.email} onChange={set('email')}/>)}
  {field('phone','Phone Number',<input value={f.phone} onChange={set('phone')}/>)}
  {field('product','Product Interested In',<select value={f.product} onChange={set('product')}><option value="">Select…</option>{PRODUCTS.map(p=><option key={p}>{p}</option>)}</select>)}
  {field('message','Message',<textarea rows="4" value={f.message} onChange={set('message')}/>)}
  <button className="btn" disabled={st.s==='load'}>{st.s==='load'?'Sending…':'Send Enquiry'}</button>
  {st.s==='ok'&&<p className="ok" role="status">{st.m}</p>}{st.s==='err'&&<p className="err" role="alert">{st.m}</p>}</form>;
}
