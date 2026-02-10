"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Wrench, Gauge, Car, Zap, MapPin, Phone, Instagram, CheckCircle2, Menu, X, ChevronRight, Cpu, ScanLine, Tag, Calendar, Trophy } from "lucide-react";
import Image from "next/image";

// --- ÁREA DE CONFIGURAÇÃO (Edite aqui) ---
const CONFIG = {
  nomeOficina: "NOME DA OFICINA", 
  destaqueNome: "RACING",         
  slogan: "Performance e Precisão Automotiva",
  instagram: "@seuinstagram",
  whatsapp: "5500000000000",      
  endereco: "Av. Principal, 123 - Centro",
};

// --- PROMOÇÕES (Preços Isca) ---
const promos = [
  { servico: "Alinhamento 3D", preco: "69,99", obs: "A partir de" },
  { servico: "Troca de Óleo", preco: "69,90", obs: "A partir de (c/ filtro)" },
  { servico: "Higienização Ar", preco: "79,90", obs: "Oxi-Sanitização" },
  { servico: "Check-up Geral", preco: "GRÁTIS", obs: "Na realização de serviço" },
];

// --- EVENTOS REALIZADOS ---
// --- EVENTOS REALIZADOS (Fotos Corrigidas) ---
const events = [
  { 
    id: 1, 
    date: "12/DEZ", 
    title: "Encontro de Rebaixados", 
    desc: "Mais de 200 carros reunidos no pátio da oficina.",
    // Foto de um encontro de carros/frente de carro baixo
    img: "https://images.unsplash.com/photo-1532974297617-c0f05fe48bff?q=80&w=800" 
  },
  { 
    id: 2, 
    date: "25/NOV", 
    title: "Track Day Interlagos", 
    desc: "Nossa equipe dando suporte técnico nos boxes.",
    // Foto de carro na pista
    img: "https://images.unsplash.com/photo-1552176625-e47ff529b595?q=80&w=800"
  },
  { 
    id: 3, 
    date: "15/OUT", 
    title: "Curso de Mecânica Básica", 
    desc: "Workshop gratuito para clientes e entusiastas.",
    // Foto de mecânico mexendo na roda/motor (sem mar dessa vez!)
    img: "https://images.unsplash.com/photo-1487754180451-c456f719a1fc?q=80&w=800"
  },
];

const services = [
  { title: "Mecânica Geral", desc: "Diagnóstico completo de motor, freios, suspensão e sistemas de transmissão.", icon: <Wrench className="w-8 h-8" /> },
  { title: "Injeção Eletrônica", desc: "Limpeza de bicos, scanner avançado e acerto de injeção programável.", icon: <Gauge className="w-8 h-8" /> },
  { title: "Scanner Automotivo", desc: "Identificação precisa de falhas em sensores e módulos eletrônicos.", icon: <ScanLine className="w-8 h-8" /> },
  { title: "Alinhamento 3D", desc: "Geometria computadorizada para garantir estabilidade e economia de pneus.", icon: <Car className="w-8 h-8" /> },
  { title: "Troca de Óleo", desc: "Lubrificantes de alta performance e filtros originais para seu motor.", icon: <CheckCircle2 className="w-8 h-8" /> },
  { title: "Elétrica Geral", desc: "Manutenção em alternadores, baterias, iluminação e acessórios.", icon: <Zap className="w-8 h-8" /> },
];

export default function Home() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <main className="min-h-screen bg-racing-black text-white selection:bg-racing-red selection:text-white font-sans">
      
      {/* --- NAVBAR --- */}
      <nav className="fixed w-full z-50 bg-racing-black/90 backdrop-blur-md border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-racing-red rounded skew-x-[-12deg] flex items-center justify-center">
              <span className="font-bold text-xl italic text-white skew-x-[12deg]">{CONFIG.nomeOficina.charAt(0)}</span>
            </div>
            <span className="text-2xl font-bold tracking-tighter italic uppercase">
              {CONFIG.nomeOficina.replace(CONFIG.destaqueNome, "")} <span className="text-racing-red">{CONFIG.destaqueNome}</span>
            </span>
          </div>

          <div className="hidden md:flex gap-8 text-sm font-bold uppercase tracking-wider text-gray-300 items-center">
            <a href="#ofertas" className="text-racing-red hover:text-white transition-colors animate-pulse">Ofertas</a>
            <a href="#servicos" className="hover:text-racing-red transition-colors">Serviços</a>
            <a href="#eventos" className="hover:text-racing-red transition-colors">Eventos</a>
            <a href="#contato" className="hover:text-racing-red transition-colors">Contato</a>
            
            <button className="bg-racing-red hover:bg-red-700 text-white px-6 py-2 rounded skew-x-[-12deg] transition-all transform hover:scale-105">
              <span className="skew-x-[12deg] inline-flex items-center gap-2">
                <Instagram size={18} /> {CONFIG.instagram}
              </span>
            </button>
          </div>

          <button className="md:hidden text-white" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {isMenuOpen && (
          <div className="md:hidden bg-racing-carbon border-b border-white/10 p-4 absolute w-full">
            <div className="flex flex-col gap-4 text-center font-bold">
              <a href="#ofertas" onClick={() => setIsMenuOpen(false)} className="py-2 text-racing-red">VER OFERTAS</a>
              <a href="#servicos" onClick={() => setIsMenuOpen(false)} className="py-2 hover:text-racing-red">Serviços</a>
              <a href="#eventos" onClick={() => setIsMenuOpen(false)} className="py-2 hover:text-racing-red">Eventos</a>
              <a href="#contato" onClick={() => setIsMenuOpen(false)} className="py-2 hover:text-racing-red">Agendar</a>
            </div>
          </div>
        )}
      </nav>

      {/* --- HERO SECTION --- */}
      <section className="relative h-[85vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?q=80&w=2000')] bg-cover bg-center" />
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-transparent" />
        <div className="absolute inset-0 bg-grid-pattern opacity-20 pointer-events-none" />

        <div className="relative z-10 max-w-7xl mx-auto px-6 w-full grid md:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-block bg-racing-red px-3 py-1 mb-6 skew-x-[-12deg]">
              <span className="text-white font-bold text-xs uppercase tracking-widest skew-x-[12deg]">
                Especialistas Automotivos
              </span>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-extrabold mb-6 leading-[0.9] italic uppercase">
              SUA OFICINA <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-racing-red to-white">
                DE CONFIANÇA.
              </span>
            </h1>
            
            <p className="text-gray-400 text-lg md:text-xl mb-8 max-w-lg border-l-4 border-racing-red pl-4">
              {CONFIG.slogan}
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <a href="#ofertas" className="bg-racing-red text-white px-8 py-4 font-bold text-lg hover:bg-red-700 transition-all skew-x-[-12deg] flex items-center justify-center group shadow-lg shadow-red-900/40">
                <span className="skew-x-[12deg] flex items-center gap-2">
                  Ver Promoções <Tag className="w-5 h-5"/>
                </span>
              </a>
              <a href="#contato" className="border border-white/20 bg-white/5 backdrop-blur-sm text-white px-8 py-4 font-bold text-lg hover:bg-white/10 transition-all skew-x-[-12deg] flex items-center justify-center">
                <span className="skew-x-[12deg]">ENTRAR EM CONTATO</span>
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* --- OFERTAS --- */}
      <section id="ofertas" className="py-16 bg-racing-carbon border-y border-white/5 relative overflow-hidden">
        <div className="absolute inset-0 opacity-5" style={{backgroundImage: "repeating-linear-gradient(45deg, #000 25%, transparent 25%, transparent 75%, #000 75%, #000), repeating-linear-gradient(45deg, #000 25%, #202020 25%, #202020 75%, #000 75%, #000)", backgroundPosition: "0 0, 10px 10px", backgroundSize: "20px 20px"}}></div>
        
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="flex flex-col md:flex-row items-center justify-between mb-12">
             <h2 className="text-3xl md:text-4xl font-black italic uppercase flex items-center gap-3">
               <span className="text-racing-red animate-pulse">⚡</span> Ofertas Relâmpago
             </h2>
             <p className="text-gray-400 text-sm mt-2 md:mt-0">*Promoções por tempo limitado. Consulte condições.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {promos.map((promo, index) => (
              <motion.div 
                key={index}
                whileHover={{ scale: 1.05 }}
                className="bg-racing-black border-2 border-dashed border-white/20 p-6 rounded-lg relative group hover:border-racing-red transition-colors"
              >
                <div className="absolute -left-3 top-1/2 w-6 h-6 bg-racing-carbon rounded-full -translate-y-1/2"></div>
                <div className="absolute -right-3 top-1/2 w-6 h-6 bg-racing-carbon rounded-full -translate-y-1/2"></div>

                <div className="text-center">
                  <h3 className="text-gray-300 font-bold uppercase tracking-wider text-sm mb-2">{promo.servico}</h3>
                  <div className="flex items-center justify-center gap-1 text-racing-red">
                    <span className="text-xs text-gray-500 font-normal">{promo.obs.includes("A partir") ? "R$" : ""}</span>
                    <span className="text-4xl font-black italic">{promo.preco}</span>
                  </div>
                  <p className="text-xs text-gray-500 mt-2">{promo.obs}</p>
                  
                  <a href={`https://wa.me/${CONFIG.whatsapp}?text=Olá, vi a promoção de ${promo.servico} por ${promo.preco} no site!`} target="_blank" className="mt-4 block w-full bg-white/10 hover:bg-racing-red text-white py-2 rounded text-sm font-bold uppercase transition-colors">
                    Eu Quero
                  </a>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* --- STATS BAR --- */}
      <section className="bg-racing-red py-8 relative z-20 shadow-[0_0_50px_rgba(239,68,68,0.3)]">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8 text-center divide-x divide-white/20">
          <div>
            <span className="block text-3xl font-black italic text-white">+4.000</span>
            <span className="text-sm font-bold uppercase text-white/90">Seguidores</span>
          </div>
          <div>
            <span className="block text-3xl font-black italic text-white">100%</span>
            <span className="text-sm font-bold uppercase text-white/90">Aprovado</span>
          </div>
          <div>
            <span className="block text-3xl font-black italic text-white">Top 1</span>
            <span className="text-sm font-bold uppercase text-white/90">Da Região</span>
          </div>
          <div>
            <span className="block text-3xl font-black italic text-white">24h</span>
            <span className="text-sm font-bold uppercase text-white/90">Suporte</span>
          </div>
        </div>
      </section>

      {/* --- SERVIÇOS --- */}
      <section id="servicos" className="py-24 px-6 bg-racing-black relative">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-black italic mb-4 uppercase">
              O que <span className="text-racing-red">Fazemos</span>
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Soluções completas para a manutenção e performance do seu veículo.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group bg-racing-carbon border border-white/5 p-8 hover:border-racing-red/50 transition-all hover:-translate-y-2 relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                  {item.icon}
                </div>
                <div className="w-14 h-14 bg-racing-black rounded-lg flex items-center justify-center text-racing-red mb-6 border border-white/10 group-hover:scale-110 transition-transform">
                  {item.icon}
                </div>
                <h3 className="text-xl font-bold mb-3 italic uppercase">{item.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{item.desc}</p>
                <div className="w-12 h-1 bg-racing-red mt-6 group-hover:w-full transition-all duration-500" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* --- DIFERENCIAL --- */}
      <section id="sobre" className="py-24 bg-racing-carbon border-y border-white/5">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
          <div className="relative h-[400px] md:h-[500px] rounded-lg overflow-hidden skew-x-[-3deg] border-4 border-white/5">
            <Image 
              src="https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?q=80&w=1000"
              alt="Mecânico trabalhando"
              fill
              className="object-cover hover:scale-110 transition-transform duration-700"
            />
          </div>
          
          <div>
            <h2 className="text-3xl md:text-4xl font-black italic mb-6 uppercase">
              Qualidade que você <br/><span className="text-racing-red">Pode Confiar</span>
            </h2>
            <div className="space-y-6">
              <div className="flex gap-4">
                <div className="bg-racing-black p-3 h-fit rounded text-racing-red border border-white/10"><Cpu size={24} /></div>
                <div>
                  <h4 className="font-bold text-lg text-white">Equipamentos Modernos</h4>
                  <p className="text-gray-400 text-sm">Utilizamos scanners e ferramentas de última geração para diagnósticos precisos.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="bg-racing-black p-3 h-fit rounded text-racing-red border border-white/10"><CheckCircle2 size={24} /></div>
                <div>
                  <h4 className="font-bold text-lg text-white">Garantia de Serviço</h4>
                  <p className="text-gray-400 text-sm">Todas as manutenções acompanham garantia e nota fiscal para sua segurança.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- NOVA SEÇÃO: EVENTOS REALIZADOS --- */}
      <section id="eventos" className="py-24 bg-racing-black relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row items-end justify-between mb-12">
            <div>
              <div className="inline-flex items-center gap-2 text-racing-red font-bold uppercase tracking-widest text-sm mb-2">
                <Trophy size={16} /> Lifestyle Automotivo
              </div>
              <h2 className="text-3xl md:text-5xl font-black italic uppercase">
                Na Pista & <br/> <span className="text-transparent bg-clip-text bg-gradient-to-r from-racing-red to-white">Nos Encontros</span>
              </h2>
            </div>
            <p className="text-gray-400 max-w-sm text-right mt-4 md:mt-0">
              Não somos apenas uma oficina. Vivemos a cultura automotiva junto com nossos clientes e amigos.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {events.map((event) => (
              <div key={event.id} className="group relative h-[400px] rounded-xl overflow-hidden border border-white/10 cursor-pointer">
                {/* Foto do Evento */}
                <Image 
                  src={event.img}
                  alt={event.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                
                {/* Overlay (Sombra) */}
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />
                
                {/* Conteúdo */}
                <div className="absolute bottom-0 left-0 p-8 w-full">
                  <div className="bg-racing-red w-fit px-3 py-1 mb-4 rounded skew-x-[-12deg]">
                    <span className="text-white font-black text-sm uppercase skew-x-[12deg] flex items-center gap-2">
                      <Calendar size={14} /> {event.date}
                    </span>
                  </div>
                  <h3 className="text-2xl font-bold italic uppercase mb-2 group-hover:text-racing-red transition-colors">{event.title}</h3>
                  <p className="text-gray-300 text-sm">{event.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- FOOTER --- */}
      <footer id="contato" className="bg-racing-black pt-24 pb-12 border-t border-white/10 relative overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-racing-red/20 blur-[120px] pointer-events-none" />

        <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
          <h2 className="text-3xl md:text-5xl font-black italic mb-8 uppercase">
            Agende sua revisão.
          </h2>
          <p className="text-xl text-gray-300 mb-10">
            Entre em contato agora mesmo e garanta o melhor cuidado para o seu veículo.
          </p>
          
          <a href={`https://wa.me/${CONFIG.whatsapp}`} target="_blank" className="bg-[#25D366] text-white px-10 py-5 rounded-full font-bold text-xl hover:bg-[#1ebc57] transition-all transform hover:scale-105 inline-flex items-center gap-3 shadow-lg shadow-green-900/20">
            <Phone size={24} /> Falar no WhatsApp
          </a>

          <div className="mt-20 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center text-gray-500 text-sm">
            <div className="flex items-center gap-2 mb-4 md:mb-0">
              <MapPin size={16} className="text-racing-red" />
              <span>{CONFIG.endereco}</span>
            </div>
            <p>© 2026 {CONFIG.nomeOficina}. Todos os direitos reservados.</p>
          </div>
        </div>
      </footer>
    </main>
  );
}