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
const cases: Record<string,string[]> = {
 "Shahrah N35":["Nobody buys a supercar from a photo gallery. They want to start it, look inside and see where it can take them.","I made the gear lever the menu: P for the garage, N to rev the engine, D for the drive, M to build one and R to reserve. Sound starts only when the visitor presses the start button.","They look around the car, drive the Karakoram Highway, choose paint, wheels, cabin and number plate while the price updates, then fill in a form for a test drive."],
 "Hotel Grigal":["A receptionist has to know which rooms can be given out right now, often with a guest standing in front of them.","I drew the board of keys that hangs behind a hotel desk. A key on its hook means the room is empty, and a bare hook means the guest has the key. The same key tag then marks every stay on the calendar and the floor plan.","Staff press Check in and the key leaves its hook. They drag a booking to another room or other nights, get stopped if someone already has that room, and can undo the last change."],
 Sular:["A small hotel in a tall old house has rooms that are nothing alike, and a row of photos doesn’t show which one is up the stairs and which opens onto the courtyard.","I swung the front of the house open so every floor can be seen at once, then let the scroll walk through it from morning to night. The small plan at the side is also the menu.","Visitors look round the rooms, pick their nights and watch the taken rooms go dark. They choose a key, add extras, see the price and get a confirmation with only their own window lit."],
 "Għajn":["A price list and a few photos don’t tell a visitor what a day on the water is like.","I built one continuous 3D route instead of separate photo sections. Visitors paint the boat first, so the one they follow down the page is their own.","After the journey they compare three trips, choose a wind to see which coast is calm that day, then fill in a short booking form."],
 Iruvai:["A guest choosing a villa on a far-off island can’t walk around first, and separate photos don’t show how the place fits together.","I joined the arrival, the villa and the reef into one 3D scene. The water changes colour with depth, and the villa can be seen in the morning, at sunset and at night.","Guests compare three kinds of villa, check the season month by month and fill in a booking form for their nights."],
 Qatra:["Perfume is hard to sell on a screen because nobody can smell it.","I gave each perfume a place in Qatar and used light and colour to suggest its character. A picker then asks what the visitor is dressing for and narrows the choice.","They choose the perfume, glass and stopper, see their name on the bottle in English or Arabic, and add it to a bag."],
 Petroua:["Someone ordering a handmade floor needs to see their own version of it before they commit.","The same stones build every picture on the page, so visitors understand the craft before they reach the order tools. A bench lets them lay a few stones themselves.","They choose a pattern, a set of stones and a room size, spell a nameplate in English or Greek, or book a class."]
};
const work = [
 ["Shahrah N35","Supercar maker in Lahore · 3D concept","shahrah-n35","Visitors start the engine, open the doors and drive an invented supercar up the Karakoram Highway, from the tunnels at Attabad to the Chinese border and home at night. The engine sound and the exhaust flames follow the pedal.","#12291f","#e4efe6","shahrah","A dark green supercar driving between golden poplars towards the mountains at Passu"],
 ["Hotel Grigal","Hotel front desk in Malta · Dashboard concept","hotel-grigal-front-desk","A booking dashboard for a 28-room hotel, built around the key board behind the desk. Staff hand out keys, move bookings along a calendar and see every room on a floor plan, by day or on the night shift.","#5e1226","#f8e8d6","grigal","A hotel dashboard with a dark red board of room keys beside the list of guests arriving today"],
 ["Sular","Townhouse hotel in Malta · 3D concept","sular-valletta","The front of an old Valletta house swings open and visitors go through it floor by floor, from breakfast on the roof to the well under the courtyard, while the day turns to night. When they pick their dates, the rooms still free keep their lights on.","#1f4a3a","#e9f1f3","sular","A limestone house in Valletta with its front swung open, a different coloured room on every floor"],
 ["Għajn","Boat trips in Malta · 3D concept","ghajn-boat-days","A painted fishing boat carries visitors around Malta as they scroll, from dawn in Marsaxlokk to night in Valletta. They can pick its colour and name before it sets off.","#f3cd6b","#16324a","ghajn","A yellow, green and blue Maltese fishing boat in a harbour at dawn"],
 ["Iruvai","Private island in the Maldives · 3D concept","iruvai-island","Scrolling takes visitors from a seaplane at 600 metres down to the island, through a villa’s glass floor and along the reef. An altimeter shows the height or depth and opens the menu.","#0c3f66","#d3ecf8","iruvai","A seaplane above clouds and turquoise atolls"],
 ["Qatra","Perfume house in Qatar · 3D concept","qatra-perfume-vert","One glass bottle stands still while Qatar changes around it, from sunrise on the dunes to the first rain. Shoppers can put a name on it in English or Arabic.","#f1cbb8","#5c1f27","qatra","A glass perfume bottle on a desert dune at sunrise"],
 ["Petroua","Mosaic studio in Cyprus · 3D concept","petroua-mosaics","Thousands of small stones lift off as visitors scroll and settle into the next picture. The same stones then lay out a floor or a nameplate the visitor designs.","#c3e0ea","#153f57","petroua","A dolphin made of blue glass stones leaping out of a mosaic sea"]
];
const more = [
 ["Angeethi","angeethi-restaurant-ochre"],["Singhaar","singhaar-salon"],["NexaFlow","nexaflow-brown"],["Ledgerly","leg-flax"],["Hajjam","hajjam-barbers"],["Harkat","harkat-physio"],["Phulkari","phulkari-restaurant"],["Jharoka","jharoka-cafe"],["Corehaus","premium-corehaus-landing-page"],["Gin Palau","luxury-gin-palau-landing-page"],["Chicago’s Pizza Factory","chicago-s"],["Vitae Fisioteràpia","vitae-fisioterpia-website"],["Sira","premium-sira-bar-landing-page"],["Viñals Gourmet","vi-als-gourmet"],["Luxe Haven","salon-code-xg6g"],["Serene","serena-nine-sooty"],["Bloom & Bark","bloom-bark"]
];
function Projects(){
 return <section id="work" className="mx-auto max-w-7xl scroll-mt-24 px-4 py-12 sm:px-6 lg:px-10">
 <Label id="work" />
 <h2 className="my-7 text-4xl font-bold tracking-tight md:text-6xl">Design choices <i className="font-serif font-normal text-terracotta-deep">in practice.</i></h2>
 <div className="grid items-start gap-5 md:grid-cols-2">{work.map(([name,kind,slug,copy,bg,fg,img,alt],n)=>
 <article key={slug} className={"group flex flex-col overflow-hidden rounded-3xl"+(n>2?"":" md:col-span-2")} style={{background:bg,color:fg}}>
 <a className="block overflow-hidden" href={'https://'+slug+'.vercel.app/'} target="_blank" rel="noopener noreferrer" tabIndex={-1} aria-hidden="true"><img src={'/images/work-'+img+'.webp'} alt={alt} width={n>2?1080:1800} height={n>2?567:818} loading="lazy" decoding="async" className={(n>2?"":"md:aspect-[11/5] ")+"aspect-[40/21] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"}/></a>
 <div className="flex grow flex-col p-6 sm:p-9">
 <div className="text-sm">{kind}</div>
 <h3 className="mt-5 mb-4 font-serif text-4xl sm:text-5xl">{name}</h3>
 <p className={"mb-7 leading-relaxed "+(n>2?"max-w-lg":"max-w-2xl")}>{copy}</p><div className="mt-auto flex flex-wrap items-center justify-between gap-3 border-t border-current/25 pt-3 text-sm font-bold">
 <a className="inline-flex items-center gap-1 py-3 underline underline-offset-4" aria-label={'Visit '+name+' in a new tab'} href={'https://'+slug+'.vercel.app/'} target="_blank" rel="noopener noreferrer">Visit site <ArrowUpRight size={16}/></a>
 <details className="case"><summary className="cursor-pointer py-3" aria-label={name+' case study'}>Case study</summary>
 {cases[name].map((text,i)=><div key={i} className="mt-4"><h4 className="uppercase tracking-widest text-xs">{['Challenge','Design approach','User flow'][i]}</h4><p className="mt-2 text-base font-normal leading-relaxed">{text}</p></div>)}</details>
 </div></div></article>)}</div>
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
 <figure className="overflow-hidden rounded-3xl bg-[#dfc5a6] lg:col-span-2"><img src="/images/profile-cutout.png" alt="Aawaiz Ijaz" decoding="async" loading="lazy" className="aspect-[5/4] w-full object-cover object-top sm:aspect-[5/4] lg:aspect-[4/5]"/></figure>
 <div className="lg:col-span-3"><h2 className="text-4xl font-bold tracking-tight md:text-5xl">I’m <em className={accent}>Aawaiz Ijaz.</em></h2>
 <p className="my-6 text-lg leading-relaxed">I work with international clients from Lahore, Pakistan. I design for the person trying to compare prices, choose a service and book it on a phone. My work covers both the interface in Figma and the code behind it.</p>
 <h3 className="mb-4 text-xl font-bold">Experience</h3>
 {[
 ["Nov 2024 – Present","Freelance UI/UX Designer & Frontend Developer","I take projects from client briefs and Figma prototypes to responsive websites on Vercel. I also run NexaFlow, a web design service for small businesses."],
 ["2024 – 2025","Web Designer · Beaconhouse School System","I redesigned school web pages to simplify navigation and created digital assets for the website and marketing campaigns."]
 ].map(([date,role,copy])=><article key={role} className="border-t border-line py-5"><p className="text-sm font-semibold text-terracotta-deep">{date}</p><h4 className="my-2 text-lg font-bold">{role}</h4><p className="leading-relaxed text-ink-soft">{copy}</p></article>)}
 <p className="border-t border-line pt-4 text-sm"><strong>Training</strong> · MERN Stack Development · NexSkill / NAVTTC · Grade A · 2024</p><p className="mt-3 text-sm"><strong>Competition</strong> · UI/UX participant · SOFTEC 2026 · FAST-NUCES Lahore</p>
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
 return <div className="grain min-h-screen bg-cream font-sans text-ink antialiased"><ScrollProgress/><a className="skip" href="#content">Skip to content</a><style>{`
 .skip{position:fixed;top:-100px;left:1rem;z-index:9999;padding:12px 20px;background:#211e19;color:white}
 .skip:focus{top:10px}
 :focus-visible{outline:3px solid currentColor;outline-offset:4px}
 #top [class~="text-[#3C3C3C]"]{color:#aaa}
 #top [class~="bg-[#007ACC]"]{background-color:#00568e}
 #top [class~="text-[#6A9955]"]{color:#93bf7e}
 main .tabular-nums.text-terracotta{color:#924326}
 main .bg-parchment span.whitespace-nowrap{color:#574f45}
 .case[open]{width:100%}
 summary{min-height:44px;line-height:1.5}
 @media(prefers-reduced-motion:reduce){html{scroll-behavior:auto!important}*,*::before,*::after{animation-duration:.01ms!important;animation-iteration-count:1!important;transition-duration:.01ms!important;animation-delay:0s!important}}
 `}</style><Nav/><main id="content" tabIndex={-1}><Hero/>{sections.map(({id,Content})=><Content key={id}/>)}</main><Footer/><WhatsAppFloat/></div>
}
