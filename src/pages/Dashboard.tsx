import React from 'react';
import { motion } from 'framer-motion';
import { 
  LayoutDashboard, 
  Users, 
  Target, 
  TrendingUp, 
  ArrowUpRight, 
  ArrowDownRight,
  Search,
  Bell,
  Plus
} from 'lucide-react';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer 
} from 'recharts';
import Navbar from '../components/Navbar';

const data = [
  { name: '月', leads: 40, conversion: 24 },
  { name: '火', leads: 30, conversion: 13 },
  { name: '水', leads: 65, conversion: 38 },
  { name: '木', leads: 45, conversion: 29 },
  { name: '金', leads: 90, conversion: 48 },
  { name: '土', leads: 70, conversion: 35 },
  { name: '日', leads: 85, conversion: 42 },
];

const Dashboard = () => {
  const stats = [
    { label: '総リード数', value: '12,482', change: '+12.5%', positive: true, icon: <Users size={20} /> },
    { label: '実行中のキャンペーン', value: '24', change: '+2', positive: true, icon: <Target size={20} /> },
    { label: 'コンバージョン率', value: '4.2%', change: '-0.4%', positive: false, icon: <TrendingUp size={20} /> },
  ];

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />
      
      <main className="pt-24 pb-12 px-6 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-10">
          <div>
            <h1 className="text-3xl font-bold text-slate-900 mb-2">おかえりなさい、Alexさん</h1>
            <p className="text-slate-500">今日の顧客獲得パイプラインの状況を確認しましょう。</p>
          </div>
          <div className="flex items-center gap-3">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
              <input 
                type="text" 
                placeholder="リードを検索..." 
                className="pl-10 pr-4 py-2.5 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-primary/20 outline-none transition-all w-64"
              />
            </div>
            <button className="p-2.5 bg-white border border-slate-200 rounded-xl text-slate-600 hover:bg-slate-50 transition-colors relative">
              <Bell size={20} />
              <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
            </button>
            <button className="bg-primary text-white px-5 py-2.5 rounded-xl font-semibold flex items-center gap-2 hover:scale-105 transition-all shadow-lg shadow-primary/10">
              <Plus size={18} /> 新規キャンペーン
            </button>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="w-10 h-10 bg-slate-50 rounded-lg flex items-center justify-center text-slate-600">
                  {stat.icon}
                </div>
                <div className={`flex items-center gap-1 text-sm font-bold ${stat.positive ? 'text-emerald-600' : 'text-rose-600'}`}>
                  {stat.positive ? <ArrowUpRight size={16} /> : <ArrowDownRight size={16} />}
                  {stat.change}
                </div>
              </div>
              <p className="text-slate-500 text-sm font-medium mb-1">{stat.label}</p>
              <h3 className="text-2xl font-bold text-slate-900">{stat.value}</h3>
            </motion.div>
          ))}
        </div>

        {/* Chart Section */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-10">
          <div className="lg:col-span-2 bg-white p-8 rounded-2xl border border-slate-200 shadow-sm">
            <div className="flex items-center justify-between mb-8">
              <h3 className="text-lg font-bold text-slate-900">獲得リードの推移</h3>
              <select className="bg-slate-50 border-none text-sm font-medium text-slate-600 rounded-lg px-3 py-1.5 outline-none">
                <option>過去7日間</option>
                <option>過去30日間</option>
              </select>
            </div>
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={data}>
                  <defs>
                    <linearGradient id="colorLeads" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#1e293b" stopOpacity={0.1}/>
                      <stop offset="95%" stopColor="#1e293b" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} dy={10} />
                  <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#fff', borderRadius: '12px', border: '1px solid #e2e8f0', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                  />
                  <Area type="monotone" dataKey="leads" stroke="#1e293b" strokeWidth={3} fillOpacity={1} fill="url(#colorLeads)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm">
            <h3 className="text-lg font-bold text-slate-900 mb-6">AIインサイト</h3>
            <div className="space-y-6">
              <div className="flex gap-4">
                <div className="w-10 h-10 bg-blue-50 rounded-full flex-shrink-0 flex items-center justify-center text-blue-600">
                  <Zap size={18} />
                </div>
                <div>
                  <p className="text-sm font-bold text-slate-900 mb-1">高い購入意欲を検知</p>
                  <p className="text-xs text-slate-500 leading-relaxed">SaaSセクターの12名の見込み客が、過去2時間で高いエンゲージメントを示しました。</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="w-10 h-10 bg-emerald-50 rounded-full flex-shrink-0 flex items-center justify-center text-emerald-600">
                  <TrendingUp size={18} />
                </div>
                <div>
                  <p className="text-sm font-bold text-slate-900 mb-1">キャンペーンの最適化</p>
                  <p className="text-xs text-slate-500 leading-relaxed">メッセージを「直接的な価値提供」に切り替えることで、CTRが15%向上する可能性があります。</p>
                </div>
              </div>
              <div className="pt-4 border-t border-slate-100">
                <button className="w-full py-2.5 text-sm font-bold text-primary hover:bg-slate-50 rounded-xl transition-colors">
                  すべてのインサイトを表示
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;