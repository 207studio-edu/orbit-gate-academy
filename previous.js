(()=>{const keys=["og-save","og-look"],app='orbit-gate-academy',from='https://207studio-founder.github.io',src=from+'/orbit-gate-academy/restore.html';
let popup=null,waiting=false;
const busy=()=>{try{return !!localStorage.getItem(keys[0])}catch{return true}};
const opts=new URLSearchParams(location.search);
const hide=()=>{let b=document.querySelector('#previous-save');if(b && (busy()||['reset','jump','auto','cycle','scene'].some(k=>opts.has(k))||location.hash==='#teacher'))b.remove()};
addEventListener('load',hide);addEventListener('storage',hide);
document.addEventListener('click',e=>{if(!e.target.closest('#previous-save'))return;e.preventDefault();e.stopImmediatePropagation();if(busy()){alert('이 브라우저에 이미 기록이 있거나 저장할 수 없어요. 기록은 덮어쓰지 않아요.');return}if(popup&&!popup.closed){popup.focus();return}popup=window.open(src,'_blank','popup,width=470,height=540');if(!popup)alert('팝업을 허용한 뒤 다시 눌러 주세요.')},true);
addEventListener('message',async e=>{if(!popup||e.source!==popup||e.origin!==from||e.data?.type!=='copy-v1'||e.data.app!==app||waiting)return;
 const saved=e.data.saved;if(!Array.isArray(saved)||saved.length!==keys.length||!saved[0]||!saved.every(s=>s===null||typeof s==='string'&&s.length<2000000))return;
 waiting=true;let ok=false;const store=()=>{if(busy())return false;const written=[];try{
 if(app==='eco-rescue'){const s=JSON.parse(saved[0]);if(!s||typeof s!=='object'||typeof s.ckpt!=='number'||typeof s.name!=='string')return false}
 for(let i=keys.length-1;i>=0;i--){const k=keys[i];if(saved[i]===null)continue;if(localStorage.getItem(k)!==null){if(i===0||k==='gasIsland_pendingIntro')throw Error();continue}localStorage.setItem(k,saved[i]);written.push(i);if(localStorage.getItem(k)!==saved[i])throw Error()}
 return localStorage.getItem(keys[0])===saved[0];
 }catch{for(const i of written){try{if(localStorage.getItem(keys[i])===saved[i])localStorage.removeItem(keys[i])}catch{}}return false}};
 try{ok=navigator.locks?await navigator.locks.request('import-'+app,store):store()}catch{};
 e.source.postMessage({app,type:'result-v1',ok},from);popup=null;waiting=false;if(ok)setTimeout(()=>location.reload(),1150);
});})();