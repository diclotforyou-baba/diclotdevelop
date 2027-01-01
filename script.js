const audio=document.getElementById('radioAudio'),playButton=document.getElementById('playButton'),statusText=document.getElementById('playerStatus'),hintText=document.getElementById('playerHint'),streamNote=document.getElementById('streamNote');
fetch('/api/public/settings').then(r=>r.json()).then(s=>{if(s.radio_stream_url){audio.src=s.radio_stream_url;streamNote.textContent='Live radio stream configured. Press play to listen.';}else{playButton.disabled=true;playButton.style.opacity='.55';streamNote.textContent='The station administrator has not configured the live stream yet.';}}).catch(()=>{});
playButton.addEventListener('click',async()=>{if(!audio.src)return;if(audio.paused){try{await audio.play();playButton.textContent='Ⅱ';statusText.textContent='Now playing live';hintText.textContent='Kakuma Media Network';}catch(e){statusText.textContent='Unable to play stream';hintText.textContent='Check the stream URL and connection';}}else{audio.pause();playButton.textContent='▶';statusText.textContent='Playback paused';hintText.textContent='Press play to continue';}});
audio.addEventListener('error',()=>{playButton.textContent='▶';statusText.textContent='Stream unavailable';hintText.textContent='Please check the radio stream URL';});
const navToggle=document.getElementById('navToggle'),nav=document.getElementById('nav');navToggle.addEventListener('click',()=>nav.classList.toggle('open'));nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>nav.classList.remove('open')));
document.getElementById('newsletterForm').addEventListener('submit',async e=>{e.preventDefault();const note=document.getElementById('newsletterNote'),email=document.getElementById('email').value.trim();try{const r=await fetch('/api/public/subscribe',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({email})}),d=await r.json();note.textContent=d.message||d.error;}catch{note.textContent='Unable to subscribe right now. Please try again.';}});
document.getElementById('year').textContent=new Date().getFullYear();
const esc=s=>String(s||'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
async function loadSection(type,selector,render){try{const rows=await fetch('/api/public/content?type='+type).then(r=>r.json());if(!rows.length)return;const el=document.querySelector(selector);if(el)el.innerHTML=rows.map(render).join('');}catch(e){}}
loadSection('news','#all-stories',x=>`<article class="news-card"><div class="news-image"><img src="${esc(x.image||'assets/kakuma-community.jpg')}" alt=""><span>${esc(x.category)}</span></div><div class="news-text"><small>${esc(x.author||'KAKUMA MEDIA NEWSROOM')} · ${new Date(x.created_at).toLocaleDateString()}</small><h3>${esc(x.title)}</h3><p>${esc(x.summary)}</p>${x.body?`<details><summary>Read story</summary><p>${esc(x.body)}</p></details>`:''}</div></article>`);
loadSection('programme','.programme-grid',x=>`<article><span class="program-icon">♫</span><small>${esc(x.category||'RADIO PROGRAMME')}</small><h3>${esc(x.title)}</h3><p>${esc(x.summary)}</p><footer>${esc(x.author)} <b>${esc(x.schedule)}</b></footer></article>`);
loadSection('podcast','.audio-grid',x=>`<article><div class="pod-art"><img src="${esc(x.image||'assets/podcast-microphone.jpg')}" alt="">${esc(x.category||'KMN PODCAST')}</div><div><small>${esc(x.category)}</small><h3>${esc(x.title)}</h3><p>${esc(x.author)}</p>${x.media_url?`<audio controls src="${esc(x.media_url)}"></audio>`:''}<p>${esc(x.summary)}</p></div></article>`);
loadSection('interview','.interview-row-wrap',x=>`<div class="interview-row"><div class="avatar">KM</div><div><small>${esc(x.category||'INTERVIEW')}</small><h3>${esc(x.title)}</h3><p>${esc(x.author)}</p></div>${x.media_url?`<audio controls src="${esc(x.media_url)}"></audio>`:''}</div>`);
loadSection('talent','.talent-grid',x=>`<article>${x.image?`<img src="${esc(x.image)}" alt="" style="width:100%;height:130px;object-fit:cover;border-radius:12px">`:''}<span>✧</span><small>${esc(x.category)}</small><h3>${esc(x.title)}</h3><p>${esc(x.summary)}</p></article>`);
loadSection('announcement','.announcement-list',x=>`<article><time>${new Date(x.created_at).toLocaleDateString()}</time><div><small>${esc(x.category)}</small><h3>${esc(x.title)}</h3><p>${esc(x.summary)}</p></div></article>`);
loadSection('business','.business-section',x=>`<div><p class="kicker">${esc(x.category||'LOCAL ENTERPRISE')}</p><h2>${esc(x.title)}</h2><p>${esc(x.summary)}</p>${x.body?`<p>${esc(x.body)}</p>`:''}</div><div class="business-note"><span>KMN BUSINESS DESK</span><b>LOCAL<br>BUSINESS.<br><em>BIG IDEAS.</em></b><small>${esc(x.author)}</small></div>`);

// Section-by-section scroll reveal and staggered entrance effects.
(() => {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const groups = [
    ['.section-head','reveal-on-scroll reveal-left'],
    ['.news-card','reveal-on-scroll reveal-scale'],
    ['.programme-grid article','reveal-on-scroll'],
    ['.audio-grid article','reveal-on-scroll reveal-right'],
    ['.interview-row','reveal-on-scroll reveal-left'],
    ['.talent-intro','reveal-on-scroll reveal-left'],
    ['.talent-grid article','reveal-on-scroll'],
    ['.business-section > div','reveal-on-scroll reveal-right'],
    ['.announcement-list article','reveal-on-scroll'],
    ['.newsletter > *','reveal-on-scroll']
  ];
  groups.forEach(([selector, classes]) => {
    document.querySelectorAll(selector).forEach((el, index) => {
      el.classList.add(...classes.split(' '));
      el.style.transitionDelay = `${Math.min(index % 4, 3) * 85}ms`;
    });
  });
  if (reduceMotion || !('IntersectionObserver' in window)) {
    document.querySelectorAll('.reveal-on-scroll').forEach(el => el.classList.add('is-visible'));
    return;
  }
  document.documentElement.classList.add('motion-ready');
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -45px 0px' });
  document.querySelectorAll('.reveal-on-scroll').forEach(el => observer.observe(el));
})();

/* podcast ******************************* */
        
// BAZZIKA MEDIA SCROLL ANIMATION


    const menuToggle = document.getElementById('menuToggle');
    const navLinks = document.getElementById('navLinks');
    menuToggle.addEventListener('click', () => {
      const open = navLinks.classList.toggle('open');
      menuToggle.setAttribute('aria-expanded', String(open));
      menuToggle.textContent = open ? '✕' : '☰';
    });
    navLinks.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      menuToggle.setAttribute('aria-expanded', 'false');
      menuToggle.textContent = '☰';
    }));
    document.getElementById('year').textContent = new Date().getFullYear();

    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
/* end podcast************ */

/* loading*********** */

 
/* =================================
   BAZZIKA MEDIA INTRO AUDIO CONTROL
================================= */


/* =====================================
   BAZZIKA MEDIA - LOADING & VOICE SYSTEM
===================================== */

(function () {
  const audio = document.getElementById("bazzikaIntroAudio");
  const button = document.getElementById("introPlayButton");
  const intro = document.getElementById("bazzikaIntro");

  if (!audio || !intro || !button) return;

  let loadingFinished = false;

  // Start the voice.
  function playIntroVoice() {
    if (loadingFinished) return;

    audio.play()
      .then(() => {
        button.style.display = "none";
      })
      .catch((error) => {
        console.warn("Audio autoplay blocked:", error);
        button.style.display = "inline-flex";
      });
  }

  // Allow visitors to start the voice manually.
  button.addEventListener("click", playIntroVoice);

  // Start audio automatically.
  audio.load();
  playIntroVoice();

  // Finish loading after exactly 10 seconds.
  setTimeout(() => {
    loadingFinished = true;

    // Stop the voice completely.
    audio.pause();
    audio.currentTime = 0;
    audio.removeAttribute("autoplay");

    // Remove the loading screen.
    intro.remove();

    console.log("BAZZIKA MEDIA website is ready.");

  }, 10000);

})();


