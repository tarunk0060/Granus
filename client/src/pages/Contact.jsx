import {Phone,Mail,MapPin,MessageCircle,Clock} from 'lucide-react';
import {Helmet} from '../seo.js';
import EnquiryForm from '../components/EnquiryForm.jsx';
import {Page,Reveal,Stagger,Item} from '../components/Bits.jsx';

const WHATSAPP='https://wa.me/918171627776';

export default function Contact(){
 Helmet('Contact Us | Granus','Contact Granus for product enquiries, farmer registration and bulk orders.');
 return <Page>

 {/* ── Hero band ─────────────────────────────────────────────────────── */}
 <section className="abouthero"><div className="wrap c">
  <Reveal>
   <h1>Contact Us</h1>
   <p>संपर्क करें — Get in touch with Granus for all your agricultural trading needs.</p>
  </Reveal>
 </div></section>

 {/* ── Contact cards ─────────────────────────────────────────────────── */}
 <section className="sec"><div className="wrap">
  <Stagger className="ccards" gap={.09}>
   <Item className="ccard">
    <span className="cicon"><Phone size={26} strokeWidth={1.6} aria-hidden="true"/></span>
    <h3>Phone / WhatsApp</h3>
    <a href="tel:+918171627776">+91 81716 27776</a>
    <a href="tel:+919758875080">+91 97588 75080</a>
    <p className="cnote">Call or WhatsApp anytime</p>
   </Item>
   <Item className="ccard">
    <span className="cicon gold"><Mail size={26} strokeWidth={1.6} aria-hidden="true"/></span>
    <h3>Email</h3>
    <a href="mailto:trade@granus.in">trade@granus.in</a>
    <p className="cnote">We'll respond within 24 hours</p>
   </Item>
   <Item className="ccard">
    <span className="cicon"><MapPin size={26} strokeWidth={1.6} aria-hidden="true"/></span>
    <h3>Location</h3>
    <p className="cplain">Hathras, Uttar Pradesh</p>
    <p className="cnote">Serving Hathras &amp; nearby districts</p>
   </Item>
  </Stagger>
 </div></section>

 {/* ── Farmers and buyers ────────────────────────────────────────────── */}
 <section className="sec tight-top"><div className="wrap">
  <Stagger className="cpair" gap={.09}>
   <Item className="cpanel farm">
    <h3>For Farmers</h3>
    <p>Want to sell your crops? Register with us for fair prices and quick payment.</p>
    <a className="btn" href="#enquiry">Farmer Registration</a>
   </Item>
   <Item className="cpanel buy">
    <h3>For Buyers</h3>
    <p>Need quality grains for your business? Send us your requirements.</p>
    <a className="btn gold" href="#enquiry">Buyer Enquiry</a>
   </Item>
  </Stagger>
 </div></section>

 {/* ── WhatsApp ──────────────────────────────────────────────────────── */}
 <section className="sec"><div className="wrap narrow">
  <Reveal>
   <div className="cwa c">
    <span className="cicon wa"><MessageCircle size={28} strokeWidth={1.6} aria-hidden="true"/></span>
    <h3>Prefer WhatsApp?</h3>
    <p>Send us a message directly on WhatsApp for quick response.</p>
    <a className="btn wabtn" href={WHATSAPP} target="_blank" rel="noreferrer"><MessageCircle size={18} aria-hidden="true"/> Chat on WhatsApp</a>
   </div>
  </Reveal>
 </div></section>

 {/* ── Business hours ────────────────────────────────────────────────── */}
 <section className="sec tight-top"><div className="wrap narrow">
  <Reveal>
   <div className="chours c">
    <span className="cicon"><Clock size={26} strokeWidth={1.6} aria-hidden="true"/></span>
    <h3>Business Hours</h3>
    <p>Monday – Saturday: <strong>8:00 AM – 8:00 PM</strong></p>
    <p>Sunday: <strong>10:00 AM – 4:00 PM</strong></p>
    <p className="cnote gold">WhatsApp available 24/7</p>
   </div>
  </Reveal>
 </div></section>

 {/* ── Enquiry form (target of the buyer and farmer buttons) ────────── */}
 <section className="sec" id="enquiry"><div className="wrap split">
  <Reveal>
   <span className="eyebrow">Get in touch</span>
   <h2>Send an <em>enquiry.</em></h2>
   <p>Tell us what you need and our team will respond.</p>
  </Reveal>
  <Reveal delay={.12}><EnquiryForm/></Reveal>
 </div></section>

 </Page>;
}
