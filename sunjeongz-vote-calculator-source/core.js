
    // Integer arithmetic keeps every refund exact, including very large inputs.
    (function(global){
      'use strict';
      const MAX_VOTES=999999999999999999n;
      function parseVotes(raw){
        const clean=String(raw).trim().replace(/[,，\s]/g,'');
        if(!/^\d+$/.test(clean))throw new Error('请输入非负整数票数，例如 190。');
        const value=BigInt(clean);
        if(value>MAX_VOTES)throw new Error('票数最多支持 18 位整数。');
        return value;
      }
      function calculatePlan(initial){
        if(typeof initial!=='bigint'||initial<0n||initial>MAX_VOTES)throw new RangeError('票数超出支持范围');
        let balance=initial,total=0n,rebates=0n;
        const steps=[];
        const add=(vote)=>{
          const refund=vote>=100n?vote/10n:0n;
          const before=balance;
          balance=before-vote+refund;
          total+=vote;rebates+=refund;
          steps.push({number:steps.length+1,before,vote,refund,after:balance});
        };
        if(initial===0n)return{initial,total,rebates,steps,leftover:balance,count:0};
        if(initial<100n){add(initial);}
        else if(initial<190n){add(initial);add(balance);}
        else{
          let remaining=(initial-10n)/9n;
          const c=initial-9n*remaining;
          let stages=1,capacity=c*10n;
          while(initial>capacity){stages++;capacity*=10n;}
          for(let m=stages;m>=1;m--){
            const affordable=balance/10n;
            const reserved=remaining-10n*BigInt(m-1);
            const refund=affordable<reserved?affordable:reserved;
            add(10n*refund);remaining-=refund;
          }
          add(balance);
        }
        return{initial,total,rebates,steps,leftover:balance,count:steps.length};
      }
      function calculateAllIn(initial){
        if(typeof initial!=='bigint'||initial<0n||initial>MAX_VOTES)throw new RangeError('票数超出支持范围');
        let balance=initial,total=0n,count=0;
        while(balance>0n){total+=balance;count++;balance=balance>=100n?balance/10n:0n;}
        return{total,count};
      }
      global.DuckVotes=Object.freeze({parseVotes,calculatePlan,calculateAllIn,MAX_VOTES});
    })(globalThis);
  
