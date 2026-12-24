import { useRef } from 'react'
import { motion, useScroll, useTransform, useSpring } from 'framer-motion'
import { ArrowDown, ArrowUpRight, ArrowRight, Menu, X, FileText, Workflow, Users, Building2, Presentation, BriefcaseBusiness, Github, Linkedin, Mail, Sparkles, Check, Layers3, Command, ChevronUp } from 'lucide-react'
import { useState, useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import AOS from 'aos'
import 'aos/dist/aos.css'

const services = [
  { n:'01', icon:FileText, title:'Business Documentation', text:'Clear, structured documents for business communication, planning and administration.', items:['Proposals and reports','Project documentation','Internal documents and templates','Executive summaries and forms'] },
  { n:'02', icon:Users, title:'Customer Experience', text:'Practical materials that support consistent service, communication and customer feedback.', items:['Customer journey maps','Service and communication guides','Complaint-handling materials','Feedback and satisfaction forms'] },
  { n:'03', icon:Workflow, title:'Operations Manuals', text:'Well-organized procedures that clarify workflows, responsibilities and daily operations.', items:['Standard operating procedures','Operations manuals and workflows','Role and responsibility guides','Inventory procedures and checklists'] },
  { n:'04', icon:Building2, title:'Company Profiles', text:'Corporate profiles that communicate a business identity, capabilities and services.', items:['Company background and overview','Vision, mission and values','Products, services and capabilities','Corporate profile documents'] },
  { n:'05', icon:BriefcaseBusiness, title:'Business Plans', text:'Structured plans that explain objectives, market direction and implementation.', items:['Executive summaries and objectives','Market and competitor analysis','Marketing and operations plans','Financial assumptions and risk review'] },
  { n:'06', icon:Presentation, title:'Corporate Presentations', text:'Business information shaped into clear, engaging and visually organized presentations.', items:['Company and service presentations','Proposal and pitch decks','Training and workflow presentations','Editable PowerPoint and PDF outputs'], featured:true },
]
const projects = [
  {n:'01',type:'CORPORATE DOCUMENTATION',title:'Company Profile',name:'KAPITBAHAY PRINT HUB',headline:'PRINT WITH PURPOSE.',desc:'A proposed profile structure for a printing-services business, covering its story, services, capabilities and customer process.',tags:['Company overview','Service catalog','Corporate layout'],tone:'profile'},
  {n:'02',type:'OPERATIONS DOCUMENTATION',title:'Retail Operations Manual',name:'DAILYMART · FICTIONAL CONCEPT',headline:'CONSISTENT BY DESIGN.',desc:'A sample manual framework for store routines, staff responsibilities, inventory handling and operational checklists.',tags:['SOPs','Workflows','Checklists'],tone:'ops'},
  {n:'03',type:'BUSINESS PLANNING',title:'Café Business Plan',name:'BREW & BLOOM · FICTIONAL CONCEPT',headline:'GROW WITH A PLAN.',desc:'A proposed plan outline for a café concept, including market assumptions, marketing direction, operations and financial scenarios.',tags:['Market analysis','Operations','Financial assumptions'],tone:'plan'},
  {n:'04',type:'CUSTOMER EXPERIENCE',title:'Customer Service Toolkit',name:'CONNECTPLUS · FICTIONAL CONCEPT',headline:'MAKE EVERY TOUCHPOINT COUNT.',desc:'A sample set of journey, communication, complaint-handling and feedback materials for a service business.',tags:['Journey map','Service guide','Feedback forms'],tone:'cx'},
  {n:'05',type:'PRESENTATION DEVELOPMENT',title:'Corporate Slide Deck',name:'NORTHSTAR · FICTIONAL CONCEPT',headline:'IDEAS INTO IMPACT.',desc:'A 10-slide presentation concept introducing a professional services company and explaining its capabilities and workflow.',tags:['Slide structure','Visual hierarchy','PowerPoint'],tone:'deck'},
  {n:'06',type:'CORPORATE PRESENTATION / DESIGN REVIEW',title:'EasyReach Corporate Business Proposal',name:'EASYREACH CORPORATE',headline:'STRUCTURE. CLARITY. PRESENTATION.',desc:'A design review of a nine-slide corporate business proposal, assessing visual identity, typography, layout, consistency and slide-by-slide presentation quality.',tags:['Corporate proposal','PowerPoint','9-slide design review'],tone:'deck',href:'https://github.com/joeljrjocoy19-a11y/JoelJrPORTFILIO/blob/main/projects/easyreach-corporate-proposal-design-review.md'},
]
const steps = [
  ['01','Inquiry & onboarding','Understand the request and collect objectives, references and preferred formats.'],
  ['02','Requirements & scope','Classify the service, identify missing information and define deliverables.'],
  ['03','Proposal & approval','Confirm scope, timeline, fees and revision terms before production.'],
  ['04','Research & development','Build the outline and draft using client-approved information and source checks.'],
  ['05','Visual production','Create supporting visuals and assemble the agreed document or presentation.'],
  ['06','Quality review & delivery','Check accuracy, readability, layout and file compatibility before delivery.'],
]
const tools = [['ChatGPT & Claude','Analysis, outlining and drafting support'],['Google Workspace','Client intake, collaboration and file organization'],['Canva','Document and presentation design'],['Google Flow','AI-assisted visual asset creation'],['Word, PowerPoint & WPS','Document and presentation production']]
const reveal = { hidden:{opacity:0,y:58,rotateX:-5,filter:'blur(8px)'}, visible:{opacity:1,y:0,rotateX:0,filter:'blur(0px)',transition:{duration:.95,ease:[.16,1,.3,1]}} }
function SectionTitle({eyebrow,title,accent,children}) { return <motion.div variants={reveal} initial="hidden" whileInView="visible" viewport={{once:true,amount:.2}} className="mb-14"><p className="eyebrow">{eyebrow}</p><h2 className="section-title">{title} <em>{accent}</em></h2>{children&&<p className="mt-5 max-w-2xl text-slate-400 leading-7">{children}</p>}</motion.div> }
function App(){
 const [menu,setMenu]=useState(false)
 const motionRoot=useRef(null)
 const hero=useRef(null)
 const {scrollYProgress}=useScroll({target:hero,offset:['start start','end start']})
 const yBack=useTransform(scrollYProgress,[0,1],[0,170])
 const yText=useTransform(scrollYProgress,[0,1],[0,90])
 const yArt=useTransform(scrollYProgress,[0,1],[0,-90])
 const smoothBack=useSpring(yBack,{stiffness:70,damping:24})
 const smoothText=useSpring(yText,{stiffness:80,damping:26})
 const smoothArt=useSpring(yArt,{stiffness:65,damping:22})
 const [showTop,setShowTop]=useState(false)
 useEffect(()=>{const fn=()=>setShowTop(window.scrollY>650);window.addEventListener('scroll',fn,{passive:true});return()=>window.removeEventListener('scroll',fn)},[])
 useEffect(()=>{
  gsap.registerPlugin(ScrollTrigger)
  const root=motionRoot.current
  if(!root) return
  const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches
  AOS.init({duration:850,easing:'ease-out-cubic',once:true,offset:70,disable:reduced})
  const ctx=gsap.context(()=>{
   if(!reduced){
    gsap.fromTo('.hero-content',{autoAlpha:0,y:42},{autoAlpha:1,y:0,duration:1.05,ease:'power3.out',delay:.12})
    gsap.fromTo('.hero-visual',{autoAlpha:0,x:48,rotateY:-9,scale:.96},{autoAlpha:1,x:0,rotateY:0,scale:1,duration:1.25,ease:'power3.out',delay:.28})
    gsap.fromTo('.hero-scroll',{autoAlpha:0,y:12},{autoAlpha:1,y:0,duration:.7,delay:.85,ease:'power2.out'})
    gsap.utils.toArray('main > section:not(#home)').forEach(section=>gsap.fromTo(section,{autoAlpha:.72,y:85,scale:.975,filter:'blur(7px)',clipPath:'inset(8% 0 8% 0)'},{autoAlpha:1,y:0,scale:1,filter:'blur(0px)',clipPath:'inset(0% 0 0% 0)',duration:1.15,ease:'power3.out',scrollTrigger:{trigger:section,start:'top 88%',end:'top 48%',scrub:0.65,once:true}}))
    gsap.utils.toArray('.service-card, .process-item').forEach(element=>{const enter=()=>gsap.to(element,{y:-8,rotateX:1.5,duration:.3,ease:'power2.out'});const leave=()=>gsap.to(element,{y:0,rotateX:0,duration:.45,ease:'power3.out'});element.addEventListener('mouseenter',enter);element.addEventListener('mouseleave',leave);})
    gsap.utils.toArray('.project-art').forEach((element)=>gsap.fromTo(element,{clipPath:'inset(0 0 0 12%)',scale:.96},{clipPath:'inset(0 0 0 0%)',scale:1,duration:1.1,ease:'power2.out',scrollTrigger:{trigger:element,start:'top 84%',once:true}}))
    gsap.utils.toArray('.tool-list > div').forEach((element,index)=>gsap.fromTo(element,{autoAlpha:0,x:24},{autoAlpha:1,x:0,duration:.65,delay:index*.08,ease:'power2.out',scrollTrigger:{trigger:element,start:'top 92%',once:true}}))
   }
  },root)
  AOS.refresh()
  return ()=>{ctx.revert();AOS.refreshHard();ScrollTrigger.getAll().forEach(trigger=>trigger.kill())}
 },[])
 const close=()=>setMenu(false)
 return <div ref={motionRoot} className="min-h-screen overflow-hidden bg-[#080f1b] text-slate-100">
  <motion.div className="scroll-line" style={{scaleX:scrollYProgress}} />
  <header className="site-header"><a href="#home" className="brand">JJ<span>.</span></a><button className="mobile-menu" onClick={()=>setMenu(!menu)} aria-label="Toggle navigation">{menu?<X/>:<Menu/>}</button><nav className={menu?'nav-links open':'nav-links'}>{[['About','#about'],['Services','#services'],['Work','#work'],['Process','#process']].map(([label,href])=><a key={href} href={href} onClick={close}>{label}</a>)}<a href="#contact" className="nav-contact" onClick={close}>Let's talk <ArrowUpRight size={15}/></a></nav></header>
  <main>
   <section id="home" ref={hero} className="hero-section">
    <motion.div className="hero-backdrop" style={{y:smoothBack}}/><div className="hero-noise"/>
    <motion.div className="hero-content" style={{y:smoothText}}>
     <div className="availability"><span/> AVAILABLE FOR REMOTE PROJECTS</div>
     <p className="hero-overline">BUSINESS DOCUMENTATION / DIGITAL DEVELOPMENT</p>
     <h1>Building clarity<br/>from <span>complexity.</span></h1>
     <p className="hero-description">I'm Joel Jocoy — a Business Documentation & Development Specialist turning business ideas into structured, professional solutions.</p>
     <div className="hero-actions"><a href="#work" className="button-primary">Explore my work <ArrowUpRight size={17}/></a><a href="#about" className="text-link">Discover more <ArrowDown size={15}/></a></div>
     <div className="hero-foot"><span>BASED IN THE PHILIPPINES</span><span>WORKING WORLDWIDE</span></div>
    </motion.div>
    <motion.div className="hero-visual" style={{y:smoothArt}}><div className="visual-ring ring-one"/><div className="visual-ring ring-two"/><div className="code-window"><div className="window-bar"><div><i/><i/><i/></div><span>project-structure.md</span><Command size={14}/></div><div className="code-body"><p className="code-muted">// turning ideas into outcomes</p><p><b>const</b> <span>approach</span> = {'{'}</p><p className="indent"><i>strategy</i>: <strong>'clarity'</strong>,</p><p className="indent"><i>structure</i>: <strong>'precision'</strong>,</p><p className="indent"><i>delivery</i>: <strong>'quality'</strong></p><p>{'}'}</p><div className="code-divider"/><div className="code-status"><span><Check size={13}/> SYSTEMATIC THINKING</span><span>v.01</span></div></div></div><div className="floating-chip"><Sparkles size={15}/> Thoughtful by design</div><div className="visual-caption">01 — STRATEGY / STRUCTURE / DELIVERY</div></motion.div>
    <a href="#about" className="hero-scroll">SCROLL TO EXPLORE <ArrowDown size={13}/></a>
   </section>
   <section id="about" className="section-wrap about-section"><SectionTitle eyebrow="01 / ABOUT" title="Thoughtful work." accent="Clear outcomes."/><div className="about-layout"><p className="about-statement">I help transform information into <span>useful business assets</span> — from foundational documents to operational guides and corporate presentations.</p><div className="about-detail"><p>My process begins with understanding the objective, reviewing the information provided and defining a clear project scope. I organize the content before moving into design and production.</p><p>AI-assisted tools support research, drafting and visual development, followed by human review and quality checks. Business facts, figures and claims are checked against approved source information.</p><div className="principle-row"><span>01 / CLARITY</span><span>02 / STRUCTURE</span><span>03 / QUALITY</span></div></div></div></section>
   <section id="services" className="section-wrap services-section"><SectionTitle eyebrow="02 / CAPABILITIES" title="What I bring" accent="to the table." >Focused services built around clear deliverables, thoughtful structure and professional presentation.</SectionTitle><div className="service-grid">{services.map((s,i)=><motion.article key={s.n} variants={reveal} initial="hidden" whileInView="visible" viewport={{once:true,amount:.12}} transition={{delay:i*.07}} className={s.featured?'service-card featured':'service-card'}><div className="service-top"><span>{s.n} / SERVICE</span><s.icon size={22}/></div><h3>{s.title}</h3><p>{s.text}</p><ul>{s.items.map(item=><li key={item}><span>↳</span>{item}</li>)}</ul></motion.article>)}</div></section>
   <section id="work" className="section-wrap work-section"><SectionTitle eyebrow="03 / SELECTED CONCEPTS" title="Selected work." accent="Made with intent." >Illustrative portfolio concepts that demonstrate possible deliverables and working methods. These are not presented as paid client engagements.</SectionTitle><div className="project-list">{projects.map((p,i)=><motion.article key={p.n} variants={reveal} initial="hidden" whileInView="visible" viewport={{once:true,amount:.12}} className="project-row"><div className={'project-art '+p.tone}><div className="art-top"><span>JJ. / PORTFOLIO</span><span>{p.n} — 06</span></div><div className="art-main"><small>{p.name}</small><h3>{p.headline}</h3></div><div className="art-bottom"><span>CONCEPT STUDY</span><Layers3 size={17}/></div><div className="art-orb"/></div><div className="project-copy"><p className="eyebrow">{p.type}</p><h3>{p.title}</h3><p>{p.desc}</p><div className="tag-row">{p.tags.map(t=><span key={t}>{t}</span>)}</div><span className="project-index">PROJECT / {p.n}</span>{p.href&&<a className="project-review-link" href={p.href} target="_blank" rel="noreferrer">Read design review <ArrowUpRight size={15}/></a>}</div></motion.article>)}</div><p className="concept-note">Concept note: sample business names and scenarios are fictional or illustrative. Real client details, pricing, claims and business data must be confirmed before publication.</p></section>
   <section id="process" className="process-section"><div className="section-wrap"><SectionTitle eyebrow="04 / THE PROCESS" title="From first brief" accent="to final delivery."/><div className="process-grid">{steps.map(([n,title,desc],i)=><motion.div key={n} variants={reveal} initial="hidden" whileInView="visible" viewport={{once:true,amount:.2}} transition={{delay:i*.06}} className="process-item"><span>{n}</span><div><h3>{title}</h3><p>{desc}</p></div><ArrowUpRight size={17}/></motion.div>)}</div></div></section>
   <section className="section-wrap toolkit-section" data-aos="fade-up"><div><SectionTitle eyebrow="05 / MY TOOLKIT" title="Powered by tools." accent="Guided by thinking."/><p className="toolkit-intro">Digital tools support the workflow. Careful judgment, source validation and attention to detail shape the result.</p></div><div className="tool-list">{tools.map(([name,desc],i)=><div key={name}><span>0{i+1}</span><b>{name}</b><small>{desc}</small></div>)}</div></section>
   <section id="contact" className="contact-section" data-aos="fade-up"><div className="section-wrap contact-inner"><p className="eyebrow">06 / HAVE A PROJECT?</p><h2>Let's make your<br/><span>next idea tangible.</span></h2><p>Tell me what you're building, what you need to communicate, and where you'd like to go next.</p><a className="button-primary" href="mailto:?subject=Business%20Documentation%20Project%20Inquiry">Start a conversation <ArrowUpRight size={17}/></a><div className="contact-meta"><span>JOEL JOCOY</span><span>PHILIPPINES · REMOTE WORLDWIDE</span></div><p className="contact-warning">Add your preferred professional email and contact links before sharing this portfolio publicly.</p></div></section>
  </main>
  <footer className="site-footer"><a href="#home" className="brand">JJ<span>.</span></a><p>© {new Date().getFullYear()} Joel Jocoy · Business Documentation & Development</p><div><a href="https://github.com/" aria-label="GitHub"><Github size={17}/></a><a href="https://www.linkedin.com/" aria-label="LinkedIn"><Linkedin size={17}/></a><a href="mailto:?subject=Portfolio%20Inquiry" aria-label="Email"><Mail size={17}/></a></div></footer>
  <button className={showTop?'back-top show':'back-top'} onClick={()=>window.scrollTo({top:0,behavior:'smooth'})} aria-label="Back to top"><ChevronUp size={18}/></button>
 </div>
}
export default App
