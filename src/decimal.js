// Exact rational arithmetic: no binary floating-point money calculations.
function gcd(a,b){a=a<0n?-a:a; b=b<0n?-b:b; while(b){[a,b]=[b,a%b]} return a||1n;}
export class D {
  constructor(n,d=1n){if(!d)throw Error('Division by zero'); if(d<0n){n=-n;d=-d} const g=gcd(n,d);this.n=n/g;this.d=d/g;}
  static of(v){if(v instanceof D)return v; if(typeof v!=='string'||!/^[-+]?\d{1,15}(\.\d{1,10})?$/.test(v.trim()))throw Error('Invalid decimal');const s=v.trim(), neg=s[0]==='-', [a,b='']=s.replace(/^[-+]/,'').split('.');return new D(BigInt(a+b)*(neg?-1n:1n),10n**BigInt(b.length));}
  add(v){v=D.of(v);return new D(this.n*v.d+v.n*this.d,this.d*v.d)} sub(v){v=D.of(v);return this.add(new D(-v.n,v.d))} mul(v){v=D.of(v);return new D(this.n*v.n,this.d*v.d)} div(v){v=D.of(v);return new D(this.n*v.d,this.d*v.n)} cmp(v){v=D.of(v);const x=this.n*v.d-v.n*this.d;return x<0n?-1:x>0n?1:0}
  floorMinor(p=2){const n=this.n*10n**BigInt(p);return n/this.d-(n<0n&&n%this.d!==0n?1n:0n)}
  ceilMinor(p=2){const n=this.n*10n**BigInt(p);return n/this.d+(n>0n&&n%this.d!==0n?1n:0n)}
  format(p=2){const neg=this.n<0n, n=(neg?-this.n:this.n)*10n**BigInt(p);const q=n/this.d+(2n*(n%this.d)>=this.d?1n:0n);return (neg&&q?'-':'')+minorString(q,p)}
}
export function minorString(n,p=2){const neg=n<0n,s=(neg?-n:n).toString().padStart(p+1,'0');return (neg?'-':'')+(p?s.slice(0,-p)+'.'+s.slice(-p):s)}
export const zero=D.of('0'), sum=xs=>xs.reduce((a,b)=>a.add(b),zero);
