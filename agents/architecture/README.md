# Web Authentication Component 架構

[既有架構與資料界線](../../docs/ARCHITECTURE.md) 說明整體設計。[公開 API](../../docs/API.md) 定義宿主可用的入口。這裡列出追查一次登入狀態更新的讀碼順序。

1. [AuthProvider](../../src/react/context.tsx) 負責開啟與停止 controller。在 React 端透過 `useSyncExternalStore` 訂閱快照，表單與其他消費者共用同一套狀態。
2. [createAuthController](../../src/controller.ts) 檢查啟用的 method 與 adapter 能力，管理登入、登出及 session refresh。追查「登出後又出現舊身份」時，從這裡的操作排程與過期結果處理開始。[競態測試](../../tests/review-controller.test.ts)
3. [Better Auth adapter](../../src/adapters/better-auth.ts) 將 SDK 回應轉為公開身份資料。[資料邊界](../../src/boundary.ts) 限定能進入狀態的欄位。要支援新的服務，可先比對 [adapter 契約](../../src/types.ts) 和 [SDK 型別驗證](../../tests/sdk-types.ts)。
4. [server 入口](../../src/server/index.ts) 提供宿主後端可呼叫的 guards、password 與 recovery 工具。授權與 session 驗證仍在宿主服務執行。

## 兩份圖各自如何更新

- [既有 code graph](../../docs/CODE_GRAPH.md) 由 [scripts/code-graph.ts](../../scripts/code-graph.ts) 產生。格式化原始碼後執行 `bun run graph`，再以 `bun run verify` 驗證。
- Kanban 讀取 RepoTrail 隨 CodeGraph 索引產生的 `.repotrail/workflow.json`。變更 React、controller 或 adapter 的邊界後，執行 `codegraph sync` 並核對來源。
