import React from 'react';
import { Link } from 'react-router-dom';
import { Zap, Twitter, Github, Linkedin, Mail } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-slate-50 border-t border-slate-200 pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-1">
            <Link to="/" className="flex items-center gap-2 mb-6">
              <div className="bg-primary p-1.5 rounded-lg">
                <Zap size={20} className="text-white" />
              </div>
              <span className="font-serif text-2xl font-bold tracking-tight text-slate-900">AcquireAI</span>
            </Link>
            <p className="text-slate-500 leading-relaxed mb-6">
              次世代の顧客獲得プラットフォーム。高度なAIが理想の顧客を見つけ、スコアリングし、成約までをサポートします。
            </p>
            <div className="flex gap-4">
              <a href="#" className="text-slate-400 hover:text-primary transition-colors"><Twitter size={20} /></a>
              <a href="#" className="text-slate-400 hover:text-primary transition-colors"><Linkedin size={20} /></a>
              <a href="#" className="text-slate-400 hover:text-primary transition-colors"><Github size={20} /></a>
            </div>
          </div>

          <div>
            <h4 className="font-bold text-slate-900 mb-6">プロダクト</h4>
            <ul className="space-y-4">
              <li><Link to="/dashboard" className="text-slate-500 hover:text-primary transition-colors">リード発見</Link></li>
              <li><Link to="/campaigns" className="text-slate-500 hover:text-primary transition-colors">キャンペーン自動化</Link></li>
              <li><Link to="/" className="text-slate-500 hover:text-primary transition-colors">予測スコアリング</Link></li>
              <li><Link to="/" className="text-slate-500 hover:text-primary transition-colors">外部連携</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-slate-900 mb-6">会社情報</h4>
            <ul className="space-y-4">
              <li><Link to="/" className="text-slate-500 hover:text-primary transition-colors">会社概要</Link></li>
              <li><Link to="/" className="text-slate-500 hover:text-primary transition-colors">採用情報</Link></li>
              <li><Link to="/" className="text-slate-500 hover:text-primary transition-colors">ブログ</Link></li>
              <li><Link to="/" className="text-slate-500 hover:text-primary transition-colors">お問い合わせ</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-slate-900 mb-6">法的情報</h4>
            <ul className="space-y-4">
              <li><Link to="/" className="text-slate-500 hover:text-primary transition-colors">プライバシーポリシー</Link></li>
              <li><Link to="/" className="text-slate-500 hover:text-primary transition-colors">利用規約</Link></li>
              <li><Link to="/" className="text-slate-500 hover:text-primary transition-colors">クッキーポリシー</Link></li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-slate-200 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-slate-400 text-sm">© 2026 AcquireAI Inc. All rights reserved.</p>
          <div className="flex items-center gap-2 text-slate-400 text-sm">
            <Mail size={14} />
            <span>hello@acquireai.io</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;