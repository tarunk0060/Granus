import {Link} from 'react-router-dom';
import {Users,Heart,Handshake,Clock,ShieldCheck,MapPin} from 'lucide-react';
import {Helmet} from '../seo.js';
import {Page,Reveal,Stagger,Item} from '../components/Bits.jsx';

const VALUES=[
 [Heart,'Respect for Farmers','We treat every farmer with dignity and ensure fair dealings in every transaction.'],
 [Handshake,'Trust & Transparency','No hidden terms, no middlemen games. What we promise, we deliver.'],
 [Clock,'Timely Payments','Farmers receive their payments promptly, because their time and trust matter.'],
 [ShieldCheck,'Quality Assurance','Every grain we trade meets quality standards, benefiting both farmers and buyers.'],
];

export default function About(){
 Helmet('About Us | Granus','About Granus, the trusted name in local agricultural trade in Hathras.');
 return <Page>

 {/* ── Hero band ─────────────────────────────────────────────────────── */}
 <section className="abouthero"><div className="wrap c">
  <Reveal>
   <span className="pill"><Users size={18} strokeWidth={1.6} aria-hidden="true"/> Our Story</span>
   <h1>About Granus</h1>
   <p>The trusted name in local agricultural trade, operated by <strong>Raj Kumar</strong>, known as <strong>“Chhote Vyapari”</strong> in Hathras and nearby villages.</p>
  </Reveal>
 </div></section>

 {/* ── Story ─────────────────────────────────────────────────────────── */}
 <section className="sec"><div className="wrap story2">
  <Reveal>
   <h2>The Story of <em>Chhote Vyapari</em></h2>
   <p><strong>Raj Kumar</strong>, fondly known as “Chhote Vyapari” among local farmers and traders, has been in the agricultural commodity business for many years. What started as a small trading venture has grown into a trusted name in Hathras region.</p>
   <p>The name “Chhote Vyapari” reflects humility and approachability — values that define how we do business. Despite growth, we remain accessible to every farmer, whether they bring 10 quintals or 1000 quintals.</p>
   <p><strong>Granus</strong> was born from a simple vision: to create a fair marketplace where farmers get the respect and prices they deserve, and buyers get consistent, quality supply they can rely on.</p>
  </Reveal>
  <Reveal delay={.12}>
   <figure className="quotecard">
    <div className="qhead">
     <img className="qlogo" src="/images/granus-logo.png" alt="" aria-hidden="true"/>
     <div><strong>Granus</strong><span>by Raj Kumar (Chhote Vyapari)</span></div>
    </div>
    <blockquote>“मेरा विश्वास है कि अगर आप किसान का सम्मान करेंगे, तो वो आपके साथ जिंदगी भर जुड़ेगा।”</blockquote>
    <p className="qen">“I believe if you respect the farmer, they will stay connected with you for life.”</p>
    <figcaption>— Raj Kumar</figcaption>
   </figure>
  </Reveal>
 </div></section>

 {/* ── Values ────────────────────────────────────────────────────────── */}
 <section className="sec values"><div className="wrap c">
  <Reveal>
   <h2>Our <em>Values</em></h2>
   <p className="lead">These principles guide every transaction we make</p>
  </Reveal>
  <Stagger className="valuegrid" gap={.09}>{VALUES.map(([Icon,t,d])=>
   <Item key={t} className="valuecard">
    <span className="vicon"><Icon size={26} strokeWidth={1.6} aria-hidden="true"/></span>
    <h3>{t}</h3>
    <p>{d}</p>
   </Item>)}</Stagger>
 </div></section>

 {/* ── Location ──────────────────────────────────────────────────────── */}
 <section className="sec c"><div className="wrap narrow">
  <Reveal>
   <span className="pill"><MapPin size={18} strokeWidth={1.6} aria-hidden="true"/> Our Location</span>
   <h2>Based in <em>Hathras, Uttar Pradesh</em></h2>
   <p>We proudly serve Hathras and nearby districts, focusing on local trade to ensure faster transactions, better relationships, and reliable supply chains.</p>
   <div className="row" style={{justifyContent:'center'}}>
    <Link to="/contact" className="btn">Register as Farmer</Link>
    <Link to="/contact" className="btn gold">Buyer Enquiry</Link>
   </div>
  </Reveal>
 </div></section>

 </Page>;
}
