// Local interactive lessons. No network or external dependencies.
const mode = input.mode;
const host = dv.container.createDiv({cls:"ai-lab-widget"});
const el=(tag,parent,text)=>{const n=parent.createEl(tag);if(text!==undefined)n.textContent=text;return n};
const controls=el("div",host), plot=el("div",host), result=el("pre",host);
const sliders=[];
function slider(label,min,max,step,value){const row=el("label",controls), caption=el("span",row), s=el("input",row);s.type="range";s.min=min;s.max=max;s.step=step;s.value=value;s.setAttribute("aria-label",label);sliders.push({s,caption,label});s.addEventListener("input",render);return s}
const f=n=>n.toFixed(3);
function svg(tag,attrs,parent){const n=document.createElementNS("http://www.w3.org/2000/svg",tag);for(const [k,v] of Object.entries(attrs))n.setAttribute(k,String(v));parent.appendChild(n);return n}
function bar(label,p,color,muted=false){const row=el("div",plot);row.style.opacity=muted?".45":"1";el("div",row,label);const track=el("div",row);track.className="ai-lab-track";const fill=el("div",track);fill.style.width=(100*p)+"%";fill.style.background=color}
let a,b;
if(mode==="vectors"){a=slider("B.x",-5,5,.1,3);b=slider("B.y",-5,5,.1,2)}
else if(mode==="retrieval"){a=slider("Top-K",1,10,1,5);b=slider("Threshold",0,1,.01,.5)}
else if(mode==="softmax"){a=slider("Temperature",.1,3,.1,1)}
function render(){for(const {s,caption,label} of sliders)caption.textContent=label+": "+s.value;plot.replaceChildren();
if(mode==="vectors"){const x=+a.value,y=+b.value,n=Math.hypot(x,y),dot=2*x+y;const g=svg("svg",{viewBox:"0 0 320 280",role:"img","aria-label":"Векторы A и B"},plot);svg("path",{d:"M10 140H310M160 10V270",stroke:"currentColor",opacity:.25},g);for(const [vx,vy,color,name] of [[2,1,"#34a88a","A"],[x,y,"#8b7cf6","B"]]){const ex=160+24*vx,ey=140-24*vy;svg("line",{x1:160,y1:140,x2:ex,y2:ey,stroke:color,"stroke-width":4,"stroke-linecap":"round"},g);svg("circle",{cx:ex,cy:ey,r:4,fill:color},g);svg("text",{x:ex+6,y:ey-7,fill:color,"font-size":13},g).textContent=name}result.textContent="A = [2, 1]   B = ["+x+", "+y+"]\nDot = "+f(dot)+"\nNorm B = "+f(n)+"\nCosine = "+(n?f(dot/(Math.sqrt(5)*n)):"не определён")+"\nNormalized B = "+(n?"["+f(x/n)+", "+f(y/n)+"]":"не определён");}
else if(mode==="retrieval"){const ds=[[.94,1],[.87,1],[.76,0],[.71,1],[.61,0],[.55,1],[.49,0],[.43,1],[.31,0],[.19,0]],selected=ds.filter(d=>d[0]>=+b.value).slice(0,+a.value),tp=selected.reduce((s,d)=>s+d[1],0);ds.forEach((d,i)=>bar((i+1)+" · "+d[0]+" · "+(d[1]?"релевантный":"лишний")+(selected.includes(d)?" · выбран":""),d[0],d[1]?"#34a88a":"#d99b42",!selected.includes(d)));result.textContent="Возвращено: "+selected.length+"\nPrecision: "+(selected.length?(100*tp/selected.length).toFixed(1)+"%":"не определена")+"\nRecall: "+(100*tp/5).toFixed(1)+"%";}
else if(mode==="softmax"){const z=[4,2,1,-1],e=z.map(v=>Math.exp((v-4)/+a.value)),sum=e.reduce((s,v)=>s+v,0);e.forEach((v,i)=>bar(["Warsaw","Krakow","Berlin","London"][i]+" · "+(100*v/sum).toFixed(2)+"%",v/sum,"#8b7cf6"));result.textContent="Сумма вероятностей: 100%";}
else result.textContent="Unknown lab";}
render();
