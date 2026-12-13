setTimeout(()=>{const t=document.querySelector('table.stack');if(!t){document.body.insertAdjacentHTML('afterbegin','<pre id=dbg>no table</pre>');return}
let out=[];let e=t;while(e&&e!==document.body){const cs=getComputedStyle(e);out.push(e.tagName+'.'+e.className+' display='+cs.display+' w='+cs.width+' pos='+cs.position+' contain='+cs.contain+' ctype='+cs.containerType);e=e.parentElement}
for(const s of ['thead','tbody','tfoot','tr','th','td']){const x=t.querySelector(s);if(x){const cs=getComputedStyle(x);out.push(s+' display='+cs.display+' w='+cs.width)}}
out.push('inner='+innerWidth+' mq600='+matchMedia('(max-width: 600px)').matches);
document.body.insertAdjacentHTML('afterbegin','<pre id=dbg style="position:fixed;z-index:9999;background:#ff0;top:0;left:0;font-size:11px">'+out.join('\n')+'</pre>')},1500)
