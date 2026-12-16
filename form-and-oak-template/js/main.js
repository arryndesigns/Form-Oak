// Shared state and product-card helpers. All application data stays in the browser.
const shop = (() => {
  const KEY='form-and-oak-basket-v1';
  const money = value => new Intl.NumberFormat('en-GB',{style:'currency',currency:'GBP',maximumFractionDigits:2}).format(value);
  const getProduct = id => PRODUCTS.find(p=>p.id===id);
  let memory = [];
  function read(){
    try {
      const value=JSON.parse(localStorage.getItem(KEY)||'[]');
      if(!Array.isArray(value))return [];
      return value.filter(item=>item&&getProduct(item.id)&&Number.isInteger(item.quantity)&&item.quantity>0&&item.quantity<=99);
    } catch { return memory; }
  }
  function save(items){
    memory=items;try{localStorage.setItem(KEY,JSON.stringify(items));}catch{}
    updateCount();
  }
  function add(id,quantity=1){
    if(!getProduct(id))return;
    const items=read(), existing=items.find(item=>item.id===id);
    if(existing)existing.quantity=Math.min(99,existing.quantity+quantity);else items.push({id,quantity:Math.min(99,Math.max(1,quantity))});
    save(items);toast(getProduct(id).name+' added to your basket.',true);
  }
  function set(id,quantity){
    const items=read();const item=items.find(i=>i.id===id);if(!item)return;
    if(quantity<=0)save(items.filter(i=>i.id!==id));else{item.quantity=Math.min(99,quantity);save(items);}
  }
  const total=()=>read().reduce((sum,item)=>sum+getProduct(item.id).price*item.quantity,0);
  const count=()=>read().reduce((sum,item)=>sum+item.quantity,0);
  function updateCount(){document.querySelectorAll('.cart-count').forEach(el=>{el.textContent=count();el.setAttribute('aria-label',count()+' items');});}
  let timer;
  function toast(message,link=false){
    const el=document.querySelector('.toast');if(!el)return;el.textContent=message;
    if(link){const a=document.createElement('a');a.href='basket.html';a.textContent='View basket';el.append(a);}
    el.classList.add('show');clearTimeout(timer);timer=setTimeout(()=>el.classList.remove('show'),4200);
  }
  function card(p){
    return `<article class="product-card"><a class="product-photo" href="product.html?id=${p.id}"><img src="${p.image}" alt="${p.alt}" loading="lazy" width="600" height="600"></a><div class="product-info"><h3><a href="product.html?id=${p.id}">${p.name}</a></h3><p class="category">${p.category} · ${p.finish}</p><p class="product-price">${money(p.price)}</p><button class="btn btn-outline" type="button" data-add="${p.id}">Add to basket</button></div></article>`;
  }
  function grid(el,products){el.innerHTML=products.length?products.map(card).join(''):'<div class="empty-state"><h2>No matching pieces</h2><p>Try changing the category or search term.</p></div>';}
  return {money,getProduct,read,save,add,set,total,count,updateCount,toast,card,grid};
})();
window.shop=shop;
document.addEventListener('DOMContentLoaded',()=>{
  renderShell();shop.updateCount();
  document.addEventListener('click',e=>{const button=e.target.closest('[data-add]');if(button)shop.add(button.dataset.add);});
  window.addEventListener('storage',()=>shop.updateCount());
  const featured=document.getElementById('featured-products');if(featured)shop.grid(featured,PRODUCTS);
});
