import { getReviewBySlug } from '../../../lib/notion';
import RadarChart from '../../../components/RadarChart';
import { notFound } from 'next/navigation';

export default async function ReviewPage({ params }: { params: { slug: string } }) {
  const review = await getReviewBySlug(params.slug);
  if (!review) notFound();

  const highLabels = ['延展性', '亮度', '細膩度', '瞬態響應', '空氣感'];
  const midLabels = ['人聲表現', '細節呈現', '飽滿度', '層次感', '凝聚力'];
  const lowLabels = ['下潛', '量感', '速度', '衝擊力', '控制力'];

  return (
    <div className="min-h-screen bg-[#0A2540] text-white">
      <div className="bg-gradient-to-b from-black/80 to-[#0A2540] pt-24 pb-12 text-center">
        <h1 className="text-5xl font-bold mb-4">Hearit HK</h1>
        <h2 className="text-4xl font-bold mb-6">{review.title}</h2>
        <p className="text-3xl text-yellow-400">總分 {review.totalScore}/5 • {review.brand}</p>
      </div>
      <div className="max-w-6xl mx-auto px-6 py-12 grid grid-cols-1 lg:grid-cols-3 gap-12">
        <div className="lg:col-span-2 prose prose-invert max-w-none">
          <h2 className="text-3xl font-bold mb-8">詳細評測</h2>
          <div className="text-lg leading-relaxed whitespace-pre-wrap">
            {review.content.split('\n').map((p, i) => <p key={i} className="mb-6">{p}</p>)}
          </div>
        </div>
        <div className="space-y-8">
          <RadarChart title="高頻表現" labels={highLabels} data={review.highFreq} />
          <RadarChart title="中頻表現" labels={midLabels} data={review.midFreq} />
          <RadarChart title="低頻表現" labels={lowLabels} data={review.lowFreq} />
          {review.purchaseLink && (
            <a href={review.purchaseLink} target="_blank" className="block bg-yellow-400 hover:bg-yellow-300 text-black font-bold text-xl py-4 rounded-2xl text-center transition">前往購買</a>
          )}
        </div>
      </div>
    </div>
  );
}