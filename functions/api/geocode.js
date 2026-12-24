export async function onRequestGet({request}) {
 const u=new URL(request.url);
 const q=(u.searchParams.get('q')||'').trim();
 if(!q || q.length>250)return Response.json({error:'invalid query'},{status:400});
 const upstream=new URL('https://nominatim.openstreetmap.org/search');
 for(const [k,v] of u.searchParams)if(['q','format','limit','addressdetails','countrycodes','accept-language'].includes(k))upstream.searchParams.set(k,v);
 upstream.searchParams.set('format','json');
 upstream.searchParams.set('limit',String(Math.min(8,Math.max(1,Number(u.searchParams.get('limit'))||5))));
 try {
  const r=await fetch(upstream.toString(),{headers:{'Accept':'application/json','User-Agent':'FamilyTravelPlanner/50 (Cloudflare Pages; noncommercial demo)','Accept-Language':'ko'}});
  return new Response(await r.text(),{status:r.status,headers:{'Content-Type':'application/json; charset=utf-8','Cache-Control':'public, max-age=3600'}});
 }catch(e){return Response.json({error:'geocoding temporarily unavailable'},{status:502})}
}
