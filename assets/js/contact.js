document.addEventListener('DOMContentLoaded',()=>{
  const form=document.querySelector('#contactForm');
  if(!form)return;
  const status=document.querySelector('#formStatus');
  // Native submit is intentionally intercepted: no backend is configured.
  form.addEventListener('submit',event=>{
    event.preventDefault();
    let valid=true;
    form.querySelectorAll('[required]').forEach(field=>{
      const error=field.closest('.field')?.querySelector('.field-error');
      let message='';
      if(!field.value.trim()) message='This field is required.';
      else if(field.type==='email'&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(field.value)) message='Enter a valid email address.';
      if(error)error.textContent=message;if(message)valid=false;
      field.setAttribute('aria-invalid',message?'true':'false');
    });
    if(valid){
      status.textContent='Your enquiry is ready. Please connect this form to a backend or form service before accepting submissions.';
      status.className='form-status';
    }else{
      status.textContent='Please review the highlighted fields.';
      status.className='form-status';
      form.querySelector('[aria-invalid="true"]')?.focus();
    }
  });
});
