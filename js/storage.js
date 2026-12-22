/* SAVOR shared localStorage data layer — demo only, no server/database. */
(function(){
const KEY='savorDataV1';
const seed={
restaurant:{name:'SAVOR',address:'14 Garden Street, Kabul, Afghanistan',phone:'+93 700 123 456',email:'hello@savor.example',description:'Season-led cooking, honest ingredients, and moments worth slowing down for.',tax:8},
menu:[
{id:'D001',name:'Truffle Mushroom Pasta',category:'Mains',price:16.5,description:'Silky parmesan cream, wild mushrooms, fresh herbs.',image:'https://images.unsplash.com/photo-1473093295043-cdd812d0e601?auto=format&fit=crop&w=900&q=85',available:true,vegetarian:true,popular:true},
{id:'D002',name:'Classic Smash Burger',category:'Mains',price:14,description:'Double smashed beef, cheddar, house pickles, brioche.',image:'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=900&q=85',available:true,vegetarian:false,popular:true},
{id:'D003',name:'Mediterranean Grilled Chicken',category:'Mains',price:18,description:'Herb-marinated chicken, lemon couscous, greens.',image:'https://images.unsplash.com/photo-1532550907401-a500c9a57435?auto=format&fit=crop&w=900&q=85',available:true,vegetarian:false,popular:true},
{id:'D004',name:'Creamy Burrata Salad',category:'Starters',price:12,description:'Creamy burrata, heirloom tomato, basil oil.',image:'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=900&q=85',available:true,vegetarian:true,popular:false},
{id:'D005',name:'Wood-Fired Margherita',category:'Mains',price:15,description:'San Marzano tomato, mozzarella, fresh basil.',image:'https://images.unsplash.com/photo-1579751626657-72bc17010498?auto=format&fit=crop&w=900&q=85',available:true,vegetarian:true,popular:false},
{id:'D006',name:'Chocolate Lava Cake',category:'Desserts',price:9,description:'Warm dark chocolate center, vanilla bean cream.',image:'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=900&q=85',available:true,vegetarian:true,popular:true},
{id:'D007',name:'Strawberry Cheesecake',category:'Desserts',price:8.5,description:'Baked vanilla cheesecake, seasonal berries.',image:'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&w=900&q=85',available:true,vegetarian:true,popular:false},
{id:'D008',name:'Fresh Citrus Mocktail',category:'Drinks',price:6,description:'Orange, lime, mint, sparkling water.',image:'https://images.unsplash.com/photo-1513558161293-c4b3ab8b8a7a?auto=format&fit=crop&w=900&q=85',available:true,vegetarian:true,popular:false}
],customers:[],orders:[],reservations:[],tables:[{id:'T01',number:'01',capacity:2,status:'Available'},{id:'T02',number:'02',capacity:4,status:'Available'},{id:'T03',number:'03',capacity:4,status:'Available'},{id:'T04',number:'04',capacity:6,status:'Available'},{id:'T05',number:'05',capacity:8,status:'Available'},{id:'T06',number:'06',capacity:2,status:'Available'}],bills:[],notifications:[],settings:{tax:8,discountCode:'SAVOR10',discountPercent:10}
};
function read(){try{return JSON.parse(localStorage.getItem(KEY))||null}catch(e){return null}}
function data(){let d=read();if(!d){d=structuredClone(seed);localStorage.setItem(KEY,JSON.stringify(d))}return d}
function save(d){localStorage.setItem(KEY,JSON.stringify(d));window.dispatchEvent(new CustomEvent('savor:updated',{detail:d}));return d}
function update(mutator){let d=data();mutator(d);save(d);return d}
function id(prefix){return prefix+'-'+Date.now().toString(36).toUpperCase()+'-'+Math.random().toString(36).slice(2,6).toUpperCase()}
function money(n){return '$'+Number(n||0).toFixed(2)}
function toast(message,type='success'){let root=document.getElementById('toast-root');if(!root){root=document.createElement('div');root.id='toast-root';root.className='toast-root';document.body.appendChild(root)}let el=document.createElement('div');el.className='toast '+type;el.textContent=message;root.appendChild(el);setTimeout(()=>el.remove(),3200)}
function cart(){try{return JSON.parse(localStorage.getItem('savorCart'))||[]}catch(e){return[]}}
function setCart(c){localStorage.setItem('savorCart',JSON.stringify(c));window.dispatchEvent(new Event('savor:cart'))}
function addCart(item){let c=cart(),found=c.find(x=>x.id===item.id);if(found)found.qty++;else c.push({id:item.id,qty:1});setCart(c);toast(item.name+' added to your bag')}
function cartDetails(){let d=data();return cart().map(x=>({...d.menu.find(m=>m.id===x.id),qty:x.qty})).filter(x=>x.name)}
window.Savor={data,save,update,id,money,toast,cart,setCart,addCart,cartDetails,KEY};
window.addEventListener('storage',e=>{if(e.key===KEY||e.key==='savorCart')window.dispatchEvent(new Event('savor:updated'))});
})();