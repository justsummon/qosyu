'use client'
import { useState, useEffect } from 'react';
import { supabase } from '../../lib/supabase';
import { Package, Send } from 'lucide-react';

export default function BusinessDashboard() {
  const [form, setForm] = useState({ name: '', type: 'Пластик', weight: 0 });
  const [myRequests, setMyRequests] = useState<any[]>([]);

  // Загрузка заявок
  useEffect(() => {
    fetchRequests();
  }, []);

  async function fetchRequests() {
    const { data } = await supabase.from('requests').select('*').order('created_at', { ascending: false });
    if (data) setMyRequests(data);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    // Имитируем случайные координаты в Алматы для демо
    const lat = 43.2 + Math.random() * 0.1;
    const lng = 76.8 + Math.random() * 0.1;

    const { error } = await supabase.from('requests').insert([
      { business_name: form.name, waste_type: form.type, weight: form.weight, lat, lng }
    ]);

    if (!error) {
      alert("Заявка отправлена!");
      setForm({ ...form, weight: 0 });
      fetchRequests();
    }
  }

  return (
    <div className="p-8 max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-8 text-emerald-800">Кабинет QOSYU Business</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* ФОРМА */}
        <form onSubmit={handleSubmit} className="bg-white p-6 rounded-2xl shadow-lg space-y-4">
          <h2 className="text-xl font-semibold flex items-center gap-2"><Send size={20}/> Новая заявка</h2>
          <input 
            className="w-full p-3 border rounded-xl" 
            placeholder="Название заведения" 
            onChange={e => setForm({...form, name: e.target.value})} 
            required 
          />
          <select className="w-full p-3 border rounded-xl" onChange={e => setForm({...form, type: e.target.value})}>
            <option>Пластик</option>
            <option>Картон</option>
            <option>Стекло</option>
          </select>
          <input 
            type="number" 
            className="w-full p-3 border rounded-xl" 
            placeholder="Вес (кг)" 
            onChange={e => setForm({...form, weight: Number(e.target.value)})} 
            required 
          />
          <button className="w-full bg-emerald-500 text-white p-3 rounded-xl font-bold hover:bg-emerald-600">
            Отправить в QOSYU
          </button>
        </form>

        {/* СПИСОК */}
        <div className="bg-white p-6 rounded-2xl shadow-lg">
          <h2 className="text-xl font-semibold mb-4">История сборов</h2>
          <div className="space-y-4 max-h-[400px] overflow-y-auto">
            {myRequests.map(req => (
              <div key={req.id} className="border-b pb-2 flex justify-between">
                <div>
                  <p className="font-bold">{req.waste_type}</p>
                  <p className="text-sm text-gray-500">{new Date(req.created_at).toLocaleDateString()}</p>
                </div>
                <div className="text-right">
                  <p className="font-bold text-emerald-600">{req.weight} кг</p>
                  <span className="text-xs bg-gray-100 p-1 rounded">{req.status}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}