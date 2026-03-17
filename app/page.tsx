import Link from 'next/link';
import { getAllReviews, Review, getNewProducts, NewProduct } from '../lib/notion';

/* eslint-disable @typescript-eslint/no-img-element */

// Mock data for lifestyle and testimonials
const testimonials = [
  { quote: "Hearit HK 幫助我在日常通勤中找到完美的耳機。音質無與倫比！", name: "陳曉明", role: "音響愛好者" },
  { quote: "他們的評測仔細而誠實。我根據他們的推薦買了第一對高階入耳式耳機 - 物超所值！", name: "王怡文", role: "音樂製作人" },
  { quote: "終於理解所有音響規格。Hearit HK 讓複雜的話題變得簡單！", name: "劉智豪", role: "科技評測員" },
];

const lifestyleCategories = [
  { id: 'work', title: '工作生活', description: '職場高手必備', image: 'https://via.placeholder.com/400x600/f0f0f0/000?text=工作生活' },
  { id: 'travel', title: '旅行體驗', description: '輕鬆攜帶，隨行隨聽', image: 'https://via.placeholder.com/400x600/e0e0e0/000?text=旅行體驗' },
  { id: 'fitness', title: '運動健身', description: '運動時的最佳伴侶', image: 'https://via.placeholder.com/400x600/d0d0d0/000?text=運動健身' },
];

// Mock popular headphones, replace with real data
const popularHeadphones = [
  { slug: 'campfire-audio-grand-luna', title: 'Campfire Audio Grand Luna', image: 'https://via.placeholder.com/300x200?text=Grand+Luna' },
  { slug: 'bose-qc35', title: 'Bose QC35 II', image: 'https://via.placeholder.com/300x200?text=QC35' },
  { slug: 'sony-wh-1000xm5', title: 'Sony WH-1000XM5', image: 'https://via.placeholder.com/300x200?text=WH-1000XM5' },
  { slug: 'sennheiser-hd600', title: 'Sennheiser HD 600', image: 'https://via.placeholder.com/300x200?text=HD600' },
  { slug: 'campfire-audio-andromeda', title: 'Campfire Audio Andromeda', image: 'https://via.placeholder.com/300x200?text=Andromeda' },
  { slug: 'sennheiser-hd650', title: 'Sennheiser HD 650', image: 'https://via.placeholder.com/300x200?text=HD650' }
];

const brands = [
  { name: 'Sony', logo: 'https://via.placeholder.com/100x50?text=Sony', filter: 'Sony' },
  { name: 'Bose', logo: 'https://via.placeholder.com/100x50?text=Bose', filter: 'Bose' },
  { name: 'Campfire Audio', logo: 'https://via.placeholder.com/100x50?text=Campfire+Audio', filter: 'Campfire Audio' },
  { name: 'Sennheiser', logo: 'https://via.placeholder.com/100x50?text=Sennheiser', filter: 'Sennheiser' }
];

export default async function HomePage() {
  const reviews: Review[] = await getAllReviews();
  const newProducts: NewProduct[] = await getNewProducts();
  const latestReviews = reviews.filter(r => r.status === '已發布').slice(0, 4);

  return (
    <div className="min-h-screen bg-[#1F1F1F] text-[#F5F5F5]">
      {/* Hero Section */}
      <section className="relative h-96 bg-cover bg-center flex items-center justify-center" style={{ backgroundImage: 'url(https://via.placeholder.com/1200x800?text=Hearit+HK+Hero)' }}>
        <div className="text-center px-6">
          <h1 className="text-5xl font-bold mb-4 text-[#D4A017]">昇華您的生活，感受無與倫比的音質</h1>
          <p className="text-2xl text-[#F5F5F5]">為每一個時刻尋找完美的聲軌</p>
        </div>
      </section>

      {/* Latest Reviews */}
      <section className="py-20 bg-gradient-to-b from-[#1F1F1F] to-[#2A2A2A]">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl font-bold mb-12 text-[#D4A017] text-center">最新評測</h2>

          {/* Featured First Review */}
          {latestReviews.length > 0 && (
            <div className="mb-16">
              <Link href={`/reviews/${latestReviews[0].slug}`}>
                <div className="bg-[#2A2A2A] p-8 rounded-3xl shadow-2xl border-2 border-[#D4A017]/30 hover:scale-105 transition-transform">
                  <div className="flex flex-col lg:flex-row items-center gap-8">
                    <img src={latestReviews[0].image || 'https://via.placeholder.com/500x300'} alt={latestReviews[0].title} className="w-full lg:w-1/2 h-64 object-cover rounded-xl" />
                    <div className="flex-1">
                      <h3 className="text-3xl font-bold mb-4 text-[#F5F5F5]">{latestReviews[0].title}</h3>
                      <p className="text-lg text-[#AAAAAA] mb-4">{latestReviews[0].brand}</p>
                      <p className="text-xl text-[#D4A017]">總分 {latestReviews[0].score.toFixed(1)}/5</p>
                      <span className="inline-block mt-6 bg-[#D4A017] text-[#1F1F1F] px-6 py-3 rounded-lg font-bold hover:bg-[#F5F5F5] transition">查看詳情</span>
                    </div>
                  </div>
                </div>
              </Link>
            </div>
          )}

          {/* Three Additional Reviews in Grid */}
          {latestReviews.length > 1 && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {latestReviews.slice(1, 4).map(review => (
                <Link key={review.slug} href={`/reviews/${review.slug}`}>
                  <div className="bg-[#2A2A2A] p-6 rounded-xl shadow-lg border border-[#D4A017]/20 hover:scale-105 hover:shadow-2xl transition">
                    <img src={review.image || 'https://via.placeholder.com/400x240'} alt={review.title} className="w-full h-40 object-cover rounded mb-4" />
                    <h3 className="text-lg font-semibold mb-2 text-[#F5F5F5]">{review.title}</h3>
                    <p className="text-sm text-[#AAAAAA]">{review.brand}</p>
                    <p className="text-base text-[#D4A017]">總分 {review.score.toFixed(1)}/5</p>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* New Product News */}
      <section className="py-20 bg-[#2A2A2A]">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl font-bold mb-12 text-[#D4A017] text-center">新品資訊</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {newProducts.slice(0, 2).map((news, i) => (
              <a key={news.id} href={`/new-products/${news.slug}`} className="block bg-[#1F1F1F] p-6 rounded-xl shadow-lg border border-[#D4A017]/20 hover:scale-105 transition">
                {news.images && news.images[0] && (
                  <img src={news.images[0]} alt={news.title} className="w-full h-48 object-cover rounded mb-4" />
                )}
                <h3 className="text-xl font-semibold mb-2 text-[#F5F5F5]">{news.title}</h3>
                <p className="text-sm text-[#AAAAAA] mb-2">了解更多 ∨</p>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Popular Headphones */}
      <section className="py-20 bg-gradient-to-b from-[#2A2A2A] to-[#1F1F1F]">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl font-bold mb-12 text-[#D4A017] text-center">熱門耳機</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-3 gap-8">
            {popularHeadphones.map((hp, i) => (
              <div key={hp.slug} className="bg-[#2A2A2A] p-6 rounded-xl shadow-lg border border-[#D4A017]/20 hover:scale-105 hover:shadow-2xl transition">
                <img src={hp.image} alt={hp.title} className="w-full h-48 object-cover rounded mb-4" />
                <h3 className="text-xl font-semibold mb-2 text-[#F5F5F5]">{hp.title}</h3>
                <Link href={`/reviews/${hp.slug}`} className="text-[#D4A017] hover:text-[#F5F5F5] text-sm font-medium">查看評測 →</Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Lifestyle Categories */}
      <section className="py-20 bg-[#1F1F1F]">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl font-bold mb-12 text-[#D4A017] text-center">日常生活中體驗音質</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {lifestyleCategories.map((cat) => (
              <div key={cat.id} className="relative overflow-hidden group cursor-pointer bg-[#2A2A2A] rounded-xl shadow-lg border border-[#D4A017]/20 hover:scale-105 transition-transform">
                <img src={cat.image} alt={cat.title} className="w-full h-96 object-cover group-hover:scale-110 transition-transform duration-500" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex items-end px-6 pb-6">
                  <div>
                    <h3 className="text-2xl font-semibold mb-2 text-[#D4A017]">{cat.title}</h3>
                    <p className="text-base text-[#F5F5F5]">{cat.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Community Testimonials */}
      <section className="py-20 bg-[#2A2A2A]">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-4xl font-bold mb-12 text-[#D4A017] text-center">我們的社群說什麼</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((t, i) => (
              <blockquote key={i} className="bg-[#1F1F1F] p-8 rounded-2xl shadow-lg border border-[#D4A017]/20 hover:shadow-2xl hover:scale-105 transition-transform relative">
                <div className="absolute -top-4 left-6 text-4xl text-[#D4A017]">"</div>
                <p className="text-lg italic mb-6 pl-4">{t.quote}</p>
                <footer className="text-[#D4A017] font-semibold">— {t.name}，{t.role}</footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>
      <section className="py-16 bg-[#2A2A2A]">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl font-bold mb-12 text-[#D4A017] text-center">熱門耳機</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {popularHeadphones.map(headphone => (
              <Link key={headphone.slug} href={`/reviews/${headphone.slug}`}>
                <div className="bg-[#2A2A2A] p-6 rounded-xl shadow-lg border border-[#D4A017]/20 hover:scale-105 transition">
                  <img src={headphone.image} alt={headphone.title} className="w-full h-48 object-cover rounded mb-4" />
                  <h3 className="text-xl font-semibold text-[#F5F5F5]">{headphone.title}</h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

{/* Stay Updated Newsletter */}
      <section className="py-20 bg-gradient-to-b from-[#1F1F1F] to-[#2A2A2A] text-center">
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="text-4xl font-bold mb-8 text-[#D4A017]">保持更新</h2>
          <p className="text-lg mb-12">獲取最新的耳機評測和音質見解到您的收件箱。</p>
          <form className="flex flex-col md:flex-row gap-4 justify-center max-w-xl mx-auto">
            <input type="email" placeholder="輸入您的電子郵件" className="px-6 py-4 rounded-lg bg-[#2A2A2A] text-[#F5F5F5] border-2 border-[#D4A017]/50 focus:border-[#D4A017] w-full outline-none transition-colors" />
            <button type="submit" className="bg-[#D4A017] text-[#1F1F1F] px-8 py-4 rounded-lg font-bold hover:bg-[#F5F5F5] hover:scale-105 transition-all duration-200 shadow-lg">訂閱</button>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gradient-to-t from-[#1F1F1F] to-[#2A2A2A] py-12 text-center">
        <div className="max-w-6xl mx-auto px-6">
          <h3 className="text-2xl font-bold mb-4 text-[#D4A017]">Hearit HK</h3>
          <p className="text-[#AAAAAA] mb-4">香港專業耳機評測站 - 昇華您的音質體驗</p>
          <p className="text-[#666]">© 2025 Hearit HK. 所有權利保留。</p>
        </div>
      </footer>
    </div>
  );
}