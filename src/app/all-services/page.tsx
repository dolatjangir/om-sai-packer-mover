import Image from "next/image";
import Link from "next/link";
import { Plus_Jakarta_Sans } from "next/font/google";
import {
  ArrowRight, Building2, CalendarDays, Car, Check, ChevronDown, ClipboardList,
  Headset, House, IndianRupee, Package, Phone, Send, ShieldCheck, Truck,
  Users, Warehouse,
} from "lucide-react";

const font = Plus_Jakarta_Sans({ subsets: ["latin"] });

const PHONE = "+91 9694666677";
const TEL = "tel:+919694666677";
const QUOTE = "/company/contact-us";

const highlights = [
  { icon: ShieldCheck, text: ["Safe & Secure", "Handling"] },
  { icon: Truck, text: ["On-Time", "Delivery"] },
  { icon: Headset, text: ["Dedicated", "Support"] },
];

const services = [
  { icon: House, title: "Home Shifting", href:"/services/residential-moving", text: "Safe and hassle-free household relocation with professional packing.", green: true },
  { icon: Building2, title: "Office Relocation", href:"/services/office-relocation", text: "Efficient and organized office shifting with minimal downtime." },
  { icon: Car, title: "Car Transportation", href:"/services/vehicle-shipping", text: "Secure and insured vehicle transport across India.", green: true },
  { icon: Package, title: "Packing & Unpacking", href:"/services/packing-services", text: "High-quality packing materials and expert handling of your belongings.", green: true },
  { icon: Warehouse, title: "Storage & Warehousing", href:"/services/storage-solutions", text: "Secure, clean and flexible storage for short or long periods.", green: true },
  { icon: Truck, title: "Domestic Relocation", href:"/services/long-distance-moves", text: "Intercity and interstate moving with reliable and timely delivery.", green: true },
];

const reasons = [
  { icon: ShieldCheck, title: "Trusted & Reliable", text: "A proven relocation partner" },
  { icon: Users, title: "Experienced Team", text: "Skilled and trained professionals" },
  { icon: Package, title: "Quality Packing", text: "Premium materials for safety" },
  { icon: IndianRupee, title: "Transparent Pricing", text: "No hidden charges" },
  { icon: Headset, title: "Customer Support", text: "Always available to assist" },
  { icon: Truck, title: "On-Time Delivery", text: "We value your time" },
];

const steps = [
  { icon: ClipboardList, title: "Enquiry", text: "Share your moving details." },
  { icon: CalendarDays, title: "Survey", text: "Get a quick estimate." },
  { icon: Package, title: "Packing", text: "Safe & secure packing of items." },
  { icon: Truck, title: "Transportation", text: "Reliable & timely moving." },
  { icon: House, title: "Unloading", text: "Careful unloading & setup." },
];

const faqs = [
  [
    ["How can I get a moving quote?", "Call us or use the Get Free Quote button and share your moving details."],
    ["Do you provide packing materials?", "Yes, we bring quality packing materials for your belongings."],
    ["Is my goods insured during the move?", "Ask our team about transit insurance options when you request a quote."],
  ],
  [
    ["Do you handle interstate relocations?", "Yes, we offer intercity and interstate moving."],
    ["How much time does relocation take?", "It depends on distance and volume. We share an estimate after the survey."],
    ["Can you also shift vehicles like cars and bikes?", "Yes, we provide vehicle transportation. Contact us for details."],
  ],
];

const wrap = "mx-auto w-full max-w-6xl px-4 sm:px-6";
const h2 = "text-2xl font-extrabold text-(--blue-950) sm:text-3xl md:text-4xl";
const lime = "text-(--lime-600)";
const pill = "inline-block rounded-full bg-(--lime-100) px-4 py-1 text-xs font-bold text-(--blue-950)";
const card = "rounded-xl border border-(--color-border) bg-white shadow-sm";
const limeBtn = "inline-flex items-center justify-center gap-2 rounded-lg bg-(--lime-500) px-6 py-3 font-bold text-(--blue-950) transition hover:bg-(--lime-400)";

export default function OmSaiServices() {
  return (
    <main className={`${font.className} overflow-hidden  bg-white text-(--color-text-primary)`}>
      {/* Hero */}
      <section className="relative bg-linear-to-r pt-20 from-(--blue-900) to-(--blue-700) text-white">
   
        <div className={`${wrap} relative z-10 py-8 lg:py-10`}>
          <div className="lg:max-w-[48%]">
            <span className="rounded-full bg-(--blue-100) px-4 py-1 text-xs font-bold text-(--blue-800)">Our Services</span>
            <h1 className="mt-4 text-3xl font-extrabold leading-tight sm:text-4xl xl:text-[2.6rem]">
              Professional Packing &amp; <span className="block text-(--lime-400)">Moving Services</span>
            </h1>
            <p className="mt-3 max-w-md text-sm leading-relaxed sm:text-base">
              Complete relocation solutions for homes, offices, vehicles and businesses. Safe, reliable and hassle-free moving experience.
            </p>
            <ul className="mt-6 flex flex-wrap gap-y-3 divide-white/30 sm:divide-x">
              {highlights.map(({ icon: Icon, text }) => (
                <li key={text[0]} className="flex items-center gap-3 pr-5 sm:px-5 sm:first:pl-0">
                  <Icon className="size-8 shrink-0 text-(--lime-400)" />
                  <span className="text-sm font-bold leading-tight">{text[0]}<br />{text[1]}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="relative aspect-559/252 lg:absolute lg:inset-y-0 lg:right-0 lg:aspect-auto lg:w-[56%]">
          <Image src="/images/services/hero-truck.png" alt="Om Sai Packers & Movers truck with packed boxes" fill priority sizes="(min-width: 1024px) 56vw, 100vw" className="object-cover object-right" />
          <div className="absolute inset-0 bg-linear-to-b from-(--blue-800) via-transparent lg:bg-linear-to-r lg:via-transparent lg:to-40%" />
        </div>
      </section>

      {/* Services */}
      <section className={`${wrap} py-8 text-center`}>
        <span className={pill}>Our Services</span>
        <h2 className={`${h2} mt-2`}>Complete Relocation <span className={lime}>Solutions</span></h2>
        <p className="mx-auto mt-2 max-w-2xl text-sm text-(--color-text-secondary) sm:text-base">
          From household shifting to business relocation, we offer end-to-end packing, moving and transportation services tailored to your needs.
        </p>
        <div className="mt-6 grid gap-4 text-left sm:grid-cols-2 lg:grid-cols-3">
          {services.map(({ icon: Icon, title, text, green, href }) => (
            <article key={title} className={`${card} flex gap-4 p-4 transition hover:-translate-y-1 hover:shadow-lg`}>
              <div className="grid size-18 shrink-0 place-items-center rounded-xl bg-(--blue-50)">
                <Icon className={`size-10 ${green ? lime : "text-(--blue-600)"}`} />
              </div>
              <div>
                <h3 className="font-extrabold text-(--blue-950)">{title}</h3>
                <p className="mt-1 text-sm text-(--color-text-secondary)">{text}</p>
                <Link href={href} aria-label={`Learn more about ${title}`} className="mt-2 inline-flex items-center gap-1 text-sm font-bold text-(--blue-700) hover:underline">
                  Learn More <ArrowRight className="size-4" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Featured */}
      <section className="bg-(--blue-50)">
        <div className={`${wrap} grid items-center gap-8 py-6 md:grid-cols-2`}>
          <Image src="/images/services/home-shifting.png" alt="Movers loading a wrapped item into a truck" width={858} height={416} className="h-auto w-full rounded-2xl" />
          <div className="relative">
            <House aria-hidden strokeWidth={1.2} className="absolute -right-2 top-1/2 hidden size-36 -translate-y-1/2 text-(--blue-200) lg:block" />
            <span className={pill}>Featured Service</span>
            <h2 className={`${h2} mt-2`}>Home Shifting</h2>
            <p className="mt-2 max-w-md text-sm sm:text-base">Move your home safely with our expert packing, loading, transportation and unpacking services.</p>
            <ul className="mt-3 space-y-2 text-sm">
              {["Professional handling of household items", "Safe packing with quality materials", "On-time and damage-free delivery"].map((t) => (
                <li key={t} className="flex items-center gap-2">
                  <Check className="size-4 shrink-0 rounded-full bg-(--lime-600) p-0.5 text-white" strokeWidth={4} />{t}
                </li>
              ))}
            </ul>
            <Link href={QUOTE} className="mt-4 inline-flex items-center gap-3 rounded-lg bg-(--blue-700) px-6 py-2.5 text-sm font-bold text-white hover:bg-(--blue-800)">
              Get Home Shifting Quote <ArrowRight className="size-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Why choose us */}
      <section className={`${wrap} py-6 text-center`}>
        <h2 className={h2}>Why Choose <span className={lime}>Om Sai Packers &amp; Movers?</span></h2>
        <div className="mt-5 grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-6">
          {reasons.map(({ icon: Icon, title, text }) => (
            <div key={title} className={`${card} px-2 py-4`}>
              <Icon className={`mx-auto size-9 ${lime}`} />
              <h3 className="mt-2 text-sm font-extrabold text-(--blue-950)">{title}</h3>
              <p className="mx-auto mt-1 max-w-32 text-xs text-(--color-text-secondary)">{text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Process */}
      <section className="bg-(--blue-50) py-5 text-center">
        <div className={wrap}>
          <h2 className={h2}>Our Moving <span className={lime}>Process</span></h2>
          <p className="mt-1 text-sm">A simple and transparent process for a smooth relocation.</p>
          <ol className="mt-4 grid gap-6 text-left sm:grid-cols-2 lg:grid-cols-5">
            {steps.map(({ icon: Icon, title, text }, i) => (
              <li key={title} className={`${card} relative flex items-center gap-3 p-3`}>
                <div className="grid size-12 shrink-0 place-items-center rounded-full bg-(--blue-50)">
                  <Icon className={`size-7 ${i === 0 ? "text-(--blue-600)" : lime}`} />
                </div>
                <div>
                  <h3 className="text-[13px] font-extrabold text-(--blue-950)">{i + 1}. {title}</h3>
                  <p className="text-xs text-(--color-text-secondary)">{text}</p>
                </div>
                {i < steps.length - 1 && <ArrowRight aria-hidden className="absolute -right-5 hidden size-4 text-(--gray-400) lg:block" />}
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* FAQ */}
      <section className={`${wrap} py-5`}>
        <h2 className={`${h2} text-center`}>Frequently <span className={lime}>Asked Questions</span></h2>
        <div className="mt-4 grid items-start gap-x-7 gap-y-2 md:grid-cols-2">
          {faqs.map((column, i) => (
            <div key={i} className="space-y-2">
              {column.map(([q, a]) => (
                <details key={q} className="group rounded-lg border border-(--color-border) bg-white">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-3 px-4 py-2.5 text-sm font-bold [&::-webkit-details-marker]:hidden">
                    {q}<ChevronDown className="size-5 shrink-0 transition group-open:rotate-180" />
                  </summary>
                  <p className="px-4 pb-3 text-sm text-(--color-text-secondary)">{a}</p>
                </details>
              ))}
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className={`${wrap} pb-3`}>
        <div className="flex flex-col items-center gap-4 rounded-2xl bg-linear-to-r from-(--blue-700) to-(--blue-900) p-6 text-center text-white md:flex-row md:py-3 md:text-left">
          <Image src="/images/services/cta-boxes.png" alt="" width={374} height={164} className="-my-1 h-auto w-44 md:-mb-3 md:self-end" />
          <div className="flex-1">
            <h2 className="text-2xl font-extrabold sm:text-3xl">Ready to Move?</h2>
            <p className="text-sm">Get a free, no-obligation quote for your relocation today.</p>
          </div>
          <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
            <Link href={QUOTE} className={limeBtn}><Send className="size-5" /> Get Free Quote</Link>
            <a href={TEL} className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/70 px-6 py-3 font-bold hover:bg-white/10">
              <Phone className="size-5 fill-current" /> {PHONE}
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}