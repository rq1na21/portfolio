import { Hono } from "hono";
import { serve } from "@hono/node-server";
import { serveStatic } from "@hono/node-server/serve-static";
import { toSSG } from "hono/ssg";
import fs from "node:fs/promises";
import type { Child } from "hono/jsx";

const history = [
  ["2020.03", "札幌手稲高等学校 卒業"],
  ["2020.04", "公立はこだて未来大学 システム情報科学部 入学"],
  ["2021.04", "公立はこだて未来大学 システム情報科学部 情報アーキテクチャ学科 情報システムコース 配属"],
  ["2021.11", "ハコレコドットコム株式会社 アルバイト入社"],
  ["2022.07", "公立はこだて未来大学 竹川研究室 研究補助"],
  ["2022.08", "ヤフー株式会社 インターンシップ（2週間）"],
  ["2023.01", "株式会社タッケンシー アルバイト入社"],
];

const works = [
  {
    id: "katikomi",
    title: "カチコミ",
    repo: "https://github.com/FunLocks/team2008",
    images: ["katikomi01.jpg", "katikomi02.jpg", "katikomi03.jpg"],
    text: ["ユーザに部屋への入退室を入力してもらうことで、部屋の内部を可視化するアプリ。", "コロナ禍において大事なことである、密を避けることを目標に製作した。", "5人で製作し、メインプログラマとして動いた。"],
  },
  {
    id: "santa",
    title: "サンタ",
    repo: "https://github.com/p2hacks2022/post-team02",
    images: ["santa01.jpg", "santa02.jpg", "santa03.jpg"],
    text: ["クリスマスに予定がある人の予定をランダムに予定がない人へ共有するアプリ。", "学部3年のハッカソンにて、とにかく面白いアプリを目標に製作した。", "3人で製作し、メインプログラマとして動いた。"],
  },
  {
    id: "todo",
    title: "Todo",
    repo: "https://github.com/rq1na21/next-react-todo",
    images: ["todo01.png", "todo02.png", "todo03.png"],
    text: ["簡単なtodoリストのwebアプリ。", "Reactの勉強として製作した。"],
  },
];

const skills = ["HTML / CSS", "JavaScript", "React", "SwiftUI", "Kotlin", "Python", "C++"];

const icons = {
  about: "M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm-7 8a7 7 0 0 1 14 0",
  work: "M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z",
  skill: "M8 7l-5 5 5 5M16 7l5 5-5 5M14 4l-4 16",
};

const Icon = ({ d }: { d: string }) => (
  <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <path d={d} />
  </svg>
);

// macOS 風ウィンドウ。赤ボタンで閉じる（Popover API なので JS 不要）
const Window = ({ id, title, wide, children }: { id: string; title: string; wide?: boolean; children: Child }) => (
  <section id={id} popover="auto" class={`window glass${wide ? " wide" : ""}`} aria-label={title}>
    <header class="titlebar">
      <span class="lights">
        <button class="light red" popovertarget={id} popovertargetaction="hide" aria-label="閉じる" />
        <i class="light yellow" />
        <i class="light green" />
      </span>
      <h2>{title}</h2>
    </header>
    <div class="body">{children}</div>
  </section>
);

const Page = () => (
  <html lang="ja">
    <head>
      <meta charset="utf-8" />
      <meta name="viewport" content="width=device-width, initial-scale=1" />
      <title>Muto Sota — Portfolio</title>
      <link rel="icon" href="/favicon.ico" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin="" />
      <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;500;600&family=Noto+Sans+JP:wght@400;500&display=swap" />
      <link rel="stylesheet" href="/style.css" />
    </head>
    <body>
      <div class="aurora" aria-hidden="true"><i /><i /><i /></div>

      <nav class="menubar glass">
        <strong>Muto Sota</strong>
        <time id="clock" />
      </nav>

      <main class="profile glass">
        <img src="/profile.jpg" alt="Muto Sota" width="160" height="160" />
        <h1>Muto Sota</h1>
        <p class="links">
          <a href="mailto:hasu_m.s@icloud.com">hasu_m.s@icloud.com</a>
          <a href="https://github.com/rq1na21" target="_blank" rel="noopener noreferrer">github.com/rq1na21</a>
        </p>
      </main>

      <nav class="dock glass" aria-label="メニュー">
        {(["about", "work", "skill"] as const).map((k) => (
          <button popovertarget={k} class="dock-item">
            <Icon d={icons[k]} />
            <span>{k[0].toUpperCase() + k.slice(1)}</span>
          </button>
        ))}
      </nav>

      <Window id="about" title="About">
        <ol class="timeline">
          {history.map(([date, text]) => (
            <li><time>{date}</time>{text}</li>
          ))}
        </ol>
      </Window>

      <Window id="work" title="Work" wide>
        <div class="cards">
          {works.map((w) => (
            <button class="card glass" popovertarget={w.id}>
              <img src={`/work/${w.images[0]}`} alt="" loading="lazy" />
              <h3>{w.title}</h3>
              <p>{w.text[0]}</p>
            </button>
          ))}
        </div>
      </Window>

      {works.map((w) => (
        <Window id={w.id} title={w.title} wide>
          <p class="desc">{w.text.join("")}</p>
          <p class="repo"><a href={w.repo} target="_blank" rel="noopener noreferrer">{w.repo.replace("https://", "")} ↗</a></p>
          <div class="shots">
            {w.images.map((src) => <img src={`/work/${src}`} alt="" loading="lazy" />)}
          </div>
        </Window>
      ))}

      <Window id="skill" title="Skill">
        <ul class="chips">{skills.map((s) => <li class="glass">{s}</li>)}</ul>
      </Window>

      <script dangerouslySetInnerHTML={{ __html: `
        const clock = document.getElementById("clock");
        const tick = () => clock.textContent = new Date().toLocaleString("ja-JP", { month: "short", day: "numeric", weekday: "short", hour: "2-digit", minute: "2-digit" });
        tick(); setInterval(tick, 10000);
        // ガラスの映り込みをポインタに追従させる
        addEventListener("pointermove", (e) => {
          document.documentElement.style.setProperty("--mx", e.clientX + "px");
          document.documentElement.style.setProperty("--my", e.clientY + "px");
        });
      ` }} />
    </body>
  </html>
);

const app = new Hono();
app.get("/", (c) => c.html("<!DOCTYPE html>" + (<Page />)));
app.use("/*", serveStatic({ root: "./public" }));

if (process.argv[2] === "build") {
  // 静的書き出し: HTML を生成し、public/ をそのまま dist/ にコピー
  await fs.rm("dist", { recursive: true, force: true });
  await toSSG(app, fs, { dir: "dist" });
  await fs.cp("public", "dist", { recursive: true });
  console.log("built → dist/");
} else {
  const port = Number(process.env.PORT ?? 3000);
  serve({ fetch: app.fetch, port });
  console.log(`http://localhost:${port}`);
}
