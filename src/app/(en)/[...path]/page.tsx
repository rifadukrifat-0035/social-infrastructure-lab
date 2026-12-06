import {Screen,paths} from '@/lib/routes';
export const dynamicParams=false;
export function generateStaticParams(){return paths()}
export default function Page({params}:{params:{path:string[]}}){return <Screen lang="en" path={params.path}/>}
