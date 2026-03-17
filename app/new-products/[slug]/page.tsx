import { getNewProductBySlug, NewProduct } from '../../../lib/notion';
import { notFound } from 'next/navigation';

type Params = Promise<{ slug: string }>;

export default async function NewProductDetailPage({ params }: { params: Params }) {
  const { slug } = await params;
  const product: NewProduct | null = await getNewProductBySlug(slug);

  if (!product) notFound();

  return (
    <div className="min-h-screen bg-[#1F1F1F] text-[#F5F5F5]">
      <div className="bg-gradient-to-b from-[#2A2A2A] to-[#1F1F1F] pt-14 pb-10">
        <h1 className="text-center text-4xl font-bold mb-2 text-[#D4A017]">Hearit HK</h1>
        <p className="text-center text-sm text-[#D4A017] mb-6">香港專業耳機評測試站</p>
        {product.images && product.images[0] && (
          <img src={product.images[0]} alt={product.title} className="w-full max-w-4xl mx-auto mb-8 rounded-lg shadow-lg" />
        )}
        <h2 className="text-center text-5xl font-bold mb-4">{product.title}</h2>
        {product.brand && <p className="text-center text-xl text-[#AAAAAA] mb-6">{product.brand}</p>}
      </div>

      <div className="max-w-6xl mx-auto px-6 py-16 space-y-16">
        {/* 產品內容 */}
        <section className="bg-[#2A2A2A] p-10 rounded-3xl shadow-lg border border-[#D4A017]/20">
          <h2 className="text-3xl font-bold mb-12 text-[#D4A017] text-center tracking-tight">產品內容</h2>
          <div className="text-base leading-relaxed">
            {product.content ? (
              <div dangerouslySetInnerHTML={{ __html: product.content }} />
            ) : (
              <p className="text-[#888888] italic">請在此輸入產品內容</p>
            )}
          </div>
        </section>

        {/* 產品規格 */}
        <section className="bg-[#2A2A2A] p-10 rounded-3xl shadow-lg border border-[#D4A017]/20">
          <h2 className="text-3xl font-bold mb-12 text-[#D4A017] text-center tracking-tight">產品規格</h2>
          <div className="text-base leading-relaxed">
            {product.specs ? (
              <div dangerouslySetInnerHTML={{ __html: product.specs }} />
            ) : (
              <p className="text-[#888888] italic">請在此輸入產品規格</p>
            )}
          </div>
        </section>

        {/* 更多圖片 */}
        {product.images && product.images.length > 1 && (
          <section className="bg-[#2A2A2A] p-10 rounded-3xl shadow-lg border border-[#D4A017]/20">
            <h2 className="text-3xl font-bold mb-12 text-[#D4A017] text-center tracking-tight">更多圖片</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {product.images.slice(1).map((image, index) => (
                <img key={index} src={image} alt={`${product.title} ${index + 1}`} className="w-full h-64 object-cover rounded-lg shadow-lg" />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}