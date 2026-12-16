document.addEventListener('DOMContentLoaded',()=>{
  const packages=document.getElementById('service-packages'),select=document.getElementById('service-select'),date=document.getElementById('booking-date'),form=document.getElementById('booking-form');
  packages.innerHTML=SERVICES.map(s=>`<article class="service-card"><h3>${s.name}</h3><p class="service-price">${shop.money(s.price)}</p><p class="small">${s.duration}</p><p style="margin-top:14px">${s.description}</p><ul>${s.includes.map(text=>`<li>${text}</li>`).join('')}</ul><button class="btn btn-outline" data-service="${s.id}" type="button">Choose package</button></article>`).join('');
  select.innerHTML='<option value="">Select a package</option>'+SERVICES.map(s=>`<option value="${s.id}">${s.name} — ${shop.money(s.price)}</option>`).join('');
  const today=new Date();date.min=[today.getFullYear(),String(today.getMonth()+1).padStart(2,'0'),String(today.getDate()).padStart(2,'0')].join('-');
  packages.addEventListener('click',e=>{const b=e.target.closest('[data-service]');if(b){select.value=b.dataset.service;document.getElementById('booking').scrollIntoView();select.focus({preventScroll:true});}});
  form.addEventListener('submit',e=>{
    e.preventDefault();const data=new FormData(form),service=SERVICES.find(s=>s.id===data.get('service'));if(!service)return;
    const displayDate=new Date(data.get('date')+'T12:00:00').toLocaleDateString('en-GB',{dateStyle:'long'});
    document.getElementById('booking-status').textContent='Demo booking confirmed: '+service.name+' on '+displayDate+' at '+data.get('time')+'. No real appointment has been made.';
  });
});
