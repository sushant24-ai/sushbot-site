// Generates docs/*.html from the page list below, so every page shares one layout, sidebar and pager.
// Run: node build-docs.mjs
import { mkdirSync, writeFileSync } from "node:fs";

const GROUPS = [
  { title: "Start here", pages: [
    { slug: "getting-started", title: "Getting started", blurb: "Install it, connect an AI, make your first bot." },
    { slug: "connect-an-ai", title: "Connect an AI", blurb: "Sign in to an AI you already use, or add an API key." },
  ] },
  { title: "Using bots well", pages: [
    { slug: "tips", title: "Tips for using bots", blurb: "How to get good work out of a bot." },
    { slug: "bots-and-chats", title: "Bots and chats", blurb: "A bot, its jobs, and its conversations." },
    { slug: "approvals", title: "Approvals", blurb: "What a bot asks before it acts, and how to answer." },
    { slug: "routines", title: "Routines", blurb: "Turn something you asked once into a schedule." },
    { slug: "rooms", title: "Rooms", blurb: "Put several bots to work on one thing." },
    { slug: "memory", title: "Memory", blurb: "What a bot remembers, and how to change it." },
    { slug: "skills", title: "Skills", blurb: "Teach a bot once, reuse it across bots." },
  ] },
  { title: "Your data and help", pages: [
    { slug: "privacy-and-data", title: "Privacy and your data", blurb: "Where everything is kept, and what leaves your computer." },
    { slug: "terms", title: "Terms of use", blurb: "What you can do with Sushbot, and what it does not promise." },
    { slug: "backups", title: "Backups and moving", blurb: "Export your bots and bring them to another computer." },
    { slug: "troubleshooting", title: "Troubleshooting", blurb: "When something doesn't work." },
    { slug: "questions", title: "Questions", blurb: "Short answers to common questions." },
  ] },
];
const ALL = GROUPS.flatMap((g) => g.pages);

const callout = (title, body, kind = "") => `<div class="callout ${kind}"><b>${title}</b>${body}</div>`;

const CONTENT = {
  "getting-started": {
    lede: "Install Sushbot on Windows, connect an AI, and get a checklist back from your first bot.",
    body: `
<h2 id="install">1. Install Sushbot</h2>
<p>On a Windows 10 or later x64 PC, choose one of three ways to install:</p>
<ul>
<li><b>Microsoft Store:</b> Open <a href="https://apps.microsoft.com/detail/9PKVB3T4C195">SushBot on the Microsoft Store</a> and choose <b>Get</b>.</li>
<li><b>Direct installer:</b> Choose <a href="../#download">Download for Windows</a> and open <code>SushBot-setup.exe</code>.</li>
<li><b>winget:</b> Run either command in PowerShell or Command Prompt:</li>
</ul>
<pre><code>winget install --id 9PKVB3T4C195 --source msstore

# Or from the winget package repository (if already indexed):
winget install --id SushantSikare.Sushbot -e --source winget</code></pre>
<p>When setup finishes, open <b>Sushbot</b> from the Start menu.</p>
${callout("If Windows shows an unknown publisher", "<p>The direct installer is unsigned. You can install from the <a href='https://apps.microsoft.com/detail/9PKVB3T4C195'>Microsoft Store</a> instead, or compare the installer SHA-256 with <a href='https://github.com/sushant24-ai/sushbot-site/releases/latest/download/SHA256SUMS'>the release checksum</a>. In PowerShell, run <code>Get-FileHash -Algorithm SHA256</code> followed by the path to your downloaded file.</p>", "warn")}
<h2 id="connect">2. Connect an AI</h2>
<p>Open <b>Sush</b> in the sidebar and choose <b>Connect an AI</b> in the welcome chat. Pick a supported provider and follow its sign-in steps. If your provider uses a key, enter it in Sushbot’s provider settings. See <a href="connect-an-ai.html">Connect an AI</a> for the available approaches.</p>
<figure class="doc-shot"><img src="../assets/demo/first-open.webp" width="1305" height="955" alt="The Sushbot desktop window with Sush selected in the sidebar" loading="lazy"><figcaption>Sush’s welcome conversation in a new workspace.</figcaption></figure>
<h2 id="first-task">3. Send your first task</h2>
<p>Type a request in the Sush conversation and press <b>Enter</b>. Try this one with sample notes:</p>
<blockquote>Turn these launch notes into a checklist: QA by Wednesday, draft the announcement by Thursday, and pick a release owner.</blockquote>
<p>Read the checklist in chat. Ask Sush to revise anything that is missing or unclear.</p>
<figure class="doc-shot"><img src="../assets/demo/task.webp" width="1060" height="596" alt="Sush returns a three-step launch checklist and calls out the release owner decision" loading="lazy"><figcaption>A checklist returned in chat. This screenshot uses scripted demo data.</figcaption></figure>
<h2 id="next">4. Choose what the bot can do</h2>
<p>Review the bot’s permissions before giving it tools or asking it to change files. If you want to review tool calls as you go, choose <b>Ask for approval</b>. See <a href="approvals.html">Approvals</a> for how the modes work.</p>
<p>For repeat work, use <b>+</b> in the sidebar to create a specialist. Give it a name and describe one job you want it to handle. See <a href="bots-and-chats.html">Bots and chats</a>.</p>`,
  },
  "connect-an-ai": {
    lede: "Sushbot doesn't include its own model. Bots use an AI you already have access to.",
    body: `
<h2>Use a sign-in you already have</h2>
<p>If you're already signed in to a supported AI app on this computer, Sushbot can use it. You sign in on the provider's own site, so your password stays with them.</p>
<h2>Use an API key</h2>
<p>In <b>Settings → API keys</b> add a key from a provider such as Anthropic, OpenAI, Google Gemini, xAI, Mistral, DeepSeek or OpenRouter. Keys are stored on this computer.</p>
<h2>Use a local model</h2>
<p>If you run a model on your own machine, add it as a local model and bots can use it without sending anything to a provider.</p>
<h2>Different bots, different models</h2>
<p>Each bot can use a different model, and you can change it at any time from the bot's settings. A small, fast model suits routines; a stronger one suits careful work.</p>
<h2>EPAM AI DIAL and CodeMie</h2>
<p>If you use EPAM tools, <b>Settings → Models</b> has entries for EPAM AI DIAL, CodeMie, ELITEA and Autocode GitLab. DIAL answers only on the EPAM network or VPN. Connect it with your own DIAL key.</p>
${callout("Check your own rules", "<p>Before you send work or client material to a provider, make sure your employer or client allows that provider.</p>")}`,
  },
  "tips": {
    lede: "A bot is only as good as the job you give it. A few habits make a big difference.",
    body: `
<h2>Give a bot one clear job</h2>
<p>"Researcher" works better than "helper". A narrow job means the bot builds up useful memory for that work instead of a little about everything.</p>
<h2>Say what done looks like</h2>
<p>"Summarise this in half a page with sources" gets a better result than "look into this". Tell the bot the format, the length and who it's for.</p>
<h2>Correct it once, and let it remember</h2>
<p>When a bot gets something wrong, tell it what you wanted. Good corrections are saved to its memory, so you don't repeat them. Open <a href="memory.html">Memory</a> to see what it kept.</p>
<h2>Start with read-only work</h2>
<p>Let a new bot read and summarise before you let it change files or run commands. Watch how it behaves, then give it more.</p>
<h2>Turn repeats into routines</h2>
<p>If you've asked for it three times, make it a <a href="routines.html">routine</a>.</p>
<h2>Use rooms for work with steps</h2>
<p>Research, then write, then review is three jobs. Put three bots in a <a href="rooms.html">room</a> instead of asking one bot to do all of it.</p>`,
  },
  "bots-and-chats": {
    lede: "A bot has a job, a memory and its own conversations. You can have as many as you like.",
    body: `
<h2>Making a bot</h2>
<p>Create a bot from the sidebar. Give it a name and describe its job in a sentence or two. You can change both later.</p>
<h2>The Chief of Staff</h2>
<p>One bot can be your Chief of Staff: the one you talk to first. You can make a different bot the chief, or remove the role, from the bot's menu in the sidebar.</p>
<h2>Conversations</h2>
<p>Each bot keeps its own conversations. Starting a new one doesn't erase the old ones, and the bot's memory carries across them.</p>
<h2>Side questions</h2>
<p>Type <code>/btw</code> and your question in a bot's chat or a room. The bot reads the recent messages and answers beside the chat, and neither the question nor the answer is added to it.</p>
<h2>Attaching files</h2>
<p>You can attach files to a message. If the bot's AI can't open files itself, Sushbot includes the text of small text files, including those inside a ZIP. Larger and binary files are left out, and the bot is told why.</p>
<h2>Archiving</h2>
<p>Archiving a bot takes it out of the sidebar but keeps every conversation. You can restore it any time from the archived bots.</p>
<h2>Choosing the model</h2>
<p>Each bot can use its own model. See <a href="connect-an-ai.html">Connect an AI</a>.</p>`,
  },
  "approvals": {
    lede: "Choose which actions a bot can take on its own and which ones it asks you to review.",
    body: `
<h2>What triggers an approval</h2>
<p>New local chats start at <b>Full access</b>, which can run commands and edit files without a prompt. Select <b>Ask for approval</b> in the composer if you want to review these actions. Requests depend on the AI provider and the kind of action.</p>
<p>Sends through connected apps also follow the bot’s sending policy. Choose <b>Ask every time</b> if you want to review each send. A card can show the recipient and message before you decide.</p>
<p>A bot with a connected mailbox can move email between folders. It always asks before moving anything to Trash or Junk.</p>
<h2>Your choices</h2>
<ul>
<li><b>Allow once</b>: this action, this time.</li>
<li><b>Always allow this command</b>: this exact command, from now on.</li>
<li><b>Always allow this session</b>: until you close the app.</li>
<li><b>Always allow</b>: this kind of action for this bot, until you change it.</li>
<li><b>Deny</b>: the bot is told no, and carries on without it.</li>
</ul>
<h2>Changing your mind</h2>
<p>Permissions are per bot. In the bot's settings under <b>Bot access</b> you can see what it's allowed to do and take permissions back.</p>
${callout("Allow once is the safe default", "<p>If you're not sure, choose Allow once. You'll be asked again next time, and you'll learn what the bot actually does.</p>")}`,
  },
  "routines": {
    lede: "A routine is something you asked for once that now runs on its own.",
    body: `
<h2>Making a routine</h2>
<p>Ask a bot for something you'll want again and tell it when, for example "every weekday at 8:30, summarise my open pull requests". The bot sets up a routine and it appears in the routines list, where you can turn it on or off.</p>
<h2>When routines run</h2>
<p>Routines run while Sushbot is open on your computer. If the app is closed at the scheduled time, the routine waits for the next one.</p>
<h2>Routines protect your usage</h2>
<ul>
<li>A routine that keeps failing the same way pauses itself, and tells you why.</li>
<li>A routine whose run costs about three times its usual stops that run and tries again at its next time.</li>
<li>A routine can have a weekly cap. When it's reached the routine pauses until you raise it or turn it back on.</li>
</ul>
<p>Turn a paused routine back on once the cause is fixed.</p>`,
  },
  "rooms": {
    lede: "A room is a shared conversation where several bots and you work on one thing.",
    body: `
<h2>When to use a room</h2>
<p>When the work has stages: research, then draft, then review. Each bot does what it's good at, and the others see what it did.</p>
<h2>Working in a room</h2>
<p>Mention a bot by name to ask it directly. Bots can hand work to each other, and you can see every contribution. You stay in charge: approvals still come to you.</p>
<h2>When a bot is busy or archived</h2>
<ul>
<li>A bot finishing another conversation replies in the room when it's free, or is skipped for that round if it stays busy.</li>
<li>An archived bot can't respond. Restore it, or mention a member who's active.</li>
</ul>`,
  },
  "memory": {
    lede: "Each bot keeps notes about you and its work, so you don't repeat yourself.",
    body: `
<h2>What gets remembered</h2>
<p>Preferences, corrections, and facts that matter to the job. Memory belongs to one bot: other bots don't see it.</p>
<h2>See and change it</h2>
<p>Open a bot's panel and choose its memory. You can read each note, edit it, or delete it. Deleting a note means the bot stops using it.</p>
<h2>Saving something on purpose</h2>
<p>Tell a bot to remember something and it will propose a note. Some changes to memory ask for your approval first.</p>
<h2>Older facts</h2>
<p>When a newer fact replaces an older one, the older one is kept aside rather than lost. Bots no longer read it, and you can restore it.</p>
${callout("Keep secrets out of memory", "<p>Don't tell a bot to remember a password or key. Memory is plain notes.</p>", "warn")}`,
  },
  "skills": {
    lede: "A skill is a repeatable way of doing something that any bot you choose can use.",
    body: `
<h2>Where skills come from</h2>
<p>You can write one, import skills you already use, or accept one a bot suggests after it works out a good method.</p>
<h2>Review before use</h2>
<p>A new or changed skill asks for your approval before it's switched on. Skills that arrive from an import or from a shared library can arrive switched off, so you can read them first.</p>
<h2>Giving skills to bots</h2>
<p>In <b>Settings → Skills</b> turn a skill on or off for each bot.</p>`,
  },
  "privacy-and-data": {
    lede: "Your bots live on your computer. This page says where, and what leaves it.",
    body: `
<h2>Where it's kept</h2>
<p>Bots, conversations and memory are stored in a folder called <code>.sushbot</code> in your user folder, for example <code>C:\\Users\\you\\.sushbot</code>.</p>
<h2>What leaves your computer</h2>
<ul>
<li>What a bot sends to the AI you chose for it, so the provider can answer. That's governed by the provider's own terms.</li>
<li>Anything a bot fetches from the web or an app you've allowed it to use.</li>
<li>If you pair a phone, messages between it and your computer pass through the Sushbot relay. They're encrypted with keys only your phone and computer hold, so the relay can't read them. It keeps what it needs to connect the two and to limit abuse, including a hashed form of your network address.</li>
<li>The app downloaded from this site checks GitHub for new versions. The Microsoft Store version is updated by the Store.</li>
</ul>
<h2>What does not</h2>
<p>Your memory notes and conversations are not uploaded anywhere by the app itself. The desktop app doesn't report usage to a Sushbot service.</p>
<h2>Deleting things</h2>
<p>Deleting a memory note removes it from what a bot reads. To remove everything, use <b>Start fresh</b> in settings, after exporting a <a href="backups.html">backup</a> if you want one.</p>
${callout("Work and client material", "<p>If you're handling client or confidential material, use only AI providers your employer or client has approved.</p>")}`,
  },
  "terms": {
    lede: "The short rules for using Sushbot.",
    body: `
<h2>Using the app</h2>
<p>Sushbot is free for personal, noncommercial use under the <a href="https://polyformproject.org/licenses/noncommercial/1.0.0">PolyForm Noncommercial License 1.0.0</a>. Commercial use needs a separate licence.</p>
<h2>What your bots do</h2>
<p>You are responsible for what you ask a bot to do and for what you allow it to do. AI answers can be wrong, so check them before you rely on them.</p>
<h2>Other services</h2>
<p>AI providers and connected apps have their own terms and prices. Your use of them is between you and them.</p>
<h2>Phone pairing</h2>
<p>The relay that connects your phone to your computer is offered as it is. It may be limited, changed or stopped, and abuse of it may be blocked.</p>
<h2>No warranty</h2>
<p>Sushbot is provided as is, without warranty. To the extent the law allows, its author is not liable for loss or damage from using it.</p>
<h2>Questions</h2>
<p>Write to <a href="mailto:sushantshikare24@gmail.com">sushantshikare24@gmail.com</a>.</p>`,
  },
  "backups": {
    lede: "Export your bots to a file, and bring them to another computer or back after a reset.",
    body: `
<h2>Export a backup</h2>
<p>Use <b>Export backup</b> from the sidebar. The file holds your bots' setup, conversation text and each bot's memory notes.</p>
<h2>What isn't included</h2>
<p>Files, images and connections are not in a backup. You'll reconnect AIs and apps on the new computer.</p>
${callout("Keep the file private", "<p>A backup contains your conversations. Store it somewhere only you can open.</p>", "warn")}
<h2>Bringing things in</h2>
<p>In <b>Settings → Import</b> you can bring in skills and tool settings from other tools you use. Review what will be added before you confirm.</p>`,
  },
  "troubleshooting": {
    lede: "Most problems are one of a few things. Try these in order.",
    body: `
<h2>A bot doesn't answer</h2>
<ul>
<li>Check that an AI is connected: <b>Settings → Model providers</b>.</li>
<li>If you use an API key, check it hasn't expired or run out of credit.</li>
<li>If you use EPAM AI DIAL, check you're on the EPAM network or VPN.</li>
</ul>
<h2>A routine didn't run</h2>
<p>Routines run while the app is open. Check the routines list: a routine that failed repeatedly, or hit its weekly cap, pauses itself and says why.</p>
<h2>Windows blocked the installer</h2>
<p>The direct installer isn't code-signed yet. Choose <b>More info</b>, then <b>Run anyway</b>, or install from the <a href="https://apps.microsoft.com/detail/9PKVB3T4C195">Microsoft Store</a> to avoid that prompt.</p>
<h2>Updating Sushbot</h2>
<p>From version 0.2.30, the app downloaded from this site updates itself. It downloads a new release in the background and installs it when you quit, when you're away, or when you choose <b>Restart to update</b>. The Microsoft Store version is updated by the Store.</p>
<h2>Finding the logs</h2>
<p>In Settings, open the diagnostics section and choose <b>Open logs folder</b>. Logs stay on your computer.</p>
<h2>Sharing a problem</h2>
<p>Export diagnostics from the same place. It saves the recent part of the logs with keys, passwords and sign-ins removed. Read the file before you send it.</p>`,
  },
  "questions": {
    lede: "Short answers.",
    body: `
<h3>Is it free?</h3><p>Yes, to download and run on your computer. The AI you connect has its own cost.</p>
<h3>Which computers does it run on?</h3><p>Windows 10 or later. An <a href="../#android-download">Android app</a> is in beta and connects to the app on your computer.</p>
<h3>Do I need an account?</h3><p>No.</p>
<h3>Can a bot act without asking?</h3><p>Only for what you've allowed. See <a href="approvals.html">Approvals</a>.</p>
<h3>Can bots use different AIs?</h3><p>Yes, one each.</p>
<h3>Can't find an answer?</h3><p>Open an issue at <a href="https://github.com/sushant24-ai/sushbot-site/issues">github.com/sushant24-ai/sushbot-site/issues</a>.</p>`,
  },
};

const sidebar = (current) => GROUPS.map((g) =>
  `<h5>${g.title}</h5>` + g.pages.map((p) => `<a href="${p.slug}.html"${p.slug === current ? ' aria-current="page"' : ""}>${p.title}</a>`).join("")).join("");

const shell = ({ title, desc, current, main, root }) => `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title} — Sushbot docs</title>
<meta name="description" content="${desc}">
<link rel="icon" href="${root}assets/icon.svg" type="image/svg+xml">
<meta name="theme-color" content="#5b33e0">
<link rel="stylesheet" href="${root}assets/site.css">
</head>
<body>
<a class="skip" href="#main">Skip to the page</a>
<header class="nav"><div class="wrap">
  <a class="logo" href="${root}"><img src="${root}assets/icon.svg" alt="" width="34" height="34">Sushbot</a>
  <nav class="links" aria-label="Main">
    <a href="${root}#teammates">Demos</a><a href="${root}docs/" aria-current="page">Docs</a><a href="${root}#faq">FAQ</a>
    <a class="btn sm" href="${root}#download">Download</a>
  </nav>
</div></header>
<div class="wrap">
  <div class="docs">
    <div><button class="btn ghost sm menu-btn" aria-expanded="false" aria-controls="side">Docs menu</button>
    <aside class="side" id="side" aria-label="Docs">${sidebar(current)}</aside></div>
    <main class="doc" id="main">${main}</main>
  </div>
</div>
<footer><div class="wrap"><div class="legal"><span>© <span id="year">2026</span> Sushbot</span><span>Can't find something? <a style="display:inline" href="https://github.com/sushant24-ai/sushbot-site/issues">Open an issue</a>.</span></div></div></footer>
<script src="${root}assets/site.js"></script>
</body>
</html>
`;

mkdirSync("docs", { recursive: true });

const index = `
<h1>Docs</h1>
<p class="lede">How to set up Sushbot and get good work out of it.</p>
<h2>New here? Read these three</h2>
<ol><li><a href="getting-started.html">Getting started</a></li><li><a href="tips.html">Tips for using bots</a></li><li><a href="approvals.html">Approvals</a></li></ol>
${GROUPS.map((g) => `<h2>${g.title}</h2><ul class="idx">${g.pages.map((p) => `<li><a href="${p.slug}.html"><b>${p.title}</b><span>${p.blurb}</span></a></li>`).join("")}</ul>`).join("")}
<p style="margin-top:40px;color:var(--ink-2)">Can't find something? <a href="https://github.com/sushant24-ai/sushbot-site/issues">Open an issue</a>.</p>`;
writeFileSync("docs/index.html", shell({ title: "Docs", desc: "How to set up Sushbot and get good work out of it.", current: "", main: index, root: "../" }));

ALL.forEach((p, i) => {
  const c = CONTENT[p.slug];
  if (!c) throw new Error(`No content for ${p.slug}`);
  const prev = ALL[i - 1], next = ALL[i + 1];
  const pager = `<div class="pager">${prev ? `<a href="${prev.slug}.html"><small>Previous</small>${prev.title}</a>` : "<span></span>"}${next ? `<a class="next" href="${next.slug}.html"><small>Next</small>${next.title}</a>` : ""}</div>`;
  const main = `<h1>${p.title}</h1><p class="lede">${c.lede}</p>${c.body}${pager}`;
  writeFileSync(`docs/${p.slug}.html`, shell({ title: p.title, desc: c.lede, current: p.slug, main, root: "../" }));
});
console.log(`wrote ${ALL.length + 1} docs pages`);
