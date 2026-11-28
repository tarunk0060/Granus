import {useState,useEffect,useRef} from 'react';import {Trash2} from 'lucide-react';import {api} from '../api.js';

const FIELDS=[['name','Name'],['hindiName','Hindi name'],['tagline','Tagline']];
const SAVED=['name','hindiName','tagline','description','image','price','packSize','packUnit'];
const BLANK={name:'',hindiName:'',tagline:'',description:'',image:'',price:'',packSize:'',packUnit:'g'};
const UNITS=['g','kg','ml','L'];
const show=v=>(v&&String(v).trim())||'—';
const pick=o=>SAVED.reduce((a,k)=>(a[k]=o[k]||'',a),{});
const slugify=s=>String(s||'').toLowerCase().trim().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'');

function ImageField({value,token,onChange}){
 const [busy,setBusy]=useState(false),[err,setErr]=useState(''),ref=useRef(null);
 async function pickFile(e){
  const file=e.target.files&&e.target.files[0];
  if(ref.current)ref.current.value='';
  if(!file)return;
  if(!/^image\//.test(file.type))return setErr('Choose an image file');
  if(file.size>5*1024*1024)return setErr('Image must be under 5 MB');
  setErr('');setBusy(true);
  try{
   const data=await new Promise((ok,no)=>{const fr=new FileReader();fr.onload=()=>ok(fr.result);fr.onerror=()=>no(new Error('Could not read that file'));fr.readAsDataURL(file)});
   const d=await api('/admin/upload',{method:'POST',body:{data},token});
   onChange(d.url);
  }catch(x){setErr(x.message||'Upload failed')}
  finally{setBusy(false)}
 }
 return <div className="imgfield">
  <span className="flabel">Image</span>
  <div className="imgrow">
   <Thumb src={value} big/>
   <div className="imgbtns">
    <input ref={ref} type="file" accept="image/png,image/jpeg,image/webp,image/gif" onChange={pickFile} hidden/>
    <div className="row sm">
     <button type="button" className="btn sm" disabled={busy} onClick={()=>ref.current&&ref.current.click()}>{busy?'Uploading…':value?'Replace image':'Upload image'}</button>
     {value&&!busy&&<button type="button" className="btn sm ghost" onClick={()=>{setErr('');onChange('')}}>Remove</button>}
    </div>
    <input className="urlin" placeholder="…or paste an image URL" value={value||''} onChange={e=>{setErr('');onChange(e.target.value)}}/>
   </div>
  </div>
  {err&&<p className="err">{err}</p>}
 </div>;
}

function Thumb({src,big}){
 const [bad,setBad]=useState(false);
 useEffect(()=>setBad(false),[src]);
 return <div className={'thumb'+(big?' big':'')}>
  {src&&!bad?<img src={src} alt="" onError={()=>setBad(true)}/>:<span>{src?'Not loading':'No image'}</span>}
 </div>;
}

// Shared editor body for both an existing product and a new draft.
function Editor({p,token,set}){
 return <div className="form">
  <ImageField value={p.image} token={token} onChange={v=>set('image',v)}/>
  {FIELDS.map(([k,label])=><label key={k}>{label}{k==='name'&&<span className="req"> *</span>}
   <input value={p[k]||''} onChange={e=>set(k,e.target.value)}/></label>)}
  <label>Price (₹) <span className="req">*</span>
   <input type="number" min="0" step="1" value={p.price||''} onChange={e=>set('price',e.target.value)}/></label>
  <div className="pack-row">
   <label>Pack size <span className="req">*</span>
    <input type="number" min="0" step="any" value={p.packSize||''} onChange={e=>set('packSize',e.target.value)}/></label>
   <label>Pack unit <span className="req">*</span>
    <select value={p.packUnit||'g'} onChange={e=>set('packUnit',e.target.value)}>{UNITS.map(u=><option key={u}>{u}</option>)}</select></label>
  </div>
  <label>Description<textarea rows="4" value={p.description||''} onChange={e=>set('description',e.target.value)}/></label>
 </div>;
}

export default function Admin(){
 const [tk,setTk]=useState(localStorage.getItem('gt')||''),[f,setF]=useState({email:'',password:''}),[err,setErr]=useState('');
 const [enq,setEnq]=useState([]),[ps,setPs]=useState([]),[open,setOpen]=useState(''),[snap,setSnap]=useState(null),[msg,setMsg]=useState('');
 const [draft,setDraft]=useState(null),[busy,setBusy]=useState(false);
 const logout=()=>{localStorage.removeItem('gt');setTk('')};
 const load=async t=>{try{setEnq(await api('/admin/enquiries',{token:t}));setPs(await api('/products'))}catch{logout()}};
 useEffect(()=>{tk&&load(tk)},[tk]);
 async function login(e){e.preventDefault();try{const d=await api('/admin/login',{method:'POST',body:f});localStorage.setItem('gt',d.token);setTk(d.token);setErr('')}catch(x){setErr(x.message)}}

 const edit=(id,k,v)=>setPs(ps.map(p=>p._id===id?{...p,[k]:v}:p));
 const startEdit=p=>{setDraft(null);setSnap(p);setOpen(p._id);setMsg('')};
 const cancel=()=>{if(snap)setPs(ps.map(p=>p._id===snap._id?snap:p));setSnap(null);setOpen('')};
 const flash=t=>{setMsg(t);setTimeout(()=>setMsg(m=>m===t?'':m),2800)};

 async function save(p){
  if(!String(p.name||'').trim())return alert('Name is required');
  setBusy(true);
  try{
   const d=await api('/admin/products/'+p._id,{method:'PUT',body:pick(p),token:tk});
   setPs(ps.map(x=>x._id===d._id?d:x));setSnap(null);setOpen('');flash('Saved '+d.name);
  }catch(x){alert(x.message)}finally{setBusy(false)}
 }
 async function create(){
  const name=String(draft.name||'').trim();
  if(!name)return alert('Name is required');
  if(!(Number(draft.price)>0))return alert('Enter the price');
  if(!(Number(draft.packSize)>0))return alert('Enter the pack size (e.g. 500 for 500 g, or 1 for 1 L)');
  if(!UNITS.includes(draft.packUnit))return alert('Choose the pack unit (g, kg, ml or L)');
  setBusy(true);
  try{
   const body={...pick(draft),name,slug:slugify(name)||'product-'+Date.now(),order:(ps.reduce((m,p)=>Math.max(m,p.order||0),0))+1,featured:false};
   const d=await api('/admin/products',{method:'POST',body,token:tk});
   setPs([...ps,d]);setDraft(null);flash('Added '+d.name);
  }catch(x){alert(x.message)}finally{setBusy(false)}
 }
 async function remove(p){
  if(!window.confirm('Delete “'+p.name+'” permanently? This cannot be undone.'))return;
  setBusy(true);
  try{
   await api('/admin/products/'+p._id,{method:'DELETE',token:tk});
   setPs(ps.filter(x=>x._id!==p._id));setSnap(null);setOpen('');flash('Deleted '+p.name);
  }catch(x){alert(x.message)}finally{setBusy(false)}
 }

 if(!tk)return <div className="admlogin">
  <span className="admarch" aria-hidden="true"/>
  <form className="form admcard" onSubmit={login}>
   <div className="brand"><img className="brand-mark" src="/images/granus-logo.png" alt="" aria-hidden="true"/><span className="logo">GRANUS</span></div>
   <span className="eyebrow">Staff only</span>
   <h2>Sign in to <em>the panel.</em></h2>
   <label>Email<input value={f.email} onChange={e=>setF({...f,email:e.target.value})}/></label>
   <label>Password<input type="password" value={f.password} onChange={e=>setF({...f,password:e.target.value})}/></label>
   <button className="btn">Log in</button>
   {err&&<p className="err">{err}</p>}
  </form>
 </div>;

 return <div className="admpage">
 <header className="admbar"><div className="wrap admbar-in">
  <div className="brand"><img className="brand-mark" src="/images/granus-logo.png" alt="" aria-hidden="true"/>
   <span className="logo">GRANUS</span><span className="admtag">Admin</span></div>
  <div className="row sm"><a className="link" href="/">View site →</a>
   <button className="btn sm ghost" onClick={logout}>Log out</button></div>
 </div></header>

 <div className="wrap sec admmain">
 <div className="admintro">
  <div><span className="eyebrow">Control room</span><h1>Manage <em>the catalogue.</em></h1></div>
  <div className="stats">
   <div className="stat"><b>{enq.length}</b><span>Enquiries</span></div>
   <div className="stat"><b>{ps.length}</b><span>Products</span></div>
  </div>
 </div>

 <section className="admsec">
  <div className="head"><div><span className="eyebrow">Inbox</span><h2>Enquiries</h2></div></div>
  {enq.length===0
   ?<p className="empty">No enquiries yet.</p>
   :<div className="scroll admtable"><table className="specs"><thead><tr><th>Date</th><th>Name</th><th>Contact</th><th>Product</th><th>Message</th><th/></tr></thead><tbody>
    {enq.map(e=><tr key={e._id}><td>{new Date(e.createdAt).toLocaleDateString()}</td><td>{e.name}</td><td>{e.email}<br/>{e.phone}</td><td>{e.product}</td><td>{e.message}</td>
    <td><button type="button" className="btn sm ghost" onClick={async()=>{await api('/admin/enquiries/'+e._id,{method:'DELETE',token:tk});load(tk)}}>Delete</button></td></tr>)}</tbody></table></div>}
 </section>

 <section className="admsec">
 <div className="head"><div><span className="eyebrow">Catalogue</span><h2>Products</h2></div>
  <div className="row sm">{msg&&<span className="ok">{msg}</span>}
   <button className="btn sm" disabled={!!open||!!draft} onClick={()=>{setDraft({...BLANK});setMsg('')}}>+ Add product</button></div></div>

 <div className="pgrid">
  {draft&&<article className="pcard editing">
   <header className="pcard-h"><div><h3>New product</h3><span className="hi">Not saved yet</span></div>
    <div className="row sm"><button className="btn sm" disabled={busy} onClick={create}>{busy?'Saving…':'Create'}</button>
     <button className="btn sm ghost" disabled={busy} onClick={()=>setDraft(null)}>Cancel</button></div></header>
   <Editor p={draft} token={tk} set={(k,v)=>setDraft({...draft,[k]:v})}/>
  </article>}

  {ps.map(p=>{
  const on=open===p._id;
  return <article key={p._id} className={'pcard'+(on?' editing':'')}>
   <header className="pcard-h">
    <div><h3>{p.name}</h3>{p.hindiName&&<span className="hi">{p.hindiName}</span>}</div>
    {on
     ?<div className="row sm"><button className="btn sm" disabled={busy} onClick={()=>save(p)}>{busy?'Saving…':'Save'}</button><button className="btn sm ghost" disabled={busy} onClick={cancel}>Cancel</button></div>
     :<button className="btn sm ghost" disabled={!!open||!!draft} onClick={()=>startEdit(p)}>Edit</button>}
   </header>

   {on
    ?<>
      <Editor p={p} token={tk} set={(k,v)=>edit(p._id,k,v)}/>
      <footer className="pcard-foot"><span className="slug">/{p.slug}</span>
       <button className="btn sm danger" disabled={busy} onClick={()=>remove(p)}><Trash2 size={14}/>Delete product</button></footer>
     </>
    :<div className="prow">
      <Thumb src={p.image}/>
      <div className="pinfo">
       <p><b>Tagline</b> {show(p.tagline)}</p>
       <p><b>Price</b> {p.price?`₹${p.price} / ${p.packSize||''} ${p.packUnit||''}`:'—'}</p>
       <p><b>Description</b> {show(p.description)}</p>
      </div>
     </div>}
  </article>;
 })}</div>
 </section>
 </div></div>;
}
