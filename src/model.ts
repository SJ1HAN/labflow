export type Kind = 'projects'|'tasks'|'milestones'|'deliverables'|'expenses';
export type Entry = {id:string; title:string; projectId?:string; code?:string; startDate?:string; endDate?:string; pi?:string; members?:string; budget?:number; status?:string; assignee?:string; priority?:string; internalDate?:string; officialDate?:string; achieved?:boolean; submissionGroup?:string; required?:boolean; completed?:boolean; dueDate?:string; category?:string; amount?:number; date?:string};
export type Data = Record<Kind,Entry[]> & {settings:{schemaVersion:1; theme:'light'|'dark'; language:'en'|'ko'}};
export const kinds:Kind[]=['projects','tasks','milestones','deliverables','expenses'];
export const key='labflow.v1';
export const localDate=(d=new Date())=>[d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-');
export const offset=(n:number)=>{const d=new Date();d.setDate(d.getDate()+n);return localDate(d)};
export const days=(a:string,b:string)=>(Date.parse(b+'T00:00:00Z')-Date.parse(a+'T00:00:00Z'))/86400000;
export const validDate=(s:unknown):s is string=>typeof s==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(s)&&Number.isFinite(Date.parse(s+'T00:00:00Z'))&&new Date(s+'T00:00:00Z').toISOString().slice(0,10)===s;
export const ratio=(n:number,d:number)=>d>0?100*n/d:null;
export const pct=(n:number|null)=>n===null?'N/A':Number(n.toFixed(1))+'%';
export const money=(n:number)=>'₩'+n.toLocaleString('en-US');
export const taskProgress=(a:Entry[])=>ratio(a.filter(x=>x.status==='Completed').length,a.length);
export const milestoneProgress=(a:Entry[])=>ratio(a.filter(x=>x.achieved).length,a.length);
export const readiness=(a:Entry[])=>{const r=a.filter(x=>x.required);return ratio(r.filter(x=>x.completed).length,r.length)};
export function finance(p:Entry[],e:Entry[]){const budget=p.reduce((s,x)=>s+(x.budget??0),0),spent=e.reduce((s,x)=>s+(x.amount??0),0);return {budget,spent,balance:budget-spent,utilization:ratio(spent,budget)}}
export function deadline(x:Entry,today=localDate()){if(x.status==='Completed')return 'Completed';const n=days(today,x.internalDate||x.officialDate||today),o=days(today,x.officialDate||today);return o<0?'Official overdue':n<0?'Review overdue':Math.min(n,o)<=7?'Due soon':'Upcoming'}
export const empty=():Data=>({projects:[],tasks:[],milestones:[],deliverables:[],expenses:[],settings:{schemaVersion:1,theme:'light',language:'en'}});
export function demo():Data{const d=empty();d.projects=['Hydrogen Energy Systems','Carbon Capture Technology','Advanced Energy Storage'].map((title,i)=>({id:'p'+i,code:'DEMO-0'+(i+1),title,startDate:offset(-120),endDate:offset(180),pi:['Dr. Morgan','Dr. Taylor','Dr. Rivera'][i],members:'Alex, Jamie, Sam',budget:[48000000,32000000,20000000][i],status:'Active'}));
d.tasks=['Annual research report','Supporting evidence review','Budget execution review','Research note preparation','Milestone evaluation','Research performance collection','Equipment specification','Data quality review'].map((title,i)=>({id:'t'+i,projectId:'p'+i%3,title,assignee:['Alex','Jamie','Sam'][i%3],priority:i<3?'High':'Medium',status:i>4?'Completed':i%2?'In progress':'To do',internalDate:offset([-2,2,4,9,13,-4,-8,-10][i]),officialDate:offset([1,5,7,12,16,-1,-5,-7][i])}));
d.milestones=['Concept validation','Pilot design','Performance evaluation','Experimental campaign','Final review','Prototype assembly'].map((title,i)=>({id:'m'+i,projectId:'p'+i%3,title,startDate:offset(-50+i*9),endDate:offset(-20+i*17),achieved:i<3}));
d.deliverables=Array.from({length:12},(_,i)=>({id:'d'+i,projectId:'p'+Math.floor(i/4),submissionGroup:'Annual review',title:['Annual research report','Research notes','Budget statement','Supporting evidence'][i%4],required:i%4!==3||i<4,completed:i%4<3-Math.floor(i/4),dueDate:offset(5+Math.floor(i/4)*7)}));
d.expenses=[12000000,7000000,4500000,2500000,3600000,1800000].map((amount,i)=>({id:'e'+i,projectId:'p'+i%3,title:['Research personnel','Lab equipment','Materials','Travel','Instrumentation','Consumables'][i],category:['Personnel','Equipment','Materials','Travel','Equipment','Materials'][i],amount,date:offset(-20+i)}));return d}
const nonempty=(x:unknown)=>typeof x==='string'&&x.trim().length>0;
const number=(x:unknown)=>typeof x==='number'&&Number.isFinite(x)&&x>=0;
const one=(x:unknown,values:string[])=>typeof x==='string'&&values.includes(x);
export function validate(k:Kind,x:Entry,d:Data):string|null{
if(!nonempty(x.id)||!nonempty(x.title))return 'A title and identifier are required.';
if(k!=='projects'&&!d.projects.some(p=>p.id===x.projectId))return 'Select an existing project.';
if(k==='projects'){if(!nonempty(x.code)||!nonempty(x.pi)||typeof x.members!=='string'||!one(x.status,['Active','On hold','Completed']))return 'Project code, PI and valid status are required.';if(d.projects.some(p=>p.id!==x.id&&p.code?.toLowerCase()===x.code?.toLowerCase()))return 'Project code already exists.';if(!number(x.budget))return 'Budget must be a non-negative number.'}
if(k==='projects'||k==='milestones'){if(!validDate(x.startDate)||!validDate(x.endDate)||x.startDate>x.endDate)return 'Enter valid dates with start on or before end.'}
if(k==='tasks'){if(!nonempty(x.assignee)||!one(x.priority,['Low','Medium','High'])||!one(x.status,['To do','In progress','Completed']))return 'Assignee, priority and status are required.';if(!validDate(x.internalDate)||!validDate(x.officialDate)||x.internalDate>x.officialDate)return 'Internal review must be on or before official submission.'}
if(k==='milestones'&&typeof x.achieved!=='boolean')return 'Invalid milestone status.';
if(k==='deliverables'&&(!nonempty(x.submissionGroup)||!validDate(x.dueDate)||typeof x.required!=='boolean'||typeof x.completed!=='boolean'))return 'Submission group, valid due date and checklist status are required.';
if(k==='expenses'&&(!number(x.amount)||!validDate(x.date)||!nonempty(x.category)))return 'Enter a valid date, category and non-negative amount.';
return null}
export function validData(v:unknown):v is Data{try{if(!v||typeof v!=='object')return false;const d=v as Data;if(d.settings?.schemaVersion!==1||!one(d.settings.theme,['light','dark'])||!one(d.settings.language,['en','ko']))return false;return kinds.every(k=>Array.isArray(d[k])&&d[k].every(x=>x&&typeof x==='object'&&!validate(k,x,d))&&new Set(d[k].map(x=>x.id)).size===d[k].length)}catch{return false}}
export function remove(d:Data,k:Kind,id:string):Data{const n={...d,[k]:d[k].filter(x=>x.id!==id)};if(k==='projects')for(const j of kinds)if(j!==k)n[j]=n[j].filter(x=>x.projectId!==id);return n}
export function load():{data:Data;notice:string}{try{const raw=localStorage.getItem(key);if(raw===null)return {data:demo(),notice:''};const v=JSON.parse(raw);if(validData(v))return {data:v,notice:''};return {data:empty(),notice:'Stored data was invalid. An empty workspace was opened.'}}catch{return {data:empty(),notice:'Stored data could not be read. An empty workspace was opened.'}}}
export type Event={date:string;title:string;projectId:string;type:'Review'|'Official'|'Milestone'};
export function events(d:Data):Event[]{return [...d.tasks.flatMap(x=>[{date:x.internalDate!,title:x.title,projectId:x.projectId!,type:'Review' as const},{date:x.officialDate!,title:x.title,projectId:x.projectId!,type:'Official' as const}]),...d.milestones.map(x=>({date:x.endDate!,title:x.title,projectId:x.projectId!,type:'Milestone' as const}))]}
