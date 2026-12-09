const list = await (await fetch("http://127.0.0.1:9222/json/list")).json();
const t = list.find((x) => x.type === "page");
const ws = new WebSocket(t.webSocketDebuggerUrl);
let id = 0; const pending = new Map(); const out = [];
ws.addEventListener("message", (e) => { const m = JSON.parse(e.data); if (m.id && pending.has(m.id)) { pending.get(m.id)(m); pending.delete(m.id); }
  if (m.method === "Runtime.consoleAPICalled") out.push(m.params.args.map(a => a.value ?? a.description ?? "").join(" ")); });
await new Promise((r) => ws.addEventListener("open", r));
const send = (method, params = {}) => new Promise((res) => { const i = ++id; pending.set(i, res); ws.send(JSON.stringify({ id: i, method, params })); });
await send("Runtime.enable"); await send("Page.enable");
await send("Page.navigate", { url: "http://localhost:3001/" });
await new Promise((r) => setTimeout(r, 5000));
console.log(out.filter(l => l.includes("[split]")).slice(0, 14).join("\n"));
console.log("total split logs:", out.filter(l => l.includes("[split]")).length);
ws.close();
