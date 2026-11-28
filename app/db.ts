export const base='https://xymydwtbevbwgtdbifgz.supabase.co';
const key=process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY || '';
export async function api(path:string, token?:string, method='GET', body?:unknown){if(!key)throw new Error('Supabase 공개 키 설정 필요');const res=await fetch(base+path,{method,headers:{apikey:key,...(token?{Authorization:'Bearer '+token}:{}),'Content-Type':'application/json',Prefer:'return=representation'},body:body===undefined?undefined:JSON.stringify(body),cache:'no-store'});if(!res.ok)throw new Error('요청 실패 ('+res.status+')');return res.status===204?null:res.json()}
export type Case={id:string,title:string,category:string,location:string|null,description:string|null,image_url:string|null,youtube_url:string|null,published:boolean};
export function safeUrl(value:string|null){if(!value)return undefined;if(/^\/images\/[\w.-]+$/.test(value))return value;try{const u=new URL(value);return u.protocol==='https:'?u.href:undefined}catch{return undefined}}
