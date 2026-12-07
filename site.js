/* site script */
const $=s=>document.querySelector(s), $$=s=>document.querySelectorAll(s);
function rng(seed){return()=>(seed=(seed*16807)%2147483647)/2147483647}
const FIDEL='ሀለሐመሠረሰሸቀበተቸኀነኘአከኸወዐዘዠየደጀገጠጨጰጸፀፈፐ';
$$('[data-letters]').forEach((box,bi)=>{
  const r=rng(bi?911:4021), n=innerWidth<700?16:34;
  for(let i=0;i<n;i++){
    const s=document.createElement('span');
    s.textContent=FIDEL[Math.floor(r()*FIDEL.length)];
    const size=(innerWidth<700?28:40)+Math.pow(r(),2)*(innerWidth<700?120:260);
    s.style.cssText=`left:${r()*100-6}%;top:${r()*100-8}%;font-size:${size}px;transform:rotate(${(r()-.5)*16}deg)`;
    box.appendChild(s);
  }
});

/* every bag in one place. Only the Gode has a price; fill in the others when they're set. */
const PRODUCTS={
  gode:   {name:'Gode Side Bag', d:'Black leather crossbody, red edge, one stripe of print.', price:'ብር 12,321', live:true, img:'Gode-Front-w.jpg', contain:true},
  rolltop:{name:'Leather Rolltop', d:'Brown leather backpack, roll top, two buckle straps.', status:'Next drop', img:'look-denim.jpg', pos:'40% 35%'},
  tan:    {name:'Tan Drawstring Pack', d:'Tan leather, drawstring top, flap over.', status:'Next drop', img:'look-tan-studio.jpg', pos:'50% 32%'},
  print:  {name:'Print Backpack', d:'African print body with leather straps and trim.', status:'Next drop', img:'look-print.jpg', pos:'60% 45%'},
  utility:{name:'Utility Backpack', d:'Dark canvas, pebbled leather pockets, four buckles.', status:'Next drop', img:'look-utility.jpg', pos:'50% 50%'},
  hareg:  {name:'Hareg Clutch', d:'Black leather with a black-and-white print band. Made with Hareg Designers Lab.', status:'Collab', img:'hareg.jpg', pos:'50% 40%'},
  upright:{name:'Upright Crossbody', d:'Black leather, red top pocket and corners, print stripe.', status:'Sample', img:'look-crouch.jpg', pos:'50% 78%'},
  /* from the Questers catalogue, Oct 2024. Prices there are wholesale, so the site asks instead of showing them. */
  journal:{name:'Leather Journal', d:'Full leather, fabric print.', brand:'Hareg', cat:true, img:'journal.jpg'},
  hippie1:{name:'Hippie Backpack #1', d:'Leather and canvas.', brand:'BR', cat:true, img:'hippie1.jpg'},
  gym:{name:'Gym Bag', d:'Leather and canvas.', brand:'BR', cat:true, img:'gym.jpg'},
  hippie2:{name:'Hippie Backpack #2', d:'Full leather, fabric print.', brand:'BR', cat:true, img:'hippie2.jpg'},
  pack1:{name:'Backpack #1', d:'Leather and canvas.', brand:'BR', cat:true, img:'pack1.jpg'},
  pack2:{name:'Backpack #2', d:'Leather and canvas.', brand:'BR', cat:true, img:'pack2.jpg'},
  pack3:{name:'Backpack #3', d:'Leather and canvas.', brand:'BR', cat:true, img:'pack3.jpg'},
  travel:{name:'Travel Backpack', d:'Leather and canvas.', brand:'BR', cat:true, img:'travel.jpg'},
  manbukS:{name:'Manbuk Laptop Bag, small', d:'Full leather.', brand:'Hareg', cat:true, img:'manbukS.jpg'},
  manbukL:{name:'Manbuk Laptop Bag, large', d:'Full leather.', brand:'Hareg', cat:true, img:'manbukL.jpg'},
  mota:{name:'Mota Laptop Bag', d:'Full leather.', brand:'BR', cat:true, img:'mota.jpg'},
  sling:{name:'Sling Bag', d:'Leather and canvas.', brand:'BR', cat:true, img:'sling.jpg'},
  fanny:{name:'Fanny Pack', d:'Full leather.', brand:'BR', cat:true, img:'fanny.jpg'},
  kit1:{name:'Kitbag, one zip', d:'Full leather.', brand:'BR', cat:true, img:'kit1.jpg'},
  kitS:{name:'Kitbag, small', d:'Full leather.', brand:'BR', cat:true, img:'kitS.jpg'},
  kit2:{name:'Kitbag, two zips', d:'Full leather.', brand:'BR', cat:true, img:'kit2.jpg'},
  bati1:{name:'Bati Tote #1', d:'Full leather.', brand:'Hareg', cat:true, img:'bati1.jpg'},
  bati2:{name:'Bati Tote #2', d:'Full leather, fabric print.', brand:'Hareg', cat:true, img:'bati2.jpg'},
  alaba:{name:'Alaba Hobo Bag', d:'Full leather.', brand:'Hareg', cat:true, img:'alaba.jpg'},
  tepi:{name:'Tepi Clutch', d:'Full leather, fabric print.', brand:'Hareg', cat:true, img:'tepi.jpg'},
  taitu:{name:'Taitu Tote', d:'Leather and canvas.', brand:'Hareg', cat:true, img:'taitu.jpg'},
  yerer:{name:'Yerer Tote', d:'Leather and canvas.', brand:'Hareg', cat:true, img:'yerer.jpg'},
  saris:{name:'Saris Tote', d:'Full leather, fabric print.', brand:'Hareg', cat:true, img:'saris.jpg'},
  danan:{name:'Danan Side Bag', d:'Full leather, fabric print.', brand:'Hareg', cat:true, img:'danan.jpg'},
  godeNew:{name:'Gode Crossbody, new', d:'Full leather.', brand:'Hareg', cat:true, img:'godeNew.jpg'},
  godeL:{name:'Gode Crossbody, large', d:'Full leather with print.', brand:'Hareg', cat:true, img:'godeL.jpg'},
  godeS:{name:'Gode Crossbody, small', d:'Full leather, fabric print.', brand:'Hareg', cat:true, img:'godeS.jpg'},
  cosmetic:{name:'Cosmetics Bag', d:'Full leather.', brand:'Hareg', cat:true, img:'cosmetic.jpg'},
  walletWax:{name:'Wallet D1, wax print', d:'Full leather, wax print.', brand:'Hareg', cat:true, img:'walletWax.jpg'},
  walletVinyl:{name:'Wallet D1, vinyl print', d:'Full leather with print.', brand:'Hareg', cat:true, img:'walletVinyl.jpg'},
  wallet1:{name:'Wallet #1', d:'Full leather.', brand:'Hareg', cat:true, img:'wallet1.jpg'},
  wallet2:{name:'Wallet #2', d:'Full leather, fabric print.', brand:'Hareg', cat:true, img:'wallet2.jpg'},
};

/* menu */
const mb=$('#menuBtn');
mb.onclick=()=>{const o=document.body.classList.toggle('menu-open');mb.setAttribute('aria-expanded',o);mb.textContent=o?'Close':'Menu'};
$$('#nav a').forEach(a=>a.addEventListener('click',()=>{document.body.classList.remove('menu-open');mb.textContent='Menu';mb.setAttribute('aria-expanded',false)}));

/* bag count carries across pages */
let bagN=+(localStorage.getItem('br-bag')||0);const toastEl=$('#toast');
const setBag=()=>{$('#bagLink').textContent=`Bag (${bagN})`};setBag();
function toast(m){toastEl.textContent=m;toastEl.classList.add('show');clearTimeout(toast.t);toast.t=setTimeout(()=>toastEl.classList.remove('show'),2200)}
document.addEventListener('click',e=>{const b=e.target.closest('[data-add]');if(!b)return;bagN++;localStorage.setItem('br-bag',bagN);setBag();toast(`${PRODUCTS[b.dataset.add||'gode'].name} is in your bag.`)});
/* forms post to Netlify Forms when the site is online */
function sendForm(fd){return fetch('/',{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded'},body:new URLSearchParams(fd).toString()}).then(r=>{if(!r.ok)throw new Error(r.status)})}
const news=$('#news');if(news)news.addEventListener('submit',e=>{e.preventDefault();const form=e.target,done=()=>{form.reset();toast("Done. You'll hear when it opens.")};
  if(!location.protocol.startsWith('http'))return done();
  sendForm(new FormData(form)).then(done).catch(()=>toast("That didn't go through. Try again in a minute."))});
