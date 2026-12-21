import ScrollProgress from "./components/ScrollProgress";
import Nav from "./components/Nav";
import Hero, { resume } from "./WebHero";
import Marquee from "./components/Marquee";
import Footer from "./components/Footer";
import WhatsAppFloat from "./components/WhatsAppFloat";
import SectionLabel from "./components/SectionLabel";
import { ArrowUpRight } from "lucide-react";

const sections = [
  {id:"work", title:"Selected work", Content:Projects},
  {id:"expertise", title:"Expertise", Content:Expertise},
  {id:"about", title:"About", Content:About},
  {id:"contact", title:"Contact", Content:Contact}
];
function Label({id}:{id:string}){
 const index=sections.findIndex(item=>item.id===id);
 return <SectionLabel index={String(index+1).padStart(2,"0")} title={sections[index].title} dark={id==="contact"}/>;
}
const wrap="mx-auto max-w-7xl scroll-mt-24 px-4 py-12 sm:px-6 lg:px-10 md:py-20";
const title="my-7 text-4xl font-bold tracking-tight md:text-6xl";
const accent="font-serif font-normal italic text-terracotta-deep";
const linkedin="https://www.linkedin.com/in/aawaiz-ijaz-dev/";
const work = [
 ["Angeethi","Restaurant concept · 3D animation","angeethi-restaurant-ochre","A 3D karahi cooks as visitors scroll. I kept ordering separate from the animation so diners can build a basket and send it to the restaurant through WhatsApp.","#52241b","#ffce90","01"],
 ["Singhaar","Salon concept · Next.js","singhaar-salon","Bridal packages are hard to compare across separate pages. I placed them side by side and let visitors request a booking by wedding date or appointment time.","#ecd4cd","#64242b","02"],
 ["NexaFlow","Web design studio · Next.js","nexaflow-brown","Small business owners want to see the work before committing. I put a live preview beside the offer and linked each example to a working website.","#193f39","#ceeedc","03"],
 ["Ledgerly","Finance dashboard · TypeScript","leg-flax","I grouped the key financial figures above transaction details so users can scan their position before looking into individual payments.","#d7dfec","#1f3658","04"]
];
const more = [
 ["Hajjam","hajjam-barbers"],["Harkat","harkat-physio"],["Phulkari","phulkari-restaurant"],["Jharoka","jharoka-cafe"],["Corehaus","premium-corehaus-landing-page"],["Gin Palau","luxury-gin-palau-landing-page"],["Chicago’s Pizza Factory","chicago-s"],["Vitae Fisioteràpia","vitae-fisioterpia-website"],["Sira","premium-sira-bar-landing-page"],["Viñals Gourmet","vi-als-gourmet"],["Luxe Haven","salon-code-xg6g"],["Serene","serena-nine-sooty"],["Bloom & Bark","bloom-bark"]
];
function Projects(){
 return <section id="work" className="mx-auto max-w-7xl scroll-mt-24 px-4 py-12 sm:px-6 lg:px-10">
 <Label id="work" />
 <h2 className="my-7 text-4xl font-bold tracking-tight md:text-6xl">Design choices <i className="font-serif font-normal text-terracotta-deep">in practice.</i></h2>
 <div className="grid gap-5 md:grid-cols-2">{work.map(([name,kind,slug,copy,bg,fg])=>
 <a key={slug} href={'https://'+slug+'.vercel.app/'} target="_blank" rel="noreferrer" className="group flex flex-col transition-transform motion-safe:hover:-translate-y-1 rounded-3xl p-6 sm:p-9" style={{background:bg,color:fg}}>
 <div className="flex justify-between text-sm">{kind}<ArrowUpRight className="transition-transform group-hover:translate-x-1"/></div>
 <h3 className="mt-10 mb-4 font-serif text-4xl sm:text-5xl">{name}</h3>
 <p className="mb-7 max-w-lg leading-relaxed">{copy}</p><span className="mt-auto text-sm font-bold underline underline-offset-4">Visit site ↗</span></a>)}</div>
 <details className="mt-6 border-y border-line py-5"><summary className="cursor-pointer font-semibold">Explore {more.length} more projects</summary>
 <div className="mt-5 grid gap-x-10 sm:grid-cols-2">{more.map(([name,slug])=><a key={slug} href={'https://'+slug+'.vercel.app/'} target="_blank" rel="noreferrer" className="flex justify-between border-t border-line py-4 hover:text-terracotta-deep">{name}<ArrowUpRight size={18}/></a>)}</div></details>
</section>
}

function Expertise(){
 return <><Marquee/><section className={wrap} id="expertise">
 <Label id="expertise"/>
 <h2 className={title}>From wireframe <em className={accent}>to launch.</em></h2>
 <div className="grid gap-8 md:grid-cols-3">{[
 ["UI/UX design","I map the steps behind a booking or purchase, then prototype the key screens and interactions before writing code.","Figma · Auto Layout · Prototyping"],
 ["Frontend development","I build responsive interfaces from reusable components and use animation to show how the interface responds to a tap or scroll.","React · Next.js · TypeScript · Tailwind CSS · Framer Motion"],
 ["Data & deployment","I connect forms and dashboards to APIs and databases, track changes in Git and deploy the finished site on Vercel.","Node.js · REST APIs · Supabase · PostgreSQL · Git"]
 ].map(([name,copy,tools])=><article key={name} className="flex flex-col border-t border-line pt-6"><h3 className="text-xl font-bold">{name}</h3><p className="my-4 leading-relaxed text-ink-soft">{copy}</p><p className="mt-auto text-sm font-semibold leading-6 text-terracotta-deep">{tools}</p></article>)}</div></section></>
}
function About(){
 return <section id="about" className={wrap}><Label id="about"/>
 <div className="mt-8 grid items-center gap-8 lg:grid-cols-5 lg:gap-16">
 <figure className="overflow-hidden rounded-3xl bg-[#dfc5a6] lg:col-span-2"><img src="/images/profile-cutout.png" alt="Aawaiz Ijaz" loading="lazy" className="aspect-[5/4] w-full object-cover object-top sm:aspect-[5/4] lg:aspect-[4/5]"/></figure>
 <div className="lg:col-span-3"><h2 className="text-4xl font-bold tracking-tight md:text-5xl">I’m <em className={accent}>Aawaiz Ijaz.</em></h2>
 <p className="my-6 text-lg leading-relaxed">I work with international clients from Lahore, Pakistan. I design for the person trying to compare prices, choose a service and book it on a phone. My work covers both the interface in Figma and the code behind it.</p>
 <h3 className="mb-4 text-xl font-bold">Experience</h3>
 {[
 ["Nov 2024 – Present","Freelance UI/UX Designer & Frontend Developer","I take projects from client briefs and Figma prototypes to responsive websites on Vercel. I also run NexaFlow, a web design service for small businesses."],
 ["2024 – 2025","Web Designer · Beaconhouse School System","I redesigned school web pages to simplify navigation and created digital assets for the website and marketing campaigns."]
 ].map(([date,role,copy])=><article key={role} className="border-t border-line py-5"><p className="text-sm font-semibold text-terracotta-deep">{date}</p><h4 className="my-2 text-lg font-bold">{role}</h4><p className="leading-relaxed text-ink-soft">{copy}</p></article>)}
 <p className="border-t border-line pt-4 text-sm">MERN Stack Development · NexSkill / NAVTTC · Grade A · 2024</p>
 </div></div></section>
}
function Contact(){
 return <section id="contact" className={wrap}><div className="rounded-3xl bg-ink px-5 py-10 text-cream md:p-16"><Label id="contact"/>
 <h2 className={title}>Let’s <em className="font-serif font-normal text-terracotta-light">talk.</em></h2>
 <p className="max-w-2xl leading-relaxed">Hiring a web designer or frontend developer? I’m available for remote work and open to relocating to the Gulf or Europe.</p>
 <a className="my-7 inline-block break-all text-lg font-semibold underline underline-offset-8 md:text-3xl" href="mailto:awaiztabassam3@gmail.com">awaiztabassam3@gmail.com</a>
 <div className="flex flex-wrap gap-3">{[["LinkedIn",linkedin],["GitHub","https://github.com/Awaiz11"],["WhatsApp","https://wa.me/923354679492"]].map(([label,url])=><a key={label} className="inline-flex items-center gap-2 rounded-full border border-cream/40 px-4 py-3 text-sm hover:bg-white/10" href={url}>{label}<ArrowUpRight size={15}/></a>)}
 <a href={resume} download="Muhammad-Aawaiz-Ijaz-CV.pdf" className="rounded-full bg-cream px-5 py-3 text-sm font-bold text-ink">Download CV ↓</a></div></div></section>
}
export default function App(){
 return <div className="grain min-h-screen bg-cream font-sans text-ink antialiased"><ScrollProgress/><Nav/><main><Hero/>{sections.map(({id,Content})=><Content key={id}/>)}</main><Footer/><WhatsAppFloat/></div>
}
