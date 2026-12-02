import fs from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output';
const M=Math;
const V={e:'#VALUE!'},D={e:'#DIV/0!'},R={e:'#REF!'},G={e:'#NAME?'},A={e:'#N/A'},U={e:'#NUM!'},C={e:'#CIRC!'};
const isE=v=>v&&v.e,fin=x=>{if(!isFinite(x))throw U;return x};
const NRE=/^\s*([+-]?(\d+\.?\d*|\.\d+)([eE][+-]?\d+)?)\s*(%?)\s*$/;
const tn=v=>{if(isE(v))throw v;if(typeof v=='number'||typeof v=='boolean')return+v;if(v===null)return 0;let m=NRE.exec(v);if(!m)throw V;return m[4]?+m[1]/100:+m[1]};
const tt=v=>{if(isE(v))throw v;if(typeof v=='string')return v;if(v===null)return'';if(typeof v=='boolean')return v?'TRUE':'FALSE';return v===0?'0':String(+(v.toPrecision(15)))};
const tb=v=>{if(isE(v))throw v;if(typeof v=='boolean')return v;if(v===null)return false;if(typeof v=='number')return v!==0;let u=v.toUpperCase();if(u=='TRUE')return true;if(u=='FALSE')return false;throw V};
const rk=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const ord=(a,b)=>{if(a===b)return 0;if(a===null)a=[0,'',false][rk(b)];else if(b===null)b=[0,'',false][rk(a)];let x=rk(a)-rk(b);if(x)return x<0?-1:1;if(rk(a)==1){a=a.toLowerCase();b=b.toLowerCase()}return a<b?-1:a>b?1:0};
const TR=/\s*(\d+(?:\.\d+)?|"(?:[^"]|"")*"|\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?(?![A-Za-z0-9_.(])|[A-Za-z_][A-Za-z0-9_.]*|<>|<=|>=|[-+*/^&=<>%(),])/y;
const cc=s=>[s.charCodeAt(0)-64,+s.slice(1)];
let T=[],j=0,L=[];
const parse=s=>{s=s.trim();T=[];j=0;L=[];let a=0,m;while(a<s.length){TR.lastIndex=a;m=TR.exec(s);if(!m)throw 0;a=TR.lastIndex;T.push(m[1])}let t=cp();if(j<T.length)throw 0;return t};
const isO=v=>T[j]==v;
const ex=v=>{if(!isO(v))throw 0;j++};
const pr=()=>{let t=T[j++];if(t===undefined)throw 0;let c=t[0];if(c=='"')return['n',t.slice(1,-1).replaceAll('""','"')];if(c>='0'&&c<='9')return['n',+t];if(c=='('){let e=cp();ex(')');return e}if(/^\$?[A-Z]\$?[^A-Z]/.test(t)){let p=t.split(':'),a=cc(p[0].replaceAll('$',''));if(!p[1]){let n=['r',a[0],a[1]];L.push(n);return n}let b=cc(p[1].replaceAll('$','')),n=['g',M.min(a[0],b[0]),M.min(a[1],b[1]),M.max(a[0],b[0]),M.max(a[1],b[1])];L.push(n);return n}if(isO('(')){j++;let A=[];if(!isO(')')){A.push(cp());while(isO(',')){j++;A.push(cp())}}ex(')');return['f',t.toUpperCase(),A]}let w=t.toUpperCase();if(w=='TRUE')return['n',true];if(w=='FALSE')return['n',false];return['w',t]};
const un=()=>isO('-')?(j++,['b','*',['n',-1],un()]):isO('+')?(j++,un()):pr();
const pc=()=>{let a=un();while(isO('%')){j++;a=['b','/',a,['n',100]]}return a};
const OP=['=<><=>=','&','+-','*/','^'];
const ep=l=>{let a=l==4?pc():ep(l+1);while(OP[l].includes(T[j])){let o=T[j++];a=['b',o,a,l==4?pc():ep(l+1)]}return a};
const cp=()=>ep(0);
const run=text=>{
  let at={};
  for(let line of text.split('\n')){
    if(!line)continue;
    let t=line.indexOf('\t'),c=line.charCodeAt(0)-64,r=+line.slice(1,t),s=line.slice(t+1),f=s[0]=='=';
    let x=[line.slice(0,t),c,r,f,null,null,undefined];
    if(f){x[4]=parse(s.slice(1));x[5]=L}else x[6]=s[0]=="'"?s.slice(1):s=='TRUE'?true:s=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;
    at[r*32+c]=x;
  }
  let F=Object.values(at).filter(x=>x[3]),N=F.length,deps=[];
  F.forEach((x,k)=>x[7]=k);
  for(let x of F){
    let o=[];
    for(let n of x[5]){
      if(n[0]=='r'){let g=at[n[2]*32+n[1]];if(g&&g[3])o.push(g[7])}
      else for(let g of F)if(g[1]>=n[1]&&g[1]<=n[3]&&g[2]>=n[2]&&g[2]<=n[4])o.push(g[7]);
    }
    deps.push(o);
  }
  let circ=new Array(N).fill(0);
  for(let k=0;k<N;k++){let s=deps[k],v=new Set([k]);while(s.length){let w=s.pop();if(w==k){circ[k]=1;break}if(!v.has(w)){v.add(w);s.push(...deps[w])}}}
  const cv=(c,r)=>{let x=at[r*32+c];if(!x)return null;if(!x[3])return x[6];if(circ[x[7]])throw C;if(x[6]===undefined){try{x[6]=ev(x[4])??0}catch(e){x[6]=e}}if(isE(x[6]))throw x[6];return x[6]};
  const rc=n=>n[0]=='g'?n:n[0]=='r'?['g',n[1],n[2],n[1],n[2]]:null;
  const cs=q=>{let o=[];for(let r=q[2];r<=q[4];r++)for(let c=q[1];c<=q[3];c++){try{o.push(cv(c,r))}catch(e){o.push(e)}}return o};
  const nums=a=>{let o=[];for(let g of a){let q=rc(g);if(q){for(let v of cs(q)){if(isE(v))throw v;if(typeof v=='number')o.push(v)}}else o.push(tn(ev(g)))}return o};
  const lk=(v,list,t)=>{let f=-1;for(let k=0;k<list.length;k++){let x=list[k];if(x===null||isE(x)||rk(x)!=rk(v))continue;let o=ord(x,v);if(t==0){if(o==0)return k}else if(t>0?o<=0:o>=0)f=k;else break}return f};
  const wv=a=>M.trunc(tn(ev(a)));
  const ac=(a,l,h)=>a.length<l||a.length>h;
  const side=(a,l)=>{if(ac(a,1,2))throw V;let t=tt(ev(a[0]));let n=wv(a[1]??['n',1]);if(n<0)throw V;return l?t.slice(0,n):n==0?'':t.slice(-n)};
  const part=(a,k)=>{if(ac(a,1,1))throw V;let n=M.floor(tn(ev(a[0])));if(n<61||n>2958465)throw U;let d=new Date((n-25569)*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k]};
  const FN={
    SUM(a){return fin(nums(a).reduce((s,v)=>s+v,0))},
    AVERAGE(a){let x=nums(a);if(!x.length)throw D;return fin(x.reduce((s,v)=>s+v,0)/x.length)},
    MIN(a){let x=nums(a);return x.length?M.min(...x):0},
    MAX(a){let x=nums(a);return x.length?M.max(...x):0},
    COUNT(a){let n=0;for(let g of a){let q=rc(g);if(q){for(let v of cs(q))if(typeof v=='number')n++;continue}try{let v=ev(g);if(typeof v=='number'||typeof v=='boolean')n++;else if(typeof v=='string'){tn(v);n++}}catch(e){}}return n},
    IF(a){if(ac(a,2,3))throw V;let c=tb(ev(a[0]));return c?ev(a[1]):a.length==3?ev(a[2]):false},
    VLOOKUP(a){if(ac(a,3,4))throw V;let v=ev(a[0]);if(v===null)throw A;let q=rc(a[1]);if(!q)throw V;let col=wv(a[2]);let ap=tb(ev(a[3]??['n',true]));if(col<1)throw V;if(col>q[3]-q[1]+1)throw R;let k=lk(v,cs(['g',q[1],q[2],q[1],q[4]]),ap?1:0);if(k<0)throw A;return cv(q[1]+col-1,q[2]+k)},
    INDEX(a){if(ac(a,2,3))throw V;let q=rc(a[0]);if(!q)throw V;let row=wv(a[1]);let col=wv(a[2]??['n',1]);if(a.length==2&&q[2]==q[4]&&q[3]>q[1]){col=row;row=1}if(row<1||col<1)throw V;if(row>q[4]-q[2]+1||col>q[3]-q[1]+1)throw R;return cv(q[1]+col-1,q[2]+row-1)},
    MATCH(a){if(ac(a,2,3))throw V;let v=ev(a[0]);if(v===null)throw A;let q=rc(a[1]);if(!q)throw V;let t=wv(a[2]??['n',1]);t=M.sign(t);if(q[2]!=q[4]&&q[1]!=q[3])throw A;let k=lk(v,cs(q),t);if(k<0)throw A;return k+1},
    CONCAT(a){let s='';for(let g of a){let q=rc(g);for(let v of q?cs(q):[ev(g)])s+=tt(v)}return s},
    LEFT(a){return side(a,1)},
    RIGHT(a){return side(a,0)},
    LEN(a){if(ac(a,1,1))throw V;return tt(ev(a[0])).length},
    DATE(a){if(ac(a,3,3))throw V;let[y,m,d]=a.map(wv);if(y<1900||y>9999)throw U;let s=Date.UTC(y,m-1,d)/864e5+25569;if(s<61||s>2958465)throw U;return s},
    YEAR(a){return part(a,0)},
    MONTH(a){return part(a,1)},
    DAY(a){return part(a,2)}
  };
  const EV={n:x=>x[1],r:x=>cv(x[1],x[2]),g:()=>{throw V},w:()=>{throw G},f:x=>{let f=FN[x[1]];if(!f)throw G;return f(x[2])},b:x=>bin(x[1],ev(x[2]),ev(x[3]))};
  const ev=n=>EV[n[0]](n);
  const bin=(op,a,b)=>{
    if(op=='&')return tt(a)+tt(b);
    if('=<><=>='.includes(op)){let o=ord(a,b);return op=='='?o==0:op=='<>'?o!=0:op=='<'?o<0:op=='>'?o>0:op=='<='?o<=0:o>=0}
    let x=tn(a),y=tn(b);
    if(op=='/'){if(!y)throw D;return fin(x/y)}
    if(op!='^')return fin({'+':x+y,'-':x-y,'*':x*y}[op]);
    if(!x&&!y)throw U;
    if(!x&&y<0)throw D;
    let p=M.pow(x,y);
    if(isNaN(p))throw U;
    return fin(p);
  };
  const fmt=v=>isE(v)?v.e:typeof v=='boolean'?v?'TRUE':'FALSE':typeof v=='string'?JSON.stringify(v):String(v===0?0:v);
  const val=x=>{try{return cv(x[1],x[2])}catch(e){return e}};
  return F.map(x=>x[0]+'\t'+fmt(val(x))+'\n').join('');
};
for(let id of fs.readdirSync(I)){
  let d=O+'/'+id;
  fs.mkdirSync(d,{recursive:true});
  fs.writeFileSync(d+'/values.txt',run(fs.readFileSync(I+'/'+id+'/workbook.txt','utf8')));
}
