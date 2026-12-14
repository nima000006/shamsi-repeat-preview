import React, {useMemo,useState} from 'react'
import {createRoot} from 'react-dom/client'
import {digits,exportIcs,fa,generate,months} from './calendar'
import './style.css'

function App(){
 const [title,T]=useState('جلسهٔ ماهانه'),[y,Y]=useState('۱۴۰۵'),[m,M]=useState('۱۱'),[d,D]=useState('۳۰')
 const [policy,P]=useState<'skip'|'last'>('last'),[downloaded,S]=useState(false)
 const rows=useMemo(()=>generate(y,m,d,policy),[y,m,d,policy])
 const valid=!!title.trim()&&rows.length===6
 const download=()=>{
   const ics=exportIcs(title,rows.map(r=>r.date))
   const url=URL.createObjectURL(new Blob([ics],{type:'text/calendar;charset=utf-8'}))
   const a=document.createElement('a');a.href=url;a.download='shamsi-repeat.ics'
   document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),30_000);S(true)
 }
 return <main onInput={()=>S(false)}>
   <header><span className="badge">◈ ابزار آفلاین تقویم</span><h1>تکرار شمسی</h1><p>یک تاریخ شمسی بده، شش نوبت ماهانهٔ بعدی رو ببین و به تقویمت ببر.</p></header>
   <div className="layout">
   <section aria-labelledby="setup" className="pane"><h2 id="setup">تنظیم رویداد</h2>
   <label>عنوان رویداد<input value={title} onChange={e=>T(e.target.value)} maxLength={120} required /></label>
   <div className="fields">
    <label>روز<input value={d} onChange={e=>D(e.target.value)} inputMode="numeric" maxLength={2}/></label>
    <label>ماه<select value={digits(m)} onChange={e=>M(e.target.value)}>{months.map((label,i)=><option key={label} value={i+1}>{label}</option>)}</select></label>
    <label>سال<input value={y} onChange={e=>Y(e.target.value)} inputMode="numeric" maxLength={4}/></label>
   </div>
   <fieldset><legend>اگر روز در ماه بعد وجود نداشت</legend>
     <label><input type="radio" name="policy" checked={policy==='last'} onChange={()=>P('last')}/> آخرین روز همان ماه</label>
     <label><input type="radio" name="policy" checked={policy==='skip'} onChange={()=>P('skip')}/> از آن ماه بگذر</label>
   </fieldset>
   <p className="muted">روز اصلی برای ماه‌های بعد عوض نمی‌شود. دامنهٔ سال شروع: ۱۲۰۰ تا ۱۶۰۰.</p>
   <button type="button" disabled={!valid} onClick={download}>دریافت فایل تقویم <bdi dir="ltr">.ics ↓</bdi></button>
   <p className="status" role="status">{downloaded?'دانلود فایل درخواست شد. آن را در تقویم دلخواه وارد کن.':''}</p>
   </section>
   <section aria-labelledby="preview" className="pane preview"><h2 id="preview">پیش‌نمایش تاریخ‌ها</h2>
   <p className="muted">شامل تاریخ شروع. همهٔ نوبت‌ها تمام‌روز هستند.</p>
   {rows.length ? <ol>{rows.map((r,i)=><li key={r.date}><span className="num">{fa.format(i+1)}</span><div><strong>{fa.format(r.jd)} {months[r.jm-1]} {fa.format(r.jy)}</strong>{r.adjusted&&<small>آخرین روز ماه</small>}</div><bdi className="greg" dir="ltr">{r.date.replace(/^(....)(..)(..)$/, '$1-$2-$3')}</bdi></li>)}</ol> : <p role="status" className="error">تاریخ شروع معتبر وارد کن؛ مثلاً ۲۹ اسفند یک سال غیرکبیسه.</p>}
   </section>
   </div><footer>بدون حساب کاربری یا ارسال داده. خروجی شامل شش رویداد مستقل است.</footer>
 </main>
}
createRoot(document.getElementById('root')!).render(<App/>)
