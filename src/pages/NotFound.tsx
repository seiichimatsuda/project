import React from 'react';

const NotFound: React.FC = () => {
  return (
    <section className="relative flex py-10 min-h-screen items-center justify-center overflow-hidden bg-black">
      <div className="mx-auto relative z-30 w-full max-w-[600px] text-center px-4">
        <h1 className="mb-4 text-3xl font-bold text-white sm:text-4xl">
          おっと！ページが見つかりません
        </h1>
        <p className="mb-8 text-base text-white/60 sm:text-lg">
          お探しのページは削除されたか、URLが間違っている可能性があります。
        </p>
        <a
          href={typeof window !== 'undefined' ? window.location.origin : '/'}
          className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-medium text-black transition-colors hover:bg-gray-200 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-black"
        >
          ホームに戻る
        </a>

        <div className="mt-16">
          <p className="text-sm text-gray-600">
            © {new Date().getFullYear()} - AcquireAI
          </p>
        </div>
      </div>

      <div className="absolute inset-0 bg-[url(https://meku.dev/images/grain.png)] bg-cover bg-center opacity-60 mix-blend-soft-light z-20"></div>
    </section>
  );
};

export default NotFound;