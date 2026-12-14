const FEEDS = [
  {name:"NSE Corporate Announcements",url:"https://archives.nseindia.com/content/RSS/Online_announcements.xml"},
  {name:"BSE Corporate Announcements",url:"https://beta.bseindia.com/data/xml/announcements.xml"},
  {name:"Google News — Indian Equities",url:"https://news.google.com/rss/search?q=India+stocks+OR+equities+OR+NSE+OR+BSE+when:1h&hl=en-IN&gl=IN&ceid=IN:en"},
  {name:"Google News — Company Developments",url:"https://news.google.com/rss/search?q=India+listed+company+results+OR+order+OR+acquisition+OR+merger+OR+IPO+OR+dividend+when:1h&hl=en-IN&gl=IN&ceid=IN:en"},
  {name:"Google News — Economy & Policy",url:"https://news.google.com/rss/search?q=India+RBI+OR+SEBI+OR+government+policy+OR+inflation+OR+interest+rate+when:1h&hl=en-IN&gl=IN&ceid=IN:en"},
  {name:"Google News — Major Economic Indicators",url:"https://news.google.com/rss/search?q=India+GDP+OR+CPI+inflation+OR+WPI+OR+IIP+OR+PMI+OR+fiscal+deficit+OR+trade+deficit+OR+forex+reserves+OR+current+account+OR+unemployment+OR+GST+collections+OR+government+borrowing+when:1h&hl=en-IN&gl=IN&ceid=IN:en"},
  {name:"Google News — Macro & Global Risk",url:"https://news.google.com/rss/search?q=India+crude+oil+OR+rupee+OR+bond+yields+OR+monsoon+OR+FDI+OR+FII+OR+tariffs+OR+trade+deal+OR+sanctions+OR+geopolitical+OR+energy+prices+when:1h&hl=en-IN&gl=IN&ceid=IN:en"},
  {name:"RBI Official Press Releases",url:"https://rbi.org.in/pressreleases_rss.xml"},
  {name:"RBI Official Notifications",url:"https://rbi.org.in/notifications_rss.xml"},
  {name:"SEBI Official Releases & Orders",url:"https://www.sebi.gov.in/sebirss.xml"},
  {name:"PIB Government of India Press Releases",url:"https://pib.gov.in/RssMain.aspx?ModId=6&Lang=1&Regid=1"},
  {name:"CNBC-TV18 Markets",url:"https://www.cnbctv18.com/commonfeeds/v1/cne/rss/market.xml"},
  {name:"CNBC-TV18 Business",url:"https://www.cnbctv18.com/commonfeeds/v1/cne/rss/business.xml"},
  {name:"Zerodha Pulse",url:"https://pulse.zerodha.com/feed.php?n=20"},
  {name:"Moneycontrol Markets",url:"https://www.moneycontrol.com/rss/marketreports.xml"},
  {name:"Economic Times — Stocks & Markets",url:"https://economictimes.indiatimes.com/markets/stocks/rssfeeds/2146842.cms"},
  {name:"Economic Times — Economy",url:"https://economictimes.indiatimes.com/news/economy/rssfeeds/1373380680.cms"},
  {name:"Economic Times — Industry",url:"https://economictimes.indiatimes.com/industry/rssfeeds/13352306.cms"},
  {name:"Economic Times — Banking & Finance",url:"https://economictimes.indiatimes.com/industry/banking/finance/rssfeeds/13358259.cms"},
  {name:"Business Standard — Markets",url:"https://www.business-standard.com/rss/markets-106.rss"},
  {name:"Business Standard — Companies",url:"https://www.business-standard.com/rss/companies-101.rss"},
  {name:"India Today — Economy",url:"https://www.indiatoday.in/rss/1206513"},
  {name:"The Hindu — Business",url:"https://www.thehindu.com/business/feeder/default.rss"},
  {name:"The Hindu — Economy",url:"https://www.thehindu.com/business/Economy/feeder/default.rss"},
  {name:"The Hindu — Markets",url:"https://www.thehindu.com/business/markets/feeder/default.rss"},
  {name:"Google News — Times Now coverage",url:"https://news.google.com/rss/search?q=site%3Atimesnownews.com+India+stock+market+OR+economy+OR+business+when%3A1h&hl=en-IN&gl=IN&ceid=IN:en"}
];
const STARTER = {
  RELIANCE:["Reliance Industries","Reliance Retail","Jio"],HDFCBANK:["HDFC Bank"],ICICIBANK:["ICICI Bank"],
  SBIN:["State Bank of India","SBI"],INFY:["Infosys"],TCS:["Tata Consultancy Services"],WIPRO:["Wipro"],
  BHARTIARTL:["Bharti Airtel","Airtel"],ITC:["ITC Limited"],LT:["Larsen & Toubro","L&T"],
  TATAMOTORS:["Tata Motors"],TATASTEEL:["Tata Steel"],HINDUNILVR:["Hindustan Unilever"],
  AXISBANK:["Axis Bank"],KOTAKBANK:["Kotak Mahindra Bank"],BAJFINANCE:["Bajaj Finance"],
  MARUTI:["Maruti Suzuki"],SUNPHARMA:["Sun Pharma"],ONGC:["ONGC"],NTPC:["NTPC"],
  POWERGRID:["Power Grid"],ADANIENT:["Adani Enterprises"],ADANIPORTS:["Adani Ports"],
  JSWSTEEL:["JSW Steel"],ULTRACEMCO:["UltraTech Cement"],TITAN:["Titan Company"],
  ASIANPAINT:["Asian Paints"],HCLTECH:["HCLTech"],TECHM:["Tech Mahindra"],
  INDIGO:["IndiGo","InterGlobe Aviation"],DMART:["Avenue Supermarts","DMart"],
  ZOMATO:["Eternal","Zomato"],PAYTM:["One 97 Communications","Paytm"]
};
const POS=["profit rises","profit jumps","beats estimates","order win","wins order","approval","upgrade","record revenue","dividend","buyback","capacity expansion","production rises","rate cut","debt reduction"];
const NEG=["profit falls","loss widens","misses estimates","downgrade","probe","investigation","penalty","fine","fraud","default","resigns","resignation","plant shutdown","rating cut","ban","recall"];
const HIGH=["rbi","sebi","supreme court","union budget","interest rate","repo rate","inflation","sanction","war","tariff","regulation","results","earnings","fraud","default","merger","acquisition","insolvency","block deal","stake sale","order win","ipo"];
const MARKET=/nifty|sensex|stock market|equity market|rbi|sebi|repo rate|inflation|crude oil|rupee|union budget|government policy|geopolit|tariff|monsoon|interest rate|market regulator|listed company|stock exchange|gdp|gross domestic product|industrial production|fiscal deficit|trade deficit|forex reserves|foreign exchange reserves|current account|pmi|gst collection|government borrowing|bond yield|unemployment|export|import|fdi|fii/i;
const MASTER_KEY="system:equity-master:v5", MASTER_TTL=86400, NIFTY500_KEY="system:nifty500-constituents:v1", MAX_ALERTS=18, DAILY_ALERT_CAP=150;

function decode(s=""){return s.replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g,"$1").replace(/&amp;/g,"&").replace(/&quot;/g,'"').replace(/&#39;|&apos;/g,"'").replace(/&lt;/g,"<").replace(/&gt;/g,">").replace(/&#(\d+);/g,(_,n)=>String.fromCharCode(+n)).replace(/&#x([\da-f]+);/gi,(_,n)=>String.fromCharCode(parseInt(n,16)));}
function clean(s=""){return decode(s).replace(/<[^>]*>/g," ").replace(/\s+/g," ").trim();}
function readTag(block,names){for(const n of names){const m=block.match(new RegExp("<"+n+"\\b[^>]*>([\\s\\S]*?)</"+n+">","i"));if(m)return clean(m[1]);}return "";}
function parseFeed(xml,source){
  const blocks=xml.match(/<(item|entry)\b[\s\S]*?<\/(item|entry)>/gi)||[];
  return blocks.slice(0,60).map(b=>{
    const title=readTag(b,["title"]);let url=readTag(b,["link"]);
    if(!url){const m=b.match(/<link\b[^>]*href=["']([^"']+)["']/i);if(m)url=decode(m[1]);}
    if(!url){const m=b.match(/<guid[^>]*>([\s\S]*?)<\/guid>/i);if(m&&/^https?:/i.test(clean(m[1])))url=clean(m[1]);}
    return {title,url,published:readTag(b,["pubDate","published","updated","dc:date"]),summary:readTag(b,["description","summary","content:encoded","content"]),source};
  }).filter(x=>x.title&&/^https?:\/\//i.test(x.url));
}
async function mapLimit(items,limit,fn){
 const out=new Array(items.length);let cursor=0;
 const workers=Array.from({length:Math.min(limit,items.length)},async()=>{while(true){const i=cursor++;if(i>=items.length)return;try{out[i]=await fn(items[i],i);}catch(e){out[i]=null;console.log("Bounded task failed",String(e));}}});
 await Promise.all(workers);return out;
}
async function fetchFeed(f){try{const r=await fetch(f.url,{headers:{"user-agent":"NewsConsolidated/2.0","accept":"application/rss+xml, application/atom+xml, application/xml, text/xml"}});if(!r.ok)throw Error("HTTP "+r.status);return parseFeed(await r.text(),f.name);}catch(e){console.log("Feed unavailable",f.name,String(e));return [];}}
function parseCSV(s){
 const rows=[];let row=[],v="",q=false;
 for(let i=0;i<s.length;i++){const c=s[i];if(c==='"'&&q&&s[i+1]==='"'){v+='"';i++;}else if(c==='"')q=!q;else if(c===","&&!q){row.push(v);v="";}else if((c==="\n"||c==="\r")&&!q){if(v||row.length){row.push(v);rows.push(row);}row=[];v="";if(c==="\r"&&s[i+1]==="\n")i++;}else v+=c;}
 if(v||row.length){row.push(v);rows.push(row);}return rows;
}
async function getEquityMaster(env){
 const cached=await env.NEWS_SENT.get(MASTER_KEY,"json");
 if(cached?.items?.length>100){cached.items.sourceDiagnostics=cached.sourceDiagnostics||[];return cached.items;}
 const out=[],diagnostics=[];
 for(const src of [
  {url:"https://archives.nseindia.com/content/equities/EQUITY_L.csv",exchange:"NSE"},
  {url:"https://www.bseindia.com/downloads1/List_of_Scrips.csv",exchange:"BSE"}
 ]){
  try{
   const headers={"user-agent":"Mozilla/5.0 (compatible; NewsConsolidated/2.0)","accept":"text/csv,application/csv,application/octet-stream,*/*"};
   if(src.exchange==="BSE"){headers.referer="https://www.bseindia.com/";headers.origin="https://www.bseindia.com";}
   const r=await fetch(src.url,{headers});if(!r.ok)throw Error("HTTP "+r.status);
   const body=await r.text(),rows=parseCSV(body),diag={exchange:src.exchange,httpStatus:r.status,bytes:body.length,rows:rows.length,parsed:0,headers:[]};
   if(rows.length<2){diag.reason="too_few_rows";diagnostics.push(diag);continue;}
   const h=rows[0].map(x=>x.replace(/^\uFEFF/,"").trim().toLowerCase());diag.headers=h.slice(0,18);
   const si=h.findIndex(x=>["symbol","security id","scrip id","instrument code","cash symbol"].includes(x));
   const ni=h.findIndex(x=>["name of company","issuer name","security name","scrip name","company name"].includes(x));
   const ii=h.findIndex(x=>["isin number","isin","isin no","isin code"].includes(x));
   if(si<0||ni<0){diag.reason="unrecognized_headers";diagnostics.push(diag);console.log("Equity master headers not recognized",src.exchange,diag.headers);continue;}
   for(const row of rows.slice(1)){const symbol=(row[si]||"").trim().toUpperCase(),name=(row[ni]||"").trim(),isin=ii>=0?(row[ii]||"").trim().toUpperCase():"";if(symbol&&name&&symbol.length<31&&name.length<121)out.push({symbol,name,isin:/^[A-Z]{2}[A-Z0-9]{10}$/.test(isin)?isin:"",exchange:src.exchange});}
   diag.parsed=out.filter(x=>x.exchange===src.exchange).length;diagnostics.push(diag);
  }catch(e){const diag={exchange:src.exchange,error:String(e).slice(0,180)};diagnostics.push(diag);console.log("Equity master unavailable",src.exchange,diag.error);}
 }
 const currentBse=out.filter(x=>x.exchange==="BSE").length;
 if(currentBse<1000){
  try{
   const r=await fetch("https://assets.upstox.com/market-quote/instruments/exchange/BSE.json.gz",{headers:{"user-agent":"NewsConsolidated/2.0","accept":"application/gzip,application/json,*/*"}});
   if(!r.ok)throw Error("HTTP "+r.status);
   const raw=await r.arrayBuffer(),bytes=new Uint8Array(raw);const isGzip=bytes.length>2&&bytes[0]===0x1f&&bytes[1]===0x8b;
   const body=isGzip?await new Response(new Blob([raw]).stream().pipeThrough(new DecompressionStream("gzip"))).text():new TextDecoder().decode(raw);
   const parsed=JSON.parse(body),rows=Array.isArray(parsed)?parsed:(Array.isArray(parsed.data)?parsed.data:[]);
   let added=0;
   for(const x of rows){if(x.segment!=="BSE_EQ"||x.exchange!=="BSE")continue;const symbol=String(x.trading_symbol||x.symbol||"").trim().toUpperCase(),name=String(x.name||x.short_name||"").trim(),isin=String(x.isin||"").trim().toUpperCase();if(symbol&&name&&symbol.length<31&&name.length<121){out.push({symbol,name,isin:/^[A-Z]{2}[A-Z0-9]{10}$/.test(isin)?isin:"",exchange:"BSE"});added++;}}
   diagnostics.push({exchange:"BSE_UPSTOX_JSON",httpStatus:r.status,bytes:body.length,rows:rows.length,parsed:added});
  }catch(e){diagnostics.push({exchange:"BSE_UPSTOX_JSON",error:String(e).slice(0,180)});console.log("Upstox BSE master fallback unavailable",String(e));}
 }
 const unique=[...new Map(out.map(x=>[x.exchange+"|"+x.symbol,x])).values()];unique.sourceDiagnostics=diagnostics;
 if(unique.length>100)await env.NEWS_SENT.put(MASTER_KEY,JSON.stringify({items:unique,sourceDiagnostics:diagnostics}),{expirationTtl:MASTER_TTL});
 return unique;
}
async function getNifty500Constituents(env,stateStorage=null){
 const cached=stateStorage?await stateStorage.get("nifty500Constituents"):await env.NEWS_SENT.get(NIFTY500_KEY,"json");
 const cachedAge=cached?.fetchedAt?Date.now()-Date.parse(cached.fetchedAt):Infinity;
 if(Array.isArray(cached?.symbols)&&cached.symbols.length>=450&&cachedAge<7*24*60*60*1000){
  return {symbols:new Set(cached.symbols),source:"NSE official CSV (7-day cache)",fetchedAt:cached.fetchedAt,refreshed:false};
 }
 let lastError=null;
 for(const url of ["https://archives.nseindia.com/content/indices/ind_nifty500list.csv","https://nsearchives.nseindia.com/content/indices/ind_nifty500list.csv"]){
  try{
   const r=await fetch(url,{headers:{"user-agent":"Mozilla/5.0 (compatible; Nifty500NewsMonitor/1.0)","accept":"text/csv,application/csv,*/*"}});
   if(!r.ok)throw Error("HTTP "+r.status);
   const rows=parseCSV(await r.text());
   if(rows.length<450)throw Error("CSV returned too few rows");
   const headers=rows[0].map(x=>x.replace(/^\uFEFF/,"").trim().toLowerCase());
   const symbolIndex=headers.findIndex(x=>x==="symbol"||x==="symbol code");
   if(symbolIndex<0)throw Error("CSV symbol column not found");
   const symbols=[...new Set(rows.slice(1).map(row=>String(row[symbolIndex]||"").trim().toUpperCase()).filter(x=>/^[A-Z0-9&.-]{1,30}$/.test(x)))];
   if(symbols.length<450)throw Error("CSV parsed only "+symbols.length+" symbols");
   const record={symbols,fetchedAt:new Date().toISOString(),count:symbols.length};
   if(stateStorage)await stateStorage.put("nifty500Constituents",record);else await env.NEWS_SENT.put(NIFTY500_KEY,JSON.stringify(record),{expirationTtl:14*86400});
   return {symbols:new Set(symbols),source:"NSE official CSV (fresh)",fetchedAt:record.fetchedAt,refreshed:true};
  }catch(e){lastError=e;console.log("Nifty 500 CSV source failed",url,String(e));}
 }
 if(Array.isArray(cached?.symbols)&&cached.symbols.length>=450)return {symbols:new Set(cached.symbols),source:"NSE official CSV (stale cache fallback)",fetchedAt:cached.fetchedAt,refreshed:false,error:String(lastError||"refresh_failed").slice(0,160)};
 return {symbols:new Set(),source:"unavailable",fetchedAt:null,refreshed:false,error:String(lastError||"refresh_failed").slice(0,160)};
}

function phrase(text,term){
 const p=term.toLowerCase().trim();if(p.length<4)return false;
 const escaped=p.replace(/[.*+?^$|(){}\[\]\\]/g,"\\$&");
 return new RegExp("(^|[^a-z0-9])"+escaped+"([^a-z0-9]|$)","i").test(text);
}
let stockMatcherCacheKey="",stockMatcherCacheFn=null;
function buildStockMatcher(master){
 const cacheKey=master.length+"|"+(master[0]?.symbol||"")+"|"+(master[master.length-1]?.symbol||"")+"|"+(master[0]?.name||"")+"|"+(master[master.length-1]?.name||"");
 if(cacheKey===stockMatcherCacheKey&&stockMatcherCacheFn)return stockMatcherCacheFn;
 const aliases=new Map(),known=new Map();
 const add=(term,stock)=>{
  const k=String(term||"").trim().toLowerCase().replace(/\s+/g," ");
  if(k.length<5||/^(nse|bse|sensex|nifty|india|indian|market|finance|limited|ltd)$/i.test(k))return;
  if(!aliases.has(k))aliases.set(k,stock);
 };
 for(const x of master){
  const symbol=String(x.symbol||"").trim().toUpperCase();
  if(!symbol||/^(NSE|BSE|SENSEX|NIFTY)$/.test(symbol))continue;
  const stock={symbol,name:x.name,exchange:x.exchange,isin:x.isin};
  known.set(symbol,stock);if(symbol.length>=2)aliases.set(symbol.toLowerCase(),stock);add(x.name,stock);
 }
 for(const [symbol,names] of Object.entries(STARTER)){
  const stock=known.get(symbol);
  if(!stock)continue; // Starter aliases are allowed only when the symbol is in the selected Nifty 500 universe.
  if(symbol.length>=4)aliases.set(symbol.toLowerCase(),stock);
  for(const name of names)add(name,stock);
 }
 const terms=[...aliases.keys()].sort((a,b)=>b.length-a.length);
 const escapeRegex=x=>x.replace(/[|\\{}()[\]^$+*?.-]/g,"\\$&");
 const pattern=terms.map(escapeRegex).join("|");
 const matcher=pattern?new RegExp("(^|[^a-z0-9])("+pattern+")(?=$|[^a-z0-9])","gi"):null;
 const matcherFn=item=>{
  const t=(item.title+" "+item.summary).toLowerCase(),found=new Map();
  for(const raw of (item.symbols||[])){const symbol=String(raw||"").trim().toUpperCase();if(known.has(symbol))found.set(symbol,known.get(symbol));}
  if(matcher){matcher.lastIndex=0;let m;while((m=matcher.exec(t))!==null){const stock=aliases.get(m[2].toLowerCase());if(stock)found.set(stock.symbol,stock);if(found.size>=8)break;}}
  return [...found.values()].slice(0,8);
 };
 stockMatcherCacheKey=cacheKey;stockMatcherCacheFn=matcherFn;return matcherFn;
}
function classify(item,stocks){
 const t=(item.title+" "+item.summary).toLowerCase(),p=POS.filter(x=>t.includes(x)).length,n=NEG.filter(x=>t.includes(x)).length,h=HIGH.filter(x=>t.includes(x)).length;
 const event=/appointment|resignation|change in management|change in director|order win|awarded|contract|acquisition|merger|buyback|dividend|bonus|stock split|pledge|stake sale|block deal|bulk deal|results|earnings|default|fraud|penalty|regulatory approval/i.test(t);
 const impact=h>=2||/rbi|sebi|budget|supreme court|war|tariff/.test(t)?"HIGH":h===1||p+n>0||event?"MEDIUM":"LOW";
 return {sentiment:p>n?"POSITIVE":n>p?"NEGATIVE":"UNCLEAR",impact,broad:MARKET.test(t),stocks};
}
function parsePublished(value){
 if(value===null||value===undefined||value==="")return null;
 if(typeof value==="number"||(typeof value==="string"&&/^\d{10,13}$/.test(value.trim()))){
  const n=Number(value);const ms=n<1e12?n*1000:n;return Number.isFinite(ms)?new Date(ms):null;
 }
 const raw=String(value).trim();
 // Exchange/provider wall-clock timestamps without a zone are Indian local time.
 const noZone=/^\d{4}-\d{2}-\d{2}[T ]\d{2}:\d{2}(?::\d{2}(?:\.\d+)?)?$/.test(raw);
 const normalized=noZone?raw.replace(" ","T")+"+05:30":raw;
 const ms=Date.parse(normalized);
 return Number.isFinite(ms)?new Date(ms):null;
}
const LIVE_NEWS_MAX_AGE_MS=30*60*1000;
const LIVE_NEWS_FUTURE_TOLERANCE_MS=2*60*1000;
function isCurrentNews(item,now=Date.now()){
 const published=parsePublished(item.published);
 if(!published)return false; // no timestamp: cannot verify that it is live
 const age=now-published.getTime();
 return age>=-LIVE_NEWS_FUTURE_TOLERANCE_MS&&age<=LIVE_NEWS_MAX_AGE_MS;
}
function isUsefulNews(item){
 const title=clean(item.title||"").toLowerCase(),summary=clean(item.summary||"").toLowerCase();
 const generic=/has informed the exchange (?:about|regarding) (?:change in management|change in directors?\/kmp\/smp\/auditor\/rta|copy of newspaper publication|security cover certificate|confirmation of redemption\/payment of interest and principal)/i;
 if(generic.test(title)&&summary.length<45)return false;
 if(/^(?:nse|bse|sensex|nifty)\s+(?:share price|shares?)\b/i.test(title)&&!summary.match(/company|exchange|regulator|listing/i))return false;
 if(!summary&&/\b(?:has informed the exchange|subject:|security cover certificate)\b/i.test(title)&&!/\b(?:profit|revenue|order|acquisition|dividend|buyback|fraud|default|penalty|appointment|resignation|results)\b/i.test(title))return false;
 return true;
}
function numberFact(text){
 const patterns=[/(?:repo(?:\s+rate)?|policy\s+rate)[^.;]{0,100}?\d+(?:\.\d+)?\s*(?:bps|basis points?)/i,/\d+(?:\.\d+)?\s*(?:bps|basis points?)[^.;]{0,100}/i,/\d+(?:\.\d+)?\s*%\s*(?:to|→)\s*\d+(?:\.\d+)?\s*%/i,/(?:₹|Rs\.?\s?)\s?[\d,]+(?:\.\d+)?\s*(?:crore|cr|lakh|million|billion)?/i,/\d+(?:\.\d+)?\s*%\s*(?:YoY|year.on.year|growth|decline|rise)?/i];
 for(const p of patterns){const m=text.match(p);if(m)return m[0].trim();}return "";
}
function core(item){
 const s=clean(item.summary||""),sentences=s.split(/(?<=[.!?])\s+/).filter(Boolean);
 let result=sentences.slice(0,2).join(" ");
 if(!result||result.length<45)result=item.title;
 return result.length>280?result.slice(0,277).trimEnd()+"...":result;
}
function isMajorEconomicNews(item){
 const t=(item.title+" "+item.summary).toLowerCase();
 const subject=/\b(gdp|gross domestic product|cpi|consumer price|wpi|wholesale price|inflation|industrial production|iip|pmi|fiscal deficit|revenue deficit|trade deficit|current account|forex reserves|foreign exchange reserves|gst collections?|unemployment|employment data|government borrowing|bond yields?|rupee|crude oil|monsoon|fdi|fii|exports?|imports?|balance of payments|union budget|economic survey|rbi|monetary policy|repo rate|msp|fiscal policy|tariff|trade agreement|energy prices|gold prices)\b/.test(t);
 const event=/\b(data|figures?|estimate|forecast|revised|grew|growth|contracted|rose|rises|fell|falls|increased|decreased|surged|declined|announced|announces|cuts?|hikes?|holds?|keeps|raises|lowered|released|reports?|projects?|expects?|approves?|imposes?|withdraws?|signs?|records?|reaches?|hits?)\b/.test(t);
 return subject&&event;
}
function topic(item){
 const t=(item.title+" "+item.summary).toLowerCase();
 if(isMajorEconomicNews(item))return "🌐 INDIAN ECONOMY UPDATE";
 if(/repo rate|rbi|monetary policy|interest rate/.test(t))return "🏦 BANKING / POLICY";
 if(/result|earnings|revenue|profit|ebitda/.test(t))return "📊 RESULTS";
 if(/order|contract|project|deal/.test(t))return "🤝 BUSINESS";
 if(/dividend|buyback|split|bonus|record date/.test(t))return "💰 CORPORATE ACTION";
 if(/ipo|listing|issue price|subscription/.test(t))return "🚀 IPO";
 if(/sebi|regulation|court|penalty|investigation/.test(t))return "⚖️ REGULATORY";
 if(/crude|rupee|inflation|gdp|budget|tariff|war|geopolit/.test(t))return "🌍 MACRO";
 return "📈 EQUITY NEWS";
}
function esc(s=""){return s.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");}
function isExplainerUrl(value=""){
 try{
  const u=new URL(value),path=u.pathname.toLowerCase();
  if(u.protocol!=="http:"&&u.protocol!=="https:")return false;
  if(/\.(xml|rss|atom|pdf|docx?|xlsx?|zip)$/i.test(path))return false;
  if((path.includes("/rss/")&&!path.includes("/rss/articles/"))||path.includes("/feed/")||path.includes("/feeds/"))return false;
  return true;
 }catch{return false;}
}
function headlineSimilarity(a,b){
 const stop=new Set(["the","and","for","with","from","into","after","over","india","indian","company","limited","ltd","shares","share","stock","stocks","market"]);
 const tokens=s=>new Set(normalizeHeadline(s).split(" ").filter(x=>x.length>2&&!stop.has(x)));
 const A=tokens(a),B=tokens(b);if(!A.size||!B.size)return 0;
 let n=0;for(const x of A)if(B.has(x))n++;
 return n/Math.max(1,Math.min(A.size,B.size));
}
async function findRelatedArticle(item){
 try{
  const q='"'+String(item.title||"").replace(/["\\]/g," ").slice(0,180)+'" India';
  const url="https://news.google.com/rss/search?q="+encodeURIComponent(q)+"&hl=en-IN&gl=IN&ceid=IN:en";
  const r=await fetch(url,{headers:{"user-agent":"NewsConsolidated/2.0","accept":"application/rss+xml, application/xml, text/xml"}});
  if(!r.ok)return "";
  const candidates=parseFeed(await r.text(),"Google News related article");
  const best=candidates.map(x=>({...x,similarity:headlineSimilarity(item.title,x.title)})).filter(x=>x.similarity>=0.55&&isExplainerUrl(x.url)).sort((a,b)=>b.similarity-a.similarity)[0];
  if(!best)return "";
  // Google News RSS often redirects to the publisher's actual article.
  try{
   const resolved=await fetch(best.url,{method:"HEAD",redirect:"follow",headers:{"user-agent":"Mozilla/5.0"}});
   const type=(resolved.headers.get("content-type")||"").toLowerCase();
   if(resolved.ok&&resolved.url&&isExplainerUrl(resolved.url)&&(!type||type.includes("html")))return resolved.url;
  }catch{}
  return best.url;
 }catch(e){console.log("Related article lookup failed",String(e));return "";}
}
async function ensureReadableArticle(item){
 if(isExplainerUrl(item.url))return item;
 const replacement=await findRelatedArticle(item);
 return replacement?{...item,url:replacement,source:(item.source||"News")+" · related article"}:null;
}
async function attachFirstSeen(items,stateStorage){
 const now=Date.now(),groups=new Map();
 for(const item of items){
  const source=String(item.source||"Unknown").split(" · ")[0].trim()||"Unknown";
  if(!groups.has(source))groups.set(source,[]);
  groups.get(source).push(item);
 }
 for(const [source,rows] of groups){
  const slug=source.toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"").slice(0,48)||"unknown";
  const storageKey="latency:first-seen:"+slug;
  let records=stateStorage?(await stateStorage.get(storageKey)||{}):{};
  for(const [key,value] of Object.entries(records)){
   if(!value?.firstSeenAt||now-Date.parse(value.firstSeenAt)>7*86400*1000)delete records[key];
  }
  for(const item of rows){
   let canonical=item.url||normalizeHeadline(item.title);
   try{const u=new URL(canonical);u.hash="";u.search="";canonical=u.origin+u.pathname.replace(/\/$/,"");}catch{}
   const id=await digest(canonical||normalizeHeadline(item.title));
   if(!records[id])records[id]={firstSeenAt:new Date(now).toISOString(),publishedAt:item.published||null};
   item.firstSeenAt=records[id].firstSeenAt;
   item.timestampBasis=source==="GDELT"?"GDELT indexed timestamp (not publisher publication time)":source==="Upstox News API"?"Upstox published_time":source==="MarketNewsAPI"?"provider published_at / ingested_at":source==="Marketaux"?"Marketaux published_at":source.startsWith("NSE")||source.startsWith("BSE")?"exchange feed timestamp":source.startsWith("Google News")?"Google News feed timestamp":"publisher RSS timestamp";
   const published=parsePublished(item.published);
   const lag=published?(Date.parse(item.firstSeenAt)-published.getTime())/60000:null;
   item.sourceTimestampToFirstSeenMinutes=lag!==null&&lag>=0?Number(lag.toFixed(2)):null;
  }
  const entries=Object.entries(records).sort((a,b)=>Date.parse(b[1].firstSeenAt)-Date.parse(a[1].firstSeenAt)).slice(0,800);
  records=Object.fromEntries(entries);
  if(stateStorage)await stateStorage.put(storageKey,records);
 }
 return items;
}
function summarizeSourceLatency(items){
 const grouped={};
 for(const item of items){
  const value=item.sourceTimestampToFirstSeenMinutes;
  if(value===null||value===undefined||!Number.isFinite(value))continue;
  const source=String(item.source||"Unknown").split(" · ")[0].trim()||"Unknown";
  (grouped[source]||(grouped[source]=[])).push(value);
 }
 const out={};
 for(const [source,values] of Object.entries(grouped)){
  values.sort((a,b)=>a-b);
  const mid=Math.floor(values.length/2);
  const median=values.length%2?values[mid]:(values[mid-1]+values[mid])/2;
  out[source]={samples:values.length,timestampBasis:items.find(x=>String(x.source||"").split(" · ")[0].trim()===source)?.timestampBasis||"provider timestamp",medianSourceTimestampToFirstSeenMinutes:Number(median.toFixed(2)),maxSourceTimestampToFirstSeenMinutes:Number(values[values.length-1].toFixed(2))};
 }
 return out;
}
function format(item,c){
 const imp=c.impact==="HIGH"?"🔴 HIGH":c.impact==="MEDIUM"?"🟠 MEDIUM":"⚪ LOW";
 const sent=c.sentiment==="POSITIVE"?"🟢 POSITIVE":c.sentiment==="NEGATIVE"?"🔴 NEGATIVE":"🟡 MIXED / UNCLEAR";
 const stocks=c.stocks.length?c.stocks.map(x=>"#"+x.symbol).join(" · "):(isMajorEconomicNews(item)?"🇮🇳 INDIAN ECONOMY & MARKETS":"🇮🇳 INDIAN EQUITY MARKET");
 const title=item.title.length>145?item.title.slice(0,142)+"...":item.title;
 const parsedTime=parsePublished(item.published);
 const time=parsedTime?parsedTime.toLocaleString("en-IN",{timeZone:"Asia/Kolkata",hour:"2-digit",minute:"2-digit",day:"2-digit",month:"short",hour12:true})+" IST":"Time not supplied";
 const detected=parsePublished(item.firstSeenAt);
 const detectedTime=detected?detected.toLocaleString("en-IN",{timeZone:"Asia/Kolkata",hour:"2-digit",minute:"2-digit",day:"2-digit",month:"short",hour12:true})+" IST":"Not recorded";
 const figure=numberFact(item.title+" "+item.summary);
 return ["🇮🇳 <b>INDIAN STOCK NEWS MARKET</b>  |  "+imp,"<b>"+esc(title)+"</b>",topic(item)+"  ·  "+sent,"","<b>📰 WHAT HAPPENED</b>",esc(core(item)),figure?"<b>🔢 KEY FIGURE:</b> "+esc(figure):"","<b>👀 STOCKS / MARKET</b>",esc(stocks),"","🕒 Source time: "+esc(time)+"  |  First detected: "+esc(detectedTime),"📰 "+esc(item.source),(item.url?'<a href="'+esc(item.url)+'">📖 Read full explanation &amp; original source ↗</a>':'⚠️ Provider did not supply a direct source link')].filter(Boolean).join("\n");
}
async function sendTelegram(env,text){
 if(!env.TELEGRAM_BOT_TOKEN||!env.TELEGRAM_CHAT_ID)return false;
 const r=await fetch("https://api.telegram.org/bot"+env.TELEGRAM_BOT_TOKEN+"/sendMessage",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({chat_id:env.TELEGRAM_CHAT_ID,text,parse_mode:"HTML",disable_web_page_preview:true})});
 const d=await r.json().catch(()=>({}));if(!r.ok||!d.ok)throw Error("Telegram send failed: "+(d.description||r.status));return true;
}
async function fetchGdelt(){
 try{const q='India (NSE OR BSE OR Nifty OR Sensex OR equity OR stocks OR RBI OR SEBI OR IPO OR listed company OR corporate earnings)';
 const u="https://api.gdeltproject.org/api/v2/doc/doc?query="+encodeURIComponent(q)+"&mode=ArtList&format=json&maxrecords=50&sort=DateDesc&timespan=60min";
 const r=await fetch(u,{headers:{"user-agent":"NewsConsolidated/2.0"}});if(!r.ok)throw Error("HTTP "+r.status);const d=await r.json();
 return (d.articles||[]).map(a=>({title:a.title||"",url:a.url||"",published:a.seendate||"",summary:"",source:"GDELT · "+(a.domain||"publisher")})).filter(x=>x.title&&/^https?:\/\//i.test(x.url));
 }catch(e){console.log("GDELT unavailable",String(e));return [];}
}

async function fetchUpstox(env,master,stateStorage=null){
 if(!env.UPSTOX_ACCESS_TOKEN)return {items:[],requests:0,enabled:false,totalBatches:0,batchesThisRun:0,successfulRequests:0,failedRequests:0,expectedCoverageCycleSeconds:null,oldestBatchAgeSeconds:null};
 const byIsin=new Map();
 for(const x of master){
  if(!x.isin)continue;
  const key="NSE_EQ|"+x.isin;
  const prior=byIsin.get(x.isin);
  if(!prior||x.exchange==="NSE")byIsin.set(x.isin,{key,symbol:x.symbol});
 }
 const instruments=[...byIsin.values()];
 if(!instruments.length)return {items:[],requests:0,enabled:true,totalBatches:0,batchesThisRun:0,successfulRequests:0,failedRequests:0,expectedCoverageCycleSeconds:null,oldestBatchAgeSeconds:null};
 const batchSize=30,totalBatches=Math.ceil(instruments.length/batchSize),maxBatchesPerRun=10;
 const cursorKey="system:upstox-batch-cursor";
 let cursor=Number((stateStorage?await stateStorage.get("upstoxBatchCursor"):await env.NEWS_SENT.get(cursorKey))||0);
 if(!Number.isFinite(cursor)||cursor<0)cursor=0;
 cursor=cursor%totalBatches;
 const batches=[];
 for(let i=0;i<Math.min(maxBatchesPerRun,totalBatches);i++){
  const batchIndex=(cursor+i)%totalBatches;
  batches.push({index:batchIndex,instruments:instruments.slice(batchIndex*batchSize,(batchIndex+1)*batchSize)});
 }
 const nextCursor=(cursor+batches.length)%totalBatches;
 if(stateStorage)await stateStorage.put("upstoxBatchCursor",String(nextCursor));else await env.NEWS_SENT.put(cursorKey,String(nextCursor),{expirationTtl:2592000});
 const lookup=new Map(instruments.map(x=>[x.key,x.symbol]));
 const results=await mapLimit(batches,3,async batch=>{
  const u=new URL("https://api.upstox.com/v2/news");
  u.searchParams.set("category","instrument_keys");
  u.searchParams.set("instrument_keys",batch.instruments.map(x=>x.key).join(","));
  u.searchParams.set("page_number","1");
  u.searchParams.set("page_size","100");
  try{
   const r=await fetch(u.toString(),{headers:{accept:"application/json",authorization:"Bearer "+env.UPSTOX_ACCESS_TOKEN}});
   if(!r.ok){console.log("Upstox News API HTTP status",r.status);return {items:[],ok:false,index:batch.index};}
   const d=await r.json();
   if(d.status!=="success"){console.log("Upstox News API returned non-success status");return {items:[],ok:false,index:batch.index};}
   const out=[];
   for(const [instrumentKey,articles] of Object.entries(d.data||{})){
    const symbol=lookup.get(instrumentKey);
    for(const article of (Array.isArray(articles)?articles:[])){
     const url=article.article_link||"";
     if(!article.heading||!/^https?:\/\//i.test(url))continue;
     out.push({title:article.heading,url,published:article.published_time?new Date(article.published_time).toISOString():"",summary:article.summary||"",source:"Upstox News API",symbols:symbol?[symbol]:[]});
    }
   }
   return {items:out,ok:true,index:batch.index};
  }catch(e){console.log("Upstox News API request failed",String(e));return {items:[],ok:false,index:batch.index};}
 });
 const successful=results.filter(x=>x?.ok);
 let oldestBatchAgeSeconds=null;
 if(stateStorage){
  let seen=await stateStorage.get("upstoxBatchSeenAt")||{totalBatches,items:{}};
  if(seen.totalBatches!==totalBatches)seen={totalBatches,items:{}};
  const seenAt=new Date().toISOString();
  for(const x of successful)seen.items[String(x.index)]=seenAt;
  await stateStorage.put("upstoxBatchSeenAt",seen);
  const ages=Array.from({length:totalBatches},(_,i)=>{const t=Date.parse(seen.items[String(i)]||"");return Number.isFinite(t)?Math.max(0,(Date.now()-t)/1000):null;});
  const known=ages.filter(x=>x!==null);
  if(known.length===totalBatches)oldestBatchAgeSeconds=Math.round(Math.max(...known));
 }
 return {items:results.flatMap(x=>x?.items||[]),requests:batches.length,enabled:true,totalBatches,batchesThisRun:batches.length,successfulRequests:successful.length,failedRequests:batches.length-successful.length,expectedCoverageCycleSeconds:Math.ceil(totalBatches/maxBatchesPerRun)*60,oldestBatchAgeSeconds,batchCoveragePercent:Number((successful.length/Math.max(1,totalBatches)*100).toFixed(1))};
}


async function fetchMarketNewsREST(env){
 const token=env.MARKETNEWSAPI_KEY;
 if(!token)return {items:[],requests:0,enabled:false,reason:"token_missing",delayedMinutes:null};
 const now=new Date(),day=now.toISOString().slice(0,10),slot=Math.floor(now.getTime()/(30*60*1000));
 const queries=["India","NSE","BSE","Nifty","Sensex","RBI","SEBI","rupee","crude","inflation","IPO","earnings","dividend","buyback","acquisition","merger","order win","block deal","bulk deal","shareholding","pledge","default","fraud","tariff"];
 const query=queries[slot%queries.length];
 const slotKey="marketnews:rest:slot:"+slot,dailyKey="marketnews:rest:daily:"+day;
 if(await env.NEWS_SENT.get(slotKey))return {items:[],requests:0,enabled:true,reason:"slot_already_used",delayedMinutes:15,query};
 const used=Number(await env.NEWS_SENT.get(dailyKey)||0);
 if(!Number.isFinite(used)||used>=48)return {items:[],requests:0,enabled:true,reason:"daily_safety_cap",delayedMinutes:15,query};
 await env.NEWS_SENT.put(slotKey,"1",{expirationTtl:172800});
 await env.NEWS_SENT.put(dailyKey,String(used+1),{expirationTtl:172800});
 const u=new URL("https://api.marketnewsapi.com/v1/news");
 u.searchParams.set("category","stocks,macro");
 u.searchParams.set("q",query);
 u.searchParams.set("limit","100");
 u.searchParams.set("sort","published_desc");
 u.searchParams.set("from",new Date(now.getTime()-3*60*60*1000).toISOString());
 try{
  const r=await fetch(u.toString(),{headers:{accept:"application/json",authorization:"Bearer "+token}});
  const d=await r.json().catch(()=>({}));
  if(!r.ok||!Array.isArray(d.data))return {items:[],requests:1,enabled:true,reason:"http_"+r.status,delayedMinutes:d.meta?.delayed_minutes??15,query};
  const items=d.data.map(a=>{
   const symbols=[...(Array.isArray(a.tickers)?a.tickers:[]),...(Array.isArray(a.listings)?a.listings.map(x=>x.symbol):[]),...(Array.isArray(a.entities)?a.entities.map(x=>x.symbol):[])].filter(Boolean).map(x=>String(x).trim().toUpperCase());
   return {title:a.title||"",url:a.url||"",published:a.published_at||a.ingested_at||"",summary:a.summary||a.snippet||a.body||"",source:"MarketNewsAPI · "+(a.publisher||a.source?.name||"market news"),symbols:[...new Set(symbols)],providerId:a.id||""};
  }).filter(a=>a.title&&/^https?:\/\//i.test(a.url));
  return {items,requests:1,enabled:true,reason:"ok",delayedMinutes:d.meta?.delayed_minutes??15,query};
 }catch(e){console.log("MarketNewsAPI REST request failed",String(e));return {items:[],requests:1,enabled:true,reason:"request_error",delayedMinutes:15,query};}
}

async function fetchMarketaux(env){
 const token=env.MARKETAUX_API_TOKEN;
 if(!token)return {items:[],requests:0,enabled:false,reason:"token_missing"};
 const now=new Date(),day=now.toISOString().slice(0,10),hour=now.toISOString().slice(0,13);
 const slotKey="marketaux:slot:"+hour;
 if(await env.NEWS_SENT.get(slotKey))return {items:[],requests:0,enabled:true,reason:"hourly_slot_already_used"};
 const dailyKey="marketaux:daily:"+day;
 const used=Number(await env.NEWS_SENT.get(dailyKey)||0);
 // Provider free tier: 25 requests/day. Keep one request in reserve.
 if(!Number.isFinite(used)||used>=24)return {items:[],requests:0,enabled:true,reason:"daily_safety_cap"};
 await env.NEWS_SENT.put(slotKey,"1",{expirationTtl:172800});
 await env.NEWS_SENT.put(dailyKey,String(used+1),{expirationTtl:172800});
 const u=new URL("https://api.marketaux.com/v1/news/all");
 u.searchParams.set("api_token",token);
 u.searchParams.set("countries","in");
 u.searchParams.set("language","en");
 u.searchParams.set("must_have_entities","true");
 u.searchParams.set("group_similar","true");
 u.searchParams.set("limit","3");
 u.searchParams.set("page","1");
 // Rotate six India-focused searches across the 24 free requests to widen topical coverage.
 const topicQueries=[
  "India+(stock|stocks|shares|equity|NSE|BSE)",
  "India+(earnings|results|profit|revenue|guidance)",
  "India+(IPO|listing|buyback|dividend|bonus)",
  "India+(order|contract|acquisition|merger|stake)",
  "India+(RBI|SEBI|rupee|inflation|budget|policy)",
  "India+(crude|tariff|geopolitical|trade|currency)"
 ];
 u.searchParams.set("search",topicQueries[now.getUTCHours()%topicQueries.length]);
 u.searchParams.set("sort","published_on");
 // Three-hour overlap limits repeated results while tolerating a missed hourly poll.
 u.searchParams.set("published_after",new Date(now.getTime()-3*60*60*1000).toISOString().slice(0,19));
 try{
  const r=await fetch(u.toString(),{headers:{accept:"application/json"}});
  if(!r.ok){console.log("Marketaux API HTTP status",r.status);return {items:[],requests:1,enabled:true,reason:"http_"+r.status};}
  const d=await r.json();
  if(d.error||!Array.isArray(d.data)){console.log("Marketaux API returned an unexpected response");return {items:[],requests:1,enabled:true,reason:"invalid_response"};}
  const items=d.data.map(a=>{
   const entities=Array.isArray(a.entities)?a.entities:[];
   const symbols=[...new Set(entities.map(e=>(e.symbol||"").trim().toUpperCase()).filter(Boolean))];
   return {title:a.title||"",url:a.url||"",published:a.published_at||"",summary:a.snippet||a.description||"",source:"Marketaux · "+(a.source||"financial news"),symbols};
  }).filter(a=>a.title&&new RegExp("^https?:","i").test(a.url));
  return {items,requests:1,enabled:true,reason:"ok"};
 }catch(e){console.log("Marketaux request failed",String(e));return {items:[],requests:1,enabled:true,reason:"network_error"};}
}


async function drishtiGet(env,path,params={}){
 const u=new URL("https://developers.manasija.in/v1"+path);
 for(const [k,v] of Object.entries(params))if(v!==undefined&&v!==null&&v!=="")u.searchParams.set(k,String(v));
 const r=await fetch(u.toString(),{headers:{"accept":"application/json","X-API-Key":env.DRISHTI_API_KEY}});
 const d=await r.json().catch(()=>({}));
 return {ok:r.ok,status:r.status,data:d};
}
async function fetchDrishti(env){
 if(!env.DRISHTI_API_KEY)return {items:[],requests:0,enabled:false,reason:"token_missing",creditsEstimated:0};
 const now=new Date(),day=now.toISOString().slice(0,10),dailyKey="drishti:estimated-credits:"+day;
 let estimated=Number(await env.NEWS_SENT.get(dailyKey)||0);
 if(!Number.isFinite(estimated))estimated=0;
 const initialEstimated=estimated;
 const balanceRaw=await env.NEWS_SENT.get("drishti:usage-snapshot");
 let balance=balanceRaw===null?NaN:Number(balanceRaw);
 let usageRequests=0,requests=0,newsItems=0,announcementItems=0,errors=[];
 const lastUsage=Number(await env.NEWS_SENT.get("drishti:last-usage-check")||0);
 if(!Number.isFinite(balance)||!lastUsage||now.getTime()-lastUsage>6*60*60*1000){
  const u=await drishtiGet(env,"/account/usage");usageRequests++;
  await env.NEWS_SENT.put("drishti:last-usage-check",String(now.getTime()),{expirationTtl:604800});
  if(u.ok&&u.data?.data){
   balance=Number(u.data.data.balance);
   if(Number.isFinite(balance))await env.NEWS_SENT.put("drishti:usage-snapshot",String(balance),{expirationTtl:604800});
  }else errors.push("usage_http_"+u.status);
 }
 if((Number.isFinite(balance)&&balance<=100)||estimated>=10){
  return {items:[],requests:usageRequests,enabled:true,reason:Number.isFinite(balance)&&balance<=100?"credit_reserve":"daily_credit_budget",creditsEstimated:estimated,balance:Number.isFinite(balance)?balance:null,newsItems,announcementItems,errors};
 }
 const out=[];
 const newsSlot=Math.floor(now.getUTCHours()/4),newsSlotKey="drishti:news-slot:"+day+":"+newsSlot;
 if(!(await env.NEWS_SENT.get(newsSlotKey))&&estimated<10){
  await env.NEWS_SENT.put(newsSlotKey,"1",{expirationTtl:172800});
  const n=await drishtiGet(env,"/news",{from:new Date(now.getTime()-5*60*60*1000).toISOString(),limit:50,page:1});
  requests++;
  if(n.ok&&Array.isArray(n.data?.data)){
   newsItems=n.data.data.length;
   for(const a of n.data.data){
    const url=a.link||a.article_link||a.url||"";
    if(!a.title||!/^https?:\/\//i.test(url))continue;
    out.push({title:a.specific_title||a.title,url,published:a.date||a.published_at||"",summary:a.long_summary||a.summary||"",source:"Drishti · "+(a.source||"market news"),symbols:a.symbol?[a.symbol]:[],company:a.company||"",providerId:a.id||""});
   }
   if(newsItems>0)estimated+=1;
  }else errors.push("news_http_"+n.status);
 }
 const annSlot=Math.floor(now.getUTCHours()/12),annSlotKey="drishti:announcements-slot:"+day+":"+annSlot;
 if(!(await env.NEWS_SENT.get(annSlotKey))&&estimated<10){
  await env.NEWS_SENT.put(annSlotKey,"1",{expirationTtl:172800});
  const categories=["Acquisition","Award/Receipt of Order","Bonus Issue","Buyback","Capex/Expansion","Change in Management","Dividend","Issue of Securities","Merger","Penalty","Regulatory Approval","Stock Split","Unaudited Financial Results","Liquidation/Insolvency","Litigation","SAST/Insider Trading","Outcome of Board Meeting","Intimation of proposal of IPO of Subsidiary"];
  const a=await drishtiGet(env,"/announcements",{from:new Date(now.getTime()-13*60*60*1000).toISOString(),limit:2,page:1,detailed:false,categories:categories.join(",")});
  requests++;
  if(a.ok&&Array.isArray(a.data?.data)){
   announcementItems=a.data.data.length;
   for(const x of a.data.data){
    const symbol=(x.symbol||"").trim().toUpperCase();
    const title=[x.company_name||symbol||"Listed company",x.category||"Corporate announcement"].filter(Boolean).join(" — ");
    const url=x.attachment_url||x.link||x.url||"";
    out.push({title,url,published:x.date||"",summary:x.summary||"",source:"Drishti · Corporate announcement",symbols:symbol?[symbol]:[],company:x.company_name||"",providerId:x.id||"",dedupKey:x.id?"drishti-announcement:"+x.id:""});
   }
   estimated+=announcementItems;
  }else errors.push("announcements_http_"+a.status);
 }
 if(estimated!==initialEstimated)await env.NEWS_SENT.put(dailyKey,String(estimated),{expirationTtl:172800});
 return {items:out,requests:requests+usageRequests,enabled:true,reason:errors.length?errors.join(","):"ok",creditsEstimated:estimated,balance:Number.isFinite(balance)?balance:null,newsItems,announcementItems,errors};
}


function indiaDate(date=new Date()){
 const d=new Date(date.getTime()+330*60*1000);return d.toISOString().slice(0,10);
}
function indiaDateOffset(days=0){return indiaDate(new Date(Date.now()-days*86400000));}
function normalizeHeadline(value=""){
 return value.toLowerCase().replace(/^breaking\s*[:|-]\s*/,"").replace(/\s*[|–—-]\s*(?:moneycontrol|reuters|bloomberg|economic times|business standard|mint|ndtv profit|cnbc tv18)\s*$/i,"").replace(/[^a-z0-9]+/g," ").trim().replace(/\s+/g," ");
}
function headlineTokens(value=""){
 const stop=new Set(["the","a","an","and","or","of","to","in","on","for","with","after","as","by","at","from","is","are","its","india","indian","limited","ltd","company"]);
 return normalizeHeadline(value).split(" ").filter(x=>x.length>2&&!stop.has(x));
}
function sameHeadline(a,b){
 const A=new Set(headlineTokens(a)),B=new Set(headlineTokens(b));
 if(!A.size||!B.size)return false;
 let common=0;for(const x of A)if(B.has(x))common++;
 const score=common/(A.size+B.size-common);
 return score>=0.88;
}

async function digest(value){const bytes=new TextEncoder().encode(value),hash=await crypto.subtle.digest("SHA-256",bytes);return "news:"+Array.from(new Uint8Array(hash)).map(b=>b.toString(16).padStart(2,"0")).join("");}
async function run(env,stateStorage=null){
 const runStartedAt=Date.now();
 if(!env.NEWS_SENT)throw Error("Missing NEWS_SENT KV binding.");
 // Bounded RSS collection plus GDELT and the exchange-master fetches limit concurrent outbound requests.
 const [feedResults,gdelt,master,nifty500]=await Promise.all([mapLimit(FEEDS,3,fetchFeed),fetchGdelt(),getEquityMaster(env),getNifty500Constituents(env,stateStorage)]);
 const feeds=feedResults.map(x=>x||[]);
 const nifty500Master=master.filter(x=>x.exchange==="NSE"&&nifty500.symbols.has(x.symbol));
 const [upstox,marketaux,drishti,marketnews]=await Promise.all([fetchUpstox(env,nifty500Master,stateStorage),fetchMarketaux(env),fetchDrishti(env),fetchMarketNewsREST(env)]);
 const collected=[...feeds.flat(),...gdelt,...upstox.items,...marketaux.items,...drishti.items,...marketnews.items];
 await attachFirstSeen(collected,stateStorage);
 // Never send raw feed/XML or attachment-only PDF links as the primary "read more" destination.
 // Resolve only suspicious links through a title-matched Google News publisher-article search.
 const linkCandidates=collected.filter(x=>!isExplainerUrl(x.url)).slice(0,8);
 const replacements=await mapLimit(linkCandidates,2,ensureReadableArticle);
 const replacementByUrl=new Map(linkCandidates.map((x,i)=>[x.url,replacements[i]]));
 const linked=collected.map(x=>isExplainerUrl(x.url)?x:replacementByUrl.get(x.url)).filter(Boolean);
 const nowMs=Date.now();
 const all=linked.filter(item=>isCurrentNews(item,nowMs)).sort((a,b)=>parsePublished(b.published)-parsePublished(a.published));
 const staleItemsFiltered=collected.length-all.length,unreadableLinksFiltered=collected.length-linked.length;
 const stockMatcher=buildStockMatcher(nifty500Master);
 const dailyAlertDate=indiaDate(),dailyCounter=stateStorage?await stateStorage.get("dailyAlertCounter"):null;let dailyAlertsUsed=dailyCounter?.date===dailyAlertDate?Number(dailyCounter.count)||0:0,dailyAlertCapReached=false;
 const seen=new Set(),seenHeadlines=[];const companyCounts={};const sentArticles=[];let sent=0,skipped=0,failed=0,eligible=0,dedupSkipped=0,filteredSkipped=0,considered=0;
 for(const item of all){
  if(sent>=MAX_ALERTS)break;
  if(dailyAlertsUsed>=DAILY_ALERT_CAP){dailyAlertCapReached=true;break;}
  considered++;
  const key=await digest(item.dedupKey||item.url||item.title);
  const titleNorm=normalizeHeadline(item.title);
  const titleKey=await digest("headline:"+titleNorm);
  if(seen.has(key)||seen.has(titleKey)||seenHeadlines.some(x=>sameHeadline(x,titleNorm))){skipped++;dedupSkipped++;continue;}
  seen.add(key);seen.add(titleKey);
  const stocks=stockMatcher(item),c=classify(item,stocks);
  if(!isUsefulNews(item)){skipped++;filteredSkipped++;continue;}
  const macroNews=isMajorEconomicNews(item);
  if(!c.broad&&!stocks.length&&!macroNews){skipped++;filteredSkipped++;continue;}
  if(c.impact==="LOW"&&c.sentiment==="UNCLEAR"&&!stocks.length&&!macroNews){skipped++;filteredSkipped++;continue;}
  if(await env.NEWS_SENT.get(key)||await env.NEWS_SENT.get(titleKey)){skipped++;dedupSkipped++;continue;}
  eligible++;
  for(const stock of stocks)companyCounts[stock.symbol]=(companyCounts[stock.symbol]||0)+1;
  try{await sendTelegram(env,format(item,c));const sentAt=new Date().toISOString();await env.NEWS_SENT.put(key,"1",{expirationTtl:2592000});await env.NEWS_SENT.put(titleKey,"1",{expirationTtl:2592000});seenHeadlines.push(titleNorm);sent++;dailyAlertsUsed++;if(stateStorage)await stateStorage.put("dailyAlertCounter",{date:dailyAlertDate,count:dailyAlertsUsed});sentArticles.push({title:item.title,url:item.url,published:item.published||"",firstSeenAt:item.firstSeenAt||"",sourceTimestampToFirstSeenMinutes:item.sourceTimestampToFirstSeenMinutes??null,firstSeenToSentSeconds:item.firstSeenAt?Number(((Date.parse(sentAt)-Date.parse(item.firstSeenAt))/1000).toFixed(1)):null,sourceTimestampToSentMinutes:parsePublished(item.published)?Number(((Date.parse(sentAt)-parsePublished(item.published).getTime())/60000).toFixed(2)):null,source:item.source||"Unknown",symbols:stocks.map(x=>x.symbol),sentiment:c.sentiment,impact:c.impact,summary:core(item),sentAt});}
  catch(e){failed++;console.log("Alert delivery failed",String(e));}
 }
 const sourceCounts={};for(const item of all){const source=item.source||"Unknown";sourceCounts[source]=(sourceCounts[source]||0)+1;}
 const ages=all.map(x=>{const t=Date.parse(x.published||"");return Number.isFinite(t)?(Date.now()-t)/60000:null;}).filter(x=>x!==null&&x>=0).sort((a,b)=>a-b);
 const medianAge=ages.length?(ages.length%2?ages[(ages.length-1)/2]:(ages[ages.length/2-1]+ages[ages.length/2])/2):null;
 const equityMasterByExchange={};for(const x of master)equityMasterByExchange[x.exchange]=(equityMasterByExchange[x.exchange]||0)+1;const equityMasterDiagnostics=master.sourceDiagnostics||[];
 const latencyBySource=summarizeSourceLatency(all);
 const stats={time:new Date().toISOString(),durationMs:Date.now()-runStartedAt,feeds:FEEDS.length,nifty500Count:nifty500.symbols.size,nifty500MatchedMasterEntries:nifty500Master.length,nifty500ListSource:nifty500.source,nifty500ListFetchedAt:nifty500.fetchedAt,nifty500ListError:nifty500.error||null,equityMasterByExchange,equityMasterDiagnostics,feedItems:feeds.reduce((n,x)=>n+x.length,0),gdeltItems:gdelt.length,sourceCounts,newestArticleAgeMinutes:ages.length?Number(ages[0].toFixed(1)):null,medianArticleAgeMinutes:medianAge===null?null:Number(medianAge.toFixed(1)),oldestArticleAgeMinutes:ages.length?Number(ages[ages.length-1].toFixed(1)):null,marketnewsEnabled:marketnews.enabled,marketnewsRequests:marketnews.requests,marketnewsItems:marketnews.items.length,marketnewsReason:marketnews.reason,marketnewsQuery:marketnews.query||null,marketnewsDelayedMinutes:marketnews.delayedMinutes,upstoxEnabled:upstox.enabled,upstoxRequests:upstox.requests,upstoxSuccessfulRequests:upstox.successfulRequests,upstoxFailedRequests:upstox.failedRequests,upstoxItems:upstox.items.length,upstoxNifty500Instruments:nifty500Master.filter(x=>x.isin).length,upstoxTotalBatches:upstox.totalBatches,upstoxBatchesThisRun:upstox.batchesThisRun,upstoxExpectedCoverageCycleSeconds:upstox.expectedCoverageCycleSeconds,upstoxOldestBatchAgeSeconds:upstox.oldestBatchAgeSeconds,upstoxBatchCoveragePercent:upstox.batchCoveragePercent,latencyBySource,marketauxEnabled:marketaux.enabled,marketauxRequests:marketaux.requests,marketauxItems:marketaux.items.length,marketauxReason:marketaux.reason||"scheduled",drishtiEnabled:drishti.enabled,drishtiRequests:drishti.requests,drishtiItems:drishti.items.length,drishtiNewsItems:drishti.newsItems,drishtiAnnouncementItems:drishti.announcementItems,drishtiCreditsEstimated:drishti.creditsEstimated,drishtiBalance:drishti.balance,drishtiReason:drishti.reason,rawItems:all.length,receivedItems:collected.length,staleItemsFiltered,unreadableLinksFiltered,equityMasterEntries:master.length,upstoxInstrumentKeys:master.filter(x=>x.isin).length,considered,eligible,sent,skipped,dedupSkipped,filteredSkipped,unprocessed:Math.max(0,all.length-considered),failed,alertDeliveryRate:eligible?Number((sent/eligible).toFixed(3)):null,dailyAlertsUsed,dailyAlertCap:DAILY_ALERT_CAP,dailyAlertCapReached,companyCounts,sentArticles};
 if(stateStorage)await stateStorage.put("lastRunStats",stats);else await env.NEWS_SENT.put("system:last-run-stats",JSON.stringify(stats),{expirationTtl:86400});
 console.log(JSON.stringify(stats));return stats;
}
async function processLiveArticle(env,a){
 const title=a?.title||"";const url=a?.url||"";if(!title||!/^https?:\/\//i.test(url))return {sent:false,reason:"missing_title_or_url"};
 const symbols=[...new Set([...(Array.isArray(a.tickers)?a.tickers:[]),...(Array.isArray(a.listings)?a.listings.map(x=>x.symbol):[]),...(Array.isArray(a.entities)?a.entities.map(x=>x.symbol):[])].filter(Boolean).map(x=>String(x).trim().toUpperCase()))];
 let item={title,url,published:a.published_at||a.ingested_at||"",summary:a.summary||a.snippet||a.body||"",source:"MarketNewsAPI · "+(a.publisher||a.source?.name||"market news"),symbols};
 item=await ensureReadableArticle(item);if(!item)return {sent:false,reason:"no_readable_article_link"};
 const key=await digest(item.url),titleNorm=normalizeHeadline(title),titleKey=await digest("headline:"+titleNorm);
 if(await env.NEWS_SENT.get(key)||await env.NEWS_SENT.get(titleKey))return {sent:false,reason:"duplicate"};
 const [master,nifty500]=await Promise.all([getEquityMaster(env),getNifty500Constituents(env)]);
 const nifty500Master=master.filter(x=>x.exchange==="NSE"&&nifty500.symbols.has(x.symbol));
 item.firstSeenAt=new Date().toISOString();
 const stocks=buildStockMatcher(nifty500Master)(item),c=classify(item,stocks);
 if(!isUsefulNews(item))return {sent:false,reason:"low_information_item"};
 if(!c.broad&&!stocks.length)return {sent:false,reason:"not_india_relevant"};
 try{await sendTelegram(env,format(item,c));await env.NEWS_SENT.put(key,"1",{expirationTtl:2592000});await env.NEWS_SENT.put(titleKey,"1",{expirationTtl:2592000});
  const old=await env.NEWS_SENT.get("marketnews:live-stats","json")||{};await env.NEWS_SENT.put("marketnews:live-stats",JSON.stringify({lastArticleAt:new Date().toISOString(),sent:(old.sent||0)+1,lastTitle:title.slice(0,180)}),{expirationTtl:604800});
  return {sent:true};
 }catch(e){console.log("MarketNewsAPI live delivery failed",String(e));return {sent:false,reason:"telegram_error"};}
}

export class MarketNewsStream {
 constructor(state,env){this.state=state;this.env=env;this.socket=null;this.connecting=false;this.running=false;}
 async fetch(request){
  const url=new URL(request.url);
  if(url.pathname==="/status"){const status=await this.state.storage.get("status")||{state:"starting"};const plan=await this.state.storage.get("plan")||null;const subs=await this.state.storage.get("subscriptionCount")||0;const stats=await this.env.NEWS_SENT.get("marketnews:live-stats","json");const ingestion=await this.state.storage.get("ingestion")||{state:"idle"};const lastRunStats=await this.state.storage.get("lastRunStats")||null;return Response.json({status,plan,subscriptionCount:subs,liveStats:stats,ingestion,lastRunStats});}
  if(url.pathname==="/reports"){
   const days=Math.max(1,Math.min(30,Number(url.searchParams.get("days")||7)||7)),daily=[];
   for(let i=days-1;i>=0;i--){const d=indiaDateOffset(i),v=await this.state.storage.get("daily:"+d);if(v)daily.push(v);}
   const totals=daily.reduce((a,d)=>{for(const k of ["runs","rawItems","eligible","sent","dedupSkipped","filteredSkipped","failed","durationTotalMs"])a[k]=(a[k]||0)+(d[k]||0);a.sourceCounts=a.sourceCounts||{};for(const [k,v] of Object.entries(d.sourceCounts||{}))a.sourceCounts[k]=(a.sourceCounts[k]||0)+v;a.companyCounts=a.companyCounts||{};for(const [k,v] of Object.entries(d.companyCounts||{}))a.companyCounts[k]=(a.companyCounts[k]||0)+v;return a;},{});
   totals.averageRunDurationMs=totals.runs?Math.round(totals.durationTotalMs/totals.runs):null;totals.topCompanies=Object.entries(totals.companyCounts||{}).sort((a,b)=>b[1]-a[1]).slice(0,25).map(([symbol,mentions])=>({symbol,mentions}));return Response.json({ok:true,timezone:"Asia/Kolkata",periodDays:days,daily,totals});
  }
  if(url.pathname==="/archive"){
   const date=url.searchParams.get("date")||indiaDate(),limit=Math.max(1,Math.min(100,Number(url.searchParams.get("limit")||50)||50));const items=await this.state.storage.get("archive:"+date)||[];return Response.json({ok:true,date,timezone:"Asia/Kolkata",count:items.length,items:items.slice(-limit).reverse()});
  }
  if(url.pathname==="/company"){
   const symbol=(url.searchParams.get("symbol")||"").trim().toUpperCase();if(!/^[A-Z0-9.-]{1,20}$/.test(symbol))return Response.json({ok:false,error:"Provide a valid listed-company symbol."},{status:400});
   const days=Math.max(1,Math.min(30,Number(url.searchParams.get("days")||30)||30)),items=[];
   for(let i=0;i<days;i++){const archive=await this.state.storage.get("archive:"+indiaDateOffset(i))||[];for(const item of archive)if((item.symbols||[]).includes(symbol))items.push(item);}
   items.sort((a,b)=>new Date(b.sentAt)-new Date(a.sentAt));return Response.json({ok:true,symbol,periodDays:days,timezone:"Asia/Kolkata",count:items.length,items:items.slice(0,200)});
  }
  if(url.pathname==="/ingest"){
   if(this.running)return Response.json({ok:true,busy:true,ingestion:await this.state.storage.get("ingestion")||null});
   this.running=true;const startedAt=new Date().toISOString();await this.state.storage.put("ingestion",{state:"running",startedAt});
   try{const stats=await run(this.env,this.state.storage);try{await this.recordRun(stats);}catch(e){console.log("Daily report aggregation failed",String(e));}const finishedAt=new Date().toISOString(),ingestionState={state:"idle",startedAt,finishedAt,durationMs:stats.durationMs,sent:stats.sent,rawItems:stats.rawItems};await this.state.storage.put("ingestion",ingestionState);await this.ensureConnection();await this.state.storage.setAlarm(Date.now()+300000);const lastSnapshotAt=Number(await this.state.storage.get("healthSnapshotAt")||0);if(Date.now()-lastSnapshotAt>=180000){const snapshot={updatedAt:new Date().toISOString(),status:await this.state.storage.get("status")||{state:"starting"},plan:await this.state.storage.get("plan")||null,ingestion:ingestionState,lastRunStats:stats};try{await this.env.NEWS_SENT.put("system:health-snapshot",JSON.stringify(snapshot),{expirationTtl:86400});await this.state.storage.put("healthSnapshotAt",Date.now());}catch(e){console.log("Health snapshot update failed",String(e));}}return Response.json({ok:true,busy:false,stats});}
   catch(e){await this.state.storage.put("ingestion",{state:"failed",startedAt,finishedAt:new Date().toISOString(),error:String(e).slice(0,240)});return Response.json({ok:false,error:String(e)},{status:500});}
   finally{this.running=false;}
  }
  await this.ensureConnection();await this.state.storage.setAlarm(Date.now()+300000);
  return Response.json({ok:true,started:true});
 }
 async alarm(){
  await this.ensureConnection();await this.state.storage.setAlarm(Date.now()+300000);
 }
 async recordRun(stats){
  const date=indiaDate(new Date(stats.time)),key="daily:"+date;
  const d=await this.state.storage.get(key)||{date,runs:0,rawItems:0,eligible:0,sent:0,dedupSkipped:0,filteredSkipped:0,failed:0,durationTotalMs:0,minDurationMs:null,maxDurationMs:0,sourceCounts:{},companyCounts:{},newestArticleAgeMinutes:null};
  d.runs++;for(const k of ["rawItems","eligible","sent","dedupSkipped","filteredSkipped","failed"])d[k]=(d[k]||0)+(stats[k]||0);
  d.durationTotalMs+=(stats.durationMs||0);d.minDurationMs=d.minDurationMs===null?stats.durationMs:Math.min(d.minDurationMs,stats.durationMs||0);d.maxDurationMs=Math.max(d.maxDurationMs,stats.durationMs||0);d.lastRunAt=stats.time;
  if(stats.newestArticleAgeMinutes!==null&&stats.newestArticleAgeMinutes!==undefined)d.newestArticleAgeMinutes=d.newestArticleAgeMinutes===null?stats.newestArticleAgeMinutes:Math.min(d.newestArticleAgeMinutes,stats.newestArticleAgeMinutes);
  for(const [k,v] of Object.entries(stats.sourceCounts||{}))d.sourceCounts[k]=(d.sourceCounts[k]||0)+v;
  for(const [k,v] of Object.entries(stats.companyCounts||{}))d.companyCounts[k]=(d.companyCounts[k]||0)+v;
  d.averageRunDurationMs=Math.round(d.durationTotalMs/d.runs);
  await this.state.storage.put(key,d);
  if(Array.isArray(stats.sentArticles)&&stats.sentArticles.length){
   const archiveKey="archive:"+date,archive=await this.state.storage.get(archiveKey)||[],known=new Set(archive.map(x=>x.url||x.title));
   for(const item of stats.sentArticles){const itemKey=item.url||item.title;if(!known.has(itemKey)){archive.push(item);known.add(itemKey);}}
   await this.state.storage.put(archiveKey,archive.slice(-1000));
  }
  const cleanupDate=await this.state.storage.get("lastArchiveCleanupDate");
  if(cleanupDate!==date){const oldDate=indiaDateOffset(31);await this.state.storage.delete("daily:"+oldDate);await this.state.storage.delete("archive:"+oldDate);await this.state.storage.put("lastArchiveCleanupDate",date);}
 }
 async ensureConnection(){
  if(this.connecting)return;
  if(this.socket&&(this.socket.readyState===WebSocket.OPEN||this.socket.readyState===WebSocket.CONNECTING))return;
  const token=this.env.MARKETNEWSAPI_KEY;if(!token){await this.state.storage.put("status",{state:"disabled",reason:"missing_api_key",checkedAt:new Date().toISOString()});return;}
  this.connecting=true;
  try{
   const now=Date.now(),last=Number(await this.state.storage.get("planCheckedAt")||0);let plan=await this.state.storage.get("plan"),allowed=await this.state.storage.get("websocketAllowed");
   if(!plan||now-last>5*60*1000){
    const r=await fetch("https://api.marketnewsapi.com/v1/usage",{headers:{accept:"application/json",authorization:"Bearer "+token}});
    const d=await r.json().catch(()=>({}));if(!r.ok||!d.data)throw Error("usage_http_"+r.status);
    plan=d.data.plan||"unknown";allowed=!!d.data.websocket?.allowed;
    await Promise.all([this.state.storage.put("plan",plan),this.state.storage.put("websocketAllowed",allowed),this.state.storage.put("planCheckedAt",now),this.state.storage.put("usageSnapshot",{requestsToday:d.data.requests_today??null,dailyLimit:d.data.daily_limit??null,remainingToday:d.data.remaining_today??null})]);
   }
   if(plan!=="pro"||!allowed){await this.state.storage.put("status",{state:"delayed_plan_only",plan,reason:"MarketNewsAPI WebSocket requires Pro; REST free tier is delayed 15 minutes",checkedAt:new Date().toISOString()});return;}
   const channels=await this.buildChannels(token);await this.state.storage.put("subscriptionCount",channels.length);
   const ws=new WebSocket("wss://ws.marketnewsapi.com/v1/stream?api_key="+encodeURIComponent(token));this.socket=ws;
   ws.addEventListener("open",()=>{try{ws.send(JSON.stringify({action:"subscribe",channels}));this.state.waitUntil(this.state.storage.put("status",{state:"connected",plan,connectedAt:new Date().toISOString(),channels:channels.length}));}catch(e){console.log("MarketNewsAPI subscribe failed",String(e));}});
   ws.addEventListener("message",event=>{this.state.waitUntil(this.handleMessage(event.data).catch(e=>console.log("MarketNewsAPI stream message failed",String(e))));});
   ws.addEventListener("close",event=>{this.socket=null;this.state.waitUntil(this.state.storage.put("status",{state:"disconnected",code:event.code,reason:String(event.reason||"").slice(0,160),at:new Date().toISOString()}));this.state.waitUntil(this.state.storage.setAlarm(Date.now()+15000));});
   ws.addEventListener("error",()=>{this.state.waitUntil(this.state.storage.put("status",{state:"socket_error",at:new Date().toISOString()}));});
  }catch(e){console.log("MarketNewsAPI stream setup failed",String(e));await this.state.storage.put("status",{state:"error",reason:String(e).slice(0,200),at:new Date().toISOString()});}
  finally{this.connecting=false;}
 }
 async buildChannels(token){
  const cache=await this.state.storage.get("channelsCache");if(cache&&Date.now()-cache.at<24*60*60*1000)return cache.channels;
  const [master,nifty500]=await Promise.all([getEquityMaster(this.env),getNifty500Constituents(this.env,this.state.storage)]);
  const nifty500Master=master.filter(x=>x.exchange==="NSE"&&nifty500.symbols.has(x.symbol));
  const known=new Set(nifty500Master.map(x=>x.symbol));let tickerChannels=[];
  try{const r=await fetch("https://api.marketnewsapi.com/v1/tickers?category=stocks",{headers:{accept:"application/json",authorization:"Bearer "+token}});if(r.ok){const d=await r.json();tickerChannels=(d.data||[]).filter(x=>known.has(String(x.symbol||"").toUpperCase())).sort((a,b)=>(b.articles||0)-(a.articles||0)).slice(0,160).map(x=>"ticker:"+String(x.symbol).toUpperCase());}}catch(e){console.log("MarketNewsAPI ticker catalogue failed",String(e));}
  const keywords=["India","NSE","BSE","Nifty","Sensex","RBI","SEBI","rupee","crude","inflation","tariff","budget","monsoon","earnings","results","dividend","buyback","IPO","order win","acquisition","merger","block deal","bulk deal","insider trading","shareholding","pledge","regulatory","Supreme Court","government","India stock market","corporate action","guidance","default","fraud","insolvency"];
  const channels=[...new Set([...tickerChannels,...keywords.map(x=>"keyword:"+x),"type:press_release","type:legal"])].slice(0,200);
  await this.state.storage.put("channelsCache",{at:Date.now(),channels,tickerCount:tickerChannels.length});return channels;
 }
 async handleMessage(raw){
  let msg;try{msg=JSON.parse(typeof raw==="string"?raw:new TextDecoder().decode(raw));}catch{return;}
  if(msg.type==="welcome"){await this.state.storage.put("status",{state:"connected",plan:msg.plan||"pro",connectionId:msg.connection_id||null,connectedAt:new Date().toISOString(),channels:await this.state.storage.get("subscriptionCount")||0});return;}
  if(msg.type==="subscribed"){await this.state.storage.put("status",{state:"connected",plan:"pro",subscribed:true,channels:msg.total||0,connectedAt:new Date().toISOString()});return;}
  if(msg.type==="article"&&msg.data){await processLiveArticle(this.env,msg.data);}
 }
}

export default {
 async scheduled(controller,env,ctx){if(env.MARKETNEWS_STREAM){const id=env.MARKETNEWS_STREAM.idFromName("india-equity-news");ctx.waitUntil(env.MARKETNEWS_STREAM.get(id).fetch("https://marketnews.internal/ingest").then(async r=>{if(!r.ok)throw Error("Ingestion coordinator HTTP "+r.status);}).catch(e=>console.error("Scheduled ingestion failed",e)));}else{ctx.waitUntil(run(env).catch(e=>console.error("Scheduled run failed",e)));}},
 async fetch(request,env){
  const u=new URL(request.url);
  if(u.pathname==="/health"){const snapshot=env.NEWS_SENT?await env.NEWS_SENT.get("system:health-snapshot","json"):null;const fallbackLastRun=env.NEWS_SENT?await env.NEWS_SENT.get("system:last-run-stats","json"):null;const lastRun=snapshot?.lastRunStats||fallbackLastRun;const marketnewsStream=snapshot?{status:snapshot.status,plan:snapshot.plan,ingestion:snapshot.ingestion,snapshotUpdatedAt:snapshot.updatedAt}:null;return Response.json({ok:true,service:"News Consolidated",schedule:"every minute through a serialized Durable Object coordinator",upstoxConfigured:!!env.UPSTOX_ACCESS_TOKEN,marketauxConfigured:!!env.MARKETAUX_API_TOKEN,marketnewsapiConfigured:!!env.MARKETNEWSAPI_KEY,marketnewsStream,drishtiConfigured:!!env.DRISHTI_API_KEY,lastRun,coverage:"Nifty 500 constituent news plus NSE/BSE corporate announcements, macro and regulatory updates",time:new Date().toISOString()});}
  if(u.pathname==="/stream-status"&&env.MARKETNEWS_STREAM){const id=env.MARKETNEWS_STREAM.idFromName("india-equity-news");return env.MARKETNEWS_STREAM.get(id).fetch("https://marketnews.internal/status");}
  if(["/reports","/archive","/company"].includes(u.pathname)&&env.MARKETNEWS_STREAM){const id=env.MARKETNEWS_STREAM.idFromName("india-equity-news");return env.MARKETNEWS_STREAM.get(id).fetch("https://marketnews.internal"+u.pathname+u.search);}
  if(u.pathname==="/run"&&request.method==="POST"){
   if(!env.ADMIN_KEY||request.headers.get("authorization")!=="Bearer "+env.ADMIN_KEY)return new Response("Unauthorized",{status:401});
   try{if(env.MARKETNEWS_STREAM){const id=env.MARKETNEWS_STREAM.idFromName("india-equity-news");return env.MARKETNEWS_STREAM.get(id).fetch("https://marketnews.internal/ingest");}return Response.json(await run(env));}catch(e){return Response.json({ok:false,error:String(e)},{status:500});}
  }
  return new Response("News Consolidated is running. GET /health; POST /run for a protected manual run.",{status:200});
 }
};