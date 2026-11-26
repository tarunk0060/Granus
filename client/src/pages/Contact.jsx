import {Helmet} from '../seo.js';import EnquiryForm from '../components/EnquiryForm.jsx';import {Page,Reveal} from '../components/Bits.jsx';
export default function Contact(){Helmet('Contact Us | Granus','Contact Granus for product enquiries.');
 return <Page><section className="sec"><div className="wrap split"><Reveal><h1>Contact Us</h1><p>Address: [to be added]</p><p>Phone: [to be added]</p><p>Email: [to be added]</p>
 <p><small>Google Maps and WhatsApp links will be added once official details are provided.</small></p></Reveal><Reveal delay={.12}><EnquiryForm/></Reveal></div></section></Page>}
