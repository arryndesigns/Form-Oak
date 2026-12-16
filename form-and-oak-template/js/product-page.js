document.addEventListener('DOMContentLoaded',()=>{
  const p=shop.getProduct(new URLSearchParams(location.search).get('id'));
  const target=document.getElementById('product-detail');
  if(!p){target.innerHTML='<div class="empty-state"><h2>Product not found</h2><p>This piece is no longer in the catalogue.</p><a class="btn" href="shop.html">Back to shop</a></div>';shop.grid(document.getElementById('related-products'),PRODUCTS);return;}
  document.title=p.name+' | Form & Oak';document.getElementById('product-breadcrumb').textContent=p.name;
  target.innerHTML=`<div class="product-layout"><div class="detail-photo"><img src="${p.image}" alt="${p.alt}" fetchpriority="high"></div><div class="detail-copy"><p class="eyebrow">${p.category}</p><h1>${p.name}</h1><p class="product-price">${shop.money(p.price)}</p><p class="description">${p.description}</p><div class="variant"><span>Finish</span><div class="swatch"><span class="swatch-dot" style="--swatch:${p.swatch}"></span><span>${p.finish}</span></div></div><div class="product-add"><div class="quantity"><button type="button" id="minus" aria-label="Decrease quantity">−</button><span id="quantity" aria-live="polite">1</span><button type="button" id="plus" aria-label="Increase quantity">+</button></div><button class="btn" type="button" id="add-product">Add to basket</button></div><p class="small" style="margin-top:14px">Demo product · no real purchase</p><details open><summary>Dimensions & materials</summary><p>${p.dimensions}<br>${p.materials}</p></details><details><summary>Delivery & returns</summary><p>Free standard demo delivery is available at checkout. This is a simulation and no physical items will be shipped.</p></details><details><summary>Care instructions</summary><p>Use a soft dry cloth for hard surfaces. Keep upholstered pieces out of prolonged direct sunlight. Product specifications are illustrative.</p></details></div></div>`;
  let quantity=1;const qty=document.getElementById('quantity');
  function update(){qty.textContent=quantity;document.getElementById('minus').disabled=quantity===1;document.getElementById('plus').disabled=quantity===99;}
  document.getElementById('minus').addEventListener('click',()=>{quantity=Math.max(1,quantity-1);update();});
  document.getElementById('plus').addEventListener('click',()=>{quantity=Math.min(99,quantity+1);update();});
  document.getElementById('add-product').addEventListener('click',()=>shop.add(p.id,quantity));update();
  shop.grid(document.getElementById('related-products'),PRODUCTS.filter(item=>item.id!==p.id));
});
