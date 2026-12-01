import fs from'node:fs';
const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env;
const P={e:'#DIV/0!'},V={e:'#VALUE!'},S={e:'#REF!'},D={e:'#NUM!'},D4={e:'#N/A'};
const j=v=>v&&typeof v=='object',EP2=Date.UTC(1899,11,30),tr=Math.trunc;
const isN=v=>typeof v=='number',isS=v=>typeof v=='string',isB=v=>typeof v=='boolean';
const NT=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const TK=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const A=s=>{s=s.replaceAll('$','');return[s.charCodeAt(0)-64,+s.slice(1)]};
let G;
function X(src){
src=src.trimEnd();G=[];TK.lastIndex=0;const ts=[];let m;
while(TK.lastIndex<src.length){
if((m=TK.exec(src))===null)throw new SyntaxError;
if(m[1]!==undefined||m[2]!==undefined)ts.push(['l',m[1]!==undefined?+m[1]:m[2].slice(1,-1).replaceAll('""','"')]);
else if(m[3]!==undefined){const p=m[3].split(':'),u=A(p[0]),y=p[1]?A(p[1]):u,v=p[1]?['g',Math.min(u[0],y[0]),Math.min(u[1],y[1]),Math.max(u[0],y[0]),Math.max(u[1],y[1])]:['r',u[0],u[1]];ts.push(v);G.push(v)}
else ts.push(m[4]!==undefined?['w',m[4].toUpperCase()]:['o',m[5]]);
}
let i=0;
const isO=v=>ts[i]?.[0]==='o'&&ts[i][1]===v;
const ex=v=>{if(!isO(v))throw new SyntaxError;i++};
const bin=(nx,ops)=>()=>{let x=nx();while(ops.includes(ts[i]?.[1])){const o=ts[i++][1];x=['b',o,x,nx()]}return x};
const prim=()=>{
const t=ts[i++];
if(t===undefined)throw new SyntaxError;
if(t[0]!=='w'&&t[0]!=='o')return t;
if(t[0]==='w'){
if(isO('(')){i++;const z=[];if(!isO(')')){do{z.push(cmp())}while(isO(',')&&i++)}ex(')');return['f',t[1],z]}
if(t[1]==='TRUE'||t[1]==='FALSE')return['l',t[1]==='TRUE'];
return['n',t[1]];
}
if(t[1]==='('){const e=cmp();ex(')');return e}
throw new SyntaxError;
};
const un=()=>isO('-')||isO('+')?['u',ts[i++][1],un()]:prim();
const pct=()=>{let x=un();while(isO('%')){i++;x=['p',x]}return x};
const pow=bin(pct,'^'),prd=bin(pow,'*/'),sum=bin(prd,'+-'),cat=bin(sum,'&'),cmp=bin(cat,'<>=<><=');
const t=cmp();if(i<ts.length)throw new SyntaxError;return t;
}
function w(text){
const cells=new Map();
for(const line of text.split('\n')){
if(!line)continue;
const q=line.split('\t'),u=A(q[0]),x={c:u[0],r:u[1],f:q[0]},s=q[1];
if(s[0]==='='){x.a=X(s.slice(1));x.d=G}
else x.v=s[0]==="'"?s.slice(1):s==='TRUE'?true:s==='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;
cells.set(u[1]*32+u[0],x)}
const Z=[...cells.values()].filter(x=>x.a);
const U=n=>n[0]==='g'?[n[1],n[2],n[3],n[4]]:n[0]==='r'?[n[1],n[2],n[1],n[2]]:null;
for(const f of Z)f.e=f.d.flatMap(n=>{const q=U(n);return Z.filter(g=>g.c>=q[0]&&g.c<=q[2]&&g.r>=q[1]&&g.r<=q[3])});
const Q=new Set();
for(const f of Z){const s=new Set();const go=g=>g.e.some(h=>h===f||!s.has(h)&&(s.add(h),go(h)));if(go(f))Q.add(f)}
const h=(c,r)=>{
const x=cells.get(r*32+c);
if(x===undefined)return null;if(!x.a)return x.v;if(Q.has(x))return{e:'#CIRC!'};
if(x.v===undefined)try{x.v=e(x.a)??0}catch(e){x.v=e}
return x.v;
};
const N=v=>{
if(isN(v))return v;if(v===null)return 0;if(j(v))throw v;if(isB(v))return v?1:0;
const m=NT.exec(v);if(m===null)throw V;return+m[1]/(m[2]?100:1);
};
const T=v=>{
if(isS(v))return v;if(v===null)return'';if(j(v))throw v;if(isB(v))return v?'TRUE':'FALSE';
return''+ +v.toPrecision(15);
};
const B=v=>{
if(isB(v))return v;if(j(v))throw v;if(v===null)return false;if(isN(v))return v!==0;
const u=v.toUpperCase();if(u==='TRUE')return true;if(u==='FALSE')return false;throw V;
};
const R=v=>isN(v)?0:isS(v)?1:2;
const C=(a,b)=>{
const x=R(a),y=R(b);
if(x!==y)return x<y?-1:1;if(x===1){a=a.toLowerCase();b=b.toLowerCase()}
return a<b?-1:a>b?1:0;
};
const z=(v,w)=>v===null?(isN(w)?0:isS(w)?'':false):v;
const L=q=>{const o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(h(c,r));return o};
const M=a=>{
const o=[];
for(const n of a){const q=U(n);if(q!==null){for(const v of L(q)){if(j(v))throw v;if(isN(v))o.push(v)}}else o.push(N(e(n)))}
return o;
};
const K=(v,l,t)=>{
let f=-1;const y=R(v);
for(let k=0;k<l.length;k++){const x=l[k];if(x===null||j(x)||R(x)!==y)continue;const o=C(x,v);if(t===0){if(o===0)return k}else if(o*t<=0)f=k;else break}
return f;
};
const H=(a,l)=>{
cc(a,1,2);const t=T(e(a[0]));const n=a.length===2?tr(N(e(a[1]))):1;
if(n<0)throw V;return l?t.slice(0,n):n===0?'':t.slice(-n);
};
const Y=(a,k)=>{
cc(a,1,1);let n=tr(N(e(a[0])));if(n<61||n>2958465)throw D;
const t=new Date(EP2+n*864e5);return[t.getUTCFullYear(),t.getUTCMonth()+1,t.getUTCDate()][k];
};
const n=x=>isFinite(x)?x:D;
const cc=(a,l,u)=>{if(a.length<l||a.length>u)throw V};
const FN={
SUM:a=>n(M(a).reduce((s,v)=>s+v,0)),
AVERAGE:a=>{const x=M(a);return x.length?n(x.reduce((s,v)=>s+v,0)/x.length):P},
MIN:a=>{const x=M(a);return x.length?Math.min(...x):0},
MAX:a=>{const x=M(a);return x.length?Math.max(...x):0},
COUNT:a=>{let n=0;for(const x of a){const q=U(x);if(q!==null){for(const v of L(q))if(isN(v))n++}else{let v;try{v=e(x);if(v!==null&&isN(N(v)))n++}catch{}}}return n},
IF:a=>{cc(a,2,3);const c=B(e(a[0]));return c?e(a[1]):a.length===3?e(a[2]):false},
VLOOKUP:a=>{
cc(a,3,4);const v=e(a[0]);if(j(v))throw v;if(v===null)throw D4;
const q=U(a[1]);if(q===null)throw V;const col=tr(N(e(a[2])));const ap=a.length===4?B(e(a[3])):true;
if(col<1)throw V;if(col>q[2]-q[0]+1)throw S;
const k=K(v,L([q[0],q[1],q[0],q[3]]),ap?1:0);if(k<0)throw D4;return h(q[0]+col-1,q[1]+k);
},
INDEX:a=>{
cc(a,2,3);const q=U(a[0]);if(q===null)throw V;let r=tr(N(e(a[1])));let c=1;
if(a.length===3)c=tr(N(e(a[2])));else if(q[1]===q[3]&&q[2]>q[0]){c=r;r=1}
if(r<1||c<1)throw V;if(r>q[3]-q[1]+1||c>q[2]-q[0]+1)throw S;return h(q[0]+c-1,q[1]+r-1);
},
MATCH:a=>{
cc(a,2,3);const v=e(a[0]);if(j(v))throw v;if(v===null)throw D4;
const q=U(a[1]);if(q===null)throw V;let t=a.length===3?Math.sign(tr(N(e(a[2])))):1;
if(q[1]!==q[3]&&q[0]!==q[2])throw D4;const k=K(v,L(q),t);return k<0?D4:k+1;
},
CONCAT:a=>{let s='';for(const n of a){const q=U(n);for(const v of q!==null?L(q):[e(n)])s+=T(v)}return s},
LEFT:a=>H(a,true),
RIGHT:a=>H(a,false),
LEN:a=>{cc(a,1,1);return T(e(a[0])).length},
DATE:a=>{
cc(a,3,3);const[y,m,d]=a.map(n=>tr(N(e(n))));if(y<1900||y>9999)throw D;
const mo=y*12+(m-1),yy=tr(mo/12);const s=Math.round((Date.UTC(yy,mo-yy*12,1)-EP2)/864e5)+d-1;
if(s<61||s>2958465||s!==s)throw D;return s;
},
YEAR:a=>Y(a,0),
MONTH:a=>Y(a,1),
DAY:a=>Y(a,2),
};
function k(op,a,b){
if(op==='&')return T(a)+T(b);
if('=<>'.includes(op[0])){
if(j(a))throw a;if(j(b))throw b;
const o=C(z(a,b),z(b,a));
return op==='='?o===0:op==='<>'?o!==0:op==='<'?o<0:op==='>'?o>0:op==='<='?o<=0:o>=0;
}
const x=N(a);const y=N(b);
if(op==='+')return n(x+y);if(op==='-')return n(x-y);if(op==='*')return n(x*y);if(op==='/')return y===0?P:n(x/y);
if(x===0&&y<=0)throw y===0?D:P;
const p=Math.pow(x,y);return p!==p?D:n(p);
}
function e(n){
const y=n[0];
if(y==='l')return n[1];if(y==='r')return h(n[1],n[2]);if(y==='g')throw V;if(y==='n')throw{e:'#NAME?'};
if(y==='u'){const v=e(n[2]);return n[1]==='+'?v:-N(v)||0}
if(y==='p')return N(e(n[1]))/100;
if(y==='f'){const f=FN[n[1]];if(f===undefined)throw{e:'#NAME?'};return f(n[2])}
return k(n[1],e(n[2]),e(n[3]));
}
const F=v=>j(v)?v.e:isB(v)?(v?'TRUE':'FALSE'):isS(v)?JSON.stringify(v):''+v;
return Z.map(x=>x.f+'\t'+F(h(x.c,x.r))+'\n').join('');
}
for(const id of fs.readdirSync(I).sort()){fs.mkdirSync(O+'/'+id,{recursive:true});fs.writeFileSync(O+'/'+id+'/values.txt',w(fs.readFileSync(I+'/'+id+'/workbook.txt','utf8')))}
