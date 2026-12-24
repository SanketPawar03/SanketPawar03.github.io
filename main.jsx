import React,{useState,useEffect,useRef} from 'react'
import {createRoot} from 'react-dom/client'
import {FaGithub,FaLinkedin} from 'react-icons/fa6'
import {Mail,Menu,X,MapPin,FileText,Maximize2,ChevronDown,MessageSquareText,ScanFace,Braces,Images,TextCursorInput,MessagesSquare,Download,Copy,Check,ChartScatter} from 'lucide-react'
import Report from './Report'
import stats from './stats.json'
import './style.css'
const github='https://github.com/SanketPawar03'
const linkedin='https://www.linkedin.com/in/sanket-pawar-a92825250/'
const email='sanketpatilpawar2003@gmail.com'
const ext={target:'_blank',rel:'noopener noreferrer'}
const file=(repo,path)=>github+'/'+repo+'/blob/main/'+path.split('/').map(encodeURIComponent).join('/')
const projects=[
 ['Multi-Tool AI Chatbot','A conversational assistant that uses LangGraph to choose a tool for each question.','LangGraph · Python','Multi-Tool-AI-Chatbot/langgraph_multi_tool_chatbot.ipynb'],
 ['Insurance Premium Prediction API','A FastAPI service that takes customer details and returns a model prediction.','FastAPI · Scikit-learn','Insurance-Premium-Prediction-FastAPI/app.py'],
 ['YouTube Sentiment Analysis','A text classifier that identifies sentiment in YouTube comments.','NLP · SVM','YouTube-Sentiment-Analysis/youtub sentimental analysis 24-03.ipynb'],
 ['Face-Based Attendance System','A computer vision prototype that uses face recognition to record attendance.','OpenCV · Python','Face-Based-Attendance-System/Attendance System.ipynb'],
 ['Next Word Prediction','A recurrent neural network that predicts which word might come next in a sentence.','RNN · NLP','Next-Word-Prediction/next word prediction project(using RNN).ipynb'],
 ['Photo Grouping','An experiment in grouping photographs using visual features.','Computer vision','Photo-Grouping-Computer-Vision/google photo 28-04.ipynb']
]
const reports=[
 ['Customer shopping','Customer-Shopping-Behaviour-Analysis/customer behaviour dashboard.pbix'],
 ['Myntra','Myntra-Customer-Behaviour-Analysis/Myntra Dashboard.pbix','Brand segment',['Product records','Reviews','Average rating'],['Products by brand','Reviews by discount']],
 ['Zudio','Zudio-Retail-Store-Analysis/zudio_dashboard.pbix','Category',['Revenue','Sales profit','Distinct order IDs'],['Revenue by city (₹ thousands)','Revenue by clothing type (₹ thousands)']],
 ['PhonePe','PhonePe-Tableau-Dashboard/phone pe project.twbx','Year',['Transactions','Payment value','States and territories'],['Top states (million transactions)','Payment types (million transactions)']],
 ['Delhi Metro','PhonePe-Power-BI-Dashboard/1st dashboard.pbix','Station layout',['Station records','Metro lines','Distinct station names'],['Station records by line','Farthest station from origin (km)']]
]
const names=['Customer Shopping Behaviour','Myntra Fashion Analysis','Zudio Retail Sales','PhonePe Transactions','Delhi Metro Analysis']
const descriptions=[
 'I compared purchase amounts, customer ratings and shopping habits across age groups and subscription plans.',
 'I looked at how customers rated budget and high-end brands across more than 526,000 product records.',
 'I compared monthly sales, profit and clothing categories across 100 stores and 42 cities.',
 'I compared payment activity by region and transaction type from 2018 to 2022.',
 'I explored how the Delhi Metro grew over time and how station layouts vary across its 13 lines.'
]
function Wave(){
 const canvas=useRef(null)
 useEffect(()=>{
  const el=canvas.current
  function draw(){
   const w=el.clientWidth,h=el.clientHeight
   if(!w||!h)return
   const r=Math.min(2,window.devicePixelRatio||1)
   el.width=w*r;el.height=h*r
   const c=el.getContext('2d');c.scale(r,r)
   for(let row=0;row<38;row++){
    let u=row/37
    for(let j=0;j<165;j++){
     const t=j/164
     const a=Math.min(1,t*4)
     const y=h*(.55+.22*Math.cos(6.8*t+.8*u) + .135*Math.cos(11.1*t-u*1.1)+(.17+.33*Math.sin(6.45*t+1.4))*(u-.5))
     c.beginPath();c.fillStyle='rgba(46,105,242,'+(.54*a*(.24+.76*Math.sin(Math.PI*(.02+u*.95))))+')'
     c.arc(t*w,y,Math.max(.6,Math.min(w/630,1.65))*(.69+u*.46),0,Math.PI*2);c.fill()
    }
   }
  }
  const obs=new ResizeObserver(draw);obs.observe(el);draw();return ()=>obs.disconnect()
 },[])
 return <canvas ref={canvas} className="wave" aria-hidden="true"/>
}
function Header(){
 const [open,toggle]=useState(false),[current,set]=useState('home')
 const links=['Home','Dashboards','Projects','Experience']
 useEffect(()=>{
  function update(){set(['home','dashboards','projects','experience','contact'].filter(id=>document.getElementById(id).getBoundingClientRect().top<155).pop()||'home')}
  const escape=e=>{if(e.key==='Escape')toggle(false)}
  update();window.addEventListener('scroll',update,{passive:true});window.addEventListener('keydown',escape)
  return ()=>{window.removeEventListener('scroll',update);window.removeEventListener('keydown',escape)}
 },[])
 return <header><div className="wrap top" onClick={e=>{if(e.target.closest('a'))toggle(false)}}>
 <a className="brand" href="#home" aria-label="Sanket Pawar home">SP<span>.</span></a>
 <nav aria-label="Main navigation" className={open?'open':''} id="navigation">{links.map(n=><a key={n} href={'#'+n.toLowerCase()} aria-current={current===n.toLowerCase()?'location':undefined}>{n}</a>)}</nav>
 <div className="headerTools"><a className="button dark" href="#contact"><Mail size={18}/>Get in touch</a><button className="menu" aria-label="Toggle navigation" aria-expanded={open} aria-controls="navigation" onClick={()=>toggle(!open)}>{open?<X/>:<Menu/>}</button></div>
 </div></header>
}
function Intro(){
 return <section id="home"><Wave/><div className="wrap intro">
 <div className="intro-copy"><div className="location"><MapPin size={17}/>Pune, India</div>
 <h1>Sanket <span>Pawar</span></h1>
 <h2>Full Stack &amp; AI Developer</h2>
 <p>I build AI tools and Python APIs at Hasman Software. I also explore shopping, payment and transport data with Power BI and Tableau.</p>
 <div className="social"><a className="button blue" href="./Sanket-Pawar-Resume.pdf" {...ext}><FileText size={19}/>View resume</a><a {...ext} href={github}><FaGithub/>GitHub</a><a {...ext} href={linkedin}><FaLinkedin/>LinkedIn</a></div></div>
 <div className="portrait"><img src="./developer.webp" alt="Sanket Pawar" width="1254" height="1254"/></div>
 </div></section>
}
function ToolName({index}){
 return <span className="tool">{index===3?<><ChartScatter size={18}/>Tableau</>:<><i className="power" aria-hidden="true"><i/><i/><i/></i>Power BI</>}</span>
}
function Filter({index,value,setValue}){
 const [name,,field]=reports[index]
 if(!field)return null
 return <label className="filter"><span>{field}</span><span className="select"><select aria-label={name+' '+field} value={value} onChange={e=>setValue(e.target.value)}>{['All',...Object.keys(stats[name]).filter(x=>x!=='All')].map(k=><option key={k}>{k}</option>)}</select><ChevronDown size={16}/></span></label>
}
function Expanded({index,filter,change,close,url}){
 const dialog=useRef(null)
 const [name,,,labels,titles]=reports[index]
 const data=stats[name]?.[filter]
 useEffect(()=>{const el=dialog.current;el.showModal();return ()=>el.close()},[])
 return <dialog aria-labelledby="view-title" ref={dialog} onCancel={close} onClick={e=>{if(e.target===dialog.current)close()}}>
 <div className="enlarged">
 <div className="dialogheader"><h3 id="view-title">{names[index]}</h3><button aria-label="Close dashboard" className="square" onClick={close}><X size={22}/></button></div>
 <div className="dialogbody"><p>{descriptions[index]}</p>
 <div className="reporttools"><Filter index={index} value={filter} setValue={change}/><a className="git" href={url} {...ext}><FaGithub/>Open file on GitHub</a></div>
 <div className="scrollimage" tabIndex="0"><Report name={name} filter={filter}/></div>
 <div className="info"><span>{index===0?'Original dashboard image from the project report':index===3?'Web preview using the project’s CSV files':'Web preview using Power BI workbook data'}</span>{index===3&&<a href="./tableau.png" {...ext}>Original Tableau thumbnail</a>}{index===0&&<a href="./customer.png" {...ext}>Open original image</a>}</div>
 {data&&<div className="data" aria-live="polite"><dl>{labels.map((label,i)=><div key={label}><dt>{label}</dt><dd>{data[0][i]}</dd></div>)}</dl>
 <div className="breakdown">{titles.map((label,i)=><table key={label}><caption>{label}</caption><tbody>{data[i+1].map(([key,v])=><tr key={key}><th scope="row">{key}</th><td>{v.toLocaleString('en-US')}</td></tr>)}</tbody></table>)}</div></div>}
 </div></div></dialog>
}
function Dashboard({index}){
 const [filter,change]=useState('All'),[zoom,setZoom]=useState(false)
 const [name,path]=reports[index],url=file('Data-Analytics-Projects',path)
 const title=names[index]
 return <article className={'report r'+index}>
 <div className="visual"><a href={url} {...ext} aria-label={'Open '+title+' workbook on GitHub'}><Report name={name} filter={filter}/></a></div>
 <div className="under"><div className="details"><h3><a href={url} {...ext}>{title}</a></h3><ToolName index={index}/></div>
 <div className="controls"><button className="square" aria-label={'Enlarge '+title} title="Enlarge dashboard" onClick={()=>setZoom(true)}><Maximize2 size={18}/></button><a className="square" title="Open workbook on GitHub" aria-label={title+' on GitHub'} href={url} {...ext}><FaGithub/></a></div></div>
 {zoom&&<Expanded index={index} filter={filter} change={change} url={url} close={()=>setZoom(false)}/>}
 </article>
}
function Gallery(){
 return <section className="wrap section" id="dashboards">
 <div className="section-head"><h2>Analytics dashboards</h2><a className="git" href={github+'/Data-Analytics-Projects'} {...ext}><FaGithub/>View repository</a></div>
 <div className="gallery">{[0,2,1,3,4].map(i=><Dashboard key={i} index={i}/>)}</div>
 </section>
}
function Projects(){
 const icons=[MessageSquareText,Braces,MessagesSquare,ScanFace,TextCursorInput,Images]
 return <section className="band" id="projects"><div className="wrap section">
 <div className="section-head"><h2>AI &amp; software projects</h2><a className="git" href={github+'?tab=repositories'} {...ext}><FaGithub/>All repositories</a></div>
 <div className="list">{projects.map(([name,description,stack,path],i)=>{
 const Icon=icons[i]
 return <a className="project" key={name} href={file(i<2?'AI-FastAPI-Projects':'ML-DL-Projects',path)} {...ext}><div className="projecttop"><Icon/><FaGithub aria-label="Open on GitHub"/></div><h3>{name}</h3><p>{description}</p><span>{stack}</span></a>
 })}</div></div></section>
}
function Contact(){
 const [copied,set]=useState(false)
 async function copy(){
 try{await navigator.clipboard.writeText(email);set(true);setTimeout(()=>set(false),2500)}
 catch{window.prompt('Copy email address',email)}
 }
 return <footer id="contact"><div className="wrap section"><h2>Get in touch</h2><p>I’m open to roles in AI development, machine learning and data analytics.</p>
 <div className="address"><a href={'mailto:'+email}>{email}</a><button onClick={copy} title={copied?'Copied':'Copy email'} aria-label={copied?'Copied':'Copy email'}>{copied?<Check/>:<Copy/>}</button><span aria-live="polite">{copied?'Copied':''}</span></div>
 <div className="social"><a href={github} {...ext}><FaGithub/>GitHub</a><a href={linkedin} {...ext}><FaLinkedin/>LinkedIn</a><a href="./Sanket-Pawar-Resume.pdf" download><Download size={17}/>Download resume</a></div></div></footer>
}
function App(){
 return <><Header/><main><Intro/><Gallery/><Projects/>
 <section id="experience" className="wrap section resumeSection"><div><h2>Experience</h2>
 {[
 ['Nov 2026 – Present','Full Stack & AI Developer','Hasman Software Solutions, Hyderabad','I contribute to mission planning in BotsPlanet, including AI-generated plans, employee assignments, manager reviews and progress tracking.'],
 ['Jan – Feb 2025','Python Programming Intern','Z-Combinator','I built and tested an expense tracker and a scooter rental system in Python.'],
 ['Jun – Aug 2024','Cloud Computing & Big Data Intern','YBI Foundation','I cleaned and analyzed datasets with Pandas and Excel, then visualized patterns with Matplotlib.']
 ].map(([date,role,company,desc])=><article key={company}><span>{date}</span><div><h3>{role}</h3><strong>{company}</strong><p>{desc}</p></div></article>)}</div>
 <aside className="bio"><div><h2>Education</h2><h3>BE in Computer Engineering</h3><p>PDEA’s College of Engineering, Pune<br/>2022 – 2026 · CGPA 7.38/10</p><p>For my final-year project, I used Faster-Whisper and Librosa to group speech by speaker and classify sentiment in each transcript.</p><h3>Training</h3><p>Data Analytics and Data Science at Cyber Success, Pune. Python and machine learning courses through SAP and Edunet Foundation.</p></div>
 <div><h2>Skills</h2><h3>Development</h3><p>Python, FastAPI, React, REST APIs, MySQL, Git</p><h3>AI and machine learning</h3><p>LangChain, LangGraph, RAG, Scikit-learn, NLP</p><h3>Data analysis</h3><p>SQL, Pandas, NumPy, Matplotlib, Power BI, Tableau, Excel</p></div></aside></section>
 
</main><Contact/></>
}
createRoot(document.getElementById("root")).render(<App/>)
