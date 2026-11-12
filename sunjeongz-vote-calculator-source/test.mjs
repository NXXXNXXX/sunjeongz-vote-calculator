import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import vm from 'node:vm';
const html=await readFile(new URL('./dist/index.html',import.meta.url),'utf8');
const scripts=[...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m=>m[1]);
for(const script of scripts)new vm.Script(script);
const scope={};vm.createContext(scope);vm.runInContext(scripts[0],scope);
const {calculatePlan,calculateAllIn,parseVotes,MAX_VOTES}=scope.DuckVotes;
const limit=6000,best=new Int32Array(limit+1),count=new Int32Array(limit+1);
for(let n=0;n<=limit;n++){
  if(n>=1){
    let max=-1,min=Infinity;
    for(let x=1;x<=n;x++){
      const next=n-x+(x>=100?Math.floor(x/10):0),t=x+best[next],k=1+count[next];
      if(t>max||(t===max&&k<min)){max=t;min=k;}
    }
    best[n]=max;count[n]=min;
  }
  const plan=calculatePlan(BigInt(n));
  assert.equal(plan.total,BigInt(best[n]),`maximum for ${n}`);
  assert.equal(plan.count,count[n],`fewest actions for ${n}`);
}
function verify(n){
  const plan=calculatePlan(n);let balance=n,total=0n,rebates=0n;
  for(const step of plan.steps){
    assert(step.vote>=1n&&step.vote<=balance,`feasible vote at ${n}`);
    assert.equal(step.before,balance);
    const refund=step.vote>=100n?step.vote/10n:0n;
    assert.equal(step.refund,refund);balance-=step.vote-refund;
    assert.equal(step.after,balance);total+=step.vote;rebates+=refund;
  }
  assert.equal(total,plan.total);assert.equal(rebates,plan.rebates);assert.equal(balance,plan.leftover);
  assert.equal(balance,0n);
  const expected=n<100n?n:n<190n?n+n/10n:n+(n-10n)/9n;
  assert.equal(total,expected,`total at ${n}`);
  if(n>=190n){
    const c=n-9n*rebates;let capacity=c*10n,stages=1;
    while(n>capacity){capacity*=10n;stages++;}
    assert.equal(plan.count,stages+1);
    assert(n>c*10n**BigInt(stages-1));
  }
}
let seed=123456789n;
for(let i=0;i<12000;i++){seed=(seed*6364136223846793005n+1442695040888963407n)&((1n<<64n)-1n);verify(seed%(MAX_VOTES+1n));}
for(let power=100n;power<=100000000000000000n;power*=10n){for(const c of [10n,11n,18n])for(const d of [-10n,-1n,0n,1n,9n,10n]){const n=power*c+d;if(n>=0n&&n<=MAX_VOTES)verify(n);}}
for(const n of [0n,9n,10n,99n,100n,109n,189n,190n,199n,1008n,1009n,1010n,1800n,1801n,10000n,MAX_VOTES])verify(n);
assert.equal(parseVotes(' 1,009 '),1009n);assert.equal(parseVotes('1，000'),1000n);assert.equal(parseVotes('000'),0n);
for(const invalid of ['', '-1', '1.5', '1e3', '<script>', '1000000000000000000'])assert.throws(()=>parseVotes(invalid));
for(const [n,total,count] of [[0n,0n,0],[9n,9n,1],[100n,110n,2],[190n,209n,2],[999n,1098n,2],[1000n,1110n,3],[1009n,1119n,3],[10998n,12216n,4]]){
  const baseline=calculateAllIn(n);assert.equal(baseline.total,total);assert.equal(baseline.count,count);assert(calculatePlan(n).total>=baseline.total);
}
console.log('PASS: all legal vote amounts enumerated for starting balances 0–6000; 12,000 large integer plans and decimal boundary cases verified; all page scripts compile; input validation verified.');
