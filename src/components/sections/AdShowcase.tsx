import Image from "next/image";
import type { ReactNode } from "react";
import { Reveal } from "@/components/ui/Reveal";
import { GoogleG } from "@/components/ui/GoogleG";

/**
 * Sample previews of the campaign formats we run for real estate (built in code, not screenshots):
 * a Google Search ad, a Meta lead ad in a phone feed, and a WhatsApp follow-up.
 */

const SUMEET = { name: "Sumeet Urban Nest", site: "sumeeturbannest.com" };
const SUBHAM = { name: "Subham Group", site: "subhamgroup.com", project: "Subham Kishori Heights" };

function MetaLogo({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 32" className={className} aria-hidden>
      <defs>
        <linearGradient id="meta-g" x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#0064e1" />
          <stop offset="1" stopColor="#0082fb" />
        </linearGradient>
      </defs>
      <path
        fill="none"
        stroke="url(#meta-g)"
        strokeWidth="4.5"
        strokeLinecap="round"
        d="M6 22c0-8 4-15 9-15 6 0 10 11 13 15 2.5 3.4 4.5 5 7 5 3.5 0 6-3 6-9 0-7-3.5-11-7.5-11-5 0-9 8-12 13-3 5-5.5 7-9 7C8.5 27 6 25.5 6 22z"
      />
    </svg>
  );
}

function Panel({ children, tint }: { children: ReactNode; tint: string }) {
  return (
    <div className="relative grid h-[22rem] place-items-center overflow-hidden rounded-[1.5rem] border border-line p-6" style={{ background: tint }}>
      {children}
    </div>
  );
}

function GoogleAdPreview() {
  return (
    <Panel tint="radial-gradient(120% 90% at 20% 10%, #e8f0fe, transparent 60%), radial-gradient(90% 80% at 90% 100%, #fef3e2, transparent 60%), #f8f9fb">
      <div className="w-full max-w-[22rem] rounded-2xl bg-white p-4 text-left shadow-[0_24px_50px_-28px_rgba(30,40,80,0.45)] ring-1 ring-black/5">
        <div className="flex items-center gap-2.5 rounded-full border border-black/10 px-3.5 py-2 text-[13px] text-[#202124]">
          <GoogleG className="size-4" />
          <span className="truncate">2 bhk flats in khamardih raipur</span>
          <svg viewBox="0 0 24 24" className="ml-auto size-4 text-[#4285f4]" aria-hidden>
            <circle cx="10.5" cy="10.5" r="6" fill="none" stroke="currentColor" strokeWidth="2.2" />
            <path d="m15 15 5 5" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
          </svg>
        </div>
        <div className="mt-4">
          <p className="text-[12px] font-semibold text-[#202124]">Sponsored</p>
          <div className="mt-2 flex items-center gap-2">
            <span className="grid size-7 place-items-center rounded-full bg-[#221c1a] p-1.5">
              <Image src="/clients/sumeet-mark.png" alt="" width={128} height={128} className="size-full object-contain" />
            </span>
            <div className="leading-tight">
              <p className="text-[12px] text-[#202124]">{SUMEET.name}</p>
              <p className="text-[11px] text-[#4d5156]">{SUMEET.site} › khamardih</p>
            </div>
          </div>
          <p className="mt-2 text-[16px] leading-snug text-[#1a0dab]">2 &amp; 3 BHK Homes in Khamardih, Raipur | Book a Site Visit</p>
          <p className="mt-1 text-[12.5px] leading-relaxed text-[#4d5156]">
            Thoughtfully planned 2 &amp; 3 BHK homes by Sumeet Infracon. Get floor plans, prices and a free site visit. Enquire today.
          </p>
          <div className="mt-2.5 flex flex-wrap gap-x-4 gap-y-1 text-[12.5px] text-[#1a0dab]">
            <span>Floor plans</span>
            <span>Price list</span>
            <span>Amenities</span>
          </div>
        </div>
      </div>
    </Panel>
  );
}

function MetaAdPreview() {
  return (
    <Panel tint="radial-gradient(120% 90% at 80% 0%, #e7f0ff, transparent 60%), radial-gradient(90% 80% at 0% 100%, #fde7ef, transparent 60%), #f7f6fb">
      <div className="relative w-[13.5rem] rounded-[2rem] border-[6px] border-[#1c1c1e] bg-white shadow-[0_30px_60px_-30px_rgba(30,20,60,0.6)]">
        <div className="mx-auto mt-1.5 h-1.5 w-12 rounded-full bg-[#1c1c1e]" />
        <div className="flex items-center gap-2 px-3 pt-2.5 pb-2">
          <span className="grid size-7 place-items-center rounded-full bg-white p-1 ring-1 ring-black/10">
            <Image src="/clients/subham-mark.png" alt="" width={128} height={128} className="size-full object-contain" />
          </span>
          <div className="leading-tight">
            <p className="text-[11px] font-semibold text-[#050505]">{SUBHAM.name}</p>
            <p className="text-[9.5px] text-[#65676b]">Sponsored · 🌐</p>
          </div>
          <span className="ml-auto text-[#65676b]">···</span>
        </div>
        <p className="px-3 pb-2 text-[10.5px] leading-snug text-[#050505]">Homes in Guwahati, delivered on time. Discover {SUBHAM.project} and book your visit.</p>
        <div className="relative aspect-square overflow-hidden">
          <Image src="/hero/real-estate-marketing.webp" alt="" fill sizes="220px" className="object-cover" />
          <div className="absolute inset-x-0 top-0 h-14 bg-gradient-to-b from-black/55 to-transparent" />
          <Image src="/clients/subham.png" alt="Subham Group" width={208} height={62} className="absolute top-2 left-2 h-5 w-auto" />
          <span className="absolute right-2 bottom-2 rounded-full bg-white/90 px-2 py-0.5 text-[9px] font-semibold text-[#f47b20]">Now booking</span>
        </div>
        <div className="flex items-center justify-between gap-2 bg-[#f0f2f5] px-3 py-2">
          <div className="min-w-0 leading-tight">
            <p className="truncate text-[9px] uppercase text-[#65676b]">{SUBHAM.site}</p>
            <p className="truncate text-[11px] font-semibold text-[#050505]">{SUBHAM.project}</p>
          </div>
          <span className="shrink-0 rounded-md bg-[#0866ff] px-2.5 py-1.5 text-[10px] font-semibold text-white">Get quote</span>
        </div>
        <div className="h-4" />
      </div>
    </Panel>
  );
}

/** The AI assistant we built for Aranya (Guwahati): answers buyer questions and books visits. */
function ChatbotPreview() {
  return (
    <Panel tint="radial-gradient(120% 90% at 10% 0%, #efe6cf, transparent 55%), radial-gradient(90% 80% at 100% 100%, #e3efe6, transparent 60%), #f7f5ef">
      <div className="w-full max-w-[19rem] overflow-hidden rounded-2xl bg-white shadow-[0_24px_50px_-28px_rgba(40,40,20,0.5)] ring-1 ring-black/5">
        <div className="flex items-center gap-2.5 bg-[#1f2b22] px-3.5 py-2.5 text-white">
          <span className="grid size-8 shrink-0 place-items-center rounded-full bg-white/10 p-1.5">
            <Image src="/clients/aranya-mark.png" alt="" width={128} height={128} className="size-full object-contain" />
          </span>
          <div className="min-w-0 leading-tight">
            <p className="truncate text-[12px] font-semibold">Aranya AI assistant</p>
            <p className="flex items-center gap-1 text-[10px] text-white/75">
              <span className="size-1.5 rounded-full bg-[#4ade80]" /> Online · replies instantly
            </p>
          </div>
          <Image src="/clients/aranya.png" alt="Aranya by Rang Homes" width={480} height={252} className="ml-auto h-7 w-auto" />
        </div>
        <div className="flex flex-col gap-2 bg-[#faf8f3] p-3 text-[11.5px] leading-snug text-[#1f2b22]">
          <p className="ml-auto max-w-[80%] rounded-xl rounded-tr-sm bg-[#1f2b22] px-2.5 py-1.5 text-white">Where is Aranya, and what sizes do you have?</p>
          <p className="max-w-[88%] rounded-xl rounded-tl-sm bg-white px-2.5 py-1.5 shadow-sm ring-1 ring-black/5">
            Aranya is in Rang Homes Aerocity, Dharapur, Guwahati, 10 minutes from the airport. Homes range from 2 BHK to 4 BHK + terrace, 825 to 3,044 sq ft.
          </p>
          <p className="max-w-[88%] rounded-xl rounded-tl-sm bg-white px-2.5 py-1.5 shadow-sm ring-1 ring-black/5">Shall I book you a site visit? 🌿</p>
          <div className="flex flex-wrap gap-1.5">
            <span className="rounded-full border border-[#b08d3c]/40 bg-white px-2.5 py-1 text-[10.5px] text-[#8a6a22]">📅 Book a visit</span>
            <span className="rounded-full border border-[#b08d3c]/40 bg-white px-2.5 py-1 text-[10.5px] text-[#8a6a22]">📄 Brochure</span>
            <span className="rounded-full border border-[#b08d3c]/40 bg-white px-2.5 py-1 text-[10.5px] text-[#8a6a22]">💬 WhatsApp</span>
          </div>
        </div>
        <div className="flex items-center gap-2 border-t border-black/5 px-3 py-2">
          <span className="flex-1 truncate text-[11px] text-[#8b8b80]">Ask about prices, amenities…</span>
          <span className="grid size-6 place-items-center rounded-full bg-[#b08d3c] text-[10px] text-white">➤</span>
        </div>
      </div>
    </Panel>
  );
}

const CAMPAIGNS = [
  {
    key: "google",
    preview: <GoogleAdPreview />,
    logo: <GoogleG className="size-5" />,
    platform: "Google Ads",
    title: "Be Found When It Matters Most.",
    text: "Reach the right audience at the right moment with strategically targeted Google campaigns that drive relevant traffic, quality enquiries and conversions.",
    tags: ["Search Ads", "Performance Max", "YouTube Ads"],
  },
  {
    key: "meta",
    preview: <MetaAdPreview />,
    logo: <MetaLogo className="h-4 w-6" />,
    platform: "Meta Ads",
    title: "Turn Attention Into Action.",
    text: "Create compelling campaigns across Facebook and Instagram that capture attention, connect with potential customers and generate valuable leads.",
    tags: ["Lead forms", "Reels", "Retargeting"],
  },
  {
    key: "chatbot",
    preview: <ChatbotPreview />,
    logo: <Image src="/clients/aranya-mark.png" alt="" width={128} height={128} className="size-5 rounded bg-[#1f2b22] p-0.5" />,
    platform: "AI chatbot · Aranya",
    title: "An AI assistant that books site visits",
    text: "Built for Aranya by Rang Homes, Guwahati: it answers buyer questions on location, sizes and amenities day and night, then books visits and hands warm leads to WhatsApp and the CRM.",
    tags: ["AI chatbot", "WhatsApp", "CRM sync"],
  },
];

export function AdShowcase() {
  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-pink-2">Campaigns &amp; digital solutions</p>
          <h3 className="mt-2 font-display text-[1.6rem] font-medium tracking-[-0.02em] text-ink lg:text-[1.9rem]">Digital Experiences That Deliver.</h3>
        </div>
        <p className="text-xs text-ink-3">Ad previews are samples · the Aranya chatbot is live</p>
      </div>
      <ul className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {CAMPAIGNS.map((c, i) => (
          <Reveal as="li" key={c.key} delay={i * 0.08} className="group">
            <div className="transition-transform duration-500 ease-out-expo group-hover:-translate-y-1">{c.preview}</div>
            <div className="mt-5 flex items-center gap-2.5">
              {c.logo}
              <span className="text-sm font-medium text-ink">{c.platform}</span>
            </div>
            <h4 className="mt-2 font-display text-[1.3rem] font-medium leading-snug tracking-[-0.02em] text-ink">{c.title}</h4>
            <p className="mt-2 text-[15px] leading-relaxed text-ink-2">{c.text}</p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {c.tags.map((t) => (
                <li key={t} className="rounded-full border border-line-2 px-3 py-1 text-xs text-ink-2">
                  {t}
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </ul>
    </div>
  );
}
