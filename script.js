// Smooth scroll
document.querySelectorAll('[data-scroll]').forEach(btn=>{
  btn.addEventListener('click', ()=>{
    const target = document.querySelector(btn.getAttribute('data-scroll'));
    if(target) target.scrollIntoView({behavior:'smooth', block:'start'});
  });
});

// Password generator
const words = ["tiger","cider","maple","quantum","orbit","lumen","pixel","harbor","sage","cedar","marble","violet","atlas","echo","nebula","ripple","zephyr","copper","anchor","basil"];
document.getElementById('genPass').addEventListener('click', ()=>{
  const getRand = (n)=> Math.floor(Math.random()*n);
  const pass = Array.from({length:4}, ()=> words[getRand(words.length)]).join('-') + '-' + Math.floor(100 + Math.random()*899);
  const out = document.getElementById('genOutput');
  out.textContent = 'Suggested passphrase: ' + pass;
  navigator.clipboard?.writeText(pass).then(()=> out.textContent += ' (copied)');
});

// Copy checklist
document.getElementById('copyCheat').addEventListener('click', ()=>{
  const text = `Cheat sheet:
- CIA: Confidentiality, Integrity, Availability
- Data states: at rest, in transit, in use
- Use MFA, password manager, TLS, encryption, backups
- Train users vs phishing & social engineering`;
  navigator.clipboard?.writeText(text).then(()=> alert('Checklist copied!'));
});

// Toggle theme
let dark = true;
document.getElementById('toggleTheme').addEventListener('click', ()=>{
  dark = !dark;
  document.documentElement.style.setProperty('--accent', dark ? '#6ee7b7' : '#ffd166');
  document.documentElement.style.setProperty('--accent-2', dark ? '#7dd3fc' : '#60a5fa');
});



