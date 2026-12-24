import React,{useLayoutEffect,useRef} from 'react'
import source from './gallery.json'
import stats from './stats.json'
const palette=['#118dff','#7466ea','#ed7348','#ec58ae','#15bfad','#e6c048','#879bca','#dc465d']
const format=n=>n.toLocaleString('en-US',{notation:'compact',maximumFractionDigits:2})
const shorten=s=>s.replace(' Region','').replace(' line branch',' branch').replace(' line','').replace('Inner Wear &  Sleep Wear','Inner wear').replace('Lingerie & Sleep Wear','Sleepwear')
function paint(canvas,name,filter){
 const d=source[name][filter], values=stats[name][filter][0]
 const ctx=canvas.getContext('2d')
 const metro=name==='Delhi Metro',phone=name==='PhonePe'
 const W=metro?1900:1440,H=metro?756:800
 canvas.width=W*2;canvas.height=H*2;ctx.scale(2,2)
 const bg=metro?'#f6f6f7':phone?'#7820e0':'#14151a',panel=metro?'#fff':phone?'#832aeb':'#202126',ink=metro?'#24252b':'white',muted=metro?'#454a59':phone?'#fff':'#d0d3db',accent=name==='Myntra'?'#f46abd':metro?'#23252a':phone?'#fff':'#52b3ff',blue=phone?'#95e1e3':'#118dff'
 function box(x,y,w,h,c,r=0){ctx.beginPath();ctx.fillStyle=c;ctx.roundRect(x,y,w,h,r);ctx.fill()}
 function text(s,x,y,size=20,c=ink,weight=500,align='left',max=W){
  ctx.fillStyle=c;ctx.font=weight+' '+size+'px Arial, sans-serif';ctx.textAlign=align;ctx.textBaseline='middle';ctx.fillText(s,x,y,max)
 }
 function tile(x,y,w,h,title){box(x,y,w,h,panel,5);text(title,x+17,y+25,21,accent,650,'left',w-30)}
 function pair(x,y,w,h,label,value){
  box(x,y,w,h,panel,6);text(label,x+w/2,y+h*.26,20,muted,550,'center',w-16);text(value,x+w/2,y+h*.67,36,accent,700,'center',w-14)
 }
 function graph(x,y,w,h,label,rows,kind='bars',color=blue){
  tile(x,y,w,h,label)
  const highest=Math.max(...rows.map(r=>r[1]))||1,slant=rows.some(([s])=>shorten(s).length>7)||rows.length>7
  const bottom=y+h-(slant?68:40),ht=bottom-y-74,step=(w-32)/rows.length
  for (let i=0;i<=3;i++)box(x+14,bottom-ht*i/3,w-28,1.4,metro?'#e4e7ee':'#ffffff29')
  if(kind==='line'){
   ctx.beginPath();ctx.lineWidth=5;ctx.strokeStyle=color
   rows.forEach(([,n],i)=>ctx.lineTo(x+16+(i+.5)*step,bottom-ht*n/highest));ctx.stroke()
  }
  rows.forEach(([s,n],i)=>{
   const mid=x+16+(i+.5)*step,y0=bottom-ht*n/highest,bw=Math.min(100,step*.68)
   if(kind==='line')box(mid-6,y0-6,12,12,color,6)
   else box(mid-bw/2,y0,bw,bottom-y0,Array.isArray(color)?color[i%color.length]:color,1)
   if(step>45||i%2===0)text(format(n),mid,y0-13,16,ink,500,'center',step*.94)
   ctx.save();ctx.translate(mid,bottom+15);if(slant)ctx.rotate(-.58)
   if(step>29||i%2===0)text(shorten(s),0,0,16,muted,500,slant?'right':'center',slant?Math.min(76,mid-x-1):step*.94)
   ctx.restore()
  })
 }
 function horizontal(x,y,w,h,label,rows,color=blue){
  tile(x,y,w,h,label)
  const gap=(h-58)/rows.length,high=Math.max(...rows.map(r=>r[1]))||1
  rows.forEach(([s,n],i)=>{
   const m=y+49+(i+.5)*gap
   text(shorten(s),x+15,m,17,muted,500,'left',w*.33)
   box(x+w*.38,m-gap*.28,w*.395*n/high,gap*.56,color)
   text(format(n),x+w-14,m,17,ink,500,'right',w*.18)
  })
 }
 function donut(x,y,w,h,label,rows,colors=palette){
  tile(x,y,w,h,label)
  const total=rows.reduce((s,t)=>s+t[1],0),cx=x+w*.25,cy=y+h*.5+19,r=Math.min(w*.16,(h-68)*.38)
  let a=-Math.PI/2
  rows.forEach(([s,n],i)=>{
   const end=a+Math.PI*2*n/total,fill=colors[i%colors.length]
   ctx.beginPath();ctx.strokeStyle=fill;ctx.lineWidth=.5*r;ctx.arc(cx,cy,r,a,end);ctx.stroke();a=end
   const gap=Math.min(35,(h-55)/rows.length),m=cy+gap*(i-(rows.length-1)/2)
   box(x+w*.47,m-6,12,12,fill,6);text(shorten(s),x+w*.47+19,m,17,muted,500,'left',w*.28)
   text((n*100/total).toFixed(1)+'%',x+w-13,m,16,ink,600,'right',w*.13)
  })
 }
 box(0,0,W,H,bg)
 if(name==='Zudio'){
  text('Zudio Sales Dashboard',W/2,52,54,'#47adff',700,'center')
  ;['Total revenue','Sales profit','Orders','Customers','Stores'].forEach((s,i)=>pair(14+i*285,103,272,110,s,[...values,d.customers.toLocaleString('en-US'),d.stores][i]))
  graph(14,226,530,244,'Monthly revenue (₹)',d.monthly,'line','#55b4ff')
  donut(557,226,451,244,'Revenue by category',d.categories)
  horizontal(1021,226,405,244,'Top states by revenue (₹)',d.states)
  graph(14,483,696,302,'Revenue by city (₹)',d.cities)
  graph(723,483,703,302,'Revenue by clothing type (₹)',d.types)
 }else if(name==='Myntra'){
  text('Myntra Customer Behaviour Analysis',W/2,55,53,'#f467b6',700,'center')
  pair(14,115,215,110,'Total reviews',format(+values[1].replaceAll(',','')))
  pair(241,115,215,110,'Products',values[0])
  pair(14,237,442,106,'Average rating',values[2])
  horizontal(14,355,442,430,'Products by brand',d.brands)
  graph(468,115,310,306,'Rating by segment',d.segRatings,'bars',['#118dff','#e044a7'])
  graph(790,115,286,306,'Reviews by discount',d.review)
  graph(468,433,310,352,'Rating by discount',d.rating)
  graph(790,433,286,352,'Reviews by segment',d.segments,'bars',['#118dff','#e044a7'])
  donut(1088,115,338,338,'Product mix',d.cats)
  horizontal(1088,465,338,320,'Top product types',d.subcats,'#ec58ae')
 }else if(phone){
  box(0,0,W,100,'#7020d2')
  text('PhonePe',28,52,53,'white',700)
  text(filter==='All'?'2018 – 2022':filter,W-25,54,25,'white',550,'right')
  graph(14,113,420,305,'Transaction value by region (₹)',d.value,'bars','#fff')
  graph(446,113,472,305,'Transactions by district',d.districts,'bars',['#6be1db','#ffc267'])
  graph(930,113,496,305,'Transactions by state',d.states,'bars','#fff')
  donut(14,430,415,355,'Payment type',d.types,['#6fdfd8','#ffb653','#f37385','#58a3e9','#f4ea84'])
  horizontal(441,430,313,355,'Device brand counts',d.brands,'#9bede2')
  graph(766,430,330,355,'Transactions by region',d.regions,'bars','#ffc267')
  ;['Transactions','Payment value','States & territories'].forEach((s,i)=>pair(1108,430+122*i,318,111,s,values[i]))
 }else{
  box(16,12,W-32,100,'#f0b3b3',6)
  text('Delhi Metro Data Analysis: Infrastructure, Accessibility & Expansion Insights',W/2,63,42,'#151719',700,'center',W-65)
  graph(16,126,714,290,'Station records by metro line',d.lines)
  graph(745,126,720,290,'Farthest station from the first stop by line (km)',d.distance)
  horizontal(1480,126,404,290,'Stations by distance (km)',d.stations,'#bd5467')
  donut(16,430,492,310,'Station layout',d.layouts,['#118dff','#12239e','#f0a0a8'])
  graph(523,430,496,310,'Station records by opening year',d.years,'line')
  graph(1034,430,431,310,'Mean distance from origin by layout (km)',d.byLayout)
  ;['Station records','Metro lines','Station names'].forEach((s,i)=>pair(1480,430+106*i,404,98,s,values[i]))
 }
}
export default function Report({name,filter}){
 const ref=useRef(null)
 useLayoutEffect(()=>{if(ref.current)paint(ref.current,name,filter)},[name,filter])
 if(name==='Customer shopping')return <img src="./customer.png" width="1272" height="691" alt="Customer Behavior Dashboard. 3,900 customers, $59.76 average purchase, 3.75 average rating."/>
 return <canvas ref={ref} role="img" aria-label={name+' dashboard, '+filter+'. '+stats[name][filter][0].join(', ')}/>
}
