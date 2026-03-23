# Hearit HK 開發者指南

這份文件記錄了 Hearit HK 項目的開發風格、操作準則和用法，便於新 session 或其他開發者快速上手接手項目繼續開發。

## 🎨 設計風格 (Design Style)

### 視覺設計
- **配色方案**: 深色主題 (#1F1F1F 背景, #2A2A2A 卡片, #D4A017 金色為重點色)
- **間距**: Tailwind 的 rem/spacing scale，使用 `space-y-16`、`py-16` 作為標準間距
- **圓角**: `rounded-xl` 到 `rounded-3xl` 作為卡片和按鈕
- **陰影**: `shadow-lg` 和 `shadow-2xl` 配合金色 glow (`shadow-[#D4A017]/20`)
- **字體**: 系統字體，重點使用 `font-bold`、`font-semibold`
- **響應式**: 手機優先，用 `md:`、`lg:` breakpoint 調整桌面布局

### UI/UX 設計
- **卡片式布局**: 每個內容以卡片形式展示，hover 效果使用 `hover:scale-105` 和過渡動畫
- **網格系統**: 主要用 `grid-cols-1 md:grid-cols-2 lg:grid-cols-3` 排列
- **按鈕風格**: 金色背景 `bg-[#D4A017]`、白色文字、`hover:bg-[#F5F5F5]` 過渡
- **表格數據**: 使用灰色背景 `#AAAAAA` 標籤，同時顯示值
- **圖片展示**: 寬高比固定，object-cover，邊框圓角

### 互動體驗
- 所有 hover 都有 105% 縮放和色彩變化
- 過渡時間: `transition-all duration-200` 到 `duration-500`
- 鏈接效果: `hover:text-[#F5F5F5]` 變更顏色
- 表格交替行或卡片間距保持視覺層次

## 🔧 操作準則 (Operations Guide)

### 開發環境設定
1. **克隆倉庫**
   ```bash
   git clone <repository-url>
   cd hearit-hk
   ```

2. **安裝依賴**
   ```bash
   npm install
   ```

3. **環境配置**
   - 複製 `.env.example` 到 `.env.local`
   - 設置 Notion API token 和資料庫 ID

4. **運行開發**
   ```bash
   npm run dev  # 開發模式
   npm run build  # 生產構建
   npm run start  # 生產伺服器
   ```

### 代碼準則
- **語言**: TypeScript，使用嚴格模式
- **組件註釋**: 使用 JSDoc 或簡單中文註釋
- **命名**: PascalCase 組件，camelCase 變數，kebab-case class
- **導入**: 按類庫 > 組件 > 工具排序
- **錯誤處理**: 不拋出錯誤到頂層，取而代之以預設值（如空陣列）

### 數據處理
- **Notion 字段映射**: 嚴格遵循 API schema，使用可選鏈 `?.` 防止崩潰
- **回退數據**: API 失敗時返回空數據，讓網站正常顯示
- **類型安全**: 使用 `interface` 定義數據結構
- **靜態生成**: 使用 Next.js 13+ App Router 優化

### 互動規範
- **回應方式**: 對用戶總是中文回覆，內部思考用英文
- **語氣**: 友善、專業、鼓勵性，避免強制性語言
- **解決方案**: 問題分解，逐步指導，強調快速解決
- **回應結構**: 先承認問題，然後提供解決方案，最後確認是否解決

## 📖 用法指南 (Usage Guide)

### 主要功能
1. **首頁 (/)**
   - 展示最新評測、產品資訊、生活場景、用戶評價
   - 動態數據來自 Notion

2. **評測頁面 (/reviews/[slug])**
   - 詳細音質分析、規格展示
   - 圖表儀表板

3. **新品資訊 (/new-products)**
   - 產品列表和詳情頁面

### Notion 數據庫使用
- **評測 DB**: 包含所有耳機評測信息
- **新品 DB**: 產品新聞和介紹
- **字段更新**: 新增欄位後，要確實更新 interface 和映射代碼

### 故障排除
- **API 錯誤**: 檢查 token 和權限，替換無效 token
- **構建失敗**: 檢查 TypeScript 錯誤，清除 Next.js cache
- **部署問題**: 確認 Vercel 環境變數設置正確

### 擴展指南
- 添加新頁面: `app/new-page/page.tsx`
- 新功能: 先編寫測試，確保不破壞現有功能
- UI 更新: 保持一致性，優先使用現有 Tailwind 类

## 🔄 新 Session 接手指南

當新 AI 模型接手這個項目時：

1. **立即閱讀**: 首先閱讀這個 `README.md` 獲取項目概覽
2. **參考設計**: 遵循上面的設計風格保持眼界一致性
3. **操作準則**: 按照操作指引設定開發環境
4. **用法理解**: 熟悉主要功能和數據流
5. **逐步開發**: 不要急於重構，先熟悉現有結構
6. **中文互動**: 與用戶溝通時使用中文，思考用英文

項目已模組化，適合小幅修改或大幅擴展。祝新開發者順利！

---

**更新日期**: 2025-01-10  
**版本**: v0.1.0