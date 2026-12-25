import React from 'react';
export function Section({id,kicker,title,description,children}:{id:string;kicker:string;title:string;description?:string;children:React.ReactNode}){
 return <section id={id} className="relative z-10 border-t dz-rule"><div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-20">
  <div className="grid gap-5 lg:grid-cols-[1fr_3fr]"><p className="dz-meta pt-2">{kicker}</p><div><h2 className="dz-h2 text-4xl sm:text-6xl lg:text-7xl">{title}</h2>{description&&<p className="dz-body-strong max-w-3xl mt-5">{description}</p>}</div></div>
  <div className="mt-10">{children}</div>
 </div></section>
}
export function download(name:string,data:string,type='application/json'){
 const url=URL.createObjectURL(new Blob([data],{type}));const a=document.createElement('a');a.href=url;a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);
}
export function Action({children,onClick}:{children:React.ReactNode;onClick:()=>void}){
 return <button type="button" onClick={onClick} className="v2-action dz-meta">{children}</button>
}
