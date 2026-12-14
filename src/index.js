const SOURCES = [
  { name: "Google News India Markets", url: "https://news.google.com/rss/search?q=Indian+stock+market+OR+NSE+OR+BSE+when:1h&hl=en-IN&gl=IN&ceid=IN:en" },
  { name: "Google News Corporate", url: "https://news.google.com/rss/search?q=India+listed+company+results+OR+block+deal+OR+acquisition+OR+order+win+when:1h&hl=en-IN&gl=IN&ceid=IN:en" },
  { name: "Business Standard Markets", url: "https://www.business-standard.com/rss/markets-106.rss" },
  { name: "Moneycontrol Markets", url: "https://www.moneycontrol.com/rss/marketreports.xml" },
  { name: "Google News RBI SEBI", url: "https://news.google.com/rss/search?q=RBI+OR+SEBI+OR+India+government+market+policy+when:1h&hl=en-IN&gl=IN&ceid=IN:en" }
];

const WATCH = {
  "RELIANCE": ["Reliance Industries", "Reliance Retail", "Jio"],
  "HDFCBANK": ["HDFC Bank"], "ICICIBANK": ["ICICI Bank"], "SBIN": ["State Bank of India", "SBI"],
  "INFY": ["Infosys"], "TCS": ["Tata Consultancy Services"], "WIPRO": ["Wipro"],
  "BHARTIARTL": ["Bharti Airtel", "Airtel"], "ITC": ["ITC Limited"],
  "LT": ["Larsen & Toubro", "L&T"], "TATAMOTORS": ["Tata Motors"],
  "TATASTEEL": ["Tata Steel"], "HINDUNILVR": ["Hindustan Unilever"],
  "AXISBANK": ["Axis Bank"], "KOTAKBANK": ["Kotak Mahindra Bank"],
  "BAJFINANCE": ["Bajaj Finance"], "MARUTI": ["Maruti Suzuki"],
  "SUNPHARMA": ["Sun Pharma"], "ONGC": ["ONGC"], "NTPC": ["NTPC"],
  "POWERGRID": ["Power Grid"], "ADANIENT": ["Adani Enterprises"],
  "ADANIPORTS": ["Adani Ports"], "JSWSTEEL": ["JSW Steel"],
  "ULTRACEMCO": ["UltraTech Cement"], "TITAN": ["Titan Company"],
  "ASIANPAINT": ["Asian Paints"], "HCLTECH": ["HCLTech"], "TECHM": ["Tech Mahindra"],
  "INDIGO": ["IndiGo", "InterGlobe Aviation"], "DMART": ["Avenue Supermarts", "DMart"],
  "ZOMATO": ["Eternal", "Zomato"], "PAYTM": ["One 97 Communications", "Paytm"]
};

const POSITIVE = ["profit rises","profit jumps","beats estimates","order win","wins order","approval","upgrade","record revenue","dividend","buyback","acquisition","expansion","capacity","production rises","inflows","rate cut"];
const NEGATIVE = ["profit falls","loss widens","misses estimates","downgrade","probe","investigation","penalty","fine","fraud","default","resigns","resignation","plant shutdown","downtime","outflow","rating cut","ban","recall"];
const HIGH = ["rbi","sebi","supreme court","union budget","budget","interest rate","repo rate","inflation","sanction","war","tariff","regulation","results","earnings","fraud","default","merger","acquisition","insolvency","block deal","stake sale"];

function clean(s="") {
  return s.replace(/<!\[CDATA\[|\]\]>/g,"").replace(/<[^>]*>/g," ")
    .replace(/&amp;/g,"&").replace(/&quot;/g,'"').replace(/&#39;/g,"'")
    .replace(/&lt;/g,"<").replace(/&gt;/g,">").replace(/\s+/g," ").trim();
}
function parseRSS(xml, source) {
  const items = xml.match(/<(item|entry)\b[\s\S]*?<\/(item|entry)>/gi) || [];
  return items.slice(0,35).map(block => {
    const title = clean((block.match(/<title[^>]*>([\s\S]*?)<\/title>/i)||[])[1] || "");
    const link = clean((block.match(/<link[^>]*>([\s\S]*?)<\/link>/i)||[])[1] || (block.match(/<link[^>]*href=["']([^"']+)/i)||[])[1] || "");
    const date = clean((block.match(/<(pubDate|published|updated)\b[^>]*>([\s\S]*?)<\/(pubDate|published|updated)>/i)||[])[2] || "");
    const desc = clean((block.match(/<(description|summary)\b[^>]*>([\s\S]*?)<\/(description|summary)>/i)||[])[2] || "");
    return { title, url: link, published: date, summary: desc, source };
  }).filter(x => x.title && x.url.startsWith("http"));
}
function classify(item) {
  const t = (item.title+" "+item.summary).toLowerCase();
  const pos = POSITIVE.filter(k=>t.includes(k)).length;
  const neg = NEGATIVE.filter(k=>t.includes(k)).length;
  const sentiment = pos>neg ? "POSITIVE" : neg>pos ? "NEGATIVE" : "NEUTRAL";
  const impactHits = HIGH.filter(k=>t.includes(k)).length;
  const impact = impactHits>=2 || /rbi|sebi|budget|supreme court|war|tariff/.test(t) ? "HIGH" : impactHits===1 || pos+neg>0 ? "MEDIUM" : "LOW";
  const matches = [];
  for (const [symbol,names] of Object.entries(WATCH)) if (names.some(n=>t.includes(n.toLowerCase())) || new RegExp("\\b"+symbol.toLowerCase()+"\\b").test(t)) matches.push(symbol);
  const broad = /nifty|sensex|stock market|equity market|rbi|sebi|repo rate|inflation|crude oil|rupee|union budget|government policy|geopolit|tariff|monsoon/.test(t);
  return { sentiment, impact, symbols: matches, broad };
}
async function sendTelegram(env, text) {
  if (!env.TELEGRAM_BOT_TOKEN || !env.TELEGRAM_CHAT_ID) return false;
  const res = await fetch("https://api.telegram.org/bot"+env.TELEGRAM_BOT_TOKEN+"/sendMessage", {
    method:"POST", headers:{"content-type":"application/json"},
    body:JSON.stringify({chat_id:env.TELEGRAM_CHAT_ID,text,disable_web_page_preview:true})
  });
  if (!res.ok) throw new Error("Telegram "+res.status+": "+(await res.text()).slice(0,250));
  return true;
}
function format(item, c) {
  const tag = c.impact==="HIGH" ? "🔴 HIGH IMPACT" : c.impact==="MEDIUM" ? "🟠 MEDIUM IMPACT" : "🟢 LOW IMPACT";
  const s = c.sentiment==="POSITIVE" ? "🟢 Positive" : c.sentiment==="NEGATIVE" ? "🔴 Negative" : "⚪ Neutral / unclear";
  const related = c.symbols.length ? c.symbols.join(", ") : c.broad ? "Indian market / macro" : "Sector or market";
  return tag+"\n"+item.title+"\n\nSentiment: "+s+"\nRelated: "+related+"\nSource: "+item.source+"\n"+(item.url||"");
}
async function fetchFeed(url, source) {
  try {
    const r = await fetch(url,{headers:{"user-agent":"NewsConsolidated/1.0 (open-source market news aggregator)","accept":"application/rss+xml, application/xml, text/xml"}});
    if (!r.ok) throw new Error("HTTP "+r.status);
    return parseRSS(await r.text(),source);
  } catch(e) { console.log("Feed error",source,String(e)); return []; }
}
async function fetchGdelt() {
  try {
    const q = 'India (NSE OR BSE OR Nifty OR Sensex OR "stock market" OR RBI OR SEBI OR listed company)';
    const url = "https://api.gdeltproject.org/api/v2/doc/doc?query="+encodeURIComponent(q)+"&mode=ArtList&format=json&maxrecords=50&sort=DateDesc&timespan=60min";
    const r = await fetch(url,{headers:{"user-agent":"NewsConsolidated/1.0"}});
    if (!r.ok) throw new Error("GDELT HTTP "+r.status);
    const data = await r.json();
    return (data.articles||[]).map(a=>({title:a.title||"",url:a.url||"",published:a.seendate||"",summary:"",source:"GDELT / "+(a.domain||"global news")})).filter(a=>a.title&&a.url.startsWith("http"));
  } catch(e) { console.log("GDELT error",String(e)); return []; }
}
async function run(env) {
  if (!env.NEWS_SENT) throw new Error("Missing KV binding NEWS_SENT. See README setup.");
  const all = (await Promise.all([...SOURCES.map(s=>fetchFeed(s.url,s.name)), fetchGdelt()])).flat();
  const seen = new Set();
  let sent=0, skipped=0;
  for (const item of all) {
    const key = await digest(item.url || item.title);
    if (seen.has(key)) continue;
    seen.add(key);
    if (await env.NEWS_SENT.get(key)) { skipped++; continue; }
    const c = classify(item);
    if (!c.broad && !c.symbols.length) { skipped++; continue; }
    if (c.impact==="LOW" && c.sentiment==="NEUTRAL") { skipped++; continue; }
    const ok = await sendTelegram(env,format(item,c));
    if (ok) { await env.NEWS_SENT.put(key,"1",{expirationTtl:60*60*24*30}); sent++; }
  }
  console.log(JSON.stringify({time:new Date().toISOString(),fetched:all.length,sent,skipped}));
  return {fetched:all.length,sent,skipped};
}
async function digest(value) {
  const bytes = new TextEncoder().encode(value);
  const hash = await crypto.subtle.digest("SHA-256",bytes);
  return "news:"+Array.from(new Uint8Array(hash)).map(b=>b.toString(16).padStart(2,"0")).join("");
}
export default {
  async scheduled(controller,env,ctx) { ctx.waitUntil(run(env).catch(e=>console.error("Scheduled run failed",e))); },
  async fetch(request,env) {
    const url=new URL(request.url);
    if (url.pathname==="/health") return Response.json({ok:true,service:"News Consolidated",schedule:"every minute",time:new Date().toISOString()});
    if (url.pathname==="/run" && request.method==="POST") {
      if (!env.ADMIN_KEY || request.headers.get("authorization")!=="Bearer "+env.ADMIN_KEY) return new Response("Unauthorized",{status:401});
      try { return Response.json(await run(env)); } catch(e) { return Response.json({ok:false,error:String(e)},{status:500}); }
    }
    return new Response("News Consolidated is running. GET /health; POST /run for a protected manual run.",{status:200});
  }
};