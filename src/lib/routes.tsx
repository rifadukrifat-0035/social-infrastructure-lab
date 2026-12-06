import {DataTools} from '@/components/DataTools';
import {Research} from '@/components/Research';
import {Home,About,People} from '@/components/Core';
import {notFound} from 'next/navigation';
import {read} from './content';
import {Lang,navigation,title,t} from './i18n';
import {PageHeader} from '@/components/ui';
import {site} from '@/config/site';
export function paths(){return [...Object.keys(navigation).filter(Boolean),...(['research','people','news'] as const).flatMap(k=>read(k==='research'?'projects':k).map(v=>k+'/'+v.slug))].map(k=>({path:k.split('/')}))}
export function Screen({lang,path=[]}:{lang:Lang,path?:string[]}){const key=path.join('/');if(key && !paths().some(p=>p.path.join('/')===key))notFound();if(['research','publications','news'].includes(path[0]))return <Research l={lang} k={path[0]} slug={path[1]}/>;if(key==='data-tools')return <DataTools l={lang}/>;if(!key)return <Home l={lang}/>;if(key==='about')return <About l={lang}/>;if(path[0]==='people')return <People l={lang} slug={path[1]}/>;return <><PageHeader>{key?title(lang,key):site.labName}</PageHeader><p>{t(lang,'Placeholder — content pending.','স্থানধারক — তথ্য সংযোজন বাকি।')}</p></>}
