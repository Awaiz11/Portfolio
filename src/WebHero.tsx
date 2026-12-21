import { ArrowDown, Asterisk } from "lucide-react";
import Reveal from "./components/Reveal";
import WhatsAppIcon from "./components/WhatsAppIcon";

const WHATSAPP_URL = "https://wa.me/923354679492";

const stats = [
  { value: "2+", label: "Years of experience" },
  { value: "17", label: "Selected projects" },
  { value: "2", label: "MERN training (yrs)" },
  { value: "2024", label: "Freelancing since" },
];

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-20 md:pt-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="grid items-center gap-10 md:gap-14 lg:grid-cols-12 lg:gap-10">
          {/* Copy */}
          <div className="lg:col-span-7">

            <Reveal delay={100}>
              <h1 className="mt-5 text-[clamp(2rem,7vw,4.9rem)] font-bold leading-[1.08] tracking-[-0.03em] text-ink md:mt-7 md:leading-[1.04]">
                Web Designer <em className="font-serif font-medium italic text-terracotta-deep">&amp; Frontend Developer</em></h1>
            </Reveal>

            <Reveal delay={200}>
              <p className="mt-5 max-w-xl text-sm leading-relaxed text-ink-soft sm:text-base md:mt-7 md:text-lg">
                I’m Aawaiz Ijaz, a UI/UX designer based in Lahore. I design booking flows, ordering experiences and dashboards in Figma, then build them with React and Next.js.</p>
              <p className="mt-4 font-semibold text-terracotta-deep">Open to remote work and relocation to the Gulf or Europe.</p>
            </Reveal>

            <Reveal delay={300}>
              <div className="mt-8 grid grid-cols-2 gap-3 sm:flex sm:flex-row sm:flex-wrap sm:items-center sm:gap-4 md:mt-10">
                <a
                  href="#work"
                  className="group inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-ink px-2 sm:px-6 py-3.5 text-sm font-semibold text-cream transition-all duration-300 hover:bg-terracotta sm:w-auto sm:justify-start"
                >
                  View work
                  <ArrowDown className="h-4 w-4 transition-transform duration-300 group-hover:translate-y-0.5" />
                </a>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex w-full items-center justify-center gap-2.5 rounded-full border border-ink/15 bg-cream px-2 sm:px-6 py-3.5 text-sm font-semibold text-ink transition-all duration-300 hover:border-wa hover:bg-wa/5 sm:w-auto sm:justify-start"
                >
                  <WhatsAppIcon className="h-4.5 w-4.5 text-wa-deep transition-transform duration-300 group-hover:scale-110" />
                  WhatsApp
                </a>
                <a className="rounded-full border border-ink px-1 sm:px-5 py-3 text-center text-sm font-bold hover:bg-white" href={resume} download="Muhammad-Aawaiz-Ijaz-CV.pdf">Download CV ↓</a>
                <a className="p-3 text-center text-sm font-bold underline underline-offset-4" href="https://www.linkedin.com/in/aawaiz-ijaz-dev/">LinkedIn ↗</a>
              </div>
            </Reveal>
          </div>

          {/* Visual */}
          <div className="hidden lg:block lg:col-span-5">
            <Reveal delay={250} y={36}>
              <div className="relative mx-auto max-w-sm sm:max-w-md lg:max-w-none">
                {/* ── VS Code Dark Window ── */}
                <div className="overflow-hidden rounded-2xl bg-[#1E1E1E] shadow-[0_32px_80px_-16px_rgba(0,0,0,0.55),0_8px_24px_-8px_rgba(0,0,0,0.35)]">

                  {/* ── Title bar ── */}
                  <div className="flex items-center gap-3 border-b border-white/[0.06] bg-[#252526] px-4 py-3">
                    {/* macOS traffic lights */}
                    <div className="flex items-center gap-1.5">
                      <span className="h-3 w-3 rounded-full bg-[#FF5F57] shadow-[0_0_0_0.5px_rgba(0,0,0,0.25)]" />
                      <span className="h-3 w-3 rounded-full bg-[#FEBC2E] shadow-[0_0_0_0.5px_rgba(0,0,0,0.25)]" />
                      <span className="h-3 w-3 rounded-full bg-[#28C840] shadow-[0_0_0_0.5px_rgba(0,0,0,0.25)]" />
                    </div>
                    {/* Centered filename tab */}
                    <div className="flex flex-1 justify-center">
                      <span className="rounded-t border-t-2 border-t-[#007ACC] bg-[#1E1E1E] px-4 py-1 text-[11px] font-medium text-[#CCCCCC]">
                        portfolio.tsx
                      </span>
                    </div>
                    {/* Right side — live dot */}
                    <div className="flex items-center gap-1.5 text-[10px] text-[#6A9955]">
                      <span className="relative flex h-1.5 w-1.5">
                        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#28C840] opacity-60" />
                        <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#28C840]" />
                      </span>
                    </div>
                  </div>

                  {/* ── Code body ── */}
                  <div className="flex select-none px-0 py-5 font-mono text-[13px] leading-[1.85] md:text-[13.5px]">

                    {/* Line numbers */}
                    <div className="w-10 shrink-0 border-r border-white/[0.06] pr-3 text-right text-[#3C3C3C] text-[11px] leading-[1.85] md:text-[12px]">
                      {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map(n => (
                        <div key={n}>{n}</div>
                      ))}
                    </div>

                    {/* Actual code */}
                    <div className="pl-5 pr-5">
                      {/* 1: const Aawaiz = { */}
                      <div>
                        <span className="text-[#C586C0]">const </span>
                        <span className="text-[#DCDCAA]">Aawaiz</span>
                        <span className="text-[#D4D4D4]"> = {"{"}</span>
                      </div>
                      {/* 2: name */}
                      <div className="pl-5">
                        <span className="text-[#9CDCFE]">name</span>
                        <span className="text-[#D4D4D4]">: </span>
                        <span className="text-[#CE9178]">&apos;Aawaiz Ijaz&apos;</span>
                        <span className="text-[#D4D4D4]">,</span>
                      </div>
                      {/* 3: role */}
                      <div className="pl-5">
                        <span className="text-[#9CDCFE]">role</span>
                        <span className="text-[#D4D4D4]">: </span>
                        <span className="text-[#CE9178]">&apos;UI/UX + Frontend&apos;</span>
                        <span className="text-[#D4D4D4]">,</span>
                      </div>
                      {/* 4: stack: [ */}
                      <div className="pl-5">
                        <span className="text-[#9CDCFE]">stack</span>
                        <span className="text-[#D4D4D4]">: [</span>
                      </div>
                      {/* 5 */}
                      <div className="pl-10">
                        <span className="text-[#4EC9B0]">&apos;React&apos;</span>
                        <span className="text-[#D4D4D4]">, </span>
                        <span className="text-[#4EC9B0]">&apos;TypeScript&apos;</span>
                        <span className="text-[#D4D4D4]">,</span>
                      </div>
                      {/* 6 */}
                      <div className="pl-10">
                        <span className="text-[#4EC9B0]">&apos;Tailwind&apos;</span>
                        <span className="text-[#D4D4D4]">, </span>
                        <span className="text-[#4EC9B0]">&apos;Figma&apos;</span>
                        <span className="text-[#D4D4D4]">,</span>
                      </div>
                      {/* 7 */}
                      <div className="pl-5">
                        <span className="text-[#D4D4D4]">],</span>
                      </div>
                      {/* 8: available */}
                      <div className="pl-5">
                        <span className="text-[#9CDCFE]">available</span>
                        <span className="text-[#D4D4D4]">: </span>
                        <span className="text-[#569CD6]">true</span>
                        <span className="text-[#D4D4D4]">,</span>
                      </div>
                      {/* 9: }; */}
                      <div>
                        <span className="text-[#D4D4D4]">{"}"}</span>
                        <span className="text-[#D4D4D4]">;</span>
                      </div>
                      {/* 10: export default */}
                      <div>
                        <span className="text-[#C586C0]">export default </span>
                        <span className="text-[#DCDCAA]">Aawaiz</span>
                        <span className="text-[#D4D4D4]">;</span>
                      </div>
                      {/* 11: comment + cursor */}
                      <div className="flex items-center gap-0.5 italic text-[#6A9955]">
                        <span>// open to work</span>
                        <span className="ml-0.5 inline-block h-[1.1em] w-[2px] bg-[#AEAFAD] animate-pulse" />
                      </div>
                    </div>
                  </div>

                  {/* ── Status bar ── */}
                  <div className="flex items-center border-t border-white/[0.06] bg-[#007ACC] px-4 py-1">
                    <span className="text-[10px] font-medium text-white/90">TypeScript · React</span>
                  </div>
                </div>

                {/* Rotating badge */}
                <div className="absolute -left-6 -top-6 flex h-28 w-28 items-center justify-center rounded-full border border-line bg-cream/80 backdrop-blur-sm md:-left-10 md:h-32 md:w-32">
                  <svg
                    viewBox="0 0 100 100"
                    className="absolute inset-0 h-full w-full animate-spin-slower"
                    style={{ overflow: "visible" }}
                    aria-hidden="true"
                  >
                    <defs>
                      <path
                        id="badge-circle"
                        d="M50,50 m-40,0 a40,40 0 1,1 80,0 a40,40 0 1,1 -80,0"
                      />
                    </defs>
                    <text
                      className="fill-ink-soft font-medium uppercase"
                      style={{ fontSize: "9px", letterSpacing: "0.18em", fontFamily: "inherit" }}
                    >
                      <textPath
                        href="#badge-circle"
                        textLength="251"
                        lengthAdjust="spacingAndGlyphs"
                      >
                        {"\u2022 AVAILABLE FOR WORK \u2022 LET\u2019S CONNECT "}
                      </textPath>
                    </text>
                  </svg>
                  <span className="flex h-12 w-12 items-center justify-center rounded-full bg-terracotta text-cream md:h-14 md:w-14">
                    <Asterisk className="h-5 w-5" />
                  </span>
                </div>

              </div>
            </Reveal>
          </div>
        </div>

        {/* Stats */}
        <Reveal delay={150}>
          <dl className="mt-8 grid grid-cols-2 border-t border-line sm:grid-cols-2 md:mt-16 md:grid-cols-4">
            {stats.map((stat, i) => (
              <div
                key={stat.label}
                className={`flex flex-col py-6 md:py-10 ${
                  i > 0 ? "border-line md:border-l md:pl-10" : ""
                } ${i === 2 ? "sm:border-l-0 sm:pl-0 md:border-l md:pl-10" : ""} ${
                  i > 1 ? "md:border-t-0" : ""
                } ${i >= 2 ? "border-t border-line md:border-t-0" : ""}`}
              >
                <dt className="order-2 mt-2 text-sm text-ink-soft">{stat.label}</dt>
                <dd className="order-1 text-3xl font-bold tracking-tight text-ink tabular-nums md:text-4xl">
                  {stat.value}
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}

export const resume="data:application/pdf;base64,JVBERi0xLjQKMSAwIG9iago8PCAvVHlwZSAvQ2F0YWxvZyAvUGFnZXMgMiAwIFIgPj4KZW5kb2JqCjIgMCBvYmoKPDwgL1R5cGUgL1BhZ2VzIC9LaWRzIFszIDAgUl0gL0NvdW50IDEgPj4KZW5kb2JqCjMgMCBvYmoKPDwgL1R5cGUgL1BhZ2UgL1BhcmVudCAyIDAgUiAvTWVkaWFCb3ggWzAgMCA1OTUgODQyXSAvUmVzb3VyY2VzIDw8IC9Gb250IDw8IC9GMCA0IDAgUiAvRjEgNSAwIFIgPj4gPj4gL0NvbnRlbnRzIDYgMCBSIC9Bbm5vdHMgWzcgMCBSIDggMCBSIDkgMCBSIDEwIDAgUl0gPj4KZW5kb2JqCjQgMCBvYmoKPDwgL1R5cGUgL0ZvbnQgL1N1YnR5cGUgL1R5cGUxIC9CYXNlRm9udCAvSGVsdmV0aWNhID4+CmVuZG9iago1IDAgb2JqCjw8IC9UeXBlIC9Gb250IC9TdWJ0eXBlIC9UeXBlMSAvQmFzZUZvbnQgL0hlbHZldGljYS1Cb2xkID4+CmVuZG9iago2IDAgb2JqCjw8IC9MZW5ndGggNDM5NSA+PgpzdHJlYW0KMC4wOSAwLjE2IDAuMjQgcmcgQlQgL0YxIDI1IFRmIDQzIDc5NSBUZCAoTXVoYW1tYWQgQWF3YWl6IElqYXopIFRqIEVUCjAuMCAwLjM3IDAuMzggcmcgQlQgL0YxIDE1IFRmIDQzIDc3MSBUZCAoV2ViIERlc2lnbmVyKSBUaiBFVAowLjA5IDAuMTYgMC4yNCByZyBCVCAvRjAgMTAgVGYgNDMgNzUwIFRkIChMYWhvcmUsIFBha2lzdGFuICAgfCAgIE9wZW4gdG8gcmVsb2NhdGlvbiAgIHwgICArOTIgMzM1IDQ2Nzk0OTIgICB8ICAgYXdhaXp0YWJhc3NhbTNAZ21haWwuY29tKSBUaiBFVAowLjAgMC4zNyAwLjM4IHJnIEJUIC9GMSAxMCBUZiA0MyA3MzMgVGQgKHBvcnRmb2xpbzEtaGF6ZWwtc2V2ZW4udmVyY2VsLmFwcCkgVGogRVQKMC4wIDAuMzcgMC4zOCByZyBCVCAvRjEgMTAgVGYgMjMyIDczMyBUZCAoZ2l0aHViLmNvbS9Bd2FpejExKSBUaiBFVAowLjAgMC4zNyAwLjM4IHJnIEJUIC9GMSAxMCBUZiAzNjUgNzMzIFRkIChuZXhhZmxvdy1icm93bi52ZXJjZWwuYXBwKSBUaiBFVAowLjA5IDAuMTYgMC4yNCByZyBCVCAvRjAgMTEgVGYgNDMgNzA5IFRkIChXZWIgZGVzaWduZXIgd2l0aCAyKyB5ZWFycyBvZiBmcmVlbGFuY2UgZXhwZXJpZW5jZSBjcmVhdGluZyByZXNwb25zaXZlIHdlYnNpdGVzIGZvciBpbnRlcm5hdGlvbmFsKSBUaiBFVAowLjA5IDAuMTYgMC4yNCByZyBCVCAvRjAgMTEgVGYgNDMgNjkyIFRkIChjbGllbnRzLiBJIHR1cm4gRmlnbWEgcHJvdG90eXBlcyBpbnRvIFJlYWN0IGFuZCBOZXh0LmpzIHNpdGVzLCBmcm9tIGxhbmRpbmcgcGFnZXMgdG8gYm9va2luZyBhbmQpIFRqIEVUCjAuMDkgMC4xNiAwLjI0IHJnIEJUIC9GMCAxMSBUZiA0MyA2NzUgVGQgKG9yZGVyaW5nIGZsb3dzLikgVGogRVQKMC4wIDAuMzcgMC4zOCByZyBCVCAvRjEgMTAgVGYgNDMgNjQ0IFRkIChURUNITklDQUwgU0tJTExTKSBUaiBFVAowLjcxIDAuODEgMC44MyBSRyAwLjYgdyAxNTEuMDk2ODc1IDY0NyBtIDU1MCA2NDcgbCBTCjAuMDkgMC4xNiAwLjI0IHJnIEJUIC9GMCAxMC41IFRmIDQzIDYyMSBUZCAoV2ViIGRlc2lnbiAgIHwgICBSZXNwb25zaXZlIGxheW91dHMsIG5hdmlnYXRpb24sIGxhbmRpbmcgcGFnZXMsIGJvb2tpbmcgZmxvd3MsIGFjY2Vzc2liaWxpdHkpIFRqIEVUCjAuMDkgMC4xNiAwLjI0IHJnIEJUIC9GMCAxMC41IFRmIDQzIDYwNCBUZCAoRGVzaWduICAgfCAgIEZpZ21hLCBBdXRvIExheW91dCwgY29tcG9uZW50cywgd2lyZWZyYW1pbmcsIHByb3RvdHlwaW5nLCBQaG90b3Nob3AsIElsbHVzdHJhdG9yKSBUaiBFVAowLjA5IDAuMTYgMC4yNCByZyBCVCAvRjAgMTAuNSBUZiA0MyA1ODcgVGQgKEZyb250ZW5kICAgfCAgIFJlYWN0LCBOZXh0LmpzLCBUeXBlU2NyaXB0LCBKYXZhU2NyaXB0LCBIVE1MLCBDU1MsIFRhaWx3aW5kIENTUywgRnJhbWVyIE1vdGlvbiwgVml0ZSkgVGogRVQKMC4wIDAuMzcgMC4zOCByZyBCVCAvRjEgMTAgVGYgNDMgNTU2IFRkIChFWFBFUklFTkNFKSBUaiBFVAowLjcxIDAuODEgMC44MyBSRyAwLjYgdyAxMTkuNiA1NTkgbSA1NTAgNTU5IGwgUwowLjA5IDAuMTYgMC4yNCByZyBCVCAvRjEgMTEgVGYgNDMgNTMzIFRkIChGcmVlbGFuY2UgV2ViIERlc2lnbmVyICYgRnJvbnRlbmQgRGV2ZWxvcGVyKSBUaiBFVAowLjA5IDAuMTYgMC4yNCByZyBCVCAvRjEgMTAgVGYgNDU1IDUzMyBUZCAoTm92IDIwMjQgLSBQcmVzZW50KSBUaiBFVAowLjAgMC4zNyAwLjM4IHJnIEJUIC9GMSAxMSBUZiA0MyA1MTYgVGQgKC0pIFRqIEVUCjAuMDkgMC4xNiAwLjI0IHJnIEJUIC9GMCAxMSBUZiA1NSA1MTYgVGQgKEdhdGhlciByZXF1aXJlbWVudHMgZGlyZWN0bHkgZnJvbSBjbGllbnRzIGFuZCBjcmVhdGUgRmlnbWEgd2lyZWZyYW1lcyBhbmQgcHJvdG90eXBlcyBmb3Igd2Vic2l0ZXMpIFRqIEVUCjAuMDkgMC4xNiAwLjI0IHJnIEJUIC9GMCAxMSBUZiA1NSA0OTkgVGQgKGFuZCBTYWFTIGFwcGxpY2F0aW9ucy4pIFRqIEVUCjAuMCAwLjM3IDAuMzggcmcgQlQgL0YxIDExIFRmIDQzIDQ4MiBUZCAoLSkgVGogRVQKMC4wOSAwLjE2IDAuMjQgcmcgQlQgL0YwIDExIFRmIDU1IDQ4MiBUZCAoQnVpbGQgcmVzcG9uc2l2ZSBwYWdlcyBmcm9tIGNsaWVudCBtb2NrdXBzIHVzaW5nIE5leHQuanMgYW5kIFRhaWx3aW5kIENTUywgdGhlbiBkZXBsb3kgdGhlbSBvbikgVGogRVQKMC4wOSAwLjE2IDAuMjQgcmcgQlQgL0YwIDExIFRmIDU1IDQ2NSBUZCAoVmVyY2VsLikgVGogRVQKMC4wOSAwLjE2IDAuMjQgcmcgQlQgL0YxIDExIFRmIDQzIDQ0MyBUZCAoV2ViIERlc2lnbmVyICB8ICBCZWFjb25ob3VzZSBTY2hvb2wgU3lzdGVtLCBMYWhvcmUpIFRqIEVUCjAuMDkgMC4xNiAwLjI0IHJnIEJUIC9GMSAxMCBUZiA0NTUgNDQzIFRkICgyMDI0IC0gMjAyNSkgVGogRVQKMC4wIDAuMzcgMC4zOCByZyBCVCAvRjEgMTEgVGYgNDMgNDI2IFRkICgtKSBUaiBFVAowLjA5IDAuMTYgMC4yNCByZyBCVCAvRjAgMTEgVGYgNTUgNDI2IFRkIChSZWRlc2lnbmVkIHNjaG9vbCB3ZWIgcGFnZXMgdG8gbWFrZSBuYXZpZ2F0aW9uIGNsZWFyZXIgYW5kIGltcHJvdmUgYWNjZXNzaWJpbGl0eS4pIFRqIEVUCjAuMCAwLjM3IDAuMzggcmcgQlQgL0YxIDExIFRmIDQzIDQwOSBUZCAoLSkgVGogRVQKMC4wOSAwLjE2IDAuMjQgcmcgQlQgL0YwIDExIFRmIDU1IDQwOSBUZCAoQ3JlYXRlZCBncmFwaGljcyBmb3IgdGhlIHdlYnNpdGUgYW5kIG1hcmtldGluZyBjYW1wYWlnbnMgdXNpbmcgY29uc2lzdGVudCBzY2hvb2wgYnJhbmRpbmcuKSBUaiBFVAowLjAgMC4zNyAwLjM4IHJnIEJUIC9GMSAxMCBUZiA0MyAzNzggVGQgKFNFTEVDVEVEIFBST0pFQ1RTKSBUaiBFVAowLjcxIDAuODEgMC44MyBSRyAwLjYgdyAxNjUuMiAzODEgbSA1NTAgMzgxIGwgUwowLjAgMC4zNyAwLjM4IHJnIEJUIC9GMSAxMSBUZiA0MyAzNTUgVGQgKE5leGFGbG93KSBUaiBFVAowLjA5IDAuMTYgMC4yNCByZyBCVCAvRjAgMTEgVGYgNDMgMzM4IFRkIChEZXNpZ25lZCBhbmQgYnVpbHQgYSBzdHVkaW8gd2Vic2l0ZSB3aXRoIGxpZ2h0IGFuZCBkYXJrIHRoZW1lcyBpbiBOZXh0LmpzIGFuZCBUYWlsd2luZCBDU1MuKSBUaiBFVAowLjA5IDAuMTYgMC4yNCByZyBCVCAvRjEgMTEgVGYgNDMgMzE3IFRkIChBbmdlZXRoaSB8IFJlc3RhdXJhbnQgY29uY2VwdCkgVGogRVQKMC4wOSAwLjE2IDAuMjQgcmcgQlQgL0YwIDExIFRmIDQzIDMwMCBUZCAoRGVzaWduZWQgYSAzRCBjb29raW5nIHNlcXVlbmNlIHRoYXQgdW5mb2xkcyBhcyB2aXNpdG9ycyBzY3JvbGwsIHdpdGggb3B0aW9ucyB0byBib29rIGEgdGFibGUgb3Igc2VuZCBhKSBUaiBFVAowLjA5IDAuMTYgMC4yNCByZyBCVCAvRjAgMTEgVGYgNDMgMjgzIFRkIChiYXNrZXQgb2YgaXRlbXMgdmlhIFdoYXRzQXBwLikgVGogRVQKMC4wOSAwLjE2IDAuMjQgcmcgQlQgL0YxIDExIFRmIDQzIDI2MiBUZCAoU2luZ2hhYXIgfCBTYWxvbiBjb25jZXB0KSBUaiBFVAowLjA5IDAuMTYgMC4yNCByZyBCVCAvRjAgMTEgVGYgNDMgMjQ1IFRkIChEZXNpZ25lZCBhIE5leHQuanMgc2l0ZSB3aGVyZSB2aXNpdG9ycyBjYW4gY29tcGFyZSBicmlkYWwgcGFja2FnZXMgYW5kIHJlcXVlc3QgYXBwb2ludG1lbnRzIHRocm91Z2gpIFRqIEVUCjAuMDkgMC4xNiAwLjI0IHJnIEJUIC9GMCAxMSBUZiA0MyAyMjggVGQgKFdoYXRzQXBwLikgVGogRVQKMC4wOSAwLjE2IDAuMjQgcmcgQlQgL0YxIDExIFRmIDQzIDIwNyBUZCAoTGUgUm9jaGVyKSBUaiBFVAowLjA5IDAuMTYgMC4yNCByZyBCVCAvRjAgMTEgVGYgNDMgMTkwIFRkIChCdWlsdCBhIFJlYWN0IHdlYnNpdGUgZm9yIGEgQmFyY2Vsb25hIGNvY2t0YWlsIGJhciwgZmVhdHVyaW5nIGEgZHJpbmtzIG1lbnUgYW5kIEZyYW1lciBNb3Rpb24pIFRqIEVUCjAuMDkgMC4xNiAwLjI0IHJnIEJUIC9GMCAxMSBUZiA0MyAxNzMgVGQgKGFuaW1hdGlvbnMuKSBUaiBFVAowLjAgMC4zNyAwLjM4IHJnIEJUIC9GMSAxMCBUZiA0MyAxMzggVGQgKEVEVUNBVElPTiBBTkQgVFJBSU5JTkcpIFRqIEVUCjAuNzEgMC44MSAwLjgzIFJHIDAuNiB3IDE4OS44ODI4MTI1IDE0MSBtIDU1MCAxNDEgbCBTCjAuMDkgMC4xNiAwLjI0IHJnIEJUIC9GMSAxMC41IFRmIDQzIDExNSBUZCAoTUVSTiBTdGFjayBEZXZlbG9wbWVudCwgR3JhZGUgQSAgfCAgTmV4U2tpbGwsIGFmZmlsaWF0ZWQgd2l0aCBOQVZUVEMgIHwgIDIwMjQpIFRqIEVUCjAuMDkgMC4xNiAwLjI0IHJnIEJUIC9GMCAxMC41IFRmIDQzIDk4IFRkIChJbnRlcm1lZGlhdGUgaW4gQ29tcHV0ZXIgU2NpZW5jZSBcKElDU1wpICB8ICBTdXBlcmlvciBDb2xsZWdlICB8ICAyMDIxKSBUaiBFVAowLjA5IDAuMTYgMC4yNCByZyBCVCAvRjAgMTAuNSBUZiA0MyA4MSBUZCAoVUkvVVggQ29tcGV0aXRpb24gUGFydGljaXBhbnQgIHwgIFNPRlRFQyAyMDI2LCBGQVNULU5VQ0VTIExhaG9yZSkgVGogRVQKZW5kc3RyZWFtCmVuZG9iago3IDAgb2JqCjw8IC9UeXBlIC9Bbm5vdCAvU3VidHlwZSAvTGluayAvUmVjdCBbNDMgNzMwIDIwMS44IDc0M10gL0EgPDwgL1MgL1VSSSAvVVJJIChodHRwczovL3BvcnRmb2xpbzEtaGF6ZWwtc2V2ZW4udmVyY2VsLmFwcCkgPj4gPj4KZW5kb2JqCjggMCBvYmoKPDwgL1R5cGUgL0Fubm90IC9TdWJ0eXBlIC9MaW5rIC9SZWN0IFsyMzIgNzMwIDMyOC4zIDc0M10gL0EgPDwgL1MgL1VSSSAvVVJJIChodHRwczovL2dpdGh1Yi5jb20vQXdhaXoxMSkgPj4gPj4KZW5kb2JqCjkgMCBvYmoKPDwgL1R5cGUgL0Fubm90IC9TdWJ0eXBlIC9MaW5rIC9SZWN0IFszNjUgNzMwIDQ5My43IDc0M10gL0EgPDwgL1MgL1VSSSAvVVJJIChodHRwczovL25leGFmbG93LWJyb3duLnZlcmNlbC5hcHApID4+ID4+CmVuZG9iagoxMCAwIG9iago8PCAvVHlwZSAvQW5ub3QgL1N1YnR5cGUgL0xpbmsgL1JlY3QgWzQzIDM1MiA5NC4zIDM2Nl0gL0EgPDwgL1MgL1VSSSAvVVJJIChodHRwczovL25leGFmbG93LWJyb3duLnZlcmNlbC5hcHApID4+ID4+CmVuZG9iagp4cmVmCjAgMTEKMDAwMDAwMDAwMCA2NTUzNSBmIAowMDAwMDAwMDA5IDAwMDAwIG4gCjAwMDAwMDAwNTggMDAwMDAgbiAKMDAwMDAwMDExNSAwMDAwMCBuIAowMDAwMDAwMjg2IDAwMDAwIG4gCjAwMDAwMDAzNTYgMDAwMDAgbiAKMDAwMDAwMDQzMSAwMDAwMCBuIAowMDAwMDA0ODc3IDAwMDAwIG4gCjAwMDAwMDUwMTcgMDAwMDAgbiAKMDAwMDAwNTE0MyAwMDAwMCBuIAowMDAwMDA1Mjc2IDAwMDAwIG4gCnRyYWlsZXIKPDwgL1NpemUgMTEgL1Jvb3QgMSAwIFIgPj4Kc3RhcnR4cmVmCjU0MDgKJSVFT0YK"
