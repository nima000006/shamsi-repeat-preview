import {test} from 'node:test'
import assert from 'node:assert/strict'
import ICAL from 'ical.js'
import {generate,exportIcs} from './calendar.ts'
test('Nowruz known Gregorian date, preserved at all host timezones',()=>{
 const r=generate('۱۴۰۴','۱','۱','last')
 assert.equal(r[0].date,'20250321'); assert.equal(r[5].date,'20250823')
})
test('actual leap and month length, stable day anchor',()=>{
 assert.equal(generate('۱۴۰۳','۱۲','۳۰','last')[0].date,'20250320')
 assert.deepEqual(generate('۱۴۰۴','۱۲','۳۰','last'),[])
 const r=generate('۱۴۰۴','۱۱','۳۰','last')
 assert.deepEqual(r.slice(0,3).map(x=>[x.jm,x.jd,x.adjusted]),[[11,30,false],[12,29,true],[1,30,false]])
 assert.deepEqual(generate('1404','11','30','skip').slice(0,2).map(x=>[x.jm,x.jd]),[[11,30],[1,30]])
})
test('invalid inputs do not fall through',()=>{
 for(const a of [['1404','4','32'],['1404','13','1'],['','1','1'],['1e3','1','1']]) assert.deepEqual(generate(...a,'last'),[])
 assert.deepEqual(generate('١٤٠٤','١','١','last'),generate('1404','1','1','last'))
})
test('6 date-only events, distinct UIDs, Unicode escaped and folded without splitting glyphs',()=>{
 const title='جلسه; گزارش, پشتیبان \\ ☀️ '.repeat(5).trim()
 const dates=generate('1404','11','30','last').map(x=>x.date)
 const ics=exportIcs(title,dates,new Date('2026-01-03T02:01:00Z'))
 assert.ok(ics.endsWith('\r\n'))
 for(const line of ics.split('\r\n')) assert.ok(Buffer.byteLength(line)<=75)
 const events=new ICAL.Component(ICAL.parse(ics)).getAllSubcomponents('vevent').map(c=>new ICAL.Event(c))
 assert.equal(events.length,6);assert.equal(new Set(events.map(e=>e.uid)).size,6)
 assert.deepEqual(events.map(e=>e.startDate.toICALString()),dates)
 assert.ok(events.every(e=>e.startDate.isDate&&e.summary===title&&e.endDate.subtractDate(e.startDate).toSeconds()===86400))
 assert.equal(events[0].component.getFirstPropertyValue('dtstamp').toICALString(),'20260103T020100Z')
 assert.ok(!ics.includes('RRULE'))
})
