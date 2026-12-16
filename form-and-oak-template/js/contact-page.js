document.addEventListener('DOMContentLoaded',()=>{
  const form=document.getElementById('contact-form');
  form.addEventListener('submit',e=>{e.preventDefault();form.reset();document.getElementById('contact-status').textContent='Your demo enquiry has been submitted. No message was actually sent or stored.';});
});
