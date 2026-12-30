export async function onRequest(context) {
 const { request, env } = context;
 if (!env.ODDS_API_KEY) return Response.json({error:"Missing Cloudflare secret ODDS_API_KEY."},{status:503});
 const u=new URL(request.url), sport=u.searchParams.get("sport")||"basketball_nba", markets=u.searchParams.get("markets")||"h2h";
 if(!/^[a-z0-9_]+$/.test(sport)||!["h2h","spreads","totals"].includes(markets)) return Response.json({error:"Invalid sport or market."},{status:400});
 const api=new URL("https://api.the-odds-api.com/v4/sports/"+encodeURIComponent(sport)+"/odds/");
 api.search=new URLSearchParams({apiKey:env.ODDS_API_KEY,regions:"us",markets,oddsFormat:"american"}).toString();
 try { const upstream=await fetch(api); return new Response(await upstream.text(),{status:upstream.status,headers:{"Content-Type":"application/json; charset=utf-8","Cache-Control":"no-store"}}); }
 catch { return Response.json({error:"Odds provider request failed."},{status:502}); }
}