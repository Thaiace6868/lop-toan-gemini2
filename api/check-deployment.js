// Temporary deployment diagnostic. Fixed metadata request only, no content generation.
import {createHash} from 'node:crypto'
export default async function handler(req,res){
 res.setHeader('Cache-Control','no-store')
 if(req.method!=='POST'||Date.now()>1797243618124||createHash('sha256').update(String(req.headers['x-probe']||'')).digest('hex')!=='c267fc896b18e13e94d006bbb9a816e8d59f5c12c8f770a73dad11f04da89a96')return res.status(404).end()
 const key=process.env.GEMINI_API_KEY
 const region=process.env.VERCEL_REGION
 if(!key)return res.json({region,status:'GATEWAY_KEY'})
 try{
  const model=(process.env.GEMINI_MODEL||'gemini-2.5-flash').replace(/^models\//,'')
  const r=await fetch('https://generativelanguage.googleapis.com/v1beta/models/'+encodeURIComponent(model),{headers:{'x-goog-api-key':key},redirect:'error',signal:AbortSignal.timeout(10000)})
  const m=await r.json()
  const status=r.ok?(m.supportedGenerationMethods?.includes('generateContent')?'READY':'UNSUPPORTED'):/user location is not supported/i.test(m.error?.message||'')?'LOCATION_BLOCKED':/API_KEY_INVALID|API key not valid/i.test(m.error?.message||'')?'INVALID_KEY':'MODEL_ERROR'
  return res.json({region,status,http:r.status})
 }catch{return res.json({region,status:'NO_RESPONSE'})}
}
