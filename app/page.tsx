'use client'
import React from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Leaf, ChevronRight, Globe, MessageSquare, CheckCircle, XCircle, ArrowRight } from 'lucide-react';

export default function LandingPage() {
  const router = useRouter();

  // Функция для плавной прокрутки к секциям
  const scrollTo = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans">
      
      {/* 1. NAVBAR */}
      <nav className="flex justify-between items-center px-8 py-5 max-w-7xl mx-auto sticky top-0 bg-white/80 backdrop-blur-md z-50">
        <div className="flex items-center gap-2 cursor-pointer" onClick={() => window.scrollTo({top: 0, behavior: 'smooth'})}>
          <Leaf className="text-emerald-500" size={28} />
          <span className="text-2xl font-bold tracking-tighter text-emerald-950 uppercase">QOSYU</span>
        </div>
        
        <div className="hidden md:flex gap-8 text-sm font-medium text-slate-600">
          <button onClick={() => scrollTo('solutions')} className="hover:text-emerald-600 transition">Solutions</button>
          <button onClick={() => scrollTo('impact')} className="hover:text-emerald-600 transition">Impact</button>
          <button onClick={() => scrollTo('pricing')} className="hover:text-emerald-600 transition">Pricing</button>
          <button onClick={() => scrollTo('about')} className="hover:text-emerald-600 transition">About Us</button>
        </div>

        <Link href="/dashboard" className="bg-emerald-500 text-white px-6 py-2.5 rounded-full font-semibold hover:bg-emerald-600 transition shadow-lg shadow-emerald-200">
          Join Now
        </Link>
      </nav>

      {/* 2. HERO SECTION */}
      <section id="about" className="max-w-7xl mx-auto px-8 py-20 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div>
          <div className="inline-flex items-center gap-2 bg-emerald-50 text-emerald-700 px-3 py-1 rounded-full text-xs font-bold mb-6">
            <Leaf size={14} /> Eco-Futurism in Kazakhstan
          </div>
          <h1 className="text-6xl font-bold leading-[1.1] mb-6">
            QOSYU: Соединяем ваш бизнес с <span className="text-emerald-500">чистым будущим</span> Казахстана
          </h1>
          <p className="text-slate-500 text-lg mb-10 max-w-md leading-relaxed">
            Умная логистика переработки для бизнеса. Мы превращаем ваши отходы в доход, а хаос на складе — в идеальный ESG-отчет.
          </p>
          <Link href="/dashboard" className="bg-emerald-900 text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-emerald-800 transition inline-flex items-center gap-3">
            Присоединиться за 10 секунд <ChevronRight size={20} />
          </Link>
        </div>
        <div className="relative">
          <div className="rounded-[40px] overflow-hidden shadow-2xl">
             <img src="https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?q=80&w=2070" alt="Eco Factory" className="w-full h-[500px] object-cover" />
          </div>
          <div className="absolute bottom-10 -left-10 bg-white/90 backdrop-blur p-6 rounded-3xl shadow-xl border border-white max-w-[280px]">
             <div className="flex items-center gap-3 mb-2">
                <div className="p-2 bg-emerald-100 rounded-lg text-emerald-600"><BarChart size={20} /></div>
                <div className="text-xs font-bold uppercase text-slate-400">Live Impact</div>
             </div>
             <div className="text-2xl font-bold text-slate-800">120,450 кг</div>
             <p className="text-[10px] text-slate-500 mt-2 font-medium">Собрано и переработано вторсырья по всему Казахстану за этот месяц.</p>
          </div>
        </div>
      </section>

      {/* 3. STATS SECTION */}
      <section id="impact" className="max-w-7xl mx-auto px-8 py-10 grid grid-cols-1 md:grid-cols-3 gap-6">
         <StatCard title="Спасенный бюджет" value="1 500 000 ₸" desc="Экономия клиентов на налогах и вывозе мусора" />
         <StatCard title="Точек в сети" value="840+" desc="Активных партнеров в Алматы и Астане" />
         <StatCard title="ESG Сертификатов" value="2 100" desc="Выдано официальных отчетов для аудита" />
      </section>

      {/* 4. COMPARISON SECTION */}
      <section id="solutions" className="max-w-7xl mx-auto px-8 py-24 text-center">
         <h2 className="text-4xl font-bold mb-4">Эволюция управления отходами</h2>
         <p className="text-slate-500 mb-16">Почему 500+ компаний выбрали QOSYU</p>
         
         <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* До QOSYU */}
            <div className="bg-indigo-50 p-10 rounded-[32px] text-left relative overflow-hidden">
               <h3 className="text-xl font-bold mb-6 text-indigo-900">До QOSYU: Хаос и мусор</h3>
               <div className="space-y-4">
                  <FeatureItem icon={<XCircle className="text-rose-500" />} text="Переполненные склады и штрафы от эко-инспекции" />
                  <FeatureItem icon={<XCircle className="text-rose-500" />} text="Серые перевозчики без документов и отчетности" />
                  <FeatureItem icon={<XCircle className="text-rose-500" />} text="Потеря денег на вывозе того, что можно продать" />
               </div>
               <XCircle className="absolute -right-10 -bottom-10 text-indigo-100" size={200} />
            </div>

            {/* С QOSYU */}
            <div className="bg-emerald-500 p-10 rounded-[32px] text-left text-white relative overflow-hidden shadow-2xl shadow-emerald-200">
               <h3 className="text-xl font-bold mb-6">С QOSYU: Чистый склад и доход</h3>
               <div className="space-y-4 relative z-10">
                  <FeatureItem icon={<CheckCircle className="text-emerald-200" />} text="Вывоз по клику в мобильном приложении за 60 минут" />
                  <FeatureItem icon={<CheckCircle className="text-emerald-200" />} text="Прозрачная бухгалтерия и ESG-сертификаты" />
                  <FeatureItem icon={<CheckCircle className="text-emerald-200" />} text="Прямые выплаты за каждый килограмм вторсырья" />
               </div>
               <CheckCircle className="absolute -right-10 -bottom-10 text-emerald-400 opacity-30" size={200} />
            </div>
         </div>
      </section>

      {/* 5. PRICING SECTION */}
      <section id="pricing" className="bg-slate-50 py-24">
         <div className="max-w-7xl mx-auto px-8">
            <div className="text-center mb-16">
               <h2 className="text-4xl font-bold mb-4">Тарифы для бизнеса любого масштаба</h2>
               <p className="text-slate-500">Прозрачная стоимость без скрытых платежей</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-end">
               <PriceCard 
                  title="Eco-Start" 
                  price="5,900" 
                  features={["2 вывоза в месяц", "Базовая отчетность", "1 вид сырья (картон)"]}
                  buttonText="Выбрать Start"
                  onSelect={() => router.push('/dashboard?plan=start')}
               />
               <PriceCard 
                  title="Eco-Pro" 
                  price="12,900" 
                  features={["Безлимитный вывоз", "ESG-аналитика (Live)", "5 видов вторсырья", "Личный менеджер"]}
                  buttonText="Подключить Pro"
                  isPopular
                  onSelect={() => router.push('/dashboard?plan=pro')}
               />
               <PriceCard 
                  title="ESG-Leader" 
                  price="29,900" 
                  features={["Корпоративный портал", "Официальный аудит", "API интеграция", "PR-поддержка бренда"]}
                  buttonText="Для корпораций"
                  onSelect={() => router.push('/dashboard?plan=leader')}
               />
            </div>
         </div>
      </section>

      {/* 6. FOOTER */}
      <footer className="bg-white border-t py-12">
         <div className="max-w-7xl mx-auto px-8 flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="flex flex-col gap-2">
               <div className="flex items-center gap-2">
                  <Leaf className="text-emerald-500" size={20} />
                  <span className="font-bold uppercase tracking-widest text-emerald-950">QOSYU</span>
               </div>
               <p className="text-xs text-slate-400">© 2024 QOSYU Kazakhstan. Almaty Office.</p>
            </div>
            
            <div className="flex gap-8 text-xs font-bold text-slate-500 uppercase tracking-widest">
               <Link href="#" className="hover:text-emerald-600">ESG Frameworks</Link>
               <Link href="#" className="hover:text-emerald-600">Privacy Policy</Link>
               <Link href="#" className="hover:text-emerald-600">Contact Support</Link>
            </div>

            <div className="flex gap-4">
               <button className="p-2 border rounded-full hover:bg-slate-50 transition"><Globe size={18} /></button>
               <button className="p-2 border rounded-full hover:bg-slate-50 transition"><MessageSquare size={18} /></button>
            </div>
         </div>
      </footer>
    </div>
  );
}

// ВСПОМОГАТЕЛЬНЫЕ КОМПОНЕНТЫ
function StatCard({ title, value, desc }: any) {
   return (
      <div className="bg-white p-10 rounded-[32px] border border-slate-100 shadow-sm hover:shadow-xl transition text-center">
         <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-3">{title}</p>
         <div className="text-4xl font-bold text-emerald-600 mb-2">{value}</div>
         <p className="text-sm text-slate-500 leading-relaxed">{desc}</p>
      </div>
   )
}

function FeatureItem({ icon, text }: any) {
   return (
      <div className="flex items-center gap-3 font-medium">
         {icon} <span>{text}</span>
      </div>
   )
}

function PriceCard({ title, price, features, buttonText, isPopular, onSelect }: any) {
   return (
      <div className={`p-8 rounded-[32px] border ${isPopular ? 'border-emerald-500 bg-white shadow-2xl scale-105 z-10' : 'border-slate-100 bg-white'} flex flex-col h-full`}>
         {isPopular && <div className="bg-emerald-900 text-white text-[10px] font-bold uppercase py-1 px-4 rounded-full self-center mb-6">Хит продаж</div>}
         <p className="text-sm font-bold text-slate-400 mb-2">{title}</p>
         <div className="flex items-baseline gap-1 mb-8">
            <span className="text-4xl font-bold">{price}₸</span>
            <span className="text-slate-400 text-sm">/мес</span>
         </div>
         <div className="space-y-4 mb-10 flex-1">
            {features.map((f: any, i: number) => (
               <div key={i} className="flex items-center gap-2 text-sm font-medium">
                  <CheckCircle size={16} className="text-emerald-500" /> {f}
               </div>
            ))}
         </div>
         <button 
            onClick={onSelect}
            className={`w-full py-4 rounded-xl font-bold transition ${isPopular ? 'bg-emerald-900 text-white hover:bg-emerald-800' : 'bg-slate-50 text-slate-600 hover:bg-slate-100'}`}
         >
            {buttonText}
         </button>
      </div>
   )
}

function BarChart({size}: any) { return <BarChart3 size={size} /> }
import { BarChart3 } from 'lucide-react';