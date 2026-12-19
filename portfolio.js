const rules = [
  [6, [], 'Each email and attachment has its own record, even when two files have identical contents.'],
  [5, [4], 'A03 repeats the contents of A01. The second copy still has a link to a different email.'],
  [2, [1,2,4,5], 'Only E01 and E02 are parent emails. The parent of A04 is missing from this example.']
];
const buttons = document.querySelectorAll('.demo button');
buttons.forEach((button,index) => button.onclick = () => {
  const [count, omitted, reason] = rules[index];
  buttons.forEach((b,i) => b.setAttribute('aria-pressed',i===index));
  document.querySelectorAll('.files b').forEach((el,i) => el.classList.toggle('dim',omitted.includes(i)));
  document.querySelector('.result strong').textContent = count;
  document.querySelector('.result span').textContent = reason;
});
const byId = id => document.getElementById(id);
function navigate() {
  const key=decodeURIComponent(location.hash.slice(1));
  const entry=byId(key==='work'?'projects':key);
  const aliases={blog:'archives',about:'home'};
  const current=entry?.closest('#archives')?'archives':
    key==='tracker'?key:aliases[key]||'home';
  for(const id of ['home','archives','tracker']) byId(id).hidden = current!==id;
  document.querySelectorAll('nav a').forEach(a=>{
    if(a.hash==='#'+(entry?.id==='projects'?'projects':current)) a.setAttribute('aria-current','page');
    else a.removeAttribute('aria-current');
  });
  if(entry?.tagName==='DETAILS') entry.open=true;
  if(entry?.tagName==='DETAILS'||key==='explore') entry.scrollIntoView();
  else window.scrollTo(0,0);
}
navigate();
window.addEventListener('hashchange',navigate);
document.querySelectorAll('a[href="#projects"]').forEach(link=>{
  link.addEventListener('click',()=>{
    if(location.hash==='#projects') navigate();
  });
});

const facets=['type','region','event'];
const dateFmt=new Intl.DateTimeFormat('en-US',{year:'numeric',month:'short',day:'numeric',timeZone:'UTC'});
let records=[],visible=[];
function node(tag,text,cls=''){
  const el=document.createElement(tag);
  el.textContent=text;
  el.className=cls;
  return el;
}
function render(){
  const terms=byId('search').value.trim().toLowerCase().split(/\s+/);
  visible=records.filter(row=>{
    const words=Object.values(row).join(' ').toLowerCase();
    return terms.every(t=>words.includes(t)) && facets.every(k=>!byId(k).value||row[k]===byId(k).value);
  });
  byId('total').textContent=visible.length+' of '+records.length+' events';
  byId('download').disabled=!visible.length;
  const list=byId('results');
  list.replaceChildren();
  if(!visible.length) list.append(node('p','No matches. Try another search or clear the filters.'));
  visible.forEach(r=>{
    const row=node('div','','record'),text=node('div','');
    const date=node('time',dateFmt.format(new Date(r.date)));
    date.dateTime=r.date;
    const link=node('a',r.source,'more');
    link.href=r.url;
    text.append(node('div',[r.type,r.region,r.event].join(' · '),'tag'),node('h3',r.title),node('p',r.summary),link);
    row.append(date,text);list.append(row);
  });
}
byId('download').onclick=()=>{
  const cols=['date','type','region','event','title','summary','source','url'];
  const rows=visible.map(row=>cols.map(k=>'"'+row[k].replaceAll('"','""')+'"').join(','));
  const link=document.createElement('a');
  link.href=URL.createObjectURL(new Blob(['\uFEFF'+[cols.join(','),...rows].join('\r\n')],{type:'text/csv;charset=utf-8'}));
  link.download='ai-events.csv';link.click();
  setTimeout(()=>URL.revokeObjectURL(link.href),5000);
};
async function init(){
  const res=await fetch('events.json');
  if(!res.ok) throw Error('Tracker unavailable');
  records=(await res.json()).sort((a,b)=>b.date.localeCompare(a.date));
  for(const k of facets){
    const values=[...new Set(records.map(row=>row[k]))].sort();
    values.forEach(v=>byId(k).add(new Option(v,v)));
    byId(k).onchange=render;
  }
  byId('search').oninput=render;
  byId('reset').onclick=()=>{
    [...facets,'search'].forEach(k=>byId(k).value='');
    render();
  };
  render();
}
init().catch(()=>byId('total').textContent='Unable to load records. Refresh to retry.');
