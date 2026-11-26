import {Link} from 'react-router-dom';
import {Leaf,Droplets,Sun,Tag} from 'lucide-react';
import {Helmet} from '../seo.js';
import {Page,Reveal,Stagger,Item,useProducts} from '../components/Bits.jsx';
import EnquiryForm from '../components/EnquiryForm.jsx';
import {getProductImage} from '../data/products.js';
import {AddToCartButton,ProductPrice} from '../components/Cart.jsx';

const CALENDAR=[['Oct','Sown'],['Feb','In bloom'],['Mar','Harvested'],['Year-round','Pressed fresh']];
const BENEFITS=[
 [Leaf,'Cold-pressed','Gentle extraction under 40°C protects natural nutrients.'],
 [Droplets,'Omega-rich','Naturally high in omega-3 and heart-friendly MUFA.'],
 [Sun,'Antioxidant','Retains natural vitamin E and plant compounds.'],
 [Tag,'Clean label','One ingredient. No preservatives or blends.'],
];
const STEPS=[['Sow','October'],['Bloom','January'],['Harvest','March'],['Press','fresh in batches']];
const PRINCIPLES=[
 ['01','Respect for the seed','Whole seeds, cleaned and sorted by hand before pressing.'],
 ['02','Respect for time','Slow pressing and natural settling — never rushed.'],
 ['03','Respect for you','Transparent labels and lab-tested purity in every batch.'],
];
const IN_BOTTLE=['100% mustard seed oil','Natural pungency & aroma','Omega-3 and vitamin E','FSSAI-certified quality'];
const NEVER=['Hexane or chemical solvents','Bleaching or deodorising','Blended or cheaper oils','Artificial colour or flavour'];
// PLACEHOLDER testimonials taken from the Concept 06 deck — these are design
// copy, not real customers. Replace before the site goes live.
const QUOTES=[
 ['“You can actually smell how fresh it is. It’s become the one oil I trust for my family.”','Shalini V.','Lucknow'],
 ['“Mild, clean and so beautifully packaged. The yellow oil is perfect for everyday cooking.”','Farhan G.','Hyderabad'],
 ['“Natural, pure and honest — exactly what it claims to be. Rare these days.”','Deepa N.','Chennai'],
];
const ATTRS={'black-mustard-oil':['Sharp aroma','Deep amber','1 Litre'],'yellow-mustard-oil':['Mild & nutty','Bright gold','1 Litre']};

export default function Home(){
 const [ps]=useProducts();
 const black=ps.find(p=>p.slug==='black-mustard-oil'),yellow=ps.find(p=>p.slug==='yellow-mustard-oil');
 const oils=[black,yellow].filter(Boolean),more=ps.filter(p=>!p.featured);
 Helmet('Granus | Cold-pressed black & yellow mustard oil','Naturally cold-pressed mustard oil — grown slow, pressed pure.');

 return <Page>

 {/* ── Hero ─────────────────────────────────────────────────────────── */}
 <section className="hero2"><div className="wrap hero2in">
  <Reveal>
   <span className="eyebrow">Cold-pressed mustard oil</span>
   <h1>Grown slow. <em>Pressed pure.</em></h1>
   <p>From flowering mustard fields to your table — oil that tastes of sunlight, soil and patience.</p>
   <div className="row"><Link to="/explore-more-products" className="btn">Shop the oils →</Link>
    <Link to="/about" className="btn ghost">Our origin</Link></div>
   <div className="statrow">{CALENDAR.map(([k,v])=><div key={v}><b>{k}</b><span>{v}</span></div>)}</div>
  </Reveal>
  <Reveal className="hero2art" delay={.12}>
   <div className="archimg"><img src={getProductImage(yellow)||'/images/yellow-mustard-oil.png'} alt="Granus cold-pressed mustard oil"/></div>
   <div className="inset"><img src={getProductImage(more[1])||'/images/mustard-seeds.jpg'} alt="Mustard seeds"/></div>
  </Reveal>
 </div></section>

 {/* ── Who we are ───────────────────────────────────────────────────── */}
 <section className="sec"><div className="wrap intro">
  <Reveal><span className="eyebrow">Who we are</span></Reveal>
  <Reveal className="col2" delay={.08}><h2>Nothing added. <em>Nothing taken away.</em></h2>
   <p>GRANUS is mustard oil in its most natural state. We press whole seeds slowly and gently, so the colour, aroma and goodness the plant gave us arrive in your kitchen untouched.</p></Reveal>
 </div></section>

 {/* ── The two oils ─────────────────────────────────────────────────── */}
 <section className="sec"><div className="wrap c">
  <Reveal><span className="eyebrow">Two seeds, two oils</span><h2>Every oil begins <em>as a seed.</em></h2></Reveal>
  <Stagger className="oilgrid" gap={.14}>{oils.map((p,i)=><Item el="article" key={p.slug} className={'oilcard'+(i===0?' deep':'')}>
   <div className="shotwrap">
    <Link to={'/products/'+p.slug} className="shot"><img src={getProductImage(p)} alt={p.name+' by Granus'}/></Link>
    <span className="coin"><img src={getProductImage(more[1])||'/images/mustard-seeds.jpg'} alt=""/></span>
   </div>
   <div className="oilbody">
    <h3><Link to={'/products/'+p.slug}>{p.name}</Link></h3>
    <p className="tag">{p.tagline}</p>
    <ul className="attrs">{(ATTRS[p.slug]||[]).map(a=><li key={a}>{a}</li>)}</ul>
   </div>
   <div className="pricebar"><ProductPrice product={p}/><AddToCartButton product={p} label="Add to basket" variant="gold"/></div>
  </Item>)}</Stagger>
 </div></section>

 {/* ── Benefits + story (olive band) ────────────────────────────────── */}
 <section className="sec band"><div className="wrap">
  <Reveal><span className="eyebrow">Benefits</span><h2>What nature put in, <em>we leave in.</em></h2></Reveal>
  <Stagger className="benefits">{BENEFITS.map(([I,t,d])=><Item key={t}><I size={26}/><h3>{t}</h3><p>{d}</p></Item>)}</Stagger>

  <div className="story">
   <Reveal className="archimg"><img src="/images/mustard-flowers.jpg" alt="Mustard flowers in bloom"/></Reveal>
   <Reveal delay={.1}><span className="eyebrow">Our story</span><h2>From flower <em>to flask.</em></h2>
    <p>Each winter, India’s fields turn gold with mustard flowers. We wait for the seed to ripen fully, dry it under the sun, and press it the way it has been pressed for generations — slowly, and with care.</p>
    <div className="steps">{STEPS.map(([k,v])=><div key={k}><b>{k}</b><span>{v}</span></div>)}</div>
   </Reveal>
  </div>
 </div></section>

 {/* ── Principles ───────────────────────────────────────────────────── */}
 <section className="sec"><div className="wrap">
  <Reveal><span className="eyebrow">Why Granus</span><h2>Calm, careful, and <em>completely natural.</em></h2></Reveal>
  <Stagger className="numcards" gap={.09}>{PRINCIPLES.map(([n,t,d])=><Item key={n} className="numcard"><b>{n}</b><h3>{t}</h3><p>{d}</p></Item>)}</Stagger>
 </div></section>

 {/* ── What's in / what's not ───────────────────────────────────────── */}
 <section className="sec"><div className="wrap">
  <Reveal><span className="eyebrow">Quality & purity</span><h2>What’s in. <em>What’s not.</em></h2></Reveal>
  <Reveal delay={.08}><div className="inout">
   <div className="yes"><h3>In every bottle</h3><ul>{IN_BOTTLE.map(t=><li key={t}>{t}</li>)}</ul></div>
   <div className="no"><h3>Never</h3><ul>{NEVER.map(t=><li key={t}>{t}</li>)}</ul></div>
  </div></Reveal>
 </div></section>

 {/* ── Photo row ────────────────────────────────────────────────────── */}
 <section className="sec"><div className="wrap">
  <Stagger className="photorow" gap={.1}>
   <Item className="photo"><img src="/images/mustard-field.jpg" alt="Mustard flowers in a field at first light"/><span className="cap">Morning light on the fields</span></Item>
   <Item className="photo tall"><img src="/images/mustard-oil-lifestyle.jpg" alt="Granus cold-pressed mustard oil beside a bowl of seeds"/></Item>
   <Item className="photo"><img src="/images/honest-meal.jpg" alt="Roti, sabzi and dal served on a steel thali"/><span className="cap">A simple, honest meal</span></Item>
  </Stagger>
 </div></section>

 {/* ── Testimonials ─────────────────────────────────────────────────── */}
 <section className="sec"><div className="wrap c">
  <Reveal><span className="eyebrow">Kind words</span></Reveal>
  <Stagger className="quotes" gap={.09}>{QUOTES.map(([q,n,city])=><Item key={n} className="quote">
   <p>{q}</p><div className="who"><i/><div><b>{n}</b><span>{city}</span></div></div></Item>)}</Stagger>
 </div></section>

 {/* ── Closing CTA ──────────────────────────────────────────────────── */}
 <section className="sec"><div className="wrap"><Reveal><div className="cta">
  <span className="eyebrow">Begin naturally</span>
  <h2>Bring the field <em>to your kitchen.</em></h2>
  <Link to="/products/black-mustard-oil" className="btn">Shop GRANUS — ₹199 / 1L →</Link>
 </div></Reveal></div></section>

 {/* ── Enquiry ──────────────────────────────────────────────────────── */}
 <section className="sec"><div className="wrap split">
  <Reveal><span className="eyebrow">Get in touch</span><h2>Enquire about <em>our products.</em></h2>
   <p>Share your requirement and our team will respond.</p></Reveal>
  <Reveal delay={.12}><EnquiryForm/></Reveal>
 </div></section>

 </Page>;
}
