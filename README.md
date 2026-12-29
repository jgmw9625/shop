# shop

電商前台（Vite + Vue 3 + TypeScript），技術棧與後台 `store-admin` 相同：Element Plus、Tailwind CSS、Pug、Pinia、Vue Router。

## 開發

```sh
pnpm install
pnpm dev        # http://localhost:5173/shop/
pnpm build      # 型別檢查 + 打包
pnpm lint-fix
```

## 功能

- 註冊／登入／登出（假實作）
- 首頁：活動快訊、置中搜尋列、商品列表（分頁）
- 商品列表：關鍵字、價格區間、排序、分頁（條件記在網址上）
- 商品詳情、購物車（localStorage）、結帳、訂單紀錄

## 目前使用假資料

`shop-backend` 尚未提供前台可用的 API，各 service 先以假實作代替。之後只要在 `src/services/Implementation/` 換成呼叫 API 的實作，畫面不用改。

| 功能 | 假資料來源                               | 後端需要補的部分                   |
| ---- | ---------------------------------------- | ---------------------------------- |
| 商品 | `services/mock/goods.json`（複製自後台） | 公開的商品列表／詳情 API           |
| 活動 | `services/mock/events.json`              | 公開的活動 API（目前需要登入）     |
| 訂單 | 瀏覽器 localStorage                      | 訂單 API（金額與庫存需由後端驗算） |

會員註冊／登入目前是假實作（`services/Implementation/credential.ts`），帳號只存在瀏覽器 localStorage。接真實 API 前，後端需先補上角色授權：目前只驗證 accessToken、不檢查角色，若讓消費者帳號沿用現有的 `/api/auth/login`，消費者就能呼叫後台 API。

運費規則（滿 NT$ 1,500 免運，否則 NT$ 80）是暫定值，在 `src/use-cases/cart/get-shipping-fee.ts`。

## 部署

推送到 `main` 後，GitHub Actions 會部署到 GitHub Pages（base path 為 `/shop/`，定義在 `vite.config.ts`）。
