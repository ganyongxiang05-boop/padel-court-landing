/*
Tropical Sport‑Tech landing page
- Asymmetric layout, deep teal + neon lime accents
- Big display type (Bebas Neue), dense info cards, strong CTAs
- Dramatic hero with cinematic image + blueprint pattern texture
*/

import { useEffect, useMemo, useState, type ReactNode } from "react";
import { z } from "zod";
import { motion } from "framer-motion";
import { Link } from "wouter";
import { toast } from "sonner";

import heroImg from "@/assets/hero-padel-court.jpeg";
import patternImg from "@/assets/padel-wireframe-pattern.jpeg";
import galleryNight from "@/assets/gallery-night-lighting.jpeg";
import galleryIndoor from "@/assets/gallery-indoor-arena.jpeg";
import galleryDetail from "@/assets/gallery-detail-glass-mesh.jpeg";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Form, FormControl, FormField, FormItem, FormMessage } from "@/components/ui/form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";

import {
  ArrowRight,
  Check,
  Factory,
  HardHat,
  ShieldCheck,
  Wrench,
  Phone,
  Mail,
  Ruler,
  Layers,
  Zap,
  BadgeCheck,
  Menu,
} from "lucide-react";

interface HomeProps {
  targetSection?: string;
}

type Lang = "id" | "en";

const CONTENT: Record<Lang, {
  topTag: string;
  brand: string;
  nav: Array<{ id: string; label: string }>;
  heroTitle: string;
  heroSubtitle: string;
  heroBullets: string[];
  ctaPrimary: string;
  ctaSecondary: string;
  trust: string;

  valueTitle: string;
  valueSubtitle: string;
  values: Array<{ title: string; desc: string; icon: "shield" | "zap" | "layers" | "badge" }>; 

  specTitle: string;
  specSubtitle: string;
  specs: Array<{ k: string; v: string; note?: string }>;

  packagesTitle: string;
  packagesSubtitle: string;
  packages: Array<{ name: string; priceHint: string; points: string[]; highlight?: boolean }>;

  processTitle: string;
  processSubtitle: string;
  steps: Array<{ title: string; desc: string; icon: "ruler" | "factory" | "hardhat" | "wrench" }>; 

  faqTitle: string;
  faqSubtitle: string;
  faqs: Array<{ q: string; a: string }>;

  contactTitle: string;
  contactSubtitle: string;
  officeTitle: string;
  officeAddress: string;
  form: { name: string; company: string; email: string; phone: string; message: string; send: string; note: string };

  footer: string;
}> = {
  id: {
    topTag: "Untuk klub, resort, & pengembang di Indonesia",
    brand: "SPORTMT GLOBAL TRADING",
    nav: [
      { id: "produk", label: "Produk" },
      { id: "keunggulan", label: "Keunggulan" },
      { id: "spesifikasi", label: "Spesifikasi" },
      { id: "paket", label: "Paket" },
      { id: "galeri", label: "Galeri" },
      { id: "proses", label: "Proses" },
      { id: "faq", label: "FAQ" },
      { id: "kontak", label: "Kontak" },
    ],
    heroTitle: "Lapangan Padel Premium. Cepat Dipasang. Siap Dipakai.",
    heroSubtitle:
      "Sistem lapangan modular dengan rangka presisi, kaca safety, dan finishing yang tahan iklim tropis — dirancang untuk operasi komersial jangka panjang.",
    heroBullets: [
      "Desain & produksi terstandardisasi, kualitas stabil",
      "Instalasi on-site yang efisien, downtime minim",
      "Dokumentasi lengkap + opsi layanan purna jual",
    ],
    ctaPrimary: "Minta Penawaran",
    ctaSecondary: "Chat WhatsApp",
    trust: "Tersedia opsi branding, pencahayaan, dan paket aksesori.",

    valueTitle: "Kenapa sistem kami?",
    valueSubtitle:
      "Bukan sekadar menjual material — kami mengirimkan satu sistem yang siap Anda operasikan.",
    values: [
      {
        title: "Struktur aman & konsisten",
        desc: "Kaca safety + rangka baja presisi. Kualitas terjaga dari batch ke batch.",
        icon: "shield",
      },
      {
        title: "Tahan cuaca tropis",
        desc: "Finishing anti-korosi dan opsi komponen untuk area lembap / dekat pantai.",
        icon: "zap",
      },
      {
        title: "Modular & mudah upgrade",
        desc: "Opsi pencahayaan, net, aksesori, dan elemen branding dapat ditambah bertahap.",
        icon: "layers",
      },
      {
        title: "Dokumen + QC yang rapi",
        desc: "Checklist QC, panduan pemasangan, dan rekomendasi perawatan untuk operasional.",
        icon: "badge",
      },
    ],

    specTitle: "Spesifikasi (contoh)",
    specSubtitle:
      "Sesuaikan sesuai proyek Anda (indoor/outdoor, tinggi struktur, opsi lampu).",
    specs: [
      { k: "Tipe", v: "Sistem lapangan padel modular (indoor / outdoor)" },
      { k: "Standar layout", v: "Mengacu praktik umum lapangan padel (panoramic glass + mesh)" },
      { k: "Rangka", v: "Baja presisi (modular) + finishing anti-korosi", note: "opsi: hot‑dip galvanizing / ekstra proteksi coastal" },
      { k: "Kaca", v: "Safety tempered glass (kelas proyek) + fitting aman", note: "ketebalan final sesuai scope" },
      { k: "Mesh", v: "Rigid mesh, tahan benturan, proteksi korosi" },
      { k: "Permukaan", v: "Rumput sintetis padel‑grade", note: "opsi: sistem infill (silica sand) sesuai kebutuhan" },
      { k: "Aksesori", v: "Net system, pintu, hardware (hinge/lock/fastener), paket instalasi" },
      { k: "Pencahayaan", v: "Opsional: club / tournament lighting", note: "desain titik lampu disesuaikan lokasi" },
      { k: "Branding", v: "Opsional: warna struktur + panel branding" },
    ],

    packagesTitle: "Paket untuk kebutuhan berbeda",
    packagesSubtitle:
      "Dari satu lapangan sampai proyek multi-court — pilih paket, lalu kami sesuaikan spesifikasi detailnya.",
    packages: [
      {
        name: "Starter (1 Court)",
        priceHint: "Untuk klub baru / pilot",
        points: [
          "Sistem lapangan modular lengkap",
          "Panduan instalasi + checklist QC",
          "Paket aksesori dasar",
        ],
      },
      {
        name: "Club Standard",
        priceHint: "Paling populer",
        points: [
          "Optimasi untuk traffic tinggi",
          "Opsi lampu & upgrade aksesori",
          "Rekomendasi layout area pemain",
        ],
        highlight: true,
      },
      {
        name: "Resort / Developer",
        priceHint: "Untuk proyek premium",
        points: [
          "Opsi branding & warna khusus",
          "Opsi komponen anti-korosi ekstra",
          "Pendampingan instalasi (opsional)",
        ],
      },
    ],

    processTitle: "Alur delivery yang jelas",
    processSubtitle:
      "Transparan dari awal: scope, spesifikasi, timeline, sampai instalasi.",
    steps: [
      {
        title: "1) Kebutuhan & layout",
        desc: "Konfirmasi lokasi, indoor/outdoor, target kapasitas, dan opsi fitur.",
        icon: "ruler",
      },
      {
        title: "2) Produksi & QC",
        desc: "Manufaktur komponen + inspeksi QC sebelum pengiriman.",
        icon: "factory",
      },
      {
        title: "3) Instalasi on-site",
        desc: "Tim instalasi mengikuti SOP, memastikan presisi & keamanan.",
        icon: "hardhat",
      },
      {
        title: "4) Serah terima & aftercare",
        desc: "Dokumen perawatan + rekomendasi spare part & jadwal pengecekan.",
        icon: "wrench",
      },
    ],

    faqTitle: "FAQ",
    faqSubtitle: "Pertanyaan yang paling sering ditanyakan oleh klien.",
    faqs: [
      {
        q: "Apakah bisa untuk indoor dan outdoor?",
        a: "Bisa. Kami menyesuaikan coating struktur, opsi drainage, dan rekomendasi pencahayaan sesuai kondisi proyek.",
      },
      {
        q: "Berapa lama proses instalasi?",
        a: "Tergantung kesiapan lokasi dan scope. Setelah spesifikasi dikunci, kami bisa memberikan estimasi timeline yang jelas (produksi + pengiriman + instalasi).",
      },
      {
        q: "Seberapa sering maintenance perlu dilakukan?",
        a: "Praktik umum: pemeriksaan ringan mingguan (kebersihan rumput, ketegangan net, baut/fastener), inspeksi bulanan (kaca/mesh, pintu, sambungan struktur), dan servis berkala per kuartal/semester untuk area high-traffic. Kami sertakan checklist perawatan agar tim operasional bisa mengikuti SOP yang konsisten.",
      },
      {
        q: "Bagaimana perkiraan biaya maintenance (budget OPEX)?",
        a: "Budget bergantung pada jumlah jam pemakaian, kondisi lokasi (outdoor/coastal), dan standar layanan (in-house vs vendor). Umumnya OPEX terbagi menjadi: consumables (silica sand/turf grooming), pembersihan kaca, pemeriksaan hardware (baut/hinge/lock), dan penggantian komponen minor. Setelah Anda kirim target usage dan lokasi, kami bisa bantu buat rencana OPEX sederhana per bulan/kuartal.",
      },
      {
        q: "Apakah bisa custom branding?",
        a: "Bisa. Tersedia opsi warna struktur, panel branding, dan elemen identitas klub/resort.",
      },
      {
        q: "Bagaimana dengan suplai spare part?",
        a: "Kami menyiapkan daftar spare part yang disarankan (net, handle/lock pintu, fastener, aksesoris kecil, dll.). Untuk proyek komersial, kami rekomendasikan 1 set spare part kritikal disimpan on-site agar downtime minimal. Ketersediaan dan lead time mengikuti item dan volume; kami konfirmasi sebelum order final.",
      },
      {
        q: "Bagaimana dengan perawatan?",
        a: "Kami sediakan panduan perawatan (rumput, net, kaca/mesh) dan rekomendasi inspeksi berkala untuk menjaga kualitas bermain.",
      },
    ],

    contactTitle: "Diskusikan proyek Anda",
    contactSubtitle:
      "Kirim detail singkat. Kami akan balas dengan pertanyaan klarifikasi + rekomendasi paket.",
    officeTitle: "Kantor Indonesia",
    officeAddress:
      "Jl. Wr. Gantung Kojan No.7 12, RT.12/RW.6, Kalideres, Kec. Kalideres, Kota Jakarta Barat, Daerah Khusus Ibukota Jakarta 11840, Indonesia",
    form: {
      name: "Nama",
      company: "Perusahaan / Klub",
      email: "Email",
      phone: "WhatsApp / Telepon",
      message: "Ceritakan lokasi proyek, jumlah court, indoor/outdoor, dan target timeline",
      send: "Kirim",
      note: "Form ini tidak menyimpan data ke server. Tombol kirim akan membuka email draft untuk Anda.",
    },

    footer: "© " + new Date().getFullYear() + " SPORTMT GLOBAL TRADING. Semua hak dilindungi.",
  },
  en: {
    topTag: "For clubs, resorts & developers in Indonesia",
    brand: "SPORTMT GLOBAL TRADING",
    nav: [
      { id: "produk", label: "Product" },
      { id: "keunggulan", label: "Advantages" },
      { id: "spesifikasi", label: "Specs" },
      { id: "paket", label: "Packages" },
      { id: "galeri", label: "Gallery" },
      { id: "proses", label: "Process" },
      { id: "faq", label: "FAQ" },
      { id: "kontak", label: "Contact" },
    ],
    heroTitle: "Premium Padel Courts. Fast Installation. Built to Last.",
    heroSubtitle:
      "A modular court system with precision frame, safety glass, and tropical-weather finishing — designed for long-term commercial operation.",
    heroBullets: [
      "Standardized design & manufacturing for consistent quality",
      "Efficient on-site installation with minimal downtime",
      "Complete documentation + after-sales service options",
    ],
    ctaPrimary: "Request a Quote",
    ctaSecondary: "WhatsApp Us",
    trust: "Branding, lighting and accessory packages available.",

    valueTitle: "Why our system",
    valueSubtitle:
      "Not just materials — a complete system you can operate confidently.",
    values: [
      {
        title: "Safety & consistency",
        desc: "Safety glass + precision steel frame. Stable output across batches.",
        icon: "shield",
      },
      {
        title: "Tropical-ready",
        desc: "Anti-corrosion finishing and options for humid/coastal environments.",
        icon: "zap",
      },
      {
        title: "Modular upgrades",
        desc: "Add lighting, accessories, and branding progressively as your business grows.",
        icon: "layers",
      },
      {
        title: "Clean docs + QC",
        desc: "QC checklist, installation guide, and maintenance recommendations.",
        icon: "badge",
      },
    ],

    specTitle: "Example specifications",
    specSubtitle:
      "Final specs can be adjusted (indoor/outdoor, structure height, lighting options).",
    specs: [
      { k: "Type", v: "Modular padel court system (indoor / outdoor)" },
      { k: "Layout reference", v: "Based on common padel-court practice (panoramic glass + mesh)" },
      { k: "Frame", v: "Precision modular steel + anti‑corrosion finishing", note: "options: hot‑dip galvanizing / extra coastal protection" },
      { k: "Glass", v: "Project-grade tempered safety glass + secure fittings", note: "final thickness per scope" },
      { k: "Mesh", v: "Rigid mesh with anti‑corrosion protection" },
      { k: "Surface", v: "Padel-grade synthetic turf", note: "infill system (silica sand) optional" },
      { k: "Accessories", v: "Net system, doors, hardware (hinge/lock/fastener), install kit" },
      { k: "Lighting", v: "Optional: club / tournament lighting", note: "pole/fixture plan per site" },
      { k: "Branding", v: "Optional: structure color + branding panels" },
    ],

    packagesTitle: "Packages",
    packagesSubtitle:
      "From a single court to a multi-court project — pick a baseline package and we tailor the final scope.",
    packages: [
      {
        name: "Starter (1 Court)",
        priceHint: "For a new club / pilot",
        points: [
          "Complete modular court system",
          "Installation guide + QC checklist",
          "Basic accessory set",
        ],
      },
      {
        name: "Club Standard",
        priceHint: "Most popular",
        points: [
          "Optimized for high traffic",
          "Lighting & accessory upgrade options",
          "Player-area layout suggestions",
        ],
        highlight: true,
      },
      {
        name: "Resort / Developer",
        priceHint: "For premium projects",
        points: [
          "Custom branding & colors",
          "Enhanced anti-corrosion options",
          "Installation assistance (optional)",
        ],
      },
    ],

    processTitle: "Clear delivery flow",
    processSubtitle:
      "Transparent from day one: scope, specs, timeline, and installation.",
    steps: [
      {
        title: "1) Requirements & layout",
        desc: "Confirm site condition, indoor/outdoor, capacity target, and feature options.",
        icon: "ruler",
      },
      {
        title: "2) Manufacturing & QC",
        desc: "Component production + QC inspection before shipment.",
        icon: "factory",
      },
      {
        title: "3) On-site installation",
        desc: "SOP-driven installation to ensure precision and safety.",
        icon: "hardhat",
      },
      {
        title: "4) Handover & aftercare",
        desc: "Maintenance guide + spare part recommendations and inspection schedule.",
        icon: "wrench",
      },
    ],

    faqTitle: "FAQ",
    faqSubtitle: "Common questions from clients.",
    faqs: [
      {
        q: "Can it be used for both indoor and outdoor?",
        a: "Yes. We tailor structure finishing, drainage suggestions, and lighting recommendations to your project conditions.",
      },
      {
        q: "How long does installation take?",
        a: "It depends on site readiness and scope. Once specs are confirmed, we provide a clear timeline (manufacturing + shipping + installation).",
      },
      {
        q: "How often should maintenance be done?",
        a: "Common practice: light weekly checks (turf cleanliness, net tension, bolts/fasteners), monthly inspections (glass/mesh, doors, structural joints), and quarterly/biannual servicing for high-traffic operations. We provide a clear checklist so your team can follow a consistent SOP.",
      },
      {
        q: "What’s a realistic maintenance budget (OPEX)?",
        a: "The budget depends on usage hours, site condition (outdoor/coastal), and service level (in-house vs vendor). Typical OPEX buckets include: consumables (silica sand/turf grooming), glass cleaning, hardware checks (bolts/hinges/locks), and minor part replacement. Share your planned usage and location and we can propose a simple monthly/quarterly OPEX plan.",
      },
      {
        q: "Do you support custom branding?",
        a: "Yes. We can customize structure color, branding panels, and club/resort identity elements.",
      },
      {
        q: "How do you handle spare parts supply?",
        a: "We can provide a recommended spare-part list (net set, door handle/lock, fasteners, small accessories, etc.). For commercial sites, we recommend keeping a critical spare set on-site to minimize downtime. Availability and lead time depend on items and quantity; we confirm before final order.",
      },
      {
        q: "What about maintenance?",
        a: "We provide a maintenance guide (turf, net, glass/mesh) and periodic inspection recommendations to keep play quality stable.",
      },
    ],

    contactTitle: "Let’s talk about your project",
    contactSubtitle:
      "Send a short brief. We’ll respond with clarifying questions and a package recommendation.",
    officeTitle: "Indonesia Office",
    officeAddress:
      "Jl. Wr. Gantung Kojan No.7 12, RT.12/RW.6, Kalideres, Kec. Kalideres, Kota Jakarta Barat, Daerah Khusus Ibukota Jakarta 11840, Indonesia",
    form: {
      name: "Name",
      company: "Company / Club",
      email: "Email",
      phone: "WhatsApp / Phone",
      message: "Tell us the site, court quantity, indoor/outdoor, and target timeline",
      send: "Send",
      note: "This form does not store data on a server. The Send button will open an email draft for you.",
    },

    footer: "© " + new Date().getFullYear() + " SPORTMT GLOBAL TRADING. All rights reserved.",
  },
};

function Icon({ kind }: { kind: "shield" | "zap" | "layers" | "badge" | "ruler" | "factory" | "hardhat" | "wrench" }) {
  const cls = "h-5 w-5";
  switch (kind) {
    case "shield":
      return <ShieldCheck className={cls} />;
    case "zap":
      return <Zap className={cls} />;
    case "layers":
      return <Layers className={cls} />;
    case "badge":
      return <BadgeCheck className={cls} />;
    case "ruler":
      return <Ruler className={cls} />;
    case "factory":
      return <Factory className={cls} />;
    case "hardhat":
      return <HardHat className={cls} />;
    case "wrench":
      return <Wrench className={cls} />;
  }
}

function SectionShell({
  id,
  eyebrow,
  title,
  subtitle,
  children,
  tone = "light",
}: {
  id: string;
  eyebrow?: string;
  title: string;
  subtitle?: string;
  children: ReactNode;
  tone?: "light" | "dark";
}) {
  const bg =
    tone === "dark"
      ? "bg-primary text-primary-foreground"
      : "bg-background text-foreground";

  return (
    <section
      id={id}
      className={
        "relative w-full overflow-hidden py-16 sm:py-20 " +
        (tone === "dark" ? "" : "")
      }
      style={
        tone === "dark"
          ? {
              backgroundImage: `linear-gradient(to bottom, color-mix(in oklch, var(--primary) 88%, black), var(--primary))`,
            }
          : {
              backgroundImage: `url(${patternImg})`,
              backgroundSize: "720px 720px",
              backgroundBlendMode: "multiply",
              backgroundPosition: "center",
              opacity: 1,
            }
      }
    >
      <div
        className={
          "absolute inset-0 pointer-events-none " +
          (tone === "dark" ? "opacity-20" : "opacity-[0.06]")
        }
        style={{
          backgroundImage: `url(${patternImg})`,
          backgroundSize: "720px 720px",
          backgroundPosition: "center",
          mixBlendMode: tone === "dark" ? "screen" : "multiply",
        }}
      />

      <div className={"relative mx-auto w-full max-w-6xl px-5 sm:px-8 " + bg}>
        <div className={"bg-transparent"}>
          {eyebrow ? (
            <div className="mb-4">
              <Badge variant={tone === "dark" ? "secondary" : "secondary"}>
                {eyebrow}
              </Badge>
            </div>
          ) : null}

          <div className="flex flex-col gap-3">
            <h2 className="font-display text-4xl sm:text-5xl leading-[0.9]">
              {title}
            </h2>
            {subtitle ? (
              <p
                className={
                  "max-w-2xl text-base sm:text-lg " +
                  (tone === "dark" ? "text-primary-foreground/80" : "text-muted-foreground")
                }
              >
                {subtitle}
              </p>
            ) : null}
          </div>

          <div className="mt-10">{children}</div>
        </div>
      </div>
    </section>
  );
}

export default function Home({ targetSection }: HomeProps) {
  const [lang, setLang] = useState<Lang>(() => {
    const saved = localStorage.getItem("lang") as Lang | null;
    if (saved === "id" || saved === "en") return saved;
    // Default Indonesian (as requested), with optional English switch
    return "id";
  });
  const t = CONTENT[lang];

  useEffect(() => {
    localStorage.setItem("lang", lang);
  }, [lang]);

  const contactSchema = useMemo(
    () =>
      z.object({
        name: z.string().min(2, lang === "id" ? "Nama minimal 2 karakter" : "Name must be at least 2 characters"),
        company: z.string().min(2, lang === "id" ? "Isi nama perusahaan/klub" : "Please enter company/club"),
        email: z.string().email(lang === "id" ? "Email tidak valid" : "Invalid email"),
        phone: z.string().min(6, lang === "id" ? "Nomor terlalu pendek" : "Phone too short"),
        message: z.string().min(10, lang === "id" ? "Tulis pesan minimal 10 karakter" : "Message must be at least 10 characters"),
      }),
    [lang]
  );

  const form = useForm<z.infer<typeof contactSchema>>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: "",
      company: "",
      email: "",
      phone: "",
      message: "",
    },
    mode: "onBlur",
  });

  const whatsappLink = useMemo(() => {
    // TODO: ganti nomor WA Anda
    const phone = "+6285282666619";
    const msg =
      lang === "id"
        ? "Halo, saya ingin info & penawaran untuk lapangan padel."
        : "Hi, I’d like more info and a quote for a padel court.";
    return `https://wa.me/${phone.replace(/\D/g, "")}?text=${encodeURIComponent(msg)}`;
  }, [lang]);

  const mailtoLink = useMemo(() => {
    // Sales email
    const to = "ganyongxiang05@gmail.com";
    const subject =
      lang === "id" ? "Permintaan Penawaran Lapangan Padel" : "Padel Court Quotation Request";
    const body =
      lang === "id"
        ? "Halo,\n\nSaya ingin meminta penawaran untuk lapangan padel.\n- Lokasi proyek: \n- Indoor/Outdoor: \n- Jumlah court: \n- Target timeline: \n\nTerima kasih."
        : "Hi,\n\nI’d like to request a quotation for a padel court.\n- Project location: \n- Indoor/Outdoor: \n- Number of courts: \n- Target timeline: \n\nThanks.";
    return `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }, [lang]);

  const mapEmbedSrc = useMemo(() => {
    // Google Maps embed without API key
    const q = encodeURIComponent(t.officeAddress);
    return `https://www.google.com/maps?q=${q}&output=embed`;
  }, [t.officeAddress]);

  // Scroll to target section when URL changes (e.g., /#/services → scroll to #services)
  useEffect(() => {
    if (targetSection) {
      document.getElementById(targetSection)?.scrollIntoView({ behavior: "smooth" });
    }
  }, [targetSection]);

  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur">
        <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-5 py-3 sm:px-8">
          <div className="flex items-center gap-3">
            <div className="relative h-9 w-9 overflow-hidden rounded-xl bg-primary text-primary-foreground">
              <div className="absolute inset-0 opacity-25" style={{ backgroundImage: `url(${patternImg})`, backgroundSize: "320px 320px" }} />
              <div className="relative grid h-full w-full place-items-center font-display text-lg">P</div>
            </div>
            <div className="leading-tight">
              <div className="font-display text-xl">{t.brand}</div>
              <div className="text-xs text-muted-foreground">{t.topTag}</div>
            </div>
          </div>

          <nav className="hidden items-center gap-5 lg:flex">
            {t.nav.map((n) => (
              <Link
                key={n.id}
                href={`/${n.id}`}
                className="text-sm text-muted-foreground hover:text-foreground transition"
              >
                {n.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="outline" size="icon" className="h-9 w-9 lg:hidden">
                  <Menu className="h-4 w-4" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-[320px]">
                <div className="font-display text-3xl">{t.brand}</div>
                <div className="mt-1 text-xs text-muted-foreground">{t.topTag}</div>
                <Separator className="my-5" />
                <div className="grid gap-2">
                  {t.nav.map((n) => (
                    <Link
                      key={n.id}
                      href={`/${n.id}`}
                      className="rounded-xl px-3 py-2 text-sm hover:bg-accent hover:text-accent-foreground"
                    >
                      {n.label}
                    </Link>
                  ))}
                </div>
                <Separator className="my-5" />
                <div className="grid gap-2">
                  <Button asChild className="bg-secondary text-secondary-foreground hover:bg-secondary/90">
                    <a href={mailtoLink}>
                      {t.ctaPrimary} <Mail className="ml-2 h-4 w-4" />
                    </a>
                  </Button>
                  <Button asChild variant="outline">
                    <a href={whatsappLink} target="_blank" rel="noreferrer">
                      {t.ctaSecondary} <Phone className="ml-2 h-4 w-4" />
                    </a>
                  </Button>
                </div>
              </SheetContent>
            </Sheet>
            <Button
              variant={lang === "id" ? "default" : "outline"}
              className="h-9 px-3"
              onClick={() => setLang("id")}
            >
              ID
            </Button>
            <Button
              variant={lang === "en" ? "default" : "outline"}
              className="h-9 px-3"
              onClick={() => setLang("en")}
            >
              EN
            </Button>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section id="produk" className="relative overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={heroImg}
            alt="Padel court"
            className="h-full w-full object-cover"
            loading="eager"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-primary/90 via-primary/55 to-transparent" />
          <div className="absolute inset-0 opacity-30 mix-blend-screen" style={{ backgroundImage: `url(${patternImg})`, backgroundSize: "840px 840px" }} />
        </div>

        <div className="relative mx-auto w-full max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="max-w-2xl"
          >
            <Badge className="bg-secondary text-secondary-foreground">{t.topTag}</Badge>
            <h1 className="mt-5 font-display text-6xl sm:text-7xl leading-[0.85] text-primary-foreground">
              {t.heroTitle}
            </h1>
            <p className="mt-5 text-base sm:text-lg text-primary-foreground/80">
              {t.heroSubtitle}
            </p>

            <div className="mt-7 grid gap-3">
              {t.heroBullets.map((b) => (
                <div key={b} className="flex items-start gap-3 text-primary-foreground/85">
                  <span className="mt-0.5 grid h-6 w-6 place-items-center rounded-lg bg-secondary text-secondary-foreground">
                    <Check className="h-4 w-4" />
                  </span>
                  <span className="text-sm sm:text-base">{b}</span>
                </div>
              ))}
            </div>

            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <Button asChild className="h-11 px-5 bg-secondary text-secondary-foreground hover:bg-secondary/90">
                <a href={mailtoLink}>
                  {t.ctaPrimary} <ArrowRight className="ml-2 h-4 w-4" />
                </a>
              </Button>
              <Button asChild variant="outline" className="h-11 px-5 border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10">
                <a href={whatsappLink} target="_blank" rel="noreferrer">
                  {t.ctaSecondary} <Phone className="ml-2 h-4 w-4" />
                </a>
              </Button>
            </div>

            <div className="mt-6 text-xs text-primary-foreground/70">{t.trust}</div>
          </motion.div>
        </div>

        <div className="relative mx-auto w-full max-w-6xl px-5 pb-10 sm:px-8">
          <div className="grid gap-4 sm:grid-cols-3">
            {["Modular", "Safety Glass", "Tropical Finish"].map((k) => (
              <div
                key={k}
                className="rounded-2xl border border-primary-foreground/15 bg-background/10 px-4 py-4 text-primary-foreground backdrop-blur"
              >
                <div className="font-display text-2xl">{k}</div>
                <div className="mt-1 text-sm text-primary-foreground/75">
                  {lang === "id"
                    ? "Dibangun untuk operasional komersial."
                    : "Built for commercial operation."}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Advantages */}
      <SectionShell
        id="keunggulan"
        eyebrow={lang === "id" ? "Keunggulan" : "Advantages"}
        title={t.valueTitle}
        subtitle={t.valueSubtitle}
      >
        <div className="grid gap-4 md:grid-cols-2">
          {t.values.map((v) => (
            <Card key={v.title} className="rounded-3xl border-border/70 bg-card/80 p-6 backdrop-blur">
              <div className="flex items-start gap-4">
                <div className="grid h-10 w-10 place-items-center rounded-2xl bg-secondary text-secondary-foreground">
                  <Icon kind={v.icon} />
                </div>
                <div>
                  <div className="font-display text-3xl leading-[0.9]">{v.title}</div>
                  <div className="mt-2 text-sm text-muted-foreground">{v.desc}</div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </SectionShell>

      {/* Specs */}
      <SectionShell
        id="spesifikasi"
        eyebrow={lang === "id" ? "Spesifikasi" : "Specifications"}
        title={t.specTitle}
        subtitle={t.specSubtitle}
        tone="dark"
      >
        <div className="grid gap-4 lg:grid-cols-2">
          <Card className="rounded-3xl border-primary-foreground/15 bg-primary-foreground/5 p-6 text-primary-foreground">
            <div className="font-display text-3xl">{lang === "id" ? "Ringkasan" : "Summary"}</div>
            <p className="mt-2 text-sm text-primary-foreground/75">
              {lang === "id"
                ? "Bagian ini memakai angka/istilah contoh agar cepat jalan. Ganti dengan spesifikasi final Anda."
                : "This section uses placeholders for quick launch. Replace with your final product specs."}
            </p>
            <Separator className="my-5 bg-primary-foreground/15" />
            <div className="grid gap-3">
              {t.specs.map((s) => (
                <div key={s.k} className="flex flex-col gap-1 rounded-2xl border border-primary-foreground/10 bg-primary-foreground/5 p-4">
                  <div className="text-xs uppercase tracking-widest text-primary-foreground/70">{s.k}</div>
                  <div className="text-sm">{s.v}</div>
                  {s.note ? (
                    <div className="text-xs text-primary-foreground/60">{s.note}</div>
                  ) : null}
                </div>
              ))}
            </div>
          </Card>

          <Card className="rounded-3xl border-primary-foreground/15 bg-primary-foreground/5 p-6 text-primary-foreground">
            <div className="font-display text-3xl">{lang === "id" ? "Checklist kualitas" : "Quality checklist"}</div>
            <div className="mt-4 grid gap-3 text-sm text-primary-foreground/80">
              {[
                lang === "id" ? "Presisi rangka & alignment" : "Frame precision & alignment",
                lang === "id" ? "Kualitas coating & proteksi korosi" : "Coating quality & corrosion protection",
                lang === "id" ? "Safety glass & fitting" : "Safety glass & fitting",
                lang === "id" ? "Tegangan net & akses pintu" : "Net tension & door access",
                lang === "id" ? "Finishing lapangan & rekomendasi perawatan" : "Court finish & maintenance recommendation",
              ].map((x) => (
                <div key={x} className="flex items-start gap-3 rounded-2xl border border-primary-foreground/10 bg-primary-foreground/5 p-4">
                  <span className="mt-0.5 grid h-6 w-6 place-items-center rounded-lg bg-secondary text-secondary-foreground">
                    <Check className="h-4 w-4" />
                  </span>
                  <span>{x}</span>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </SectionShell>

      {/* Packages */}
      <SectionShell
        id="paket"
        eyebrow={lang === "id" ? "Paket" : "Packages"}
        title={t.packagesTitle}
        subtitle={t.packagesSubtitle}
      >
        <div className="grid gap-4 lg:grid-cols-3">
          {t.packages.map((p) => (
            <Card
              key={p.name}
              className={
                "relative rounded-3xl p-6 " +
                (p.highlight
                  ? "border-secondary/60 bg-card shadow-[0_30px_80px_-40px_color-mix(in_oklch,var(--secondary)_45%,transparent)]"
                  : "border-border/70 bg-card")
              }
            >
              {p.highlight ? (
                <div className="absolute -top-3 left-6">
                  <Badge className="bg-secondary text-secondary-foreground">
                    {lang === "id" ? "Rekomendasi" : "Recommended"}
                  </Badge>
                </div>
              ) : null}
              <div className="font-display text-4xl leading-[0.9]">{p.name}</div>
              <div className="mt-2 text-sm text-muted-foreground">{p.priceHint}</div>
              <Separator className="my-5" />
              <div className="grid gap-3 text-sm">
                {p.points.map((x) => (
                  <div key={x} className="flex items-start gap-3">
                    <span className="mt-0.5 grid h-6 w-6 place-items-center rounded-lg bg-secondary text-secondary-foreground">
                      <Check className="h-4 w-4" />
                    </span>
                    <span>{x}</span>
                  </div>
                ))}
              </div>
              <div className="mt-6">
                <Button asChild className={p.highlight ? "w-full bg-primary text-primary-foreground" : "w-full"}>
                  <a href={mailtoLink}>
                    {lang === "id" ? "Diskusikan" : "Discuss"} <Mail className="ml-2 h-4 w-4" />
                  </a>
                </Button>
              </div>
            </Card>
          ))}
        </div>
      </SectionShell>

      {/* Gallery */}
      <SectionShell
        id="galeri"
        eyebrow={lang === "id" ? "Galeri" : "Gallery"}
        title={
          lang === "id"
            ? "Lihat detail sistem"
            : "See the system details"
        }
        subtitle={
          lang === "id"
            ? "Contoh visual: pencahayaan malam, instalasi indoor, dan detail material."
            : "Visual examples: night lighting, indoor setup, and material details."
        }
      >
        <Card className="rounded-3xl border-border/70 bg-card/85 p-4 backdrop-blur">
          <Carousel className="w-full" opts={{ align: "start" }}>
            <CarouselContent>
              {[
                { src: galleryNight, alt: "Night lighting" },
                { src: galleryIndoor, alt: "Indoor arena" },
                { src: galleryDetail, alt: "Glass and mesh details" },
              ].map((img) => (
                <CarouselItem key={img.alt} className="md:basis-1/2 lg:basis-1/3">
                  <div className="p-1">
                    <div className="overflow-hidden rounded-2xl border border-border bg-background">
                      <img src={img.src} alt={img.alt} className="h-56 w-full object-cover" loading="lazy" />
                      <div className="px-4 py-3">
                        <div className="text-sm font-medium">{img.alt}</div>
                        <div className="mt-1 text-xs text-muted-foreground">
                          {lang === "id"
                            ? "Gambar ilustrasi—ganti dengan foto proyek Anda bila tersedia."
                            : "Illustrative image—replace with your project photos when available."}
                        </div>
                      </div>
                    </div>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="-left-3" />
            <CarouselNext className="-right-3" />
          </Carousel>
        </Card>
      </SectionShell>

      {/* Process */}
      <SectionShell
        id="proses"
        eyebrow={lang === "id" ? "Proses" : "Process"}
        title={t.processTitle}
        subtitle={t.processSubtitle}
        tone="dark"
      >
        <div className="grid gap-4 md:grid-cols-2">
          {t.steps.map((s) => (
            <Card
              key={s.title}
              className="rounded-3xl border-primary-foreground/15 bg-primary-foreground/5 p-6 text-primary-foreground"
            >
              <div className="flex items-start gap-4">
                <div className="grid h-10 w-10 place-items-center rounded-2xl bg-secondary text-secondary-foreground">
                  <Icon kind={s.icon} />
                </div>
                <div>
                  <div className="font-display text-3xl leading-[0.9]">{s.title}</div>
                  <div className="mt-2 text-sm text-primary-foreground/75">{s.desc}</div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </SectionShell>

      {/* FAQ */}
      <SectionShell
        id="faq"
        eyebrow={lang === "id" ? "FAQ" : "FAQ"}
        title={t.faqTitle}
        subtitle={t.faqSubtitle}
      >
        <Card className="rounded-3xl border-border/70 bg-card/85 p-2 backdrop-blur">
          <Accordion type="single" collapsible className="w-full">
            {t.faqs.map((f, idx) => (
              <AccordionItem key={f.q} value={`item-${idx}`} className="px-4">
                <AccordionTrigger className="text-left">
                  <span className="font-medium">{f.q}</span>
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground">{f.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Card>
      </SectionShell>

      {/* Contact */}
      <SectionShell
        id="kontak"
        eyebrow={lang === "id" ? "Kontak" : "Contact"}
        title={t.contactTitle}
        subtitle={t.contactSubtitle}
      >
        <div className="grid gap-6 lg:grid-cols-2">
          <Card className="rounded-3xl border-border/70 bg-card/85 p-6 backdrop-blur">
            <div className="font-display text-4xl leading-[0.9]">
              {lang === "id" ? "Kontak cepat" : "Quick contact"}
            </div>
            <p className="mt-2 text-sm text-muted-foreground">
              {lang === "id"
                ? "Gunakan salah satu channel di bawah. Kami biasanya merespons lebih cepat via WhatsApp."
                : "Use one of the channels below. We usually respond faster on WhatsApp."}
            </p>

            <div className="mt-6 grid gap-3">
              <Button asChild className="h-11 bg-secondary text-secondary-foreground hover:bg-secondary/90">
                <a href={whatsappLink} target="_blank" rel="noreferrer">
                  {t.ctaSecondary} <Phone className="ml-2 h-4 w-4" />
                </a>
              </Button>
              <Button asChild variant="outline" className="h-11">
                <a href={mailtoLink}>
                  Email <Mail className="ml-2 h-4 w-4" />
                </a>
              </Button>
            </div>

            <Separator className="my-6" />

            <div className="font-display text-3xl leading-[0.9]">{t.officeTitle}</div>
            <div className="mt-2 text-sm text-muted-foreground">{t.officeAddress}</div>

            <div className="mt-4 overflow-hidden rounded-2xl border border-border bg-background">
              <div className="relative aspect-[16/9]">
                <iframe
                  title={t.officeTitle}
                  src={mapEmbedSrc}
                  className="absolute inset-0 h-full w-full"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
              <div className="px-4 py-3">
                <a
                  className="text-sm font-medium underline underline-offset-4"
                  href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(t.officeAddress)}`}
                  target="_blank"
                  rel="noreferrer"
                >
                  {lang === "id" ? "Buka di Google Maps" : "Open in Google Maps"}
                </a>
              </div>
            </div>

            <Separator className="my-6" />
            <div className="text-xs text-muted-foreground">{t.form.note}</div>
          </Card>

          <Card className="rounded-3xl border-border/70 bg-card/85 p-6 backdrop-blur">
            <div className="font-display text-4xl leading-[0.9]">
              {lang === "id" ? "Kirim brief" : "Send a brief"}
            </div>

            <Form {...form}>
              <form
                className="mt-5 grid gap-3"
                onSubmit={form.handleSubmit((values) => {
                  const subject =
                    lang === "id"
                      ? `Permintaan Penawaran Lapangan Padel — ${values.company}`
                      : `Padel Court Quotation Request — ${values.company}`;

                  const body =
                    lang === "id"
                      ? `Halo SPORTMT GLOBAL TRADING,\n\nSaya ingin meminta penawaran lapangan padel.\n\nNama: ${values.name}\nPerusahaan/Klub: ${values.company}\nEmail: ${values.email}\nWhatsApp/Telepon: ${values.phone}\n\nKebutuhan/Brief:\n${values.message}\n\nTerima kasih.`
                      : `Hello SPORTMT GLOBAL TRADING,\n\nI would like to request a quotation for a padel court.\n\nName: ${values.name}\nCompany/Club: ${values.company}\nEmail: ${values.email}\nWhatsApp/Phone: ${values.phone}\n\nBrief:\n${values.message}\n\nThank you.`;

                  const to = "ganyongxiang05@gmail.com";
                  const href = `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

                  toast.success(lang === "id" ? "Membuka email draft…" : "Opening an email draft…");
                  window.location.href = href;
                })}
              >
                <div className="grid gap-3 sm:grid-cols-2">
                  <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem>
                        <FormControl>
                          <Input placeholder={t.form.name} {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="company"
                    render={({ field }) => (
                      <FormItem>
                        <FormControl>
                          <Input placeholder={t.form.company} {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                  <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormControl>
                          <Input placeholder={t.form.email} type="email" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="phone"
                    render={({ field }) => (
                      <FormItem>
                        <FormControl>
                          <Input placeholder={t.form.phone} {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <FormField
                  control={form.control}
                  name="message"
                  render={({ field }) => (
                    <FormItem>
                      <FormControl>
                        <Textarea placeholder={t.form.message} className="min-h-[120px]" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <Button type="submit" className="h-11 bg-primary text-primary-foreground">
                  {t.form.send} <ArrowRight className="ml-2 h-4 w-4" />
                </Button>

                <div className="grid gap-2 sm:grid-cols-2">
                  <Button
                    type="button"
                    variant="outline"
                    className="h-11"
                    onClick={async () => {
                      try {
                        await navigator.clipboard.writeText("+6285282666619");
                        toast.success(lang === "id" ? "Nomor WhatsApp disalin" : "WhatsApp number copied");
                      } catch {
                        toast.error(lang === "id" ? "Gagal menyalin" : "Copy failed");
                      }
                    }}
                  >
                    {lang === "id" ? "Salin WhatsApp" : "Copy WhatsApp"}
                  </Button>

                  <Button
                    type="button"
                    variant="outline"
                    className="h-11"
                    onClick={async () => {
                      try {
                        await navigator.clipboard.writeText("ganyongxiang05@gmail.com");
                        toast.success(lang === "id" ? "Email disalin" : "Email copied");
                      } catch {
                        toast.error(lang === "id" ? "Gagal menyalin" : "Copy failed");
                      }
                    }}
                  >
                    {lang === "id" ? "Salin Email" : "Copy Email"}
                  </Button>
                </div>
              </form>
            </Form>
          </Card>
        </div>
      </SectionShell>

      <footer className="border-t border-border bg-background">
        <div className="mx-auto w-full max-w-6xl px-5 py-10 text-sm text-muted-foreground sm:px-8">
          {t.footer}
        </div>
      </footer>
    </div>
  );
}
