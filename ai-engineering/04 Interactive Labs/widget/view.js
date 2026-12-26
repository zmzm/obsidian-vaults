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
else if(mode==="sampling"){a=slider("Temperature",.1,3,.1,1);b=slider("Top-k",1,6,1,6);var c=slider("Top-p",.05,1,.05,1)}
else if(mode==="logprob"){a=slider("Количество токенов",1,10000,1,100)}
else if(mode==="loss"){var ps=[.9,.8,.2,.7].map((p,i)=>slider(["I","love","writing","code"][i],.01,1,.01,p))}
else if(mode==="perplexity"){a=slider("Mean loss",0,5,.05,1)}
else if(mode==="gradient"){a=slider("Вес w",0,6,.1,1)}
function render(){for(const {s,caption,label} of sliders)caption.textContent=label+": "+s.value;plot.replaceChildren();
if(mode==="vectors"){const x=+a.value,y=+b.value,n=Math.hypot(x,y),dot=2*x+y;const g=svg("svg",{viewBox:"0 0 320 280",role:"img","aria-label":"Векторы A и B"},plot);svg("path",{d:"M10 140H310M160 10V270",stroke:"currentColor",opacity:.25},g);for(const [vx,vy,color,name] of [[2,1,"#34a88a","A"],[x,y,"#8b7cf6","B"]]){const ex=160+24*vx,ey=140-24*vy;svg("line",{x1:160,y1:140,x2:ex,y2:ey,stroke:color,"stroke-width":4,"stroke-linecap":"round"},g);svg("circle",{cx:ex,cy:ey,r:4,fill:color},g);svg("text",{x:ex+6,y:ey-7,fill:color,"font-size":13},g).textContent=name}result.textContent="A = [2, 1]   B = ["+x+", "+y+"]\nDot = "+f(dot)+"\nNorm B = "+f(n)+"\nCosine = "+(n?f(dot/(Math.sqrt(5)*n)):"не определён")+"\nNormalized B = "+(n?"["+f(x/n)+", "+f(y/n)+"]":"не определён");}
else if(mode==="retrieval"){const ds=[[.94,1],[.87,1],[.76,0],[.71,1],[.61,0],[.55,1],[.49,0],[.43,1],[.31,0],[.19,0]],selected=ds.filter(d=>d[0]>=+b.value).slice(0,+a.value),tp=selected.reduce((s,d)=>s+d[1],0);ds.forEach((d,i)=>bar((i+1)+" · "+d[0]+" · "+(d[1]?"релевантный":"лишний")+(selected.includes(d)?" · выбран":""),d[0],d[1]?"#34a88a":"#d99b42",!selected.includes(d)));result.textContent="Возвращено: "+selected.length+"\nPrecision: "+(selected.length?(100*tp/selected.length).toFixed(1)+"%":"не определена")+"\nRecall: "+(100*tp/5).toFixed(1)+"%";}
else if(mode==="softmax"){const z=[4,2,1,-1],e=z.map(v=>Math.exp((v-4)/+a.value)),sum=e.reduce((s,v)=>s+v,0);e.forEach((v,i)=>bar(["Warsaw","Krakow","Berlin","London"][i]+" · "+(100*v/sum).toFixed(2)+"%",v/sum,"#8b7cf6"));result.textContent="Сумма вероятностей: 100%";}
else if(mode==="sampling"){const z=[4,3,2,1,0,-1],e=z.map(v=>Math.exp((v-4)/+a.value)),sum=e.slice(0,+b.value).reduce((s,v)=>s+v,0);let n=0,m=0;while(n<+b.value&&m<+c.value-1e-12){m+=e[n]/sum;n++}const kept=e.slice(0,n).reduce((s,v)=>s+v,0);e.forEach((v,i)=>bar(["Warsaw","Krakow","Berlin","London","Paris","Rome"][i]+" · "+(i<n?100*v/kept:0).toFixed(2)+"%",i<n?v/kept:0,"#8b7cf6",i>=n));result.textContent="Кандидатов: "+n+" из 6";}
else if(mode==="logprob"){const n=+a.value,p=Math.pow(.8,n);result.textContent="P = "+(p===0?"0 (underflow)":p.toExponential(6))+"\nLog P = "+f(n*Math.log(.8));}
else if(mode==="loss"){const ls=ps.map(s=>-Math.log(+s.value));ls.forEach((v,i)=>bar(["I","love","writing","code"][i]+" · Loss "+f(v),v/(-Math.log(.01)),"#8b7cf6"));result.textContent="Sum NLL = "+f(ls.reduce((s,v)=>s+v,0))+"\nMean loss = "+f(ls.reduce((s,v)=>s+v,0)/ls.length);}
else if(mode==="perplexity"){result.textContent="Loss = "+f(+a.value)+"\nPerplexity = "+f(Math.exp(+a.value));}
else if(mode==="gradient"){const w=+a.value,l=(2*w-6)**2,g=svg("svg",{viewBox:"0 0 340 240",role:"img","aria-label":"График ошибки в зависимости от веса"},plot);for(const y of [0,10,20,30,40]){svg("line",{x1:35,x2:315,y1:205-y*4.5,y2:205-y*4.5,stroke:"currentColor",opacity:.15},g);svg("text",{x:28,y:209-y*4.5,"text-anchor":"end","font-size":10,fill:"currentColor"},g).textContent=y}for(let i=0;i<=6;i++)svg("text",{x:35+i*46.6667,y:222,"text-anchor":"middle","font-size":10,fill:"currentColor"},g).textContent=i;svg("path",{d:"M35 15V205H320",stroke:"currentColor",fill:"none",opacity:.5},g);svg("text",{x:35,y:12,"font-size":11,fill:"currentColor"},g).textContent="Loss";svg("text",{x:328,y:222,"font-size":11,fill:"currentColor"},g).textContent="w";svg("path",{d:Array.from({length:121},(_,i)=>{const x=i/20;return (i?"L":"M")+(35+x*46.6667)+","+(205-(2*x-6)**2*4.5)}).join(" "),stroke:"#6489c7","stroke-width":2.5,fill:"none"},g);svg("circle",{cx:175,cy:205,r:4,fill:"#34a88a"},g);svg("circle",{cx:35+w*46.6667,cy:205-l*4.5,r:6,fill:"#d99b42"},g);result.textContent="Prediction = "+f(2*w)+"\nExpected = 6\nLoss = "+f(l);}
else result.textContent="Unknown lab";}
render();
