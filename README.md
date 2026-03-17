# Hearit HK - 香港專業耳機評測站

一個現代化的香港耳機評測網站，使用 Next.js 16 和 Notion API 作為後端數據源，提供詳細的耳機評測和最新產品資訊。

## 📋 項目概述

### 目標
- 為香港用戶提供專業的耳機和音響產品評測
- 整合 Notion 作為無代碼內容管理系統
- 支持繁體中文，提供優質用戶體驗

### 主要功能
- ✅ 動態評測頁面（基於 Notion 數據）
- ✅ 新品資訊頁面（最新耳機產品介紹）
- ✅ 響應式設計（支援桌面和移動端）
- ✅ SEO 優化（香港地區）
- ✅ 多語言支持（繁體中文）

## 🛠 技術棧

- **前端框架**: Next.js 16 (App Router)
- **樣式**: Tailwind CSS
- **後端數據源**: Notion API v1
- **程式語言**: TypeScript
- **部署**: 可部署到 Vercel, Netlify 等

## 🎯 項目結構

```
hearit-hk/
├── app/                          # Next.js 應用目錄
│   ├── page.tsx                  # 首頁
│   ├── new-products/             # 新品資訊頁面
│   │   ├── page.tsx              # 新品列表頁
│   │   └── [slug]/               # 新品詳情頁
│   └── reviews/[slug]/           # 評測詳情頁
├── components/                   # 可重用組件
│   └── RadarChart.tsx            # 音質雷達圖組件
├── lib/                          # 工具函數
│   └── notion.ts                 # Notion API 相關函數
├── .env.local                    # 環境變數（不提交到版本控制）
└── README.md                     # 本文件
```

## 🔧 環境設置

### 先決條件
- Node.js 18+
- npm 或 yarn
- Notion 帳號（需 Pro/教育版以創建數據庫）

### 安裝步驟

1. **克隆倉庫**
   ```bash
   git clone <repository-url>
   cd hearit-hk
   ```

2. **安裝依賴**
   ```bash
   npm install
   ```

3. **環境變數設定**
   複製 `.env.example` 到 `.env.local` 並填寫：
   ```
   NOTION_TOKEN=your_notion_api_token
   NOTION_DATABASE_ID=your_reviews_db_id
   NOTION_NEW_PRODUCT_DB_ID=your_new_products_db_id
   ```

4. **Notion API Token 獲取**
   - 前往 [Notion Integrations](https://developers.notion.com/)
   - 創建新 integration
   - 複製 API token 到 NOTION_TOKEN

5. **數據庫共享**
   - 在 Notion 中創建數據庫
   - 分享給 integration (在數據庫 ··· 選單中）

### 本地開發
```bash
npm run dev
```
訪問 http://localhost:3000

## 📊 Notion 數據庫結構

### 評測數據庫 (NOTION_DATABASE_ID)
| 欄位名稱 (Notion) | 類型 | 描述 | 對應前端 |
|-----------------|------|------|----------|
| 耳機型號 | Title | 產品名稱 | title |
| 品牌 | Select | 品牌名稱 | brand |
| 總分 | Number | 評測總分 | score |
| 狀態 | Select | 發佈/草稿 | status |
| 主圖片 | Files | 產品圖片 | image |
| slug | Formula | 生成的 URL slug | slug |

其他音質規格欄位：
- 動鐵單元, 動圈單元, 平板單元, 靜電單元
- 阻抗, 靈敏度, 頻率響應
- 高/中/低頻表現描述, 優/缺點列表, 配搭建議, 內容

### 新品資訊數據庫 (NOTION_NEW_PRODUCT_DB_ID)
| 欄位名稱 (Notion) | 類型 | 描述 | 對應前端 |
|-----------------|------|------|----------|
| 新品標題 | Title | 產品名稱 | title |
| 品牌 | Select | 品牌選擇 | brand |
| slug | Rich Text | 自定義 URL slug | slug |
| 新品圖片 | Rich Text | 圖片 URL (分行) | images |
| 新品內容 | Rich Text | 產品介紹 | content |
| 新品規格 | Rich Text | 技術規格 | specs |

## 🗂️ 頁面路由與功能

### 首頁 (/)
- 英雄區塊：展示網站介紹
- 最新評測：展示最新的 4 個評測（特色一個 + 三個小卡）
- 新品資訊：展示最新的 2 個新品
- 熱門耳機：靜態展示熱門產品
- 日常生活中體驗音質：4 個生活場景卡片
- 我們的社群說說：用戶評價
- 保持更新：電子郵件訂閱

### 新品資訊頁面 (/new-products)
- 網格列表：展示所有新品卡片
- 卡片包含：圖片、標題、品牌、鏈接到詳情頁

### 新品詳情頁面 (/new-products/[slug])
- 英雄區塊：大圖 + 標題 + 品牌
- 產品內容：富文本介紹
- 產品規格：規格表格
- 更多圖片：相簿展示

### 評測詳情頁面 (/reviews/[slug])
- 英雄區塊：產品圖片 + 資訊
- 產品規格：動態規格卡片
- 單元配置：動鐵/動圈配置展示
- 音質表現：雷達圖 + 各頻段描述
- 優缺點總結：勾叉列表
- 配搭建議：設備建議
- 詳細評測：完整內容

## 🚀 開發命令

```bash
# 開發模式
npm run dev

# 生產模式構建
npm run build

# 構建檢查 (類型檢查和 Lint)
npm run type-check

# 啟動生產伺服器
npm run start
```

## 📈 當前進度

### ✅ 已完成
- [x] Next.js 16 App Router 設置
- [x] Notion API 集成 (評測數據)
- [x] 評測詳情頁面完整實現
- [x] 首頁重新設計 (專業生活風格)
- [x] 新品資訊數據庫設計與頁面實現
- [x] 多數據庫支持
- [x] 繁體中文界面和內容
- [x] 響應式設計與動畫效果
- [x] SEO 基礎優化

### 🚧 進行中
- [ ] Notion 數據庫字段優化

### 📋 待辦事項
- [ ] 搜尋功能實施
- [ ] 用戶評論系統
- [ ] 直接 Notion 在線編輯
- [ ] 多語言支持擴充 (英文/簡體)
- [ ] 性能優化 (圖片壓縮、懶加載)

## 🔒 安全注意事項

- 🔴 **絕對不要提交 .env.local 到版本控制**
- 🔴 **API token 只用於讀取，確保 Notion DB 權限設定正確**
- ✅ 使用環境變數管理敏感資料
- ✅ 定期輪換 Notion API tokens

## 🐛 故障排除

### Notion API 錯誤
- 確認 token 正確且，有讀取許可權
- 檢查數據庫 ID 和共享設定
- 驗證字段名稱與代碼吻合

### 構建錯誤
- 運行 `npm run build` 檢查 TypeScript 錯誤
- 確保所有環境變數設置正確
- 清除 `.next` 目錄並重新構建

### 開發問題
- Next.js 16 Turbopack 可能有兼容性問題，可切換至傳統 webpack

## 🤝 貢獻指南

1. Fork 這個項目
2. 創建功能分支 (`git checkout -b feature/amazing-feature`)
3. 提交更改 (`git commit -m 'Add some amazing feature'`)
4. 推送到分支 (`git push origin feature/amazing-feature`)
5. 開啟 Pull Request

## 📄 授權

本項目采用 MIT 授權 - 詳見 [LICENSE](LICENSE) 文件

## 📞 聯繫

如有問題或建議，請在 Github Issues 中提出。

---

**最後更新**: 2025 年 1 月 10 日
**項目版本**: v0.1.0
