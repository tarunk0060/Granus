import {Helmet} from '../seo.js';import {Page,Reveal} from '../components/Bits.jsx';
export default function About(){Helmet('About Us | Granus','About Granus, an agricultural and edible oil business.');
 return <Page><section className="sec"><div className="wrap narrow"><Reveal><h1>About Granus</h1>
 <p>[Company profile, history and approach to be supplied by Granus. The existing website could not be read automatically, so nothing has been invented.]</p></Reveal>
 <Reveal delay={.1}><p>Granus promotes Black Mustard Oil and Yellow Mustard Oil, and also deals in wheat, mustard seed, bajra, maize, paddy, arhar/toor and moong.</p></Reveal></div></section></Page>}
