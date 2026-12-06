import {notFound} from 'next/navigation';
import {read} from './content';
import {Lang,navigation,title,t} from './i18n';
import {PageHeader} from '@/components/ui';
import {site} from '@/config/site';
export function paths(){return [...Object.keys(navigation).filter(Boolean),...(['research','people','news'] as const).flatMap(k=>read(k==='research'?'projects':k).map(v=>k+'/'+v.slug))].map(k=>({path:k.split('/')}))}
export function Screen({lang,path=[]}:{lang:Lang,path?:string[]}){const key=path.join('/');if(key && !paths().some(p=>p.path.join('/')===key))notFound();return <><PageHeader>{key?title(lang,key):site.labName}</PageHeader><p>{t(lang,'Placeholder — content pending.','স্থানধারক — তথ্য সংযোজন বাকি।')}</p></>}
