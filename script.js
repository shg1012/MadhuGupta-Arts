const $=s=>document.querySelector(s),dlg=$('dialog'),rail=$('.rail'),box=$('#inside'),files=["images/design-01.webp", "images/design-02.webp", "images/design-03.webp", "images/design-04.webp", "images/design-05.webp", "images/design-06.webp", "images/design-07.webp", "images/design-08.webp", "images/design-09.webp", "images/design-10.webp"];
const items=[
[2,'Kamal at Midnight','Yellow lotuses and turquoise leaves glow against a black tote.'],
[3,'Chital Grove','A russet deer grazes among green leaves and scattered red dots.'],
[9,'Mela at Dusk','A rider passes between two palms under a sunlit arch on a cream tote.'],
[6,'Marigold Mandala','Rings of leaf green and marigold yellow circle a tiny flower.'],
[1,'Tara’s Garden','A girl gathers flowers beneath pale blue stars on a black tote.'],
[8,'Gulabi Lotus','A pink lotus sits above ripples of gold.'],
[0,'Bamboo Break','A little panda takes a rest among bamboo leaves on a black tote.'],
[7,'Laal Bel','A bright red vine curls around a pointed leaf.'],
[4,'Chirpy Chidiya','A little bird shows off a fan of finely patterned feathers.'],
[5,'Suraj Tilak','Golden petals surround a vermilion centre.']
].map(([f,name,desc],i)=>({i,name,desc,src:files[f],cat:f<3||f===9?1:2,type:f<3||f===9?'Tote bag':'Cotton pouches · Pack of 2',original:f<3||f===9?600:150,price:f<3||f===9?500:110}));
let cat=0,expanded=false,saved=[];
try{saved=JSON.parse(localStorage.madhu||'[]')}catch{}
const pic=p=>'<span class="pic"><img alt="'+p.desc+'" src="'+p.src+'"></span>',heart='<svg><use href="#heart"/></svg>';
function sync(){ $('#count').textContent=saved.length;document.querySelectorAll('.save').forEach(b=>{let on=saved.includes(+b.dataset.i);b.classList.toggle('liked',on);b.setAttribute('aria-pressed',on)})}
function toggle(i){saved=saved.includes(i)?saved.filter(n=>n!==i):saved.concat(i);try{localStorage.madhu=JSON.stringify(saved)}catch{}sync()}
function prices(p){return '<span class="prices"><del aria-label="Original price ₹'+p.original+'">₹'+p.original+'</del> <strong aria-label="Offer price ₹'+p.price+'">₹'+p.price+'</strong></span>'}
function capacity(){return window.innerWidth<=760?4:window.innerWidth<=1050?6:8}
function render(){
document.querySelectorAll('.tabs button').forEach((b,i)=>{b.classList.toggle('active',i===cat);b.setAttribute('aria-pressed',i===cat)});
let group=items.filter(p=>!cat||p.cat===cat);
const more=$('.more');
more.style.display=group.length>capacity()?'flex':'none';
more.setAttribute('aria-expanded',expanded);
more.textContent=expanded?'Show less −':'Expand more ('+(group.length-capacity())+') +';
if(!expanded)group=group.slice(0,capacity());
rail.innerHTML=group.map(p=>'<article><button class="product" onclick="detail('+p.i+')">'+pic(p)+'<h3>'+p.name+'</h3><span class="row"><span class="meta">'+p.type+'</span> '+prices(p)+'</span></button><button class="save" data-i="'+p.i+'" aria-label="Save '+p.name+'" onclick="toggle('+p.i+')">'+heart+'</button></article>').join('');
sync()
}
let previousCapacity=capacity();
window.onresize=()=>{if(previousCapacity!==capacity()){previousCapacity=capacity();render()}};
function selectCat(i){cat=i;expanded=false;render()}
function show(s){box.innerHTML=s;if(!dlg.open)dlg.showModal();dlg.scrollTop=0}
function menu(){show('<div class="menu">'+['All designs','Tote bags','Pouches'].map((t,i)=>'<a href="#collection" onclick="selectCat('+i+');dlg.close()">'+t+'</a>').join('')+'<a href="#custom" onclick="dlg.close()">Custom designs</a><a href="#orders" onclick="dlg.close()">Ordering & delivery</a><a href="#contact" onclick="dlg.close()">Contact</a></div>')}
function detail(i){let p=items[i],msg=encodeURIComponent('Hi Madhu, I’m interested in '+p.name+' ('+p.type+', ₹'+p.price+'). Could you confirm availability, estimated arrival date and payment options? My PIN code is ');show('<div class="detail">'+pic(p)+'<div><div class="meta">'+p.type+'</div><h2 style="margin:12px 0">'+p.name+'</h2>'+prices(p)+'<p>'+p.desc+' '+'₹99 shipping across India, free on orders of ₹600 or more.'+'</p><p>Customised and hand-painted to order. Dispatch in 4–5 days, plus transit time.</p><a class="btn" target="_blank" href="https://wa.me/917060762001?text='+msg+'"><svg><use href="#wa"/></svg>Enquire on WhatsApp</a><br><a class="under" href="mailto:shg1012@gmail.com?subject='+encodeURIComponent(p.name)+'&body='+msg+'">Enquire by email ↗</a></div></div>')}
function list(arr,empty){$('.list').innerHTML=arr.map(p=>'<button onclick="detail('+p.i+')">'+pic(p)+'<span>'+p.name+'<br><small>'+p.type+'</small>'+prices(p)+'</span></button>').join('')||'<p>'+empty+'</p>'}
function wishlist(){show('<h2>Your wishlist</h2><div class="list"></div>');list(items.filter(p=>saved.includes(p.i)),'Tap the heart on any design to save it here.')}
function findDesign(){show('<input id="query" type="search" placeholder="Search designs, colours or motifs" aria-label="Search designs"><div class="list"></div>');let q=$('#query');q.focus();q.oninput=()=>list(items.filter(p=>(p.name+' '+p.type+' '+p.desc).toLowerCase().includes(q.value.trim().toLowerCase())),'No designs found. Try lotus, tote or pouch.');q.oninput()}
dlg.onclick=e=>{if(e.target===dlg)dlg.close()};
$('#newsletter').onsubmit=e=>{e.preventDefault();location.href='mailto:shg1012@gmail.com?subject=Newsletter%20signup&body='+encodeURIComponent('Please subscribe '+e.target[0].value+' to the Madhu Arts newsletter and send my first-order discount.')};
render()
