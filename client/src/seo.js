export function Helmet(title,desc){document.title=title;const m=document.querySelector('meta[name=description]');if(m)m.content=desc;}
