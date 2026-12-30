/* v1.338.1: packs dist/artifact.html small for the copy in Claude.
   node tests/pack.js [in] out
   The page's one big script (about 6 MB of text) goes in deflated and
   written in base64, in a <script type="text/plain"> that the browser does
   not run, followed by a little script that unpacks it at once and runs
   it in its place, before the page goes on: the same program, run at the
   same moment, from a page well under half the size. (Should a page ever
   refuse a script made by a script, it is given the same text as a blob:
   script instead, and if that will not run either the page says so.) The unpacking is
   written out here (a plain inflate, RFC 1951), so it needs nothing the
   browser may not have but atob, Uint8Array and TextDecoder. The style
   sheet, the fonts and the page's markup stay as they are, and so do the
   site and the files in dist/ (tests25080/packed.js unpacks it with zlib
   and plays it against dist/artifact.html).
   v1.450.1: the packing is packPage(page) now, which gives the packed
   page (or null if it cannot find the page's script), so the build packs
   the one-file page, dist/index.html, with it too; run on its own, this
   file still packs a page as before (tests29580/packindex.js). */
const fs = require('fs');
const path = require('path');
const zlib = require('zlib');
const ROOT = path.join(__dirname, '..');

/* the unpacking, short but plain: bits() reads n bits, low bit first;
   table() makes a lookup for a Huffman code from its lengths, so one look
   at the next m bits gives a symbol and its length; sym() reads one */
const loader = `(function(){
var z=document.getElementById('ggz'),me=document.currentScript;
try{
var b=atob(z.textContent.replace(/\\s+/g,'')),n=b.length,src=new Uint8Array(n),i;
for(i=0;i<n;i++)src[i]=b.charCodeAt(i);
var N=+z.getAttribute('data-n'),out=new Uint8Array(N),op=0,pos=0,bb=0,bc=0;
function bits(k){while(bc<k){bb|=(src[pos++]|0)<<bc;bc+=8;}var v=bb&((1<<k)-1);bb>>>=k;bc-=k;return v;}
function table(ls,o,c){var max=0,i,L,cnt=new Uint16Array(16),nx=new Uint16Array(16),code=0;
for(i=0;i<c;i++){L=ls[o+i];cnt[L]++;if(L>max)max=L;}cnt[0]=0;
for(L=1;L<16;L++){code=(code+cnt[L-1])<<1;nx[L]=code;}
var size=1<<max,t=new Int32Array(size);
for(i=0;i<c;i++){L=ls[o+i];if(!L)continue;var cd=nx[L]++,r=0,k;for(k=0;k<L;k++){r=(r<<1)|(cd&1);cd>>=1;}for(k=r;k<size;k+=1<<L)t[k]=(L<<16)|i;}
return {t:t,m:max};}
function sym(h){var m=h.m;while(bc<m){if(pos>n+4)throw new Error('too short');bb|=(src[pos++]|0)<<bc;bc+=8;}var e=h.t[bb&((1<<m)-1)],L=e>>>16;if(!L)throw new Error('bad code');bb>>>=L;bc-=L;return e&65535;}
var LB=[3,4,5,6,7,8,9,10,11,13,15,17,19,23,27,31,35,43,51,59,67,83,99,115,131,163,195,227,258],
LE=[0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0],
DB=[1,2,3,4,5,7,9,13,17,25,33,49,65,97,129,193,257,385,513,769,1025,1537,2049,3073,4097,6145,8193,12289,16385,24577],
DE=[0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13],
ORD=[16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15],fl=null,fd,last,ty,lt,dt,ls,s,k,len,d;
do{last=bits(1);ty=bits(2);
if(ty===0){bc-=bc&7;pos-=bc>>3;bb=0;bc=0;len=src[pos]|src[pos+1]<<8;pos+=4;out.set(src.subarray(pos,pos+len),op);op+=len;pos+=len;continue;}
if(ty===1){if(!fl){ls=new Uint8Array(320);for(i=0;i<288;i++)ls[i]=i<144?8:i<256?9:i<280?7:8;for(i=288;i<318;i++)ls[i]=5;fl=table(ls,0,288);fd=table(ls,288,30);}lt=fl;dt=fd;}
else if(ty===2){var hl=bits(5)+257,hd=bits(5)+1,hc=bits(4)+4,cl=new Uint8Array(19);for(i=0;i<hc;i++)cl[ORD[i]]=bits(3);
var ct=table(cl,0,19);ls=new Uint8Array(hl+hd);i=0;
while(i<hl+hd){s=sym(ct);if(s<16)ls[i++]=s;else if(s===16){k=3+bits(2);len=ls[i-1];while(k--)ls[i++]=len;}else if(s===17){i+=3+bits(3);}else{i+=11+bits(7);}}
lt=table(ls,0,hl);dt=table(ls,hl,hd);}
else throw new Error('bad block');
for(;;){s=sym(lt);if(s<256){if(op>=N)throw new Error('too long');out[op++]=s;}else if(s===256)break;else{s-=257;len=LB[s]+bits(LE[s]);d=sym(dt);d=DB[d]+bits(DE[d]);if(d>op||op+len>N)throw new Error('bad copy');for(k=0;k<len;k++,op++)out[op]=out[op-d];}}
}while(!last);
if(op!==N)throw new Error('size '+op);
var txt=new TextDecoder('utf-8').decode(out),host=me&&me.parentNode?me.parentNode:document.body,at=me?me.nextSibling:null,sc=document.createElement('script');
z.parentNode.removeChild(z);src=out=b=null;
window.__ggUnpacked=0;sc.text='window.__ggUnpacked=1;\\n'+txt;host.insertBefore(sc,at);
if(!window.__ggUnpacked){var s2=document.createElement('script');s2.async=false;s2.onerror=function(){fail('the page would not run it');};
s2.src=URL.createObjectURL(new Blob([txt],{type:'text/javascript'}));host.insertBefore(s2,sc.nextSibling);}
}catch(e){fail(e.message);}
function fail(why){var p=document.createElement('p');p.style.cssText='font:18px sans-serif;padding:24px;text-align:center';
p.textContent='Guin\\u2019s Garden could not unpack itself here ('+why+'). Please try opening it again.';(document.body||document.documentElement).appendChild(p);}
})();`;
if (/<\/script/i.test(loader)) throw new Error('the loader may not hold </script');

/* the page with its last script packed: its text deflated and written in
   base64, in a script the browser does not run, then the loader */
function packPage(page) {
  const open = '<script>\n', close = '\n</script>\n';
  const at = page.lastIndexOf(open), end = page.lastIndexOf(close);
  if (at < 0 || end <= at) return null;
  const code = page.slice(at + open.length, end);
  const bytes = Buffer.from(code, 'utf8');
  const packed = zlib.deflateRawSync(bytes, { level: 9, memLevel: 9 }).toString('base64');
  return page.slice(0, at) + '<script type="text/plain" id="ggz" data-n="' + bytes.length + '">\n' + packed + '\n</script>\n<script>\n' + loader + '\n</script>\n' + page.slice(end + close.length);
}
module.exports = { packPage: packPage };

if (require.main === module) {
  const args = process.argv.slice(2);
  const IN = args.length > 1 ? args[0] : path.join(ROOT, 'dist', 'artifact.html');
  const OUT = args.length > 1 ? args[1] : args[0];
  if (!OUT) { console.error('usage: node tests/pack.js [in] out'); process.exit(1); }
  const page = fs.readFileSync(IN, 'utf8');
  const out = packPage(page);
  if (!out) { console.error('could not find the page\'s script'); process.exit(1); }
  fs.writeFileSync(OUT, out);
  console.log('packed ' + Buffer.byteLength(page) + ' to ' + Buffer.byteLength(out) + ' bytes');
}
