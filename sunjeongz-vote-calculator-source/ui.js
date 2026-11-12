(function(){
  'use strict';
  const PUBLIC_URL='https://dailyduck-vote-helper-q7m2.humorousjoy4.chatgpt.site/';
  const messages={
    zh:{
      gateTitle:'输入密码进入',password:'密码',enter:'进入',showPassword:'显示',hidePassword:'隐藏',showPasswordLabel:'显示密码',hidePasswordLabel:'隐藏密码',wrongPassword:'密码错误',authError:'暂时无法验证，请使用新版浏览器重新打开。',
      share:'分享 ↗',pageTitle:'DailyDuck 投票计算器',pageSubtitle:'最多票数 · 最少次数',inputTitle:'输入票数',votesLabel:'当前可用票数',votes:'票',example:'示例',calculate:'计算',inputHelp:'含返票继续投票。',resultHeading:'计算结果',totalLabel:'最多累计投票数',countLabel:'最少投票次数',times:'次',rebatesLabel:'累计获得返票',
      minRule:'每次至少 1 票',rebateRule:'单笔满 100 返 10%',roundRule:'返票向下取整',schedule:'投票方案',scheduleTip:'每笔返票到账后，再投下一笔。',copy:'复制方案',order:'顺序',voteColumn:'本次投出',rebateColumn:'本次返票',balanceColumn:'投后余额',final:'收尾',summary:'初始 {initial} 票 · 累计投出 {total} 票',leftover:'最终剩余 {leftover} 票',emptyTitle:'暂无可投票数',emptyDetail:'有 1 票就可以投出。',emptySubtitle:'当前没有可用票数。',
      allinLabel:'每次 all in 可投',extra:'本方案多投 {gain} 票',same:'与每次 all in 相同',comparisonText:'每次 all in 可投 {allin} 票；本方案累计投出 {total} 票，{difference}。',moreText:'多投 {gain} 票',sameText:'两者相同',
      rulesTitle:'投票规则与计算说明',ruleOne:'每次至少投 1 票。单笔满 100 票，返还该笔票数的 10%，向下取整。',ruleTwo:'返票到账后可以继续投，并继续享受相同返还；没有单次投票上限。',ruleThree:'先让累计投票数最多，再从这些方案里选出次数最少的投法。',ruleBands:'0 票时无法投出；1～99 票一次投完；100～189 票投完后，再把返票投完。',ruleFormula:'有 N 票且 N ≥ 190 时，最多累计返票 R = ⌊(N − 10) ÷ 9⌋，最多投出 N + R 票。令 C = N − 9R，使 N ≤ C × 10ᵏ 的最小整数 k 加 1，即为最少次数。',ruleExample:'例如 999 票：每次 all in 为 999 → 99，共 1098 票；最优投法为 990 → 100 → 18，共 1108 票，多出 10 票。',ruleNotice:'本工具按以上规则计算，活动规则如有变化，请以实际规则为准。',
      footer:'成灿 × 元彬 · DailyDuck 投票小站',download:'保存离线版',print:'打印方案',lock:'锁定页面',invalidNumber:'请输入非负整数票数，例如 190。',tooLarge:'票数最多支持 18 位整数。',copied:'投票方案已复制。',copyFailed:'暂时无法复制，请使用打印功能保存方案。',linkCopied:'分享链接已复制。',linkFailed:'暂时无法复制链接，请使用离线版分享。',downloadReady:'已准备离线版，请在浏览器中保存。',invalidQuery:'链接中的票数无效，已显示 190 票示例。',
      planTitle:'sunjeongz · 成灿 × 元彬投票方案',planOverview:'现有 {initial} 票 → 最多累计投出 {total} 票，最少 {count} 次',planRebates:'累计返票：{rebates} 票',planStep:'第 {number} 次：投 {vote} 票，返 {refund} 票，余 {after} 票',planRules:'规则：单笔至少 1 票；满 100 返 10%，向下取整；返票可继续享受相同返还。',shareTitle:'sunjeongz · 投票计算器',shareText:'计算最多累计投票数和每一笔怎么投。',announcement:'初始 {initial} 票，最多累计投出 {total} 票，最少 {count} 次。{comparison}'
    },
    en:{
      gateTitle:'Enter password to continue',password:'Password',enter:'Enter',showPassword:'Show',hidePassword:'Hide',showPasswordLabel:'Show password',hidePasswordLabel:'Hide password',wrongPassword:'Incorrect password',authError:'Verification unavailable. Please reopen in an up-to-date browser.',
      share:'Share ↗',pageTitle:'DailyDuck Vote Calculator',pageSubtitle:'Maximum votes · Fewest actions',inputTitle:'Enter your votes',votesLabel:'Votes available',votes:'votes',example:'Try',calculate:'Calculate',inputHelp:'Includes voting again with rebates.',resultHeading:'Your result',totalLabel:'Maximum total votes cast',countLabel:'Fewest voting actions',times:'actions',rebatesLabel:'Total rebates earned',
      minRule:'Minimum 1 vote per action',rebateRule:'100+ votes earn 10% back',roundRule:'Rebates rounded down',schedule:'Voting plan',scheduleTip:'Wait for each rebate to arrive before the next action.',copy:'Copy plan',order:'Step',voteColumn:'Cast',rebateColumn:'Rebate',balanceColumn:'Remaining',final:'Final',summary:'Starting votes: {initial} · Total cast: {total}',leftover:'Votes left: {leftover}',emptyTitle:'No votes available',emptyDetail:'You can vote with as little as 1 vote.',emptySubtitle:'Your current balance is zero.',
      allinLabel:'All-in total',extra:'{gain} more votes with this plan',extraOne:'1 more vote with this plan',same:'Same total as all in',comparisonText:'All-in total: {allin}. This plan: {total} — {difference}.',moreText:'{gain} more votes',moreTextOne:'1 more vote',sameText:'the same total',
      rulesTitle:'Rules and calculation',ruleOne:'Each action must cast at least 1 vote. Casting 100 or more earns a 10% rebate, rounded down.',ruleTwo:'Rebates can be voted again and earn the same rebate. There is no upper limit per action.',ruleThree:'Maximize total votes first, then minimize the number of actions needed to reach that total.',ruleBands:'0 votes: no action. 1–99: cast once. 100–189: cast the balance, then cast the rebate.',ruleFormula:'For N ≥ 190, the maximum total rebate is R = ⌊(N − 10) ÷ 9⌋, so the maximum total cast is N + R. Let C = N − 9R. The minimum action count is k + 1, where k is the smallest integer satisfying N ≤ C × 10ᵏ.',ruleExample:'With 999 votes, all in each time gives 999 → 99 = 1098 votes. The optimal plan gives 990 → 100 → 18 = 1108 votes, which is 10 more.',ruleNotice:'Calculated using these rules. Check the actual event rules if they change.',
      footer:'SUNGCHAN & WONBIN · DailyDuck',download:'Save offline copy',print:'Print plan',lock:'Lock page',invalidNumber:'Enter a non-negative whole number, such as 190.',tooLarge:'Up to 18 digits are supported.',copied:'Voting plan copied.',copyFailed:'Unable to copy. You can print the plan instead.',linkCopied:'Share link copied.',linkFailed:'Unable to copy the link. You can share the offline copy instead.',downloadReady:'Offline copy prepared. Save it in your browser.',invalidQuery:'The vote count in this link is invalid. Showing the 190-vote example.',
      planTitle:'sunjeongz · Voting plan',planOverview:'Starting votes: {initial} → Total cast: {total} · Actions: {count}',planRebates:'Total rebate votes: {rebates}',planStep:'Step {number}: cast {vote}, rebate {refund}, remaining {after}',planRules:'Rules: minimum 1 vote; 100+ earns a 10% rebate, rounded down; rebates can earn the same rebate again.',shareTitle:'sunjeongz · Vote Calculator',shareText:'Calculate the maximum total votes and a step-by-step voting plan.',announcement:'Starting votes: {initial}. Maximum total: {total}. Voting actions: {count}. {comparison}'
    }
  };
  const el=id=>document.getElementById(id);
  const fmt=n=>n.toString().replace(/\B(?=(\d{3})+(?!\d))/g,',');
  const query=new URLSearchParams(location.search);
  let language=query.get('lang')==='en'||document.documentElement.lang==='en'?'en':'zh';
  let current=null,timer=null;
  const t=key=>messages[language][key]??key;
  const tf=(key,values={})=>t(key).replace(/\{(\w+)\}/g,(_,key)=>String(values[key]??''));
  const input=el('votes');
  globalThis.SunjeongzI18n=Object.freeze({t,tf,language:()=>language});
  function notify(message){el('toast').textContent=message;clearTimeout(timer);timer=setTimeout(()=>{el('toast').textContent='';},3500);}
  function validate(){
    try{
      const n=DuckVotes.parseVotes(input.value);el('input-error').hidden=true;el('input-error').textContent='';el('input-wrap').classList.remove('invalid');input.removeAttribute('aria-invalid');return n;
    }catch{
      const clean=String(input.value).trim().replace(/[,，\s]/g,'');
      el('input-error').textContent=t(/^\d+$/.test(clean)?'tooLarge':'invalidNumber');el('input-error').hidden=false;el('input-wrap').classList.add('invalid');input.setAttribute('aria-invalid','true');return null;
    }
  }
  function comparison(plan){const baseline=DuckVotes.calculateAllIn(plan.initial);return{baseline,gain:plan.total-baseline.total};}
  function comparisonText(plan){const c=comparison(plan);return tf('comparisonText',{allin:fmt(c.baseline.total),total:fmt(plan.total),difference:c.gain===0n?t('sameText'):tf(language==='en'&&c.gain===1n?'moreTextOne':'moreText',{gain:fmt(c.gain)})});}
  function render(plan,announce=false){
    current=plan;
    el('total').textContent=fmt(plan.total);el('total').classList.toggle('long',plan.total.toString().length>9);
    el('count').textContent=plan.count;el('rebates').textContent=fmt(plan.rebates);el('steps').replaceChildren();
    for(const step of plan.steps){
      const tr=document.createElement('tr'),order=document.createElement('td');order.textContent=String(step.number).padStart(2,'0');
      if(step.number===plan.count){const tag=document.createElement('span');tag.className='final-tag';tag.textContent=t('final');order.append(tag);}tr.append(order);
      for(const [value,className,prefix] of [[step.vote,'vote-number',''],[step.refund,step.refund>0n?'rebate':'',step.refund>0n?'+':''],[step.after,'','']]){const td=document.createElement('td');td.className=className;td.textContent=prefix+fmt(value);tr.append(td);}el('steps').append(tr);
    }
    el('table-wrap').hidden=plan.count===0;el('empty').hidden=plan.count!==0;
    el('schedule-title').textContent=t(plan.count===0?'emptyTitle':'schedule');el('schedule-subtitle').textContent=t(plan.count===0?'emptySubtitle':'scheduleTip');
    el('plan-summary').textContent=tf('summary',{initial:fmt(plan.initial),total:fmt(plan.total)});el('leftover').textContent=tf('leftover',{leftover:fmt(plan.leftover)});
    const c=comparison(plan);el('allin-total').textContent=fmt(c.baseline.total);el('comparison-result').textContent=c.gain===0n?t('same'):tf(language==='en'&&c.gain===1n?'extraOne':'extra',{gain:fmt(c.gain)});
    if(announce)el('result-announcement').textContent=tf('announcement',{initial:fmt(plan.initial),total:fmt(plan.total),count:plan.count,comparison:comparisonText(plan)});
  }
  function calculate(announce=true){const n=validate();if(n===null)return null;input.value=n.toString();const plan=DuckVotes.calculatePlan(n);render(plan,announce);return plan;}
  function applyLanguage(next){
    language=next==='en'?'en':'zh';document.documentElement.lang=language==='en'?'en':'zh-CN';document.title=language==='en'?'sunjeongz · DailyDuck Vote Calculator':'sunjeongz · 成灿 × 元彬投票小站';
    for(const node of document.querySelectorAll('[data-i18n]'))node.textContent=t(node.dataset.i18n);
    for(const node of document.querySelectorAll('[data-i18n-placeholder]'))node.setAttribute('placeholder',t(node.dataset.i18nPlaceholder));
    for(const button of document.querySelectorAll('[data-lang]')){const selected=button.dataset.lang===language;button.classList.toggle('active',selected);button.setAttribute('aria-pressed',String(selected));}
    if(current)render(current,true);if(input.getAttribute('aria-invalid'))validate();el('toast').textContent='';window.dispatchEvent(new Event('sunjeongz:languagechange'));
  }
  function shareUrl(plan){const url=new URL(PUBLIC_URL);url.searchParams.set('n',plan.initial.toString());if(language==='en')url.searchParams.set('lang','en');return url.toString();}
  function planText(plan){
    const lines=[t('planTitle'),tf('planOverview',{initial:fmt(plan.initial),total:fmt(plan.total),count:plan.count}),tf('planRebates',{rebates:fmt(plan.rebates)}),''];
    if(plan.count===0)lines.push(t('emptySubtitle'));
    for(const s of plan.steps)lines.push(tf('planStep',{number:s.number,vote:fmt(s.vote),refund:fmt(s.refund),after:fmt(s.after)}));
    lines.push('',comparisonText(plan),'',t('scheduleTip'),t('planRules'),shareUrl(plan));return lines.join('\n');
  }
  async function copyText(text){
    try{if(!navigator.clipboard)throw new Error();await navigator.clipboard.writeText(text);return true;}catch{
      const area=document.createElement('textarea');area.value=text;area.setAttribute('readonly','');area.style.position='fixed';area.style.left='-9999px';document.body.append(area);area.select();area.setSelectionRange(0,area.value.length);let ok=false;try{ok=document.execCommand('copy');}catch{}area.remove();return ok;
    }
  }
  el('vote-form').addEventListener('submit',event=>{event.preventDefault();calculate();});
  for(const button of document.querySelectorAll('[data-votes]'))button.addEventListener('click',()=>{input.value=button.dataset.votes;calculate();});
  for(const button of document.querySelectorAll('[data-lang]'))button.addEventListener('click',()=>applyLanguage(button.dataset.lang));
  input.addEventListener('input',()=>{const n=validate();if(n!==null)render(DuckVotes.calculatePlan(n),true);});
  el('copy-plan').addEventListener('click',async()=>{const plan=calculate();if(!plan){input.focus();return;}notify(t(await copyText(planText(plan))?'copied':'copyFailed'));});
  el('share-tool').addEventListener('click',async()=>{const plan=calculate();if(!plan){input.focus();return;}const data={title:t('shareTitle'),text:t('shareText'),url:shareUrl(plan)};if(navigator.share){try{await navigator.share(data);return;}catch(error){if(error.name==='AbortError')return;}}notify(t(await copyText(data.url)?'linkCopied':'linkFailed'));});
  el('download').addEventListener('click',()=>{
    const plan=calculate();if(!plan){input.focus();return;}
    const clone=document.documentElement.cloneNode(true);clone.querySelector('#votes').setAttribute('value',plan.initial.toString());clone.querySelector('#toast').textContent='';clone.querySelector('#vote-app').hidden=true;clone.querySelector('#entry-gate').hidden=false;clone.querySelector('#entry-password').removeAttribute('value');clone.querySelector('#entry-error').hidden=true;
    const blob=new Blob(['<!doctype html>\n'+clone.outerHTML],{type:'text/html;charset=utf-8'}),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='sunjeongz-投票小站.html';a.click();setTimeout(()=>URL.revokeObjectURL(url),1500);notify(t('downloadReady'));
  });
  el('print').addEventListener('click',()=>{if(calculate())window.print();else input.focus();});
  const n=query.get('n');if(n!==null)input.value=n;
  applyLanguage(language);
  if(!calculate(false)&&n!==null){input.value='190';calculate(false);notify(t('invalidQuery'));}
})();
