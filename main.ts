import{mkdirSync as a,readdirSync as b,readFileSync as c,writeFileSync as e}from"node:fs";
const{MAKEFUN_INPUT_DIR:I="/input",MAKEFUN_OUTPUT_DIR:O="/output"}=process.env;
const G=/\s*(?:(\d+(?:\.\d+)?)|("[^"]*")|(\$?[A-Z]\$?[1-9]\d?(?::\$?[A-Z]\$?[1-9]\d?)?)|(\w[\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const E=d=>({e:d}),K=v=>v&&typeof v=="object"&&typeof v.e=="string";
const A=s=>[s.charCodeAt(0)-64,+s.slice(1)];
function T(s){const o=[];let m;while(m=G.exec(s))o.push(m[1]?["n",+m[1]]:m[2]?["s",m[2].slice(1,-1)]:m[3]?["r",m[3].replaceAll("$","")]:m[4]?["w",m[4].toUpperCase()]:["o",m[5]]);return o}
function P(s){const t=T(s);let i=0,RR=[];const o=v=>t[i]&&t[i][0]=="o"&&t[i][1]==v,x=v=>{if(!o(v))throw 0;i++};
const B=(n,v)=>()=>{let a=n();while(t[i]&&v.includes(t[i][1])){const p=t[i++][1];a=["b",p,a,n()]}return a};
const r=()=>{const a=t[i++];if(!a)throw 0;if(a[0]=="n"||a[0]=="s")return["l",a[1]];
if(a[0]=="r"){const[q,z]=a[1].split(":");const u=A(q),w=A(z||q),g=["g",u[0],u[1],w[0],w[1]];RR.push(g);return g}
if(a[0]=="w"){if(o("(")){i++;const g=[];if(!o(")")){g.push(C());while(o(",")){i++;g.push(C())}}x(")");return["f",a[1],g]}return a[1]=="TRUE"?["l",!0]:a[1]=="FALSE"?["l",!1]:["x",a[1]]}
if(a[1]=="("){const v=C();x(")");return v}throw 0};
const u=()=>o("-")||o("+")?["u",t[i++][1],u()]:r();
const p=()=>{let a=u();while(o("%")){i++;a=["p",a]}return a};
const C=B(B(B(B(B(p,"^"),"*/"),"+-"),"&"),"<>=<=");
const y=C();if(t[i])throw 0;return[y,RR]}
const cn=c=>c[0]=="'"?c.slice(1):c=="TRUE"?!0:c=="FALSE"?!1:+c==c&&c!=""?+c:c;
function W(s){
const B=E("#DIV/0!"),C=E("#VALUE!"),D=E("#REF!"),H=E("#NAME?"),V=E("#N/A"),X=E("#NUM!"),Y=E("#CIRC!");
const M=new Map(),R=[];let u;
for(const l of s.split("\n")){if(!l)continue;const[f,c]=l.split("\t"),a=f.charCodeAt(0)-64,r=+f.slice(1),q=c[0]=="=";let w=null,n=[];if(q){try{[w,n]=P(c.slice(1))}catch{w=["x",""]}R.push([f,a,r])}M.set(r*32+a,{c:a,r,q,a:w,w:n,v:q?void 0:cn(c)})}
const Fm=[...M.values()].filter(x=>x.q);
for(const f of Fm){const o=[];for(const[,c1,r1,c2,r2]of f.w)for(const g of Fm)if(g.c>=c1&&g.c<=c2&&g.r>=r1&&g.r<=r2)o.push(g);f.d=o}
const Ci=new Set();
for(const f of Fm){const t=new Set([f]),k=[...f.d];while(k.length){const g=k.pop();if(g==f){Ci.add(f);break}if(!t.has(g)){t.add(g);k.push(...g.d)}}}
const g=(c,r)=>{const x=M.get(r*32+c);if(!x||!x.q)return x?x.v:null;if(Ci.has(x))return Y;if(x.v==null){const v=ev(x.a);x.v=v===null?0:v===1/0||v===-1/0||v!==v?X:v}return x.v};
const N=v=>typeof v=="number"?v:K(v)?v:typeof v=="boolean"?(v?1:0):(u=NR.exec(v),u?u[2]=="%"?+u[1]/100:+u[1]:C);
const NR=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const S=v=>typeof v=="string"?v:v===null?"":K(v)?v:typeof v=="boolean"?(v?"TRUE":"FALSE"):""+(+v.toPrecision(15));
const Bo=v=>typeof v=="boolean"?v:K(v)?v:v===null?!1:typeof v=="number"?v!==0:(u=v.toUpperCase())=="TRUE"?!0:u=="FALSE"?!1:C;
const Rk=v=>v===null?-1:typeof v=="number"?0:typeof v=="string"?1:2;
const Or=(a,b)=>{a=a===null?(typeof b=="number"?0:typeof b=="string"?"":!1):a;b=b===null?(typeof a=="number"?0:typeof a=="string"?"":!1):b;const x=Rk(a),y=Rk(b);return x!=y?x<y?-1:1:x==1?(a=a.toLowerCase(),b=b.toLowerCase(),a<b?-1:a>b?1:0):a<b?-1:a>b?1:0};
const It=n=>N(ev(n));
const Q=n=>n[0]=="g"?n:null;
const L=(q,f)=>{const o=[];for(let r=q[2];r<=q[4];r++)for(let c=q[1];c<=(f?q[1]:q[3]);c++)o.push(g(c,r));return o};
const U=(a,f)=>{for(const n of a){const q=Q(n);if(q){for(const v of L(q)){if(K(v))return v;if(typeof v=="number")f(v)}}else{const v=N(ev(n));if(K(v))return v;f(v)}}};
const J=(v,l,t)=>{let f=-1;const w=Rk(v);for(let k=0;k<l.length;k++){const x=l[k];if(K(x)||Rk(x)!=w)continue;const o=Or(x,v);if(t==0){if(o==0)return k}else if(t==1?o<=0:o>=0)f=k;else break}return f};
const FN={
SUM:a=>{let s=0;const e=U(a,v=>s+=v);return e??s},
AVERAGE:a=>{let s=0,n=0;const e=U(a,v=>{s+=v;n++});return e??(n?s/n:B)},
MIN:a=>{let w;const e=U(a,v=>{w=w===void 0?v:v<w?v:w});return e??(w===void 0?0:w)},MAX:a=>{let w;const e=U(a,v=>{w=w===void 0?v:v>w?v:w});return e??(w===void 0?0:w)},
COUNT:a=>{let n=0;for(const x of a){const q=Q(x);if(q){for(const v of L(q))if(typeof v=="number")n++;continue}const v=ev(x);n+=typeof v=="number"||typeof v=="boolean"?1:typeof v=="string"&&!K(N(v))?1:0}return n},
IF:a=>{const c=Bo(ev(a[0]));if(K(c))return c;return c?ev(a[1]):ev(a[2])},
VLOOKUP:a=>{const v=ev(a[0]);if(K(v))return v;if(v===null)return V;const q=a[1];const c=It(a[2]);if(K(c))return c;const p=a.length==4?Bo(ev(a[3])):!0;if(K(p))return p;if(c>q[3]-q[1]+1)return D;const k=J(v,L(q,1),p?1:0);return k<0?V:g(q[1]+c-1,q[2]+k)},
INDEX:a=>{const q=a[0];let r=It(a[1]);if(K(r))return r;let c=1;if(a.length==3){c=It(a[2]);if(K(c))return c}else if(q[2]==q[4]&&q[3]>q[1]){c=r;r=1}if(r<1)return C;if(r>q[4]-q[2]+1||c>q[3]-q[1]+1)return D;return g(q[1]+c-1,q[2]+r-1)},
MATCH:a=>{const v=ev(a[0]);if(K(v))return v;if(v===null)return V;const q=a[1];let t=1;if(a.length==3){t=It(a[2]);if(K(t))return t;t=Math.sign(t)}const k=J(v,L(q),t);return k<0?V:k+1},
CONCAT:a=>{let s="";for(const x of a){const q=Q(x);for(const v of q?L(q):[ev(x)]){const t=S(v);if(K(t))return t;s+=t}}return s},
LEFT:a=>sd(a,!0),RIGHT:a=>sd(a,!1),
LEN:a=>{const t=S(ev(a[0]));return K(t)?t:t.length},
DATE:a=>{const y=It(a[0]),n=It(a[1]),d=It(a[2]);if(y<1900)return X;return Date.UTC(y,n-1,d)/864e5+25569},
YEAR:a=>pt(a,0),MONTH:a=>pt(a,1),DAY:a=>pt(a,2)};
function sd(a,l){const t=S(ev(a[0]));if(K(t))return t;const n=a.length==2?It(a[1]):1;return l?t.slice(0,n):n==0?"":t.slice(-n)}
function pt(a,k){const n=Math.floor(N(ev(a[0])));const d=new Date((n-25569)*864e5);return k==0?d.getUTCFullYear():k==1?d.getUTCMonth()+1:d.getUTCDate()}
function ev(n){switch(n[0]){
case"l":return n[1];
case"g":return g(n[1],n[2]);
case"x":return H;
case"u":{const v=ev(n[2]);if(n[1]=="+")return v;const x=N(v);return K(x)?x:x==0?0:-x}
case"p":{const x=N(ev(n[1]));return K(x)?x:x/100}
case"f":{const f=FN[n[1]];return f?f(n[2]):H}
case"b":{const o=n[1],a=ev(n[2]),b=ev(n[3]);if(o=="&"){const s=S(a);if(K(s))return s;const t=S(b);return K(t)?t:s+t}
if("<=>".includes(o[0])){if(K(a))return a;if(K(b))return b;const r=Or(a,b);return o=="="?r==0:o=="<>"?r!=0:o=="<"?r<0:o==">"?r>0:o=="<="?r<=0:r>=0}
const x=N(a);if(K(x))return x;const y=N(b);if(K(y))return y;
if("+-*/".includes(o)){const z=y==0&&o=="/"?B:o=="+"?x+y:o=="-"?x-y:o=="*"?x*y:x/y;return z===1/0||z===-1/0||z!==z?X:z}
if(x==0&&y==0)return X;if(x==0&&y<0)return B;
const p=Math.pow(x,y);return Number.isFinite(p)?p:X}}}
const fm=v=>K(v)?v.e:typeof v=="boolean"?(v?"TRUE":"FALSE"):typeof v=="string"?JSON.stringify(v):""+v;
return R.map(([f,a,r])=>f+"\t"+fm(g(a,r))+"\n").join("")}
for(const d of b(I)){a(O+"/"+d,{recursive:!0});let s="";try{s=W(c(I+"/"+d+"/workbook.txt","utf8"))}catch{}e(O+"/"+d+"/values.txt",s)}
