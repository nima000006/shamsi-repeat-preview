import { isValidJalaaliDate, jalaaliMonthLength, toGregorian } from 'jalaali-js'
export const months = ['فروردین','اردیبهشت','خرداد','تیر','مرداد','شهریور','مهر','آبان','آذر','دی','بهمن','اسفند']
export const fa = new Intl.NumberFormat('fa-IR', {useGrouping:false})
export const digits = (s:string) => s.replace(/[۰-۹٠-٩]/g, c => String(c.charCodeAt(0)%16))
const greg = (jy:number,jm:number,jd:number) => {
 const {gy,gm,gd} = toGregorian(jy,jm,jd)
 return [String(gy).padStart(4,'0'),String(gm).padStart(2,'0'),String(gd).padStart(2,'0')].join('')
}
export function generate(y:string,m:string,d:string,policy:'skip'|'last') {
 if (![y,m,d].every(s => /^[0-9]+$/.test(digits(s.trim())))) return []
 const [year,month,day] = [y,m,d].map(s=>Number(digits(s)))
 // Limit the supported calendar domain to contemporary years for cross-calendar consistency.
 if(year<1200 || year>1600 || !isValidJalaaliDate(year,month,day)) return []
 const rows = []
 for(let i=0;rows.length<6;i++) {
   const idx = year*12+month-1+i, jy=Math.floor(idx/12),jm=idx%12+1
   const len = jalaaliMonthLength(jy,jm)
   if(day>len && policy==='skip') continue
   const jd = Math.min(day,len)
   rows.push({jy,jm,jd,date:greg(jy,jm,jd),adjusted:jd!==day})
 }
 return rows
}
const escape = (s:string) => s.replace(/\\/g,'\\\\').replace(/\r\n|\r|\n/g,'\\n').replace(/[,;]/g,'\\$&')
function fold(line:string) {
 const enc=new TextEncoder()
 let out='',length=0
 for(const c of line) {
   const n=enc.encode(c).length
   if(length+n>75) { out+='\r\n ';length=1 }
   out+=c;length+=n
 }
 return out
}
export function exportIcs(title:string,dates:string[],now=new Date()) {
 if(!title.trim()||!dates.length||dates.some(d=>!/^\d{8}$/.test(d))) throw new Error('Invalid event')
 const stamp=now.toISOString().replace(/[-:]|\.\d{3}/g,'')
 const uid=crypto.randomUUID()
 const lines=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Shamsi Repeat Preview//Calendar//FA','CALSCALE:GREGORIAN']
 dates.forEach((date,i)=>lines.push('BEGIN:VEVENT', 'UID:'+uid+'-'+i+'@shamsi-repeat.local','DTSTAMP:'+stamp,'DTSTART;VALUE=DATE:'+date,'SUMMARY:'+escape(title.trim()),'END:VEVENT'))
 return [...lines,'END:VCALENDAR'].map(fold).join('\r\n')+'\r\n'
}
