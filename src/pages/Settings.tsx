import React from 'react';
import Navbar from '../components/Navbar';

const Settings = () => {
  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />
      <main className="pt-32 pb-12 px-6 max-w-7xl mx-auto text-center">
        <div className="bg-white p-20 rounded-[3rem] border border-slate-200 shadow-sm">
          <h1 className="text-4xl font-serif font-bold text-slate-900 mb-4">アカウント設定</h1>
          <p className="text-slate-500 text-lg mb-8">近日公開：組織管理とAPI連携機能。</p>
          <div className="max-w-md mx-auto p-8 bg-slate-50 rounded-2xl border border-dashed border-slate-300">
            <p className="text-slate-400 italic">Mekuを使用してこのページのコンテンツを生成してください</p>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Settings;