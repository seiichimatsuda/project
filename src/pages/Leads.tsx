import React from 'react';
import { motion } from 'framer-motion';
import { 
  Search, 
  Filter, 
  MoreHorizontal, 
  Mail, 
  Phone, 
  ExternalLink,
  Star,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';
import Navbar from '../components/Navbar';

const leads = [
  { id: 1, name: 'Sarah Jenkins', company: 'CloudScale AI', role: 'CTO', score: 98, status: '高意欲', email: 'sarah@cloudscale.ai' },
  { id: 2, name: 'Michael Chen', company: 'DataFlow Systems', role: '成長担当VP', score: 85, status: '検討中', email: 'm.chen@dataflow.io' },
  { id: 3, name: 'Emma Rodriguez', company: 'Nexus Corp', role: '創業者', score: 92, status: '高意欲', email: 'emma@nexus.co' },
  { id: 4, name: 'David Miller', company: 'BrightPath', role: 'マーケティングディレクター', score: 74, status: '育成中', email: 'david@brightpath.com' },
  { id: 5, name: 'Lisa Wang', company: 'Vertex Solutions', role: '営業責任者', score: 88, status: '検討中', email: 'lisa.w@vertex.net' },
  { id: 6, name: 'James Wilson', company: 'Skyline Tech', role: 'CEO', score: 95, status: '高意欲', email: 'james@skyline.tech' },
];

const Leads = () => {
  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />
      
      <main className="pt-24 pb-12 px-6 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-10">
          <div>
            <h1 className="text-3xl font-bold text-slate-900 mb-2">リード発見</h1>
            <p className="text-slate-500">AIがスコアリングした、理想の顧客プロフィールに一致する見込み客です。</p>
          </div>
          <div className="flex items-center gap-3">
            <button className="flex items-center gap-2 px-4 py-2.5 bg-white border border-slate-200 rounded-xl text-slate-600 font-medium hover:bg-slate-50 transition-colors">
              <Filter size={18} /> フィルター
            </button>
            <button className="bg-primary text-white px-5 py-2.5 rounded-xl font-semibold hover:scale-105 transition-all shadow-lg shadow-primary/10">
              リードを書き出す
            </button>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="p-6 border-b border-slate-100 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
              <input 
                type="text" 
                placeholder="名前、会社名、役職で検索..." 
                className="w-full pl-10 pr-4 py-2 bg-slate-50 border-none rounded-lg focus:ring-2 focus:ring-primary/20 outline-none transition-all text-sm"
              />
            </div>
            <div className="flex items-center gap-4 text-sm text-slate-500">
              <span>1,240件中 1-6件を表示</span>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50/50">
                  <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">リード</th>
                  <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">会社・役職</th>
                  <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">AIスコア</th>
                  <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">ステータス</th>
                  <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">アクション</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {leads.map((lead) => (
                  <motion.tr 
                    key={lead.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="hover:bg-slate-50/50 transition-colors group"
                  >
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-600 font-bold">
                          {lead.name.charAt(0)}
                        </div>
                        <div>
                          <p className="font-bold text-slate-900">{lead.name}</p>
                          <p className="text-xs text-slate-500">{lead.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <p className="font-medium text-slate-900">{lead.company}</p>
                      <p className="text-xs text-slate-500">{lead.role}</p>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <div className="w-12 h-2 bg-slate-100 rounded-full overflow-hidden">
                          <div 
                            className={`h-full rounded-full ${lead.score > 90 ? 'bg-emerald-500' : lead.score > 80 ? 'bg-blue-500' : 'bg-amber-500'}`}
                            style={{ width: `${lead.score}%` }}
                          />
                        </div>
                        <span className="text-sm font-bold text-slate-700">{lead.score}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold ${
                        lead.status === '高意欲' ? 'bg-emerald-50 text-emerald-700' : 
                        lead.status === '検討中' ? 'bg-blue-50 text-blue-700' : 'bg-slate-100 text-slate-600'
                      }`}>
                        {lead.status}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button className="p-2 text-slate-400 hover:text-primary hover:bg-primary/5 rounded-lg transition-all">
                          <Mail size={18} />
                        </button>
                        <button className="p-2 text-slate-400 hover:text-primary hover:bg-primary/5 rounded-lg transition-all">
                          <Star size={18} />
                        </button>
                        <button className="p-2 text-slate-400 hover:text-primary hover:bg-primary/5 rounded-lg transition-all">
                          <MoreHorizontal size={18} />
                        </button>
                      </div>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="p-6 border-t border-slate-100 flex items-center justify-between">
            <button className="flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-slate-900 transition-colors disabled:opacity-50" disabled>
              <ChevronLeft size={18} /> 前へ
            </button>
            <div className="flex items-center gap-2">
              {[1, 2, 3, '...', 12].map((page, i) => (
                <button 
                  key={i}
                  className={`w-8 h-8 rounded-lg text-sm font-bold flex items-center justify-center transition-all ${
                    page === 1 ? 'bg-primary text-white' : 'text-slate-500 hover:bg-slate-100'
                  }`}
                >
                  {page}
                </button>
              ))}
            </div>
            <button className="flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-slate-900 transition-colors">
              次へ <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Leads;