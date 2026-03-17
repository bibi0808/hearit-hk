import { getReviewBySlug } from '../../../lib/notion';
import RadarChart from '../../../components/RadarChart';
import { notFound } from 'next/navigation';

type Params = Promise<{ slug: string }>;

export default async function ReviewPage({ params }: { params: Params }) {
  const { slug } = await params;
  const page = await getReviewBySlug(slug);

  if (!page) notFound();

  const p = (page as any).properties;

  // Helper function to render Notion rich_text array
  const renderRichText = (textArray: any[]) => {
    if (!textArray || textArray.length === 0) return null;

    const elements = textArray.map((item, index) => {
      const text = item.plain_text.replace(/\n/g, '<br />');
      let className = '';
      if (item.annotations?.bold) className += 'font-bold ';
      if (item.annotations?.italic) className += 'italic ';
      if (item.annotations?.underline) className += 'underline ';
      if (item.annotations?.strikethrough) className += 'line-through ';

      return (
        <span key={index} className={className} dangerouslySetInnerHTML={{ __html: text }} />
      );
    });

    return <>{elements}</>;
  };

  const contentRichTextArray = p['內容']?.rich_text || [];
  const content = p['內容']?.rich_text?.[0]?.plain_text || '';
  const review = {
    title: p['耳機型號'].title[0]?.plain_text || '',
    brand: p['品牌'].select?.name || '',
    totalScore: p['總分'].number || 0,
    price: p['價格 (HKD)']?.number,
    type: p['類型']?.multi_select?.map((t: any) => t.name) || ['入耳式'],
    impedance: p['阻抗']?.number || '',
    sensitivity: p['靈敏度']?.number,
    frequencyResponse: p['頻率響應']?.rich_text?.[0]?.plain_text || '',
    dynamicDriver: p['動鐵單元']?.number || 0,
    movingCoil: p['動圈單元']?.rich_text?.[0]?.plain_text || '',
    planar: p['平板單元']?.rich_text?.[0]?.plain_text || '',
    electrostatic: p['靜電單元']?.number || 0,
    lowFreqDesc: p['低頻描述']?.rich_text || [],
    midFreqDesc: p['中頻描述']?.rich_text || [],
    highFreqDesc: p['高頻描述']?.rich_text || [],
    prosList: p['優點列表']?.rich_text?.[0]?.plain_text?.split('\n').filter((s: string) => s.trim()) || [],
    consList: p['缺點列表']?.rich_text?.[0]?.plain_text?.split('\n').filter((s: string) => s.trim()) || [],
    matching: p['配搭建議']?.rich_text || [],
    contentRichTextArray: contentRichTextArray,
    content,
    highFreq: [p['高頻_延展性']?.number || 0, p['高頻_亮度']?.number || 0, p['高頻_細膩度']?.number || 0, p['高頻_瞬態響應']?.number || 0, p['高頻_空氣感']?.number || 0],
    midFreq: [p['中頻_人聲表現']?.number || 0, p['中頻_細節呈現']?.number || 0, p['中頻_飽滿度']?.number || 0, p['中頻_層次感']?.number || 0, p['中頻_凝聚力']?.number || 0],
    lowFreq: [p['低頻_下潛']?.number || 0, p['低頻_量感']?.number || 0, p['低頻_速度']?.number || 0, p['低頻_衝擊力']?.number || 0, p['低頻_制御力']?.number || 0],
    purchaseLink: p['購買連結']?.url || '',
    image: p['主圖片']?.rich_text?.[0]?.plain_text || (page as any).cover?.external?.url || 'https://via/placeholder.com/800x600?text=Product+Image',
  };

  const highLabels = ['延展性', '亮度', '細膩度', '瞬態響應', '空氣感'];
  const midLabels = ['人聲表現', '細節呈現', '飽滿度', '層次感', '凝聚力'];
  const lowLabels = ['下潛', '量感', '速度', '衝擊力', '制御力'];

  const getTypeBadge = (type: string) => {
    if (type === '入耳式') return 'bg-purple-500 text-white';
    if (type === '混合式') return 'bg-orange-500 text-white';
    return 'bg-gray-500 text-white';
  };

  return (
    <div className="min-h-screen bg-[#1F1F1F] text-[#F5F5F5]">
      <div className="bg-gradient-to-b from-[#2A2A2A] to-[#1F1F1F] pt-14 pb-10 text-center">
        <h1 className="text-4xl font-bold mb-2 text-[#D4A017]">Hearit HK</h1>
        <p className="text-sm text-[#D4A017] mb-6">香港專業耳機評測站</p>
        <img src={review.image} alt={review.title} className="w-full max-w-4xl mx-auto mb-8 rounded-lg shadow-lg" />
        <h2 className="text-5xl font-bold mb-4">{review.title}</h2>
        <p className="text-2xl text-[#D4A017]">總分 {review.totalScore.toFixed(1)}/5 • {review.brand}</p>
      </div>
      
      <div className="max-w-6xl mx-auto px-6 py-16 space-y-16">
        <div className="bg-[#2A2A2A] p-10 rounded-3xl shadow-lg border border-[#D4A017]/20">
          <h2 className="text-3xl font-bold mb-12 text-[#D4A017] text-center">產品規格</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="flex justify-between items-center p-4 border border-[#555555]/20 rounded-lg bg-[#1F1F1F] shadow-sm">
              <span className="text-[#AAAAAA] font-medium">價格 (HKD)</span>
              <span className="text-[#D4A017] font-bold">{review.price !== undefined ? `HK$ ${review.price}` : '-'}</span>
            </div>
            <div className="flex justify-between items-center p-4 border border-[#555555]/20 rounded-lg bg-[#1F1F1F] shadow-sm">
              <span className="text-[#AAAAAA] font-medium">類型</span>
              <div className="flex gap-2">
                {review.type.map((t: string) => (
                  <span key={t} className={`px-3 py-1 rounded-full text-xs font-semibold ${getTypeBadge(t)}`}>
                    {t}
                  </span>
                ))}
              </div>
            </div>
            <div className="flex justify-between items-center p-4 border border-[#555555]/20 rounded-lg bg-[#1F1F1F] shadow-sm">
              <span className="text-[#AAAAAA] font-medium">阻抗</span>
              <span className="text-[#D4A017] font-bold">{review.impedance} Ω</span>
            </div>
            <div className="flex justify-between items-center p-4 border border-[#555555]/20 rounded-lg bg-[#1F1F1F] shadow-sm">
              <span className="text-[#AAAAAA] font-medium">靈敏度</span>
              <span className="text-[#D4A017] font-bold">{review.sensitivity !== undefined ? `${review.sensitivity} dB` : '-'}</span>
            </div>
            <div className="flex justify-between items-center p-4 border border-[#555555]/20 rounded-lg bg-[#1F1F1F] shadow-sm md:col-span-2">
              <span className="text-[#AAAAAA] font-medium">頻率響應</span>
              <span className="text-[#D4A017] font-bold">{review.frequencyResponse || '-'}</span>
            </div>
          </div>
        </div>

        <div className="bg-[#2A2A2A] p-10 rounded-3xl shadow-lg border border-[#D4A017]/20">
          <h2 className="text-3xl font-bold mb-12 text-[#D4A017] text-center tracking-tight">單元配置</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {review.dynamicDriver > 0 && (
              <div className="bg-[#2A2A2A] p-6 rounded-xl border border-[#D4A017] shadow-lg shadow-[#D4A017]/10">
                <h4 className="text-[#D4A017] font-bold mb-3 text-lg">動鐵單元</h4>
                <p className="text-[#F5F5F5] text-base font-medium">{review.dynamicDriver}</p>
              </div>
            )}
            {review.movingCoil.trim() && (
              <div className="bg-[#2A2A2A] p-6 rounded-xl border border-[#D4A017] shadow-lg shadow-[#D4A017]/10">
                <h4 className="text-[#D4A017] font-bold mb-3 text-lg">動圈單元</h4>
                <p className="text-[#F5F5F5] text-base font-medium">{review.movingCoil}</p>
              </div>
            )}
            {review.planar.trim() && (
              <div className="bg-[#2A2A2A] p-6 rounded-xl border border-[#D4A017] shadow-lg shadow-[#D4A017]/10">
                <h4 className="text-[#D4A017] font-bold mb-3 text-lg">平板單元</h4>
                <p className="text-[#F5F5F5] text-base font-medium">{review.planar}</p>
              </div>
            )}
            {review.electrostatic > 0 && (
              <div className="bg-[#2A2A2A] p-6 rounded-xl border border-[#D4A017] shadow-lg shadow-[#D4A017]/10">
                <h4 className="text-[#D4A017] font-bold mb-3 text-lg">靜電單元</h4>
                <p className="text-[#F5F5F5] text-base font-medium">{review.electrostatic}</p>
              </div>
            )}
          </div>
        </div>

        <div className="bg-[#2A2A2A] p-10 rounded-3xl shadow-lg border border-[#D4A017]/20">
          <h2 className="text-3xl font-bold mb-12 text-[#D4A017] text-center tracking-tight">頻率表現</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <RadarChart title="高頻表現" labels={highLabels} data={review.highFreq} />
            <RadarChart title="中頻表現" labels={midLabels} data={review.midFreq} />
            <RadarChart title="低頻表現" labels={lowLabels} data={review.lowFreq} />
          </div>
        </div>

        <section className="bg-[#2A2A2A] p-8 rounded-lg shadow-lg border border-[#555555]/20">
          <h2 className="text-2xl font-bold mb-8 text-[#D4A017]">聲音分析</h2>
          <div className="space-y-8">
            <div>
              <h3 className="text-xl font-semibold mb-3 text-[#D4A017]">低頻表現</h3>
              {review.lowFreqDesc.length > 0 ? (
                <p className="text-base leading-relaxed">
                  {renderRichText(review.lowFreqDesc)}
                </p>
              ) : (
                <p className="text-base leading-relaxed text-[#888888] italic">（請在此輸入低頻表現描述）</p>
              )}
            </div>
            <div>
              <h3 className="text-xl font-semibold mb-3 text-[#D4A017]">中頻表現</h3>
              {review.midFreqDesc.length > 0 ? (
                <p className="text-base leading-relaxed">
                  {renderRichText(review.midFreqDesc)}
                </p>
              ) : (
                <p className="text-base leading-relaxed text-[#888888] italic">（請在此輸入中頻表現描述）</p>
              )}
            </div>
            <div>
              <h3 className="text-xl font-semibold mb-3 text-[#D4A017]">高頻表現</h3>
              {review.highFreqDesc.length > 0 ? (
                <p className="text-base leading-relaxed">
                  {renderRichText(review.highFreqDesc)}
                </p>
              ) : (
                <p className="text-base leading-relaxed text-[#888888] italic">（請在此輸入高頻表現描述）</p>
              )}
            </div>
          </div>
        </section>

        <section className="bg-[#2A2A2A] p-8 rounded-lg shadow-lg border border-[#555555]/20">
          <h2 className="text-2xl font-bold mb-8 text-[#D4A017]">優缺點總結</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-lg font-semibold mb-4 text-green-400">優點</h3>
              <ul className="space-y-2">
                {review.prosList.length > 0 ? review.prosList.map((line: string, i: number) => (
                  <li key={i} className="flex items-center">
                    <span className="text-green-400 mr-3">✔</span>{line}
                  </li>
                )) : (
                  <li className="text-[#888888] italic">（請在此輸入優點列表，每行一個）</li>
                )}
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-4 text-red-400">缺點</h3>
              <ul className="space-y-2">
                {review.consList.length > 0 ? review.consList.map((line: string, i: number) => (
                  <li key={i} className="flex items-center">
                    <span className="text-red-400 mr-3">✗</span>{line}
                  </li>
                )) : (
                  <li className="text-[#888888] italic">（請在此輸入缺點列表，每行一個）</li>
                )}
              </ul>
            </div>
          </div>
        </section>

        <section className="bg-[#2A2A2A] p-8 rounded-lg shadow-lg border border-[#555555]/20">
          <h2 className="text-2xl font-bold mb-8 text-[#D4A017]">配搭建議</h2>
          {review.matching.length > 0 ? (
            <p className="text-base leading-relaxed">
              {renderRichText(review.matching)}
            </p>
          ) : (
            <p className="text-base leading-relaxed text-[#888888] italic">（請在此輸入配搭建議文字）</p>
          )}
        </section>

        <section className="bg-[#2A2A2A] p-8 rounded-lg shadow-lg border border-[#555555]/20">
          <h2 className="text-2xl font-bold mb-8 text-[#D4A017]">詳細評測</h2>
          <div className="text-base leading-relaxed">
            {review.contentRichTextArray.length > 0 ? review.contentRichTextArray.map((para: any, i: number) => (
              <p key={i} className="mb-5">
                {renderRichText([para])}
              </p>
            )) : (
              <p className="text-[#888888] italic mb-5">（請在此輸入詳細內容文字）</p>
            )}
          </div>
        </section>

        {review.purchaseLink && (
          <div className="text-center">
            <a href={review.purchaseLink} target="_blank" className="text-sm text-[#AAAAAA] underline hover:text-[#F5F5F5] mt-8 inline-block">
              查看購買連結
            </a>
          </div>
        )}
      </div>
    </div>
  );
}