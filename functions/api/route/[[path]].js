export async function onRequestGet({request,params}) {
 const url=new URL(request.url);
 const path=Array.isArray(params.path)?params.path.join('/'):params.path;
 if(!/^route\/v1\/driving\/-?\d+(\.\d+)?,-?\d+(\.\d+)?;-?\d+(\.\d+)?,-?\d+(\.\d+)?$/.test(path||''))return Response.json({error:'invalid route'},{status:400});
 const upstream='https://router.project-osrm.org/'+path+'?overview=false';
 try{
  const r=await fetch(upstream,{headers:{Accept:'application/json'}});
  return new Response(await r.text(),{status:r.status,headers:{'Content-Type':'application/json','Cache-Control':'public, max-age=300'}});
 }catch(e){return Response.json({error:'routing unavailable'},{status:502})}
}
