"use client";

import { motion } from "motion/react";
import { 
  MapPin, Clock, Star, Instagram, UtensilsCrossed, CalendarDays, ExternalLink, 
  Ticket, ArrowRight, CheckCircle2, MessageCircle, TentTree, Users, Phone 
} from "lucide-react";

// --- REUSABLE COMPONENTS ---
const FadeIn = ({ children, delay = 0, className = "" }: any) => (
  <motion.div
    initial={{ opacity: 0, y: 25 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-50px" }}
    transition={{ duration: 0.6, delay, ease: [0.21, 0.47, 0.32, 0.98] }}
    className={className}
  >
    {children}
  </motion.div>
);

const Pill = ({ children, active, className="" }: any) => (
  <div className={`px-4 py-1.5 rounded-full text-sm font-bold whitespace-nowrap transition-colors ${active ? 'bg-sage text-white shadow-sm' : 'bg-surface text-taupe border border-sage-light hover:border-sage'} ${className}`}>
    {children}
  </div>
);

const SectionTitle = ({ title, subtitle }: any) => (
  <div className="text-center mb-12">
    <h2 className="text-3xl md:text-[2.5rem] font-extrabold text-ink mb-4 tracking-tight">{title}</h2>
    {subtitle && <p className="text-taupe text-lg max-w-2xl mx-auto">{subtitle}</p>}
  </div>
);

// --- MAIN PAGE ---
export default function KirakiraResto() {
  return (
    <div className="min-h-screen bg-cream overflow-hidden font-sans">
      
      {/* NAVBAR */}
      <nav className="fixed top-0 inset-x-0 z-50 bg-cream/90 backdrop-blur-md border-b border-sage-light/30">
        <div className="max-w-[1200px] mx-auto px-6 h-20 flex items-center justify-between">
          <a href="#" className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-sage flex items-center justify-center text-white font-extrabold text-lg leading-none tracking-tighter shadow-sm hover:scale-105 transition-transform">
              kk.
            </div>
            <div className="flex flex-col">
              <span className="font-extrabold text-ink leading-none text-xl lowercase tracking-tight">Kira Kira.</span>
              <span className="text-[9px] text-taupe uppercase tracking-widest font-bold mt-1">Resto & Cafe</span>
            </div>
          </a>
          <div className="hidden md:flex items-center gap-8 text-sm font-bold text-ink">
            <a href="#menu" className="hover:text-sage transition-colors">Menu</a>
            <a href="#playground" className="hover:text-sage transition-colors">Playground</a>
            <a href="#meeting" className="hover:text-sage transition-colors">Meeting Room</a>
            <a href="#promo" className="hover:text-sage transition-colors">Promo</a>
            <a href="#kontak" className="hover:text-sage transition-colors">Kontak</a>
          </div>
          <a href="#kontak" className="hidden sm:flex bg-sage hover:bg-sage-dark text-white px-6 py-2.5 rounded-full font-bold text-sm transition-all shadow-ambient hover:shadow-ambient-focus hover:-translate-y-0.5">
            Reservasi
          </a>
        </div>
      </nav>

      {/* HERO SECTION */}
      <section className="relative pt-32 pb-20 md:pt-40 md:pb-32 px-6 flex flex-col items-center justify-center min-h-[95vh]">
        {/* Soft Background Gradients */}
        <div className="absolute bottom-0 left-0 w-full h-[55vh] bg-gradient-to-t from-sage-dark/10 via-sage-light/20 to-transparent -z-10 pointer-events-none" />
        <div className="absolute top-20 flex justify-center w-full">
           <div className="w-[80vw] h-[40vw] max-w-[600px] max-h-[600px] bg-white blob-shape -z-20 blur-3xl opacity-60" />
        </div>
        <div className="absolute top-40 -left-20 w-[40vw] h-[40vw] bg-sage-light/60 blob-shape -z-10 blur-3xl opacity-50" />
        <div className="absolute bottom-10 -right-20 w-[35vw] h-[35vw] bg-gold/10 blob-shape -z-10 blur-3xl opacity-50" style={{ animationDelay: '2s' }} />

        <FadeIn className="text-center max-w-4xl mx-auto flex flex-col items-center">
          <div className="inline-flex items-center gap-2 bg-surface px-5 py-2.5 rounded-full shadow-sm border border-sage-light/50 mb-8 backdrop-blur-sm">
            <Star className="w-4 h-4 fill-gold text-gold" />
            <span className="text-sm font-bold text-ink hover:text-gold transition-colors cursor-pointer">4.5</span>
            <span className="text-taupe/30 px-1">·</span>
            <span className="text-sm text-taupe font-semibold hover:text-ink transition-colors cursor-pointer">1,772 Reviews</span>
            <span className="text-taupe/30 px-1">·</span>
            <span className="text-sm text-sage-dark font-bold flex items-center gap-1.5"><TentTree className="w-4 h-4"/> Kids Friendly</span>
          </div>
          
          <h1 className="text-6xl md:text-[6.5rem] font-extrabold text-ink tracking-tighter leading-[1] mb-6">
            Coffee O'Clock.
          </h1>
          
          <p className="text-lg md:text-xl text-taupe font-semibold mb-10 max-w-2xl">
            Cafe · Resto · Playground · Meeting Room · Tengah Kota Semarang
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto">
            <a href="#menu" className="w-full sm:w-auto bg-ink text-white px-8 py-4 rounded-full font-bold text-base hover:bg-taupe transition-colors flex items-center justify-center gap-2">
              <UtensilsCrossed className="w-4 h-4" />
              Lihat Menu
            </a>
            <a href="https://wa.me/628126025553?text=Halo%20Kirakira,%20saya%20ingin%20reservasi%20playground" target="_blank" rel="noreferrer" 
               className="w-full sm:w-auto bg-surface text-ink border border-sage-light px-8 py-4 rounded-full font-bold text-base hover:border-sage transition-colors flex items-center justify-center gap-2 shadow-sm relative overflow-hidden group">
              <span className="absolute inset-0 bg-sage-light/20 -translate-x-full group-hover:translate-x-0 transition-transform duration-300 ease-out" />
              <TentTree className="w-4 h-4 text-sage" />
              Reservasi Playground
            </a>
          </div>
        </FadeIn>
      </section>

      {/* ABOUT / VENUE */}
      <section className="py-24 px-6 relative">
        <div className="max-w-[800px] mx-auto text-center">
          <FadeIn>
            <h2 className="text-3xl md:text-[2.5rem] font-extrabold text-ink mb-6 tracking-tight leading-tight">
              Tempat WFC & Nongkrong Aman<br/> di Tengah Kota Semarang.
            </h2>
            <p className="text-lg text-taupe font-medium leading-relaxed mb-10">
              Kirakira is Semarang's family café in the heart of the city — a calm and aesthetically pleasing space designed for parents, kids, and remote workers alike. Indoor playground available, quiet meeting rooms, and an array of comforting menu options for everyone at the table.
            </p>
            <div className="flex flex-wrap justify-center gap-3 mb-12">
              <Pill active>Kids Friendly</Pill>
              <Pill active>Indoor Playground</Pill>
              <Pill>Private Meeting Room</Pill>
              <Pill>WFC Spot</Pill>
              <Pill>Dine-in</Pill>
            </div>
            <div className="inline-flex items-center gap-5 bg-surface px-8 py-5 rounded-[24px] shadow-sm border border-sage-light/50">
              <div className="bg-sage-light/30 p-3 rounded-full text-sage-dark"><Clock className="w-6 h-6" /></div>
              <div className="text-left">
                <div className="font-bold text-ink mb-0.5">Jam Operasional</div>
                <div className="text-taupe text-sm font-semibold">Mon–Fri 11:00–21:00 <span className="mx-2 opacity-40">|</span> Sat–Sun 11:00–22:00</div>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* MENU HIGHLIGHTS */}
      <section id="menu" className="py-24 px-6 max-w-[1200px] mx-auto">
        <FadeIn><SectionTitle title={<><span className="text-sage">Menu</span> Pilihan</>} subtitle="Pilihan menu favorit keluarga dari racikan dapur Kirakira." /></FadeIn>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            { name: "Nasi Goreng Kampoeng", desc: "Nasi goreng otentik dengan ayam, telur, dan kerupuk gurih.", price: "50.000", grad: "img-placeholder-food" },
            { name: "Chicken Katsu", desc: "Dada ayam renyah dilumuri saus spesial berpadu salad segar.", price: "55.000", grad: "img-placeholder-1" },
            { name: "Omurice Special", desc: "Nasi goreng bungkus omelet super lembut dengan saus demiglace.", price: "60.000", grad: "img-placeholder-taupe" },
            { name: "Sirloin Steak", desc: "Steak sapi pilihan juicy disajikan dengan potato wedges.", price: "75.000", grad: "img-placeholder-2" },
            { name: "Classic Caesar Salad", desc: "Salad segar dengan paduan dressing signature & dada ayam panggang.", price: "50.000", grad: "img-placeholder-sage" },
            { name: "Milkshake Vanilla", desc: "Minuman manis creamy pelepas dahaga untuk anak & dewasa.", price: "35.000", grad: "img-placeholder-food" }
          ].map((item, i) => (
            <FadeIn key={i} delay={i * 0.1}>
              <div className="bg-surface rounded-2xl p-4 shadow-ambient hover:shadow-ambient-focus transition-all duration-300 group flex flex-col h-full border border-sage-light/30">
                <div className={`aspect-[4/3] rounded-xl ${item.grad} mb-5 overflow-hidden relative border border-black/5`}>
                   <div className="absolute inset-0 bg-sage-dark/0 group-hover:bg-sage-dark/10 transition-colors duration-300"/>
                   <div className="absolute bottom-4 right-4 bg-surface text-ink text-sm font-bold px-4 py-1.5 rounded-full shadow-sm flex items-center">
                    Rp {item.price}
                   </div>
                </div>
                <div className="px-2 pb-2 flex-grow flex flex-col">
                  <h3 className="text-xl font-extrabold text-ink mb-2">{item.name}</h3>
                  <p className="text-sm text-taupe font-medium leading-relaxed">{item.desc}</p>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
        
        <FadeIn delay={0.2} className="mt-14 text-center">
          <a href="#" className="inline-flex items-center gap-2 bg-sage hover:bg-sage-dark text-white font-bold px-8 py-3 rounded-full transition-colors shadow-sm">
            Lihat Menu Lengkap <ArrowRight className="w-4 h-4"/>
          </a>
        </FadeIn>
      </section>

      {/* PLAYGROUND SECTION */}
      <section id="playground" className="my-24 py-24 px-6 bg-sage-dark text-white relative overflow-hidden mx-4 md:mx-auto max-w-[1300px] rounded-[32px] md:rounded-[48px] shadow-ambient-focus">
        <div className="absolute right-0 top-0 w-full md:w-1/2 h-full img-placeholder-sage opacity-20 -z-10 mix-blend-overlay"></div>
        <div className="max-w-[1100px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center z-10">
          <FadeIn>
            <div className="aspect-square md:aspect-[4/3] rounded-[24px] img-placeholder-playground shadow-ambient border-[8px] border-white/10 relative overflow-hidden group">
               <div className="absolute inset-0 flex items-center justify-center text-white/20 group-hover:scale-110 transition-transform duration-700">
                  <TentTree className="w-32 h-32" />
               </div>
            </div>
          </FadeIn>
          <FadeIn delay={0.2} className="space-y-8">
            <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight">Kids Playground</h2>
            <p className="text-lg text-sage-light font-medium leading-relaxed max-w-lg">
              Area indoor interaktif kami akan menjaga si kecil tetap aktif dan ceria dengan pengawasan nyaman sementara Anda menikmati waktu tenang.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-md">
              <div className="flex items-center gap-3 bg-white/10 px-4 py-3 rounded-[16px]"><CheckCircle2 className="text-gold w-5 h-5 flex-shrink-0"/><span className="font-bold text-sm tracking-wide">Kaos Kaki Wajib</span></div>
              <div className="flex items-center gap-3 bg-white/10 px-4 py-3 rounded-[16px]"><CheckCircle2 className="text-gold w-5 h-5 flex-shrink-0"/><span className="font-bold text-sm tracking-wide">Tersedia di Tempat</span></div>
              <div className="flex items-center gap-3 bg-white/10 px-4 py-3 rounded-[16px]"><CheckCircle2 className="text-gold w-5 h-5 flex-shrink-0"/><span className="font-bold text-sm tracking-wide">Kids Meal Promo</span></div>
              <div className="flex items-center gap-3 bg-white/10 px-4 py-3 rounded-[16px]"><CheckCircle2 className="text-gold w-5 h-5 flex-shrink-0"/><span className="font-bold text-sm tracking-wide">Surcharge Rp 25k*</span></div>
            </div>
            <p className="text-xs font-semibold text-sage-light/60 tracking-wider uppercase">*Surcharge khusus non-Kids Meal order</p>
            <div className="pt-2">
              <a href="https://wa.me/628126025553?text=Halo%20Kirakira,%20saya%20ingin%20tanya%20tentang%20Playground" target="_blank" rel="noreferrer" 
                 className="inline-flex items-center gap-2 bg-white text-sage-dark px-8 py-4 rounded-full font-extrabold hover:bg-cream transition-colors shadow-lg">
                 <MessageCircle className="w-5 h-5"/> Tanya via WhatsApp
              </a>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* MEETING ROOM & WFC */}
      <section id="meeting" className="py-24 px-6 max-w-[1200px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center flex-col-reverse lg:flex-row-reverse">
          <FadeIn className="space-y-8 lg:pl-10 order-1 lg:order-2">
            <h2 className="text-4xl md:text-[2.75rem] font-extrabold text-ink tracking-tight leading-tight">Meeting Room & Work From Cafe</h2>
            <p className="text-lg font-medium text-taupe leading-relaxed">
              Didesain bagi profesional yang mencari ketenangan. Ruang meeting private tersedia dengan koneksi stabil, seating ergonomis, dan hidangan untuk mendukung fokus kerja Anda.
            </p>
            <div className="flex flex-wrap gap-3">
               <Pill active>Private Room</Pill>
               <Pill>Fast / Stable WiFi</Pill>
               <Pill>Cozy Seating</Pill>
               <Pill>Parkir Luas</Pill>
            </div>
            <div className="pt-4">
               <a href="https://wa.me/628126025553?text=Halo%20Kirakira,%20saya%20ingin%20booking%20Meeting%20Room" target="_blank" rel="noreferrer" 
                  className="inline-flex items-center gap-2 bg-ink hover:bg-taupe text-white px-8 py-4 rounded-full font-bold transition-all shadow-ambient">
                  <CalendarDays className="w-5 h-5"/> Booking Meeting Room
               </a>
            </div>
          </FadeIn>
          <FadeIn delay={0.2} className="order-2 lg:order-1">
            <div className="aspect-square rounded-[32px] img-placeholder-meeting shadow-ambient relative overflow-hidden flex items-center justify-center">
               <Users className="w-32 h-32 text-taupe/10" />
            </div>
          </FadeIn>
        </div>
      </section>

      {/* PROMO & REWARD */}
      <section id="promo" className="py-20 px-6 max-w-[1000px] mx-auto">
        <FadeIn><SectionTitle title="Promo & Reward" /></FadeIn>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Voucher */}
          <FadeIn>
            <div className="bg-surface rounded-2xl p-8 shadow-ambient border-2 border-dashed border-sage relative overflow-hidden flex flex-col justify-between h-full group hover:shadow-ambient-focus hover:-translate-y-1 transition-all">
               <div className="absolute -right-12 -top-12 w-40 h-40 bg-sage-light rounded-full opacity-50 group-hover:scale-110 transition-transform"></div>
               <div className="relative z-10">
                 <div className="flex items-center gap-2 text-sage font-extrabold tracking-widest text-xs mb-4"><Ticket className="w-5 h-5"/> <span>VOUCHER</span></div>
                 <h3 className="text-4xl font-extrabold text-ink mb-3 break-words">Rp 50.000</h3>
                 <p className="text-taupe text-sm font-medium mb-8">Dining Voucher Spesial. Bawa keluarga dan nikmati minimal order Rp 200.000.</p>
               </div>
               <div className="flex items-center justify-between mt-4 pb-2 border-b border-sage-light relative z-10">
                 <span className="text-xs font-bold text-taupe tracking-wider">VALID UNTIL MAY 2026</span>
                 <a href="#" className="font-extrabold text-sage-dark text-sm inline-flex items-center gap-1 hover:text-sage transition-colors">Klaim <ArrowRight className="w-4 h-4"/></a>
               </div>
            </div>
          </FadeIn>
          
          {/* Reward */}
          <FadeIn delay={0.2}>
            <div className="bg-ink rounded-2xl p-8 shadow-ambient relative overflow-hidden flex flex-col justify-between h-full text-white group hover:shadow-ambient-focus hover:-translate-y-1 transition-all">
               <div className="absolute -left-12 -bottom-12 w-40 h-40 bg-taupe/30 rounded-full opacity-50 group-hover:scale-110 transition-transform"></div>
               <div className="relative z-10">
                 <div className="flex items-center gap-2 text-gold font-extrabold tracking-widest text-xs mb-4"><Star className="w-5 h-5 fill-gold"/> <span>REWARD</span></div>
                 <h3 className="text-4xl font-extrabold mb-3">Road to 10K</h3>
                 <p className="text-[#C2C8BE] text-sm font-medium mb-8">Dapatkan kejutan menarik dan menu gratis bagi pengikut setia Instagram kami.</p>
               </div>
               <div className="flex items-center justify-between mt-4 pb-2 border-b border-white/20 relative z-10">
                 <span className="text-xs font-bold text-[#C2C8BE] tracking-wider">IG EXCLUSIVE</span>
                 <a href="https://instagram.com/" target="_blank" className="font-extrabold text-gold text-sm inline-flex items-center gap-1 hover:text-white transition-colors">Follow <ExternalLink className="w-4 h-4"/></a>
               </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* EVENTS & OCCASIONS */}
      <section className="py-24 px-6 max-w-[1200px] mx-auto">
        <FadeIn><SectionTitle title="Untuk Setiap Momen" subtitle="Rayakan momen indah dan pertemuan tak terlupakan bersama kami." /></FadeIn>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
           {[
             { title: "Birthday Party", desc: "Rayakan ulang tahun si kecil bebas rewel dengan paket venue playground, hidangan nikmat, dan dekorasi manis.", icon: Gift},
             { title: "Family Gathering", desc: "Akomodasi ruang santai bagi keluarga besar, memastikan kehangatan berpusat pada tiap meja makan Anda.", icon: Heart },
             { title: "Corporate Event", desc: "Meeting room dan lounge lapang dilengkapi fasilitas WiFi dan proyektor guna menunjang produktivitas tim.", icon: Briefcase }
           ].map((ev, i)=> (
             <FadeIn key={i} delay={i*0.1} className="h-full">
               <div className="bg-surface border border-sage-light/40 rounded-2xl p-8 h-full flex flex-col hover:-translate-y-1 hover:border-sage-dark/30 transition-all shadow-sm hover:shadow-ambient group">
                 <div className="w-14 h-14 bg-sage rounded-full flex items-center justify-center mb-6 text-white group-hover:bg-sage-dark transition-colors shadow-sm">
                    <CalendarDays className="w-6 h-6" />
                 </div>
                 <h3 className="text-2xl font-extrabold text-ink mb-3">{ev.title}</h3>
                 <p className="text-taupe text-sm font-medium leading-relaxed flex-grow mb-8">{ev.desc}</p>
                 <a href="https://wa.me/628126025553?text=Halo%20Kirakira,%20saya%20tertarik%20dengan%20paket%20event" target="_blank" className="font-bold text-sage-dark inline-flex items-center gap-1.5 group-hover:gap-2.5 transition-all text-sm">
                   Tanya Paket Event <ArrowRight className="w-4 h-4"/>
                 </a>
               </div>
             </FadeIn>
           ))}
        </div>
      </section>

      {/* GALLERY ATMOSPHERE */}
      <section id="gallery" className="py-20 px-6 max-w-[1200px] mx-auto">
        <FadeIn><SectionTitle title="Meresapi Suasana" /></FadeIn>
        <div className="columns-1 sm:columns-2 md:columns-3 gap-6 space-y-6">
          {[
            { id: 1, height: 'h-72', style: 'img-placeholder-1' },
            { id: 2, height: 'h-96', style: 'img-placeholder-taupe' },
            { id: 3, height: 'h-64', style: 'img-placeholder-sage' },
            { id: 4, height: 'h-80', style: 'img-placeholder-2' },
            { id: 5, height: 'h-[18rem]', style: 'img-placeholder-food' },
            { id: 6, height: 'h-[22rem]', style: 'img-placeholder-meeting' }
          ].map((item: any, i: number)=> (
            <FadeIn key={i} delay={(i%3)*0.1}>
              <div className={`w-full rounded-2xl overflow-hidden break-inside-avoid shadow-sm hover:shadow-ambient transition-shadow border border-sage-light/20 ${item.height} ${item.style}`}></div>
            </FadeIn>
          ))}
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-24 px-6 bg-surface border-y border-sage-light/30">
        <div className="max-w-[1200px] mx-auto">
          <FadeIn><SectionTitle title="Kata Mereka" /></FadeIn>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <FadeIn delay={0.1}>
              <div className="bg-cream rounded-2xl p-8 relative shadow-sm border border-sage-light/40 h-full">
                <div className="text-sage text-[5rem] font-serif absolute -top-2 right-6 opacity-20">"</div>
                <div className="flex items-center gap-1 mb-6 text-gold"><Star className="w-4 h-4 fill-gold"/><Star className="w-4 h-4 fill-gold"/><Star className="w-4 h-4 fill-gold"/><Star className="w-4 h-4 fill-gold"/><Star className="w-4 h-4 fill-gold"/></div>
                <p className="text-ink font-semibold leading-relaxed italic mb-8 relative z-10">"Cocok banget buat yang punya balita — playground-nya luas seru dan suasananya bener-bener nyaman untuk keluarga."</p>
                <div className="font-extrabold text-sm text-ink">— Noval Yusuf M.</div>
              </div>
            </FadeIn>
            <FadeIn delay={0.2}>
              <div className="bg-cream rounded-2xl p-8 relative shadow-sm border border-sage-light/40 h-full flex flex-col">
                <div className="text-sage text-[5rem] font-serif absolute -top-2 right-6 opacity-20">"</div>
                <div className="flex items-center gap-1 mb-6 text-gold"><Star className="w-4 h-4 fill-gold"/><Star className="w-4 h-4 fill-gold"/><Star className="w-4 h-4 fill-gold"/><Star className="w-4 h-4 fill-gold"/><Star className="w-4 h-4 fill-gold"/></div>
                <p className="text-ink font-semibold leading-relaxed italic mb-8 relative z-10 flex-grow">"First impression malam itu tenang banget. Café ini tidak berisik layaknya bar, super cocok untuk nongkrong santai."</p>
                <div className="font-extrabold text-sm text-ink">— Adyqa Zayn</div>
              </div>
            </FadeIn>
            <FadeIn delay={0.3}>
              <div className="bg-cream rounded-2xl p-8 relative shadow-sm border border-sage-light/40 h-full flex flex-col">
                <div className="text-sage text-[5rem] font-serif absolute -top-2 right-6 opacity-20">"</div>
                <div className="flex items-center gap-1 mb-6 text-gold"><Star className="w-4 h-4 fill-gold"/><Star className="w-4 h-4 fill-gold"/><Star className="w-4 h-4 fill-gold"/><Star className="w-4 h-4 fill-gold"/><Star className="w-4 h-4 fill-gold"/></div>
                <p className="text-ink font-semibold leading-relaxed italic mb-8 relative z-10 flex-grow">"Tempat wfc yang bagus untuk semua kalangan. Family, anak muda, makanannya juga enak sekali."</p>
                <div className="font-extrabold text-sm text-ink">— Local Guide</div>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* CONTACT & FOOTER */}
      <footer id="kontak" className="bg-cream pt-24 pb-12 px-6 border-t-[12px] border-sage">
        <div className="max-w-[1200px] mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 mb-16">
            <FadeIn>
              <div className="flex justify-center md:justify-start items-center gap-4 mb-6">
                <div className="w-14 h-14 rounded-full bg-sage flex items-center justify-center text-white font-extrabold text-2xl leading-none tracking-tighter shadow-sm w-fit">
                  kk.
                </div>
                <h2 className="text-4xl font-extrabold text-ink tracking-tight lowercase">kira kira.</h2>
              </div>
              <p className="text-taupe text-lg font-medium mb-10 max-w-sm text-center md:text-left leading-relaxed">
                Coffee O'Clock. Cafe, Resto, Kids Playground & Meeting Room Semarang.
              </p>
              <div className="flex flex-wrap gap-4 justify-center md:justify-start">
                 <a href="https://maps.google.com/?q=Kirakira+Resto+Cafe+Semarang" target="_blank" rel="noreferrer" 
                    className="bg-surface border border-sage-light px-6 py-3.5 justify-center rounded-full text-ink font-bold flex items-center gap-2 hover:bg-sage hover:border-sage hover:text-white transition-all shadow-sm">
                    <MapPin className="w-4 h-4" /> Buka Google Maps
                 </a>
                 <a href="https://wa.me/628126025553" target="_blank" rel="noreferrer"
                    className="bg-ink text-white px-6 py-3.5 rounded-full justify-center font-bold flex items-center gap-2 hover:bg-sage transition-colors shadow-sm cursor-pointer">
                    <Phone className="w-4 h-4" /> WA Kami
                 </a>
              </div>
            </FadeIn>

            <FadeIn delay={0.2} className="space-y-8 flex flex-col md:items-start max-w-sm mx-auto md:mx-0">
              <div className="flex gap-4 items-start w-full cursor-pointer group">
                 <div className="bg-surface border border-sage-light p-3.5 rounded-full text-sage h-fit group-hover:bg-sage group-hover:text-white transition-colors"><MapPin className="w-5 h-5"/></div>
                 <div>
                   <h4 className="font-extrabold text-ink mb-1 text-sm tracking-wide uppercase">Alamat</h4>
                   <p className="text-taupe font-medium leading-relaxed">Jl. Taman Ade Irma Suryani Nasution No.10, Sekayu, Semarang Tengah 50132</p>
                 </div>
              </div>
              <div className="flex gap-4 items-start w-full cursor-pointer group">
                 <div className="bg-surface border border-sage-light p-3.5 rounded-full text-sage h-fit group-hover:bg-sage group-hover:text-white transition-colors"><Clock className="w-5 h-5"/></div>
                 <div>
                   <h4 className="font-extrabold text-ink mb-1 text-sm tracking-wide uppercase">Jam Buka</h4>
                   <p className="text-taupe font-medium leading-relaxed">Senin – Jumat : 11.00 – 21.00<br/>Sabtu – Minggu : 11.00 – 22.00</p>
                 </div>
              </div>
            </FadeIn>
          </div>

          <div className="pt-8 border-t border-sage-light/50 flex flex-col md:flex-row justify-between items-center gap-6">
            <p className="text-sm font-bold text-taupe text-center md:text-left">© 2026 Kirakira Resto & Cafe Semarang.</p>
            <div className="flex flex-wrap justify-center md:justify-end items-center gap-6 text-sm font-bold text-ink">
              <a href="#menu" className="hover:text-sage transition-colors">Menu</a>
              <a href="#playground" className="hover:text-sage transition-colors">Playground</a>
              <a href="#promo" className="hover:text-sage transition-colors">Promo</a>
              <a href="https://instagram.com/kirakiraresto" target="_blank" rel="noreferrer" className="hover:text-sage inline-flex items-center gap-2 transition-colors">
                <Instagram className="w-4 h-4"/> Instagram
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}

// Icons fallbacks
const Gift = ({className}:any) => <svg className={className} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 12 20 22 4 22 4 12"></polyline><rect x="2" y="7" width="20" height="5"></rect><line x1="12" y1="22" x2="12" y2="7"></line><path d="M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7z"></path><path d="M12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z"></path></svg>;
const Heart = ({className}:any) => <svg className={className} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"></path></svg>;
const Briefcase = ({className}:any) => <svg className={className} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="14" x="2" y="7" rx="2" ry="2"></rect><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path></svg>;
