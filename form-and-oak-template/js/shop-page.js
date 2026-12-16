document.addEventListener('DOMContentLoaded',()=>{
  const tabs=[...document.querySelectorAll('[data-category]')],search=document.getElementById('search'),sort=document.getElementById('sort'),grid=document.getElementById('shop-products'),count=document.getElementById('results-count');
  const requested=new URLSearchParams(location.search).get('category');
  let category=tabs.some(t=>t.dataset.category===requested)?requested:'All';
  function render(){
    tabs.forEach(t=>t.setAttribute('aria-pressed',String(t.dataset.category===category)));
    const term=search.value.trim().toLowerCase();
    let list=PRODUCTS.filter(p=>(category==='All'||p.category===category)&&[p.name,p.category,p.finish,p.description].join(' ').toLowerCase().includes(term));
    if(sort.value==='price-asc')list.sort((a,b)=>a.price-b.price);
    else if(sort.value==='price-desc')list.sort((a,b)=>b.price-a.price);
    else if(sort.value==='name')list.sort((a,b)=>a.name.localeCompare(b.name));
    count.textContent=list.length+' '+(list.length===1?'piece':'pieces');shop.grid(grid,list);
  }
  tabs.forEach(t=>t.addEventListener('click',()=>{category=t.dataset.category;render();}));
  search.addEventListener('input',render);sort.addEventListener('change',render);render();
});
