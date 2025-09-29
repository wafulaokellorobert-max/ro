 // Mobile nav toggle + footer year + contact form demo
(function(){
  const toggles = document.querySelectorAll('.nav-toggle');
  toggles.forEach(btn=>{
    btn.addEventListener('click', ()=>{
      document.body.classList.toggle('nav-open');
    })
  });
  // Update year in footer
  const years = [
    document.getElementById('year'),
    document.getElementById('year2'),
    document.getElementById('year3'),
    document.getElementById('year4'),
    document.getElementById('year5')
  ];
  years.forEach(el=>{ if(el) el.textContent = new Date().getFullYear(); });
  // Fake contact form handler
  window.submitContact = function(){
    const name = document.getElementById('name').value.trim();     const email = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();
    if(!name || !email || !message){ 
      alert('Please fill all fields.'); 
      return; 
    }
    alert('Thanks '+name+'! Your message has been received.');
    document.getElementById('contactForm').reset();
  }
})();
