import { getNewProducts, NewProduct } from '../../lib/notion';

export default async function NewProductsPage() {
  const products: NewProduct[] = await getNewProducts();

  return (
    <div className="min-h-screen bg-[#1F1F1F] text-[#F5F5F5]">
      <div className="bg-gradient-to-b from-[#2A2A2A] to-[#1F1F1F] pt-14 pb-10">
        <h1 className="text-center text-5xl font-bold mb-4 text-[#D4A017]">新品資訊</h1>
        <p className="text-center text-xl">探索最新耳機和音響產品</p>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map(product => (
            <a key={product.id} href={`/new-products/${product.slug}`} className="block bg-[#2A2A2A] rounded-xl shadow-lg hover:scale-105 transition border border-[#D4A017]/20">
              {product.images && product.images[0] && (
                <img src={product.images[0]} alt={product.title} className="w-full h-64 object-cover rounded-t-xl" />
              )}
              <div className="p-6">
                <h3 className="text-xl font-semibold mb-2 text-[#F5F5F5]">{product.title}</h3>
                <p className="text-sm text-[#AAAAAA] mb-2">{product.brand}</p>
                <p className="text-xs text-[#AAAAAA]">按此查看詳情 →</p>
              </div>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}