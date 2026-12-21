import { ArrowUpRight } from "lucide-react";

const work = [
 ["Angeethi","Restaurant concept · 3D animation","angeethi-restaurant-ochre","A 3D karahi cooks as visitors scroll. I kept ordering separate from the animation so diners can build a basket and send it to the restaurant through WhatsApp.","#52241b","#ffce90","01"],
 ["Singhaar","Salon concept · Next.js","singhaar-salon","Bridal packages are hard to compare across separate pages. I placed them side by side and let visitors request a booking by wedding date or appointment time.","#ecd4cd","#64242b","02"],
 ["NexaFlow","Web design studio · Next.js","nexaflow-brown","Small business owners want to see the work before committing. I put a live preview beside the offer and linked each example to a working website.","#193f39","#ceeedc","03"],
 ["Ledgerly","Finance dashboard · TypeScript","leg-flax","I grouped the key financial figures above transaction details so users can scan their position before looking into individual payments.","#d7dfec","#1f3658","04"]
];
const more = [
 ["Hajjam","hajjam-barbers"],["Harkat","harkat-physio"],["Phulkari","phulkari-restaurant"],["Jharoka","jharoka-cafe"],["Corehaus","premium-corehaus-landing-page"],["Gin Palau","luxury-gin-palau-landing-page"],["Chicago’s Pizza Factory","chicago-s"],["Vitae Fisioteràpia","vitae-fisioterpia-website"],["Sira","premium-sira-bar-landing-page"],["Viñals Gourmet","vi-als-gourmet"],["Luxe Haven","salon-code-xg6g"],["Serene","serena-nine-sooty"],["Bloom & Bark","bloom-bark"]
];
export default function Projects(){
 return <section id="work" className="mx-auto max-w-7xl scroll-mt-16 px-4 py-12 sm:px-6 lg:px-10">
 <p className="text-xs font-bold uppercase tracking-widest text-terracotta-deep">01 / Selected work</p>
 <h2 className="my-7 text-4xl font-bold tracking-tight md:text-6xl">Four projects, <i className="font-serif font-normal text-terracotta-deep">four decisions.</i></h2>
 <div className="grid gap-5 md:grid-cols-2">{work.map(([name,kind,slug,copy,bg,fg,n])=>
 <a key={slug} href={'https://'+slug+'.vercel.app/'} target="_blank" rel="noreferrer" className="group flex flex-col rounded-3xl p-6 sm:p-9" style={{background:bg,color:fg}}>
 <div className="flex justify-between text-sm">{n} / {kind}<ArrowUpRight className="transition-transform group-hover:translate-x-1"/></div>
 <h3 className="mt-10 mb-4 font-serif text-4xl sm:text-5xl">{name}</h3>
 <p className="mb-7 max-w-lg leading-relaxed">{copy}</p><span className="mt-auto text-sm font-bold underline underline-offset-4">Visit site</span></a>)}</div>
 <details className="mt-6 border-y border-line py-5"><summary className="cursor-pointer font-semibold">Explore 13 more projects</summary>
 <div className="mt-5 grid gap-x-10 sm:grid-cols-2">{more.map(([name,slug])=><a key={slug} href={'https://'+slug+'.vercel.app/'} target="_blank" rel="noreferrer" className="flex justify-between border-t border-line py-4 hover:text-terracotta-deep">{name}<ArrowUpRight size={18}/></a>)}</div></details>
 <h2 className="mt-16 mb-7 text-4xl font-bold tracking-tight">Experience</h2>
 <div className="grid gap-8 md:grid-cols-2">{[["Nov 2024 – Present","Freelance · UI/UX & Frontend","I work directly with international clients, from Figma prototypes through responsive React and Next.js builds to deployment on Vercel."],["2024 – 2025","Beaconhouse School System","As a web designer in Lahore, I redesigned school pages for clearer navigation and created digital assets for web and marketing campaigns."]].map(([date,title,copy])=><article key={title} className="border-t border-line pt-5"><p className="text-sm text-terracotta-deep">{date}</p><h3 className="my-3 text-xl font-bold">{title}</h3><p className="leading-relaxed text-ink-soft">{copy}</p></article>)}</div>
 </section>
}
