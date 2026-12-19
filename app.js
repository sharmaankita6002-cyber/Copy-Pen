const cfg=window.COPY_PEN_CONFIG||{};
const rates={normal:15,assignment:17,notes:20};
const service=document.querySelector('#service'),pages=document.querySelector('#pages'),estimate=document.querySelector('#estimate'),delivery=document.querySelector('#delivery'),address=document.querySelector('#addressWrap');
document.querySelector('#year').textContent=new Date().getFullYear();
if(cfg.LOGO_PATH) document.querySelector('#brandLogo').src=cfg.LOGO_PATH;
if(cfg.WHATSAPP_NUMBER) document.querySelector('#whatsappLink').href='https://wa.me/'+cfg.WHATSAPP_NUMBER;
function update(){estimate.textContent='₹'+((rates[service.value]||15)*Math.max(1,Number(pages.value)||1)).toLocaleString('en-IN');}
service.addEventListener('change',update);pages.addEventListener('input',update);delivery.addEventListener('change',()=>address.classList.toggle('hidden',delivery.value!=='physical'));update();
document.querySelector('#orderForm').addEventListener('submit',async e=>{
 e.preventDefault();const msg=document.querySelector('#formMessage');const data=new FormData(e.currentTarget);
 const order={name:data.get('name'),phone:data.get('phone'),email:data.get('email'),service:data.get('service'),subject:data.get('subject'),pages:Number(data.get('pages')),delivery:data.get('delivery'),address:data.get('address'),instructions:data.get('instructions'),estimated_amount:(rates[data.get('service')]*Number(data.get('pages'))),status:'New'};
 if(!cfg.ORDER_FUNCTION_URL){msg.textContent='Your form is ready, but the database is not connected yet. Complete the Supabase setup in README.md before accepting live orders.';msg.style.color='#9a542f';return;}
 try{
  const res=await fetch(cfg.ORDER_FUNCTION_URL,{method:'POST',body:JSON.stringify(order),headers:{'Content-Type':'application/json'}});
  const result=await res.json();if(!res.ok)throw new Error(result.error||'Could not submit order.');
  msg.textContent='Order request received. Your order ID is '+result.order_id+'. We will contact you to confirm the final price and payment.';
  e.currentTarget.reset();update();address.classList.add('hidden');
 }catch(err){msg.textContent=err.message;msg.style.color='#9a542f';}
});