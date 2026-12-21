ここで見れます  
[https://mutofolio.onrender.com/](https://mutofolio.onrender.com/)

## 開発

```sh
npm install
npm run dev   # http://localhost:3000
npm run build # dist/ に静的書き出し
```

Render は Static Site（Build: `npm install && npm run build` / Publish: `dist`）。

Hono (JSX) でサーバーレンダリング。ウィンドウの開閉は Popover API なので JS はほぼなし。  
内容（経歴・作品・スキル）は `src/index.tsx` 先頭の配列を書き換える。
