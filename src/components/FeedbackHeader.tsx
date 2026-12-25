import React,{useEffect,useState} from 'react';
import {Menu,X,Moon,Sun,ArrowUpRight} from 'lucide-react';
import {DotzeroMark} from './DotzeroMark';
const sections=[['loop','The Loop'],['signals','Signals'],['evidence','Evidence'],['what-if','What If?']] as const;
export function FeedbackHeader({dark,onToggle,view,anchor}:{dark:boolean;onToggle:()=>void;view:'story'|'accelerator'|'research';anchor?:string}){
 const[open,setOpen]=useState(false),[compactBrand,setCompactBrand]=useState(false);
 useEffect(()=>{const sync=()=>setCompactBrand(window.scrollY>32);sync();window.addEventListener('scroll',sync,{passive:true});return()=>window.removeEventListener('scroll',sync)},[]);
 useEffect(()=>setOpen(false),[view,anchor]);
 const links=<>{sections.map(([id,label])=><a key={id} href={'#/'+id} onClick={()=>setOpen(false)} aria-current={view==='story'&&anchor===id?'location':undefined}>{label}</a>)}<a href="#/research" onClick={()=>setOpen(false)} aria-current={view==='research'?'page':undefined}>Research</a><a className="story-accelerator" href="#/accelerator" onClick={()=>setOpen(false)} aria-current={view==='accelerator'?'page':undefined}>ACCELERATOR <ArrowUpRight size={14}/></a></>;
 return <header className="sticky top-0 z-50 border-b dz-border feedback-header"><div className="story-container story-header">
 <a href="#/overview" className="feedback-identity no-underline dz-text" data-compact={compactBrand} aria-label="FEEDBACK home"><span className="feedback-wordmark"><strong>FEEDBACK</strong><span className="feedback-return" aria-hidden="true"><i/><b/></span></span><span className="feedback-provenance"><DotzeroMark size={10}/><span>DOTZERO / PERSONAL RESEARCH LAB</span></span></a>
 <nav className="story-desktop-nav" aria-label="Main navigation">{links}</nav><div className="flex items-center gap-2"><button onClick={onToggle} className="story-icon-button" title={dark?'Light mode':'Dark mode'} aria-label={dark?'Activate light mode':'Activate dark mode'}>{dark?<Sun size={18}/>:<Moon size={18}/>}</button><button onClick={()=>setOpen(!open)} className="story-icon-button story-menu-button" aria-label="Toggle navigation" aria-expanded={open}>{open?<X size={20}/>:<Menu size={20}/>}</button></div>
 </div>{open&&<nav className="story-mobile-nav story-container" aria-label="Mobile navigation">{links}</nav>}</header>
}
