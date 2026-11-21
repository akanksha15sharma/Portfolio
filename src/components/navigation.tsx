'use client';
import {useEffect,useRef,useState} from 'react';
import {Menu,X} from 'lucide-react';
const links=[['home','Home'],['about','About'],['skills','Skills'],['projects','Projects'],['journey','Education'],['contact','Contact']];
export default function Navigation({resume}:{resume:string}) {
 const [open,setOpen]=useState(false);const [active,setActive]=useState('home');const [scrolled,setScrolled]=useState(false);const trigger=useRef<HTMLButtonElement>(null);
 useEffect(()=>{const onScroll=()=>setScrolled(window.scrollY>20);onScroll();window.addEventListener('scroll',onScroll,{passive:true});const observer=new IntersectionObserver(entries=>{for(const entry of entries)if(entry.isIntersecting)setActive(entry.target.id)},{rootMargin:'-15% 0px -55% 0px'});links.forEach(([id])=>{const el=document.getElementById(id);if(el)observer.observe(el)});return()=>{window.removeEventListener('scroll',onScroll);observer.disconnect()}},[]);
 useEffect(()=>{if(!open)return;const close=(e:KeyboardEvent)=>{if(e.key==='Escape'){setOpen(false);trigger.current?.focus()}};document.addEventListener('keydown',close);return()=>document.removeEventListener('keydown',close)},[open]);
 return <header className={`header ${scrolled?'scrolled':''}`}><nav className="nav container" aria-label="Main navigation"><a href="#home" className="monogram" aria-label="Akanksha Sharma home">AS<span>.</span></a><button className="menu-toggle" ref={trigger} aria-expanded={open} aria-controls="main-links" aria-label={open?'Close navigation':'Open navigation'} onClick={()=>setOpen(!open)}>{open?<X/>:<Menu/>}</button><div id="main-links" className={`nav-links ${open?'open':''}`}>{links.map(([id,label])=><a key={id} href={`#${id}`} aria-current={active===id?'location':undefined} onClick={()=>setOpen(false)}>{label}</a>)}{resume?<a className="nav-cta" href={resume} download>Download Resume</a>:<a className="nav-cta" href="#contact" onClick={()=>setOpen(false)}>Let’s connect</a>}</div></nav></header>
}
