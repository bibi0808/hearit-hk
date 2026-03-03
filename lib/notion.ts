import { Client } from '@notionhq/client';

export const notion = new Client({ auth: process.env.NOTION_TOKEN! });

export async function getReviewBySlug(slug: string) {
  const response = await notion.databases.query({
    database_id: process.env.NOTION_DATABASE_ID!,
    filter: { property: 'Slug', rich_text: { equals: slug } }
  });
  const page = response.results[0];
  if (!page) return null;
  const p = (page as any).properties;
  return {
    title: p['耳機型號'].title[0]?.plain_text || '',
    brand: p['品牌'].select?.name || '',
    totalScore: p['總分'].number || 0,
    content: p['內容'].rich_text?.[0]?.plain_text || '',
    highFreq: [p['高頻_延展性'].number || 0, p['高頻_亮度'].number || 0, p['高頻_細膩度'].number || 0, p['高頻_瞬態響應'].number || 0, p['高頻_空氣感'].number || 0],
    midFreq: [p['中頻_人聲表現'].number || 0, p['中頻_細節呈現'].number || 0, p['中頻_飽滿度'].number || 0, p['中頻_層次感'].number || 0, p['中頻_凝聚力'].number || 0],
    lowFreq: [p['低頻_下潛'].number || 0, p['低頻_量感'].number || 0, p['低頻_速度'].number || 0, p['低頻_衝擊力'].number || 0, p['低頻_控制力'].number || 0],
    purchaseLink: p['購買連結'].url || '',
  };
}