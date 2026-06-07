import React from 'react';
import { motion } from 'framer-motion';
import { 
  Target, 
  Zap, 
  BarChart3, 
  Users, 
  ArrowRight, 
  CheckCircle2, 
  Sparkles,
  ShieldCheck,
  Globe
} from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const Home = () => {
  const features = [
    {
      icon: <Target className="text-blue-600" />,
      title: "精密なターゲティング",
      description: "AIが数百万のデータポイントを分析し、購入意欲の最も高い見込み客を特定します。"
    },
    {
      icon: <Zap className="text-amber-500" />,
      title: "自動アウトリーチ",
      description: "見込み客の行動や感情に合わせてパーソナライズされたメッセージを自動で送信します。"
    },
    {
      icon: <BarChart3 className="text-emerald-600" />,
      title: "予測分析",
      description: "独自の機械学習モデルを使用して、95%の精度で収益成長を予測します。"
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      
      <main>
        {/* Hero Section */}
        <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full -z-10">
            <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-50 rounded-full blur-[120px] opacity-60" />
            <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-indigo-50 rounded-full blur-[120px] opacity-60" />
          </div>

          <div className="max-w-7xl mx-auto px-6 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-slate-100 text-slate-600 text-sm font-semibold mb-8">
                <Sparkles size={16} className="text-primary" />
                次世代の顧客獲得ソリューション
              </span>
              <h1 className="font-serif text-5xl md:text-7xl font-bold text-slate-900 mb-8 leading-[1.1]">
                眠っている間に <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-blue-600">
                  新規顧客を獲得する
                </span>
              </h1>
              <p className="max-w-2xl mx-auto text-xl text-slate-600 mb-12 leading-relaxed">
                質の低いリードに時間を費やすのはもう終わりにしましょう。AcquireAIは高度な機械学習を使用して、理想的な顧客を自動的に発見、選別、アプローチします。
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <button className="w-full sm:w-auto bg-primary text-white px-8 py-4 rounded-full text-lg font-bold hover:scale-105 transition-all shadow-xl shadow-primary/20 flex items-center justify-center gap-2">
                  無料トライアルを開始 <ArrowRight size={20} />
                </button>
                <button className="w-full sm:w-auto bg-white text-slate-900 border border-slate-200 px-8 py-4 rounded-full text-lg font-bold hover:bg-slate-50 transition-all">
                  デモを予約する
                </button>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="mt-20 relative"
            >
              <div className="relative z-10 rounded-2xl border border-slate-200 shadow-2xl overflow-hidden bg-white">
                <img 
                  src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=2426" 
                  alt="Dashboard Preview" 
                  className="w-full h-auto"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 w-64 h-64 bg-primary/5 rounded-full blur-3xl -z-10" />
              <div className="absolute -top-6 -left-6 w-64 h-64 bg-blue-500/5 rounded-full blur-3xl -z-10" />
            </motion.div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-24 bg-slate-50">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center mb-20">
              <h2 className="font-serif text-4xl font-bold text-slate-900 mb-4">モダンな成長チームのための設計</h2>
              <p className="text-slate-600 max-w-2xl mx-auto">人員を増やすことなく、顧客ベースを拡大するために必要なすべてが揃っています。</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {features.map((feature, index) => (
                <motion.div
                  key={index}
                  whileHover={{ y: -10 }}
                  className="bg-white p-10 rounded-3xl border border-slate-200 shadow-sm hover:shadow-xl transition-all"
                >
                  <div className="w-14 h-14 bg-slate-50 rounded-2xl flex items-center justify-center mb-8">
                    {feature.icon}
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-4">{feature.title}</h3>
                  <p className="text-slate-600 leading-relaxed">{feature.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Social Proof */}
        <section className="py-24">
          <div className="max-w-7xl mx-auto px-6">
            <div className="flex flex-wrap justify-center items-center gap-12 md:gap-24 opacity-50 grayscale">
              <div className="flex items-center gap-2 font-bold text-2xl"><Globe size={24} /> GlobalTech</div>
              <div className="flex items-center gap-2 font-bold text-2xl"><ShieldCheck size={24} /> SecureFlow</div>
              <div className="flex items-center gap-2 font-bold text-2xl"><Users size={24} /> PeopleFirst</div>
              <div className="flex items-center gap-2 font-bold text-2xl"><Zap size={24} /> FastTrack</div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-24">
          <div className="max-w-5xl mx-auto px-6">
            <div className="bg-slate-900 rounded-[3rem] p-12 md:p-20 text-center relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-primary/20 rounded-full blur-[100px]" />
              <div className="relative z-10">
                <h2 className="font-serif text-4xl md:text-5xl font-bold text-white mb-8">成長を加速させる準備はできましたか？</h2>
                <p className="text-slate-400 text-lg mb-12 max-w-xl mx-auto">500社以上の企業がAcquireAIを使用して、顧客獲得パイプラインを自動化しています。</p>
                <button className="bg-white text-slate-900 px-10 py-4 rounded-full text-lg font-bold hover:scale-105 transition-all">
                  今すぐ始める
                </button>
                <div className="mt-12 flex flex-wrap justify-center gap-6 text-slate-400 text-sm">
                  <span className="flex items-center gap-2"><CheckCircle2 size={16} className="text-emerald-500" /> クレジットカード不要</span>
                  <span className="flex items-center gap-2"><CheckCircle2 size={16} className="text-emerald-500" /> 14日間の無料トライアル</span>
                  <span className="flex items-center gap-2"><CheckCircle2 size={16} className="text-emerald-500" /> いつでもキャンセル可能</span>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Home;