export interface Review {
  id: string;
  slug: string;
  title: string;
  brand: string;
  score: number;
  status: string;
  image?: string;
}

export interface NewProduct {
  id: string;
  slug: string;
  title: string;
  brand: string;
  images: string[];
  content: string;
  specs: string;
}

export async function getAllReviews() {
  console.log('🔧 Notion 開始查詢所有評測');

  try {
    const response = await fetch(`https://api.notion.com/v1/databases/${process.env.NOTION_DATABASE_ID}/query`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${process.env.NOTION_TOKEN}`,
        'Content-Type': 'application/json',
        'Notion-Version': '2022-06-28',
      },
      body: JSON.stringify({
        sorts: [{ timestamp: 'created_time', direction: 'descending' }],
      })
    });

    if (!response.ok) {
      console.error('❌ Notion API response error:', response.status, await response.text());
      throw new Error(`Notion API error: ${response.status}`);
    }

    const data = await response.json();
    console.log('✅ Notion 查詢成功！找到', data.results.length, '筆資料');
    return data.results.map((page: any) => ({
      id: page.id,
      slug: page.properties['耳機型號']?.title[0]?.plain_text?.toLowerCase().replace(/ /g, '-') || '',
      title: page.properties['耳機型號']?.title[0]?.plain_text || '',
      brand: page.properties['品牌']?.select?.name || '',
      score: page.properties['總分']?.number || 0,
      status: page.properties['狀態']?.select?.name || '',
      image: page.cover?.external?.url || '',
    } as Review));
  } catch (error: any) {
    console.error('❌ Notion API 錯誤：', error.message || error);
    console.log('📝 使用空數據繼續構建...');
    return [];
  }
}

// Helper function to render Notion rich_text array to HTML string
const renderRichText = (textArray: any[]): string => {
  if (!textArray || textArray.length === 0) return '';
  return textArray.map(item => {
    let text = item.plain_text.replace(/\n/g, '<br />');
    let tag = 'span';
    let attrs = '';
    if (item.annotations?.bold) attrs += 'style="font-weight: bold;" ';
    if (item.annotations?.italic) attrs += 'style="font-style: italic;" ';
    if (item.annotations?.underline) attrs += 'style="text-decoration: underline;" ';
    if (item.annotations?.strikethrough) attrs += 'style="text-decoration: line-through;" ';
    return `<${tag} ${attrs}>${text}</${tag}>`;
  }).join('');
};

export async function getNewProducts() {
  console.log('🔧 Notion 開始查詢新品資訊');

  try {
    const response = await fetch(`https://api.notion.com/v1/databases/${process.env.NOTION_NEW_PRODUCT_DB_ID}/query`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${process.env.NOTION_TOKEN}`,
        'Content-Type': 'application/json',
        'Notion-Version': '2022-06-28',
      },
      body: JSON.stringify({})
    });

    if (!response.ok) {
      throw new Error(`Notion API error: ${response.status}`);
    }

    const data = await response.json();
    console.log('✅ Notion 查詢成功！找到', data.results.length, '筆新品資訊');

    return data.results.map((page: any) => ({
      id: page.id,
      slug: page.properties['slug']?.rich_text?.[0]?.plain_text || page.properties['新品標題']?.title[0]?.plain_text?.toLowerCase().replace(/ /g, '-') || '',
      title: page.properties['新品標題']?.title[0]?.plain_text || '',
      brand: page.properties['品牌']?.select?.name || '',
      images: page.properties['新品圖片']?.rich_text?.[0]?.plain_text?.split('\n').filter((s: string) => s.trim()) || [],
      content: page.properties['新品內容']?.rich_text?.map((block: any) => renderRichText([block])).join('') || '',
      specs: page.properties['新品規格']?.rich_text?.map((block: any) => renderRichText([block])).join('') || '',
    } as NewProduct));
  } catch (error: any) {
    console.error('❌ Notion API 錯誤：', error.message || error);
    console.log('📝 使用空數據繼續構建...');
    return [];
  }
}

export async function getNewProductBySlug(slug: string): Promise<NewProduct | null> {
  console.log('🔧 Notion 開始查詢新品 slug:', slug);

  try {
    const response = await fetch(`https://api.notion.com/v1/databases/${process.env.NOTION_NEW_PRODUCT_DB_ID}/query`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${process.env.NOTION_TOKEN}`,
        'Content-Type': 'application/json',
        'Notion-Version': '2022-06-28',
      },
      body: JSON.stringify({
        filter: {
          property: 'slug',
          rich_text: { equals: slug }
        }
      })
    });

    if (!response.ok) {
      throw new Error(`Notion API error: ${response.status}`);
    }

    const data = await response.json();
    console.log('✅ Notion 查詢成功！找到', data.results.length, '筆資料');

    if (data.results.length === 0) {
      return null;
    }

    const page = data.results[0];
    const p = page.properties;

    return {
      id: page.id,
      slug: p['slug']?.rich_text?.[0]?.plain_text || p['新品標題']?.title[0]?.plain_text?.toLowerCase().replace(/ /g, '-') || '',
      title: p['新品標題']?.title[0]?.plain_text || '',
      brand: p['品牌']?.select?.name || '',
      images: p['新品圖片']?.rich_text?.[0]?.plain_text?.split('\n').filter((s: string) => s.trim()) || [],
      content: p['新品內容']?.rich_text ? renderRichText(p['新品內容'].rich_text) : '',
      specs: p['新品規格']?.rich_text ? renderRichText(p['新品規格'].rich_text) : '',
    } as NewProduct;
  } catch (error: any) {
    console.error('❌ Notion API 錯誤：', error.message || error);
    throw error;
  }
}

export async function getReviewBySlug(slug: string) {
  console.log('🔧 Notion 開始查詢 slug:', slug);

  try {
    const response = await fetch(`https://api.notion.com/v1/databases/${process.env.NOTION_DATABASE_ID}/query`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${process.env.NOTION_TOKEN}`,
        'Content-Type': 'application/json',
        'Notion-Version': '2022-06-28',
      },
      body: JSON.stringify({
        filter: {
          property: 'slug',
          rich_text: { equals: slug }
        }
      })
    });

    if (!response.ok) {
      console.error('❌ Notion API response error:', response.status, await response.text());
      throw new Error(`Notion API error: ${response.status}`);
    }

    const data = await response.json();
    console.log('✅ Notion 查詢成功！找到', data.results.length, '筆資料');
    if (data.results.length === 0) {
      console.error('❌ No results found for slug:', slug);
      throw new Error(`No page found for slug: ${slug}`);
    }
    return data.results[0];
  } catch (error: any) {
    console.error('❌ Notion API 錯誤：', error.message || error);
    throw error;
  }
}