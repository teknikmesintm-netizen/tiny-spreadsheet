import fs from'node:fs';
const{MAKEFUN_INPUT_DIR:I,MAKEFUN_OUTPUT_DIR:O}=process.env;
const E=c=>({e:c}),D0=E('#DIV/0!'),V0=E('#VALUE!'),R0=E('#REF!'),N0=E('#NAME?'),A0=E('#N/A'),U0=E('#NUM!'),C0=E('#CIRC!');
const q=v=>v?.e;
const Q=x=>isFinite(x)?x:U0;
const D=-2209161600000;
const z=s=>[s.charCodeAt(0)-64,+s.slice(1)];
const RX=/\s*(?:(\d+\.?\d*)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d*(?::\$?[A-Z]\$?[1-9]\d*)?)(?![\w.(])|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
function t(s){const a=[];let m;RX.lastIndex=0;while(m=RX.exec(s)){if(m[1])a.push(['l',+m[1]]);else if(m[2])a.push(['l',m[2].slice(1,-1).replace(/""/g,'"')]);else if(m[3])a.push(['r',m[3].replace(/\$/g,'')]);else if(m[4])a.push(['w',m[4].toUpperCase()]);else a.push(['o',m[5]])}return a}
const P=o=>o==='^'?5:'*/'.includes(o)?4:'+-'.includes(o)?3:o==='&'?2:o[0]>='<'?1:0;
function p(s){const ts=t(s);let i=0;const is=v=>ts[i]?.[0]==='o'&&ts[i][1]===v;const ex=v=>{if(!is(v))throw 0;i++};
const pr=()=>{const k=ts[i++];if(!k)throw 0;if(k[0]==='l')return k;if(k[0]==='r'){const a=k[1].split(':'),u=z(a[0]),w=z(a[1]||a[0]);return['g',Math.min(u[0],w[0]),Math.min(u[1],w[1]),Math.max(u[0],w[0]),Math.max(u[1],w[1]),a.length]}if(k[0]==='w'){if(is('(')){i++;const a=[];if(!is(')')){a.push(cm());while(is(',')){i++;a.push(cm())}}ex(')');return['f',k[1],a]}if(k[1]==='TRUE'||k[1]==='FALSE')return['l',k[1]==='TRUE'];return['m',k[1]]}if(k[1]==='('){const e=cm();ex(')');return e}throw 0};
const un=()=>{if(is('-')||is('+')){const o=ts[i++][1];return['n',o,un()]}return pr()};
const pc=()=>{let a=un();while(is('%')){i++;a=['p',a]}return a};
const cm=(r=1)=>{let a=pc();while(ts[i]?.[0]==='o'&&P(ts[i][1])>=r){const o=ts[i++][1];a=['b',o,a,cm(P(o)+1)]}return a};
const e=cm();if(ts[i])throw 0;return e}
const NT=/^\s*([+-]?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?)\s*(%?)\s*$/i;
function w(txt){
const M=new Map(),F=[];
for(const l of txt.split('\n')){if(!l)continue;const a=l.indexOf('\t'),f=l.slice(0,a),o=l.slice(a+1),[c,r]=z(f),n={c,r};if(o[0]==='='){n.ast=p(o.slice(1));n.y=1;F.push(f)}else n.v=o[0]==="'"?o.slice(1):o==='TRUE'?true:o==='FALSE'?false:/^-?\d+\.?\d*$/.test(o)?+o:o;M.set(r*32+c,n)}
const S=[...M.values()].filter(n=>n.y),G=new Map;
const k=(n,o)=>{if(n[0]==='g'){for(const f of S)if(f.c>=n[1]&&f.c<=n[3]&&f.r>=n[2]&&f.r<=n[4])o.push(f)}else if(n[0]==='b'){k(n[2],o);k(n[3],o)}else if(n[0]==='n')k(n[2],o);else if(n[0]==='p')k(n[1],o);else if(n[0]==='f')for(const a of n[2])k(a,o)};
for(const f of S){const o=[];k(f.ast,o);G.set(f,o)}
const K=new Set;
for(const f of S){const v=new Set,a=[...G.get(f)];while(a.length){const e=a.pop();if(e===f){K.add(f);break}if(!v.has(e)){v.add(e);a.push(...G.get(e))}}}
const n=v=>{if(v===null)return 0;if(q(v))return v;if(typeof v!='string')return+v;const m=NT.exec(v);if(!m)return V0;return m[2]?+m[1]/100:+m[1]};
const s=v=>typeof v=='string'?v:v===null?'':q(v)?v:typeof v=='boolean'?(v?'TRUE':'FALSE'):''+ +v.toPrecision(15);
const b=v=>{if(q(v))return v;if(v===null)return false;if(typeof v!='string')return!!v;const u=v.toUpperCase();return u==='TRUE'?true:u==='FALSE'?false:V0};
const rk=v=>v===+v?0:typeof v=='string'?1:2;
const B=(v,t)=>v===null?[0,'',false][t]:v;
const o=(a,c)=>{a=B(a,rk(c));c=B(c,rk(a));const x=rk(a),y=rk(c);if(x!==y)return x<y?-1:1;if(x===1){const u=a.toLowerCase(),w=c.toLowerCase();return u<w?-1:u>w?1:0}return a<c?-1:a>c?1:0};
const y=(a,c)=>a!==null&&c!==null&&!q(a)&&!q(c)&&rk(a)===rk(c);
const g=(c,r)=>{const x=M.get(r*32+c);if(!x)return null;if(!x.y)return x.v;if(K.has(x))return C0;if(x.v===undefined){const v=V(x.ast);x.v=v===null?0:v}return x.v};
const l=a=>{const o=[];for(let r=a[2];r<=a[4];r++)for(let c=a[1];c<=a[3];c++)o.push(g(c,r));return o};
const m=a=>{const o=[];for(const e of a){if(e[0]==='g'){for(const v of l(e)){if(q(v))return v;if(typeof v=='number')o.push(v)}}else{const v=n(V(e));if(q(v))return v;o.push(v)}}return o};
const L=(v,a,t)=>{let f=-1;for(let k=0;k<a.length;k++){const x=a[k];if(!y(x,v))continue;const r=o(x,v);if(t===0){if(r===0)return k}else if(t===1?r<=0:r>=0)f=k;else break}return f};
const H=v=>q(v)?v:Math.trunc(v);
const u=(a,n,e)=>a.length>=n&&a.length<=e;
function d(a,e){if(!u(a,1,2))return V0;const t=s(V(a[0]));if(q(t))return t;const j=a.length===2?H(n(V(a[1]))):1;if(q(j))return j;if(j<0)return V0;return e?t.slice(0,j):j?t.slice(-j):''}
function e(a,k){if(!u(a,1,1))return V0;let x=n(V(a[0]));if(q(x))return x;x=Math.floor(x);if(x<61||x>2958465)return U0;const dt=new Date(D+x*864e5);return[dt.getUTCFullYear(),dt.getUTCMonth()+1,dt.getUTCDate()][k]}
const U={
SUM:a=>{const x=m(a);return q(x)?x:Q(x.reduce((s,e)=>s+e,0))},
AVERAGE:a=>{const x=m(a);return q(x)?x:!x.length?D0:Q(x.reduce((s,e)=>s+e,0)/x.length)},
MIN:a=>{const x=m(a);return q(x)?x:!x.length?0:Math.min(...x)},
MAX:a=>{const x=m(a);return q(x)?x:!x.length?0:Math.max(...x)},
COUNT:a=>{let r=0;for(const e of a){if(e[0]==='g'){for(const v of l(e))if(typeof v=='number')r++;continue}const v=V(e);if(v!==null&&!q(n(v)))r++}return r},
IF:a=>{if(!u(a,2,3))return V0;const c=b(V(a[0]));if(q(c))return c;if(c)return V(a[1]);return a.length===3?V(a[2]):false},
VLOOKUP:a=>{if(!u(a,3,4))return V0;const v=V(a[0]);if(q(v))return v;if(v===null)return A0;if(a[1][0]!=='g')return V0;const t=a[1],c=H(n(V(a[2])));if(q(c))return c;const p=a.length===4?b(V(a[3])):true;if(q(p))return p;if(c<1)return V0;if(c>t[3]-t[1]+1)return R0;const k=L(v,l(['g',t[1],t[2],t[1],t[4]]),p?1:0);if(k<0)return A0;return g(t[1]+c-1,t[2]+k)},
INDEX:a=>{if(!u(a,2,3))return V0;if(a[0][0]!=='g')return V0;const t=a[0];let r=H(n(V(a[1])));if(q(r))return r;let c=1;if(a.length===3){c=H(n(V(a[2])));if(q(c))return c}else if(t[2]===t[4]&&t[3]>t[1]){c=r;r=1}if(r<1||c<1)return V0;if(r>t[4]-t[2]+1||c>t[3]-t[1]+1)return R0;return g(t[1]+c-1,t[2]+r-1)},
MATCH:a=>{if(!u(a,2,3))return V0;const v=V(a[0]);if(q(v))return v;if(v===null)return A0;if(a[1][0]!=='g')return V0;const t=a[1];let e=1;if(a.length===3){e=H(n(V(a[2])));if(q(e))return e;e=Math.sign(e)}if(t[2]!==t[4]&&t[1]!==t[3])return A0;const k=L(v,l(t),e);return k<0?A0:k+1},
CONCAT:a=>{let r='';for(const e of a){for(const v of e[0]==='g'?l(e):[V(e)]){const o=s(v);if(q(o))return o;r+=o}}return r},
LEFT:a=>d(a,1),
RIGHT:a=>d(a,0),
LEN:a=>{if(!u(a,1,1))return V0;const t=s(V(a[0]));return q(t)?t:t.length},
DATE:a=>{if(!u(a,3,3))return V0;const p=[];for(const e of a){const x=H(n(V(e)));if(q(x))return x;p.push(x)}if(p[0]<1900||p[0]>9999)return U0;const r=(Date.UTC(p[0],p[1]-1,p[2])-D)/864e5;return r>=61&&r<=2958465?r:U0},
YEAR:a=>e(a,0),
MONTH:a=>e(a,1),
DAY:a=>e(a,2)};
function x(op,a,b){
if(op==='&'){const u=s(a);if(q(u))return u;const w=s(b);return q(w)?w:u+w}
if('<=>'.includes(op[0])){if(q(a))return a;if(q(b))return b;const r=o(a,b);return{'=':r===0,'<>':r!==0,'<':r<0,'>':r>0,'<=':r<=0,'>=':r>=0}[op]}
const j=n(a);if(q(j))return j;const k=n(b);if(q(k))return k;
if(op==='+')return Q(j+k);if(op==='-')return Q(j-k);if(op==='*')return Q(j*k);if(op==='/')return k===0?D0:Q(j/k);
if(j===0&&k===0)return U0;if(j===0&&k<0)return D0;const p=j**k;return p!==p?U0:Q(p)}
function V(e){
switch(e[0]){
case 'l':return e[1];
case 'g':return e[5]===1?g(e[1],e[2]):V0;
case 'm':return N0;
case 'n':{if(e[1]==='+')return V(e[2]);const j=n(V(e[2]));return q(j)?j:j===0?0:-j}
case 'p':{const j=n(V(e[1]));return q(j)?j:j/100}
case 'f':{const u=U[e[1]];return!u?N0:u(e[2])}
case 'b':return x(e[1],V(e[2]),V(e[3]));
}
throw 0}
const f=v=>v?.e||(typeof v=='boolean'?(v?'TRUE':'FALSE'):typeof v=='string'?JSON.stringify(v):v===null?'0':String(v));
return F.map(r=>r+'\t'+f(g(...z(r)))+'\n').join('')}
process.umask(0o22);
for(const i of fs.readdirSync(I)){fs.mkdirSync(O+'/'+i,{recursive:true});fs.writeFileSync(O+'/'+i+'/values.txt',w(fs.readFileSync(I+'/'+i+'/workbook.txt','utf8')))}
