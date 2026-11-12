import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {webcrypto} from 'node:crypto';
import vm from 'node:vm';
const html=await readFile(new URL('./dist/index.html',import.meta.url),'utf8');
const scripts=[...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m=>m[1]);
assert.equal(scripts.length,3);
for(const script of scripts)new vm.Script(script);
function fixture(){
  const nodes=new Map(),events={};
  const node=id=>{
    if(!nodes.has(id))nodes.set(id,{hidden:false,value:'',type:'password',textContent:'',disabled:false,attrs:{},handlers:{},addEventListener(name,callback){this.handlers[name]=callback;},setAttribute(name,value){this.attrs[name]=value;},removeAttribute(name){delete this.attrs[name];},focus(){},select(){}});
    return nodes.get(id);
  };
  const context={crypto:webcrypto,TextEncoder,Uint8Array,document:{getElementById:node},window:{scrollTo(){},addEventListener(name,callback){events[name]=callback;}}};
  vm.createContext(context);vm.runInContext(scripts[2],context);
  return{node,events,submit:()=>node('entry-form').handlers.submit({preventDefault(){}})};
}
const {node,events,submit}=fixture();
assert(node('vote-app').hidden);assert(!node('entry-gate').hidden);
for(const wrong of ['', 'wrong', 'Sunjeongz', 'sunjeong']){
  node('entry-password').value=wrong;await submit();
  assert(node('vote-app').hidden);assert(!node('entry-gate').hidden);assert(!node('entry-error').hidden);
  assert(!node('enter').disabled);
}
for(const accepted of ['sunjeongz','34993499','sungbin99']){
  node('entry-password').value=accepted;await submit();
  assert(!node('vote-app').hidden,`${accepted} should unlock the page`);assert(node('entry-gate').hidden);assert.equal(node('entry-password').value,'');
  node('lock-page').handlers.click();assert(node('vote-app').hidden);
}
node('entry-password').value='sunjeongz';await submit();events.pagehide();assert(node('vote-app').hidden);
node('entry-password').value='sunjeongz';await submit();events.pageshow({persisted:true});assert(node('vote-app').hidden);
const reopened=fixture();assert(reopened.node('vote-app').hidden);assert(!reopened.node('entry-gate').hidden);
assert(!/localStorage|sessionStorage/.test(scripts[2]));
assert.equal((html.match(/data:image\/jpeg;base64,/g)||[]).length,2);
assert(/<main[^>]*id="vote-app"[^>]*hidden/.test(html));
console.log('PASS: correct/incorrect passwords, new opens, manual lock, back/forward restoration, and embedded photographs.');
