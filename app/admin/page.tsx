'use client'
import { useEffect, useState } from 'react';
import { supabase } from '../../lib/supabase';
import dynamic from 'next/dynamic';
import { Truck, Navigation, BarChart3, AlertCircle } from 'lucide-react';

// Загружаем карту без SSR (чтобы не было ошибок)
const MapWithNoSSR = dynamic(() => import('../../components/Map'), { 
  ssr: false,
  loading: () => <div className="h-full w-full bg-slate-100 animate-pulse flex items-center justify-center">Загрузка карты AI...</div>
});

export default function AdminPanel() {
  const [points, setPoints] = useState<any[]>([]);
  const [totalWeight, setTotalWeight] = useState(0);

  useEffect(() => {
    fetchData();
    // Подписываемся на обновления в реальном времени!
    const channel = supabase.channel('schema-db-changes')
      .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'requests' }, () => {
        fetchData();
      }).subscribe();
    
    return () => { supabase.removeChannel(channel); }
  }, []);

  const fetchData = async () => {
    const { data } = await supabase.from('requests').select('*').eq('status', 'pending');
    if (data) {
      setPoints(data);
      const total = data.reduce((acc, curr) => acc + Number(curr.weight), 0);
      setTotalWeight(total);
    }
  };

  return (
    <div className="flex h-screen bg-white">
      {/* ЛЕВАЯ ПАНЕЛЬ: АНАЛИТИКА */}
      <div className="w-96 border-r flex flex-col">
        <div className="p-6 border-b bg-slate-50">
          <h1 className="text-2xl font-bold flex items-center gap-2 text-indigo-950">
            <Navigation className="text-indigo-600" /> QOSYU AI
          </h1>
          <p className="text-xs text-slate-500 font-bold uppercase mt-1 tracking-widest">Control Center v1.0</p>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {/* КАРТОЧКА ОБЩЕГО ВЕСА */}
          <div className="bg-indigo-600 p-6 rounded-3xl text-white shadow-xl shadow-indigo-100">
            <p className="text-xs uppercase font-bold opacity-70">Накоплено в системе</p>
            <div className="text-4xl font-bold my-1">{totalWeight} кг</div>
            <p className="text-[10px] leading-relaxed opacity-80">
              {totalWeight > 200 
                ? "🚀 Критическая масса достигнута. AI рекомендует запуск маршрута." 
                : "⏳ Накопление ресурса. Оптимизация логистики..."}
            </p>
          </div>

          {/* СПИСОК ЗАЯВОК */}
          <div>
            <h3 className="text-sm font-bold text-slate-400 uppercase mb-4 tracking-tighter">Очередь активных заявок</h3>
            <div className="space-y-3">
              {points.map(p => (
                <div key={p.id} className="p-4 bg-slate-50 border rounded-2xl hover:border-indigo-300 transition">
                  <div className="flex justify-between items-start">
                    <p className="font-bold text-sm">{p.business_name}</p>
                    <span className="text-[10px] bg-white border px-2 py-1 rounded-full font-bold uppercase">{p.waste_type}</span>
                  </div>
                  <p className="text-xs text-slate-500 mt-1">{p.weight} кг • {new Date(p.created_at).toLocaleTimeString()}</p>
                </div>
              ))}
              {points.length === 0 && <p className="text-center text-slate-400 py-10">Нет активных заявок</p>}
            </div>
          </div>
        </div>

        <div className="p-6 border-t">
          <button className="w-full bg-indigo-900 text-white py-4 rounded-2xl font-bold hover:bg-indigo-800 transition flex items-center justify-center gap-2 shadow-lg shadow-indigo-100">
            <Truck size={20} /> Запустить AI-Маршрут
          </button>
        </div>
      </div>

      {/* ПРАВАЯ ЧАСТЬ: КАРТА */}
      <div className="flex-1 relative">
         <MapWithNoSSR points={points} />
         
         {/* ЛЕГЕНДА КАРТЫ */}
         <div className="absolute top-6 right-6 z-[1000] bg-white/90 backdrop-blur p-4 rounded-2xl shadow-2xl border border-white space-y-3">
            <div className="flex items-center gap-3">
               <div className="w-3 h-3 bg-indigo-600 rounded-full animate-pulse"></div>
               <span className="text-xs font-bold uppercase">Активные точки</span>
            </div>
            <div className="flex items-center gap-3">
               <div className="w-3 h-3 bg-emerald-400 rounded-full opacity-30"></div>
               <span className="text-xs font-bold uppercase tracking-tighter text-slate-500">Зона оптимизации AI</span>
            </div>
         </div>
      </div>
    </div>
  );
}