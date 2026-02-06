// script.js - interaction and background verification

function verifyBackgrounds(){
  const screens = document.querySelectorAll('.screen');
  screens.forEach(screen=>{
    const bg = screen.style.backgroundImage;
    const m = bg && bg.match(/url\(["']?(.*?)["']?\)/);
    let url = m ? m[1] : null;

    // If local file missing, try fallback remote URL stored in data-fallback
    const tryFallback = () => {
      const fallback = screen.getAttribute('data-fallback');
      if(!fallback) return;
      const img2 = new Image();
      img2.onload = ()=> {
        screen.style.backgroundImage = `url('${fallback}')`;
        console.log('Fallback background loaded:', fallback);
      };
      img2.onerror = ()=> console.error('Fallback failed:', fallback);
      img2.src = fallback;
    };

    if(!url) return;

    const img = new Image();
    img.onload = ()=> console.log('Background loaded:', url);
    img.onerror = ()=> {
      console.error('Background failed to load:', url);
      // show in-page notice
      const note = document.createElement('div');
      note.textContent = 'Background failed to load — using fallback';
      note.style.position = 'absolute';
      note.style.bottom = '12px';
      note.style.left = '12px';
      note.style.zIndex = 10000;
      note.style.background = 'rgba(255,0,0,0.65)';
      note.style.color = '#fff';
      note.style.padding = '6px 8px';
      note.style.borderRadius = '6px';
      note.style.fontSize = '13px';
      screen.appendChild(note);
      tryFallback();
    };
    img.src = url;
  });
}

function goToPage(page) {
  document.querySelectorAll('.screen').forEach(s => s.classList.add('hidden'));
  const target = document.getElementById('page' + page);
  if(target) target.classList.remove('hidden');
}

function attachListeners(){
  const heartBtn = document.getElementById('heartBtn');
  const nextBtn = document.getElementById('nextBtn');
  const yesBtn = document.getElementById('yesBtn');

  if(heartBtn && nextBtn){
    heartBtn.addEventListener('click', () => {
      nextBtn.classList.remove('hidden');
      heartBtn.style.animation = 'none';
      setTimeout(() => {
          heartBtn.style.animation = 'beat 0.5s infinite';
      }, 10);
    });
  }

  if(yesBtn){
    yesBtn.addEventListener('click', function() {
      this.innerText = "YAY! I'm so happy! 🥰";
      const duration = 6000;
      const interval = setInterval(() => {
        launchConfetti(10, ['💖','💕','💘','💝','💞','💓','🌹','✨']);
      }, 150);
      setTimeout(() => clearInterval(interval), duration);
    });
  }
}

function launchConfetti(count, emojis){
  const container = document.getElementById('confetti-container');
  for(let i=0; i<count; i++){
    const conf = document.createElement('div');
    conf.className = 'confetti';
    conf.innerText = emojis[Math.floor(Math.random()*emojis.length)];
    conf.style.left = Math.random()*100+'vw';
    conf.style.fontSize = (25 + Math.random()*25) + 'px';
    conf.style.animationDuration = (3 + Math.random()*3)+'s';
    container.appendChild(conf);
    setTimeout(()=>conf.remove(), 6000);
  }
}

window.addEventListener('DOMContentLoaded', () => {
  verifyBackgrounds();
  attachListeners();
});
