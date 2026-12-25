import React,{useEffect,useState} from 'react';
import {Menu,X,Moon,Sun} from 'lucide-react';
import {DotzeroMark} from './DotzeroMark';
export const pages=[
 ['overview','Overview'],['loop','The Loop'],['monitor','Monitor'],['threshold','The Threshold'],['evidence','Evidence'],['simulator','Simulator'],['timeline','Timeline'],['experiments','Experiments'],['notes','Research Notes'],['methods','Methods & Data']
] as const;
export type Page=typeof pages[number][0];
export function FeedbackHeader({dark,onToggle,page}:{dark:boolean;onToggle:()=>void;page:Page}){
 const[open,setOpen]=useState(false),[compactBrand,setCompactBrand]=useState(false);
 useEffect(()=>{const sync=()=>setCompactBrand(window.scrollY>32);sync();window.addEventListener('scroll',sync,{passive:true});return()=>window.removeEventListener('scroll',sync)},[]);
 useEffect(()=>setOpen(false),[page]);
 return <header className="sticky top-0 z-50 border-b dz-border feedback-header">
  <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6 lg:px-8">
   <a href="#/overview" className="feedback-identity no-underline dz-text" data-compact={compactBrand} aria-label="FEEDBACK home"><span className="feedback-wordmark"><strong>FEEDBACK</strong><span className="feedback-return" aria-hidden="true"><i/><b/></span></span><span className="feedback-provenance"><DotzeroMark size={10}/><span>DOTZERO / PERSONAL RESEARCH LAB</span></span></a>
   <div className="flex items-center gap-2"><span className="hidden sm:inline dz-meta mr-2">Research observatory / v2.0</span><button onClick={onToggle} className="border dz-border dz-surface-raised dz-text p-2" title={dark?'Light mode':'Dark mode'} aria-label={dark?'Activate light mode':'Activate dark mode'}>{dark?<Sun className="h-4 w-4"/>:<Moon className="h-4 w-4"/>}</button><button onClick={()=>setOpen(!open)} className="lg:hidden border dz-border dz-surface-raised dz-text p-2" aria-label="Toggle navigation" aria-expanded={open}>{open?<X className="h-4 w-4"/>:<Menu className="h-4 w-4"/>}</button></div>
  </div>
  <nav aria-label="Research sections" className={(open?'block':'hidden lg:block')+' border-t dz-rule'}><div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 v2-nav">{pages.map(([id,label])=><a key={id} href={'#/'+id} onClick={()=>setOpen(false)} aria-current={page===id?'page':undefined} className="v2-nav-link">{label}</a>)}</div></nav>
 </header>
}
