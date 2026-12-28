export function validateBB(d){
 if(!d || !Array.isArray(d.elements)) throw new Error('不是可识别的 Blockbench 模型');
 return d.elements.filter(e=>Array.isArray(e.from)&&Array.isArray(e.to));
}
export function safePath(path){
 if(typeof path!=='string'||path.includes('\\')||path.startsWith('/')||path.split('/').some(x=>x==='..'||x==='.')) throw new Error('无效路径');
 return path.split('/').map(encodeURIComponent).join('/');
}
export function textureName(t){return String(t.name||t.path||t.relative_path||'').replaceAll('\\','/').split('/').pop();}
export function keyValue(keys,time,def){
 if(!keys.length)return def;
 let a=keys[0],b=keys.at(-1);
 if(time<=a.time)b=a;else if(time>=b.time)a=b;else for(let i=1;i<keys.length;i++)if(keys[i].time>=time){a=keys[i-1];b=keys[i];break;}
 const vals=k=>['x','y','z'].map((axis,i)=>{const v=Number(k.data_points?.[0]?.[axis]??def[i]);return Number.isFinite(v)?v:def[i]});
 const x=vals(a),y=vals(b),t=a===b||a.interpolation==='step'?0:(time-a.time)/(b.time-a.time);
 return x.map((v,i)=>v+(y[i]-v)*t);
}
