const fs=require('fs');const [term,m]=process.argv.slice(2);
const L=require(`${__dirname}/${term}/l${m}.js`);const out=[];
L.forEach(l=>['R','O','M'].forEach(lv=>out.push({real:l.id+':'+lv,stem:l.items[lv].stem,options:l.items[lv].options.slice().sort()})));
for(let i=out.length-1;i>0;i--){const j=(i*7919+13)%(i+1);[out[i],out[j]]=[out[j],out[i]];}
const map={};out.forEach((o,i)=>{o.key='X'+String(i+1).padStart(3,'0');map[o.key]=o.real;delete o.real;});
fs.writeFileSync(`${__dirname}/${term}/blind-${m}.json`,JSON.stringify(out,null,1));
fs.writeFileSync(`${__dirname}/${term}/.blindmap-${m}.json`,JSON.stringify(map));console.log(term,m,out.length);
