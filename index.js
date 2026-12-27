export default { async fetch(request, env) { return new Response(JSON.stringify({ok:true, hasKV: !!env.KV, hasAdmin: !!env.ADMIN}), {headers:{"content-type":"application/json"}}); } };
