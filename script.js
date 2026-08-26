const lockScreen = document.querySelector('#lockScreen');
const experience = document.querySelector('#experience');
const pinDisplay = document.querySelector('#pinDisplay');
const feedback = document.querySelector('#feedback');
const phaseLabel = document.querySelector('#phaseLabel');
const countdown = document.querySelector('#countdown');
const word = document.querySelector('#word');
const stars = document.querySelector('.stars');
const cakeCharacter = document.querySelector('#cakeCharacter');
const greetingCard = document.querySelector('#greetingCard');
const collage = document.querySelector('#collage');
const collageTitle = document.querySelector('#collageTitle');
const giftDashboard = document.querySelector('#giftDashboard');
const birthdaySong = document.querySelector('#birthdaySong');
const musicToggle = document.querySelector('#musicToggle');
let enteredPin = '';
let pageIndex = 0;
const photos = Array.from({ length: 21 }, (_, index) => `birthdaypic${index + 1}.jpeg`);
const collagePhotos = ['n.jpeg', 'nn.jpeg', 'nnn.jpeg', 'nnnn.jpeg', 'nnnnn.jpeg', 'nnnnnnn.jpeg', 'nnnnnnnnn.jpeg', 'nnnnnnnnnnnnnnnnn.jpeg'];
const messages = ['you make the world feel like a softer place.', 'every little moment with you is a favourite.', 'here is to all your brightest tomorrows.', 'you are magic, in the most effortless way.', 'my favourite memories always have you in them.', 'keep shining, birthday girl.', 'life is better, louder, and sweeter with you.', 'forever cheering for your beautiful heart.', 'twenty looks very good on you.', 'you are loved beyond every word.', 'the best chapter is still ahead.'];

function renderPin() { pinDisplay.textContent = enteredPin.padEnd(4, '_').split('').join(' '); }
function unlock() {
  if (enteredPin !== '1234') { feedback.textContent = 'ERR: WRONG! TRY AGAIN'; feedback.style.color = '#dc4d77'; lockScreen.classList.remove('shake'); void lockScreen.offsetWidth; lockScreen.classList.add('shake'); enteredPin = ''; renderPin(); return; }
  feedback.textContent = 'WELCOME!'; feedback.style.color = '#70a788'; lockScreen.classList.add('is-hidden'); experience.classList.remove('is-hidden'); startSequence();
}
document.querySelector('#keypad').addEventListener('click', event => { const key = event.target.closest('button')?.dataset.key; if (!key) return; if (key === 'clear') enteredPin = ''; else if (key === 'enter') unlock(); else if (enteredPin.length < 4) { enteredPin += key; if (enteredPin.length === 4) unlock(); } renderPin(); });

function textIn(element, value) { element.textContent = value; element.style.opacity = 0; gsap.to(element, { opacity: 1, scale: 1, duration: .55, ease: 'back.out(1.7)' }); }
function startSequence() {
  countdown.textContent = ''; word.textContent = ''; collage.innerHTML = ''; collageTitle.style.opacity = 0; stars.style.opacity = 0; cakeCharacter.style.opacity = 0; greetingCard.style.opacity = 0; phaseLabel.textContent = 'PHASE 01 / DIGITAL RAIN';
  const start = performance.now(); const loop = now => { const elapsed = now - start; if (elapsed < 16000) { if (elapsed < 12000) { const shown = 3 - Math.floor(elapsed / 4000); if (countdown.textContent !== String(shown)) textIn(countdown, Math.max(1, shown)); } else { countdown.textContent = ''; const words = ['HAPPY', 'BIRTHDAY', 'TO U', 'BAMGBOSE', 'ARAMIDE']; const current = Math.min(4, Math.floor((elapsed - 12000) / 800)); if (word.textContent !== words[current]) textIn(word, words[current]); } requestAnimationFrame(loop); } else beginNight(); }; requestAnimationFrame(loop);
}
function beginNight() { phaseLabel.textContent = 'PHASE 02 / STARLIGHT & WISHES'; birthdaySong.play().catch(() => { phaseLabel.textContent = 'PHASE 02 / TAP TO PLAY YOUR SONG'; }); gsap.to(countdown, { opacity: 0, duration: .4 }); gsap.to(word, { opacity: 0, duration: .4 }); stars.style.opacity = 1; gsap.to(cakeCharacter, { opacity: 1, y: -12, duration: 1.1, ease: 'back.out(1.4)' }); gsap.to(greetingCard, { opacity: 1, duration: .8, delay: .6 }); setTimeout(beginCollage, 5000); }
musicToggle.addEventListener('click', () => { if (birthdaySong.paused) { birthdaySong.play().catch(() => {}); musicToggle.textContent = '♫ music on'; } else { birthdaySong.pause(); musicToggle.textContent = '♫ play music'; } });
function beginCollage() { phaseLabel.textContent = 'PHASE 04 / MEMORIES IN BLOOM'; greetingCard.style.opacity = 0; cakeCharacter.style.opacity = 0; collage.innerHTML = ''; const centerX = innerWidth / 2; const centerY = innerHeight / 2; collagePhotos.forEach((src, index) => { const image = document.createElement('img'); image.src = src; image.alt = 'Memory collage photo'; image.style.left = `${Math.random() * innerWidth}px`; image.style.top = `${Math.random() * innerHeight}px`; collage.appendChild(image); const t = index / (collagePhotos.length - 1) * Math.PI * 2; const x = centerX + 150 * Math.pow(Math.sin(t), 3); const y = centerY - (120 * Math.cos(t) - 48 * Math.cos(2 * t) - 22 * Math.cos(3 * t)); gsap.to(image, { left: x - 36, top: y - 36, rotation: Math.random() * 24 - 12, duration: 1.2 + index * .07, delay: index * .08, ease: 'back.out(1.5)' }); }); gsap.to(collageTitle, { opacity: 1, delay: 2, duration: 1 }); gsap.to('#dashboardLink', { opacity: 1, delay: 2.5, duration: .7 }); }
greetingCard.addEventListener('click', () => { document.querySelector('#bookModal').classList.remove('is-hidden'); phaseLabel.textContent = 'PHOTO BOOK / ALWAYS US'; updatePage(); });
function updatePage() { const one = pageIndex * 2; document.querySelector('#photoOne').src = photos[one % photos.length]; document.querySelector('#photoTwo').src = photos[(one + 1) % photos.length]; document.querySelector('#pageNumber').textContent = `${String(pageIndex + 1).padStart(2, '0')} / 11`; document.querySelector('#pageMessage').textContent = messages[pageIndex]; gsap.fromTo('.photo-pair img', { opacity: 0, x: 20 }, { opacity: 1, x: 0, duration: .45, stagger: .1 }); }
document.querySelector('#nextPage').addEventListener('click', () => { pageIndex = (pageIndex + 1) % 11; updatePage(); }); document.querySelector('#previousPage').addEventListener('click', () => { pageIndex = (pageIndex + 10) % 11; updatePage(); });
function closeBook() { gsap.to('#bookModal .book', { opacity: 0, scale: .85, duration: .3, onComplete: () => { document.querySelector('#bookModal').classList.add('is-hidden'); document.querySelector('#bookModal .book').style.opacity = ''; document.querySelector('#bookModal .book').style.transform = ''; } }); }
document.querySelector('#closeBook').addEventListener('click', closeBook); document.querySelector('#closeBookButton').addEventListener('click', closeBook); document.querySelector('#restart').addEventListener('click', startSequence);
document.querySelector('#dashboardLink').addEventListener('click', () => { experience.classList.add('is-hidden'); giftDashboard.classList.remove('is-hidden'); });
document.querySelector('#dashboardBack').addEventListener('click', () => { giftDashboard.classList.add('is-hidden'); experience.classList.remove('is-hidden'); });
document.querySelectorAll('[data-gift-tab]').forEach(tab => tab.addEventListener('click', () => { document.querySelectorAll('[data-gift-tab], .gift-panel').forEach(item => item.classList.remove('active')); tab.classList.add('active'); document.querySelector(`#${tab.dataset.giftTab}Gift`).classList.add('active'); }));
document.querySelector('#dashboardLetter').addEventListener('click', () => document.querySelector('#dashboardNote').classList.add('revealed'));

const momentsViewer = document.querySelector('#momentsViewer');
const momentsVideo = document.querySelector('#momentsVideo');
const momentCounter = document.querySelector('#momentCounter');
let momentIndex = 0;
const momentFiles = ['moment.mp4', 'moment2.mp4', 'moment3.mp4', 'moment4.mp4', 'moment5.mp4', 'moment6.mp4', 'moment7.mp4', 'moment9.mp4', 'funny1.mp4', 'funny2.mp4', 'funny3.mp4'];
function playMoment(index) { momentIndex = index % momentFiles.length; momentsVideo.src = momentFiles[momentIndex]; momentsVideo.load(); momentCounter.textContent = `${String(momentIndex + 1).padStart(2, '0')} / ${String(momentFiles.length).padStart(2, '0')}`; momentsVideo.play().catch(() => {}); }
document.querySelector('#teddyButton').addEventListener('click', () => { momentsViewer.classList.remove('is-hidden'); playMoment(0); });
momentsVideo.addEventListener('ended', () => playMoment(momentIndex + 1));
function closeMoments() { momentsVideo.pause(); momentsVideo.removeAttribute('src'); momentsVideo.load(); momentsViewer.classList.add('is-hidden'); }
document.querySelector('#momentsClose').addEventListener('click', closeMoments); document.querySelector('#momentsBackdrop').addEventListener('click', closeMoments);

const videoGallery = document.createElement('div');
videoGallery.className = 'video-gallery';
videoGallery.innerHTML = Array.from({ length: 17 }, (_, index) => `<button class="video-card" data-video="video${index + 1}.mp4"><video src="video${index + 1}.mp4" muted preload="metadata"></video><span>video ${String(index + 1).padStart(2, '0')} <b>play ↗</b></span></button>`).join('');
document.querySelector('#seventeenGift').appendChild(videoGallery);
const videoLightbox = document.createElement('div');
videoLightbox.className = 'video-lightbox is-hidden';
videoLightbox.innerHTML = '<div class="video-lightbox-backdrop"></div><div class="video-player"><button class="video-close" aria-label="Close video">×</button><video controls autoplay playsinline></video><span class="video-caption"></span></div>';
document.body.appendChild(videoLightbox);
const lightboxVideo = videoLightbox.querySelector('video');
document.querySelectorAll('.video-card').forEach(card => card.addEventListener('click', () => { lightboxVideo.src = card.dataset.video; videoLightbox.querySelector('.video-caption').textContent = `seventeen memories / ${card.dataset.video}`; videoLightbox.classList.remove('is-hidden'); lightboxVideo.play().catch(() => {}); }));
function closeVideo() { lightboxVideo.pause(); lightboxVideo.removeAttribute('src'); lightboxVideo.load(); videoLightbox.classList.add('is-hidden'); }
videoLightbox.querySelector('.video-close').addEventListener('click', closeVideo); videoLightbox.querySelector('.video-lightbox-backdrop').addEventListener('click', closeVideo);
const imageLightbox = document.createElement('div');
imageLightbox.className = 'image-lightbox is-hidden';
imageLightbox.innerHTML = '<div class="image-lightbox-backdrop"></div><div class="image-viewer"><button class="image-close" aria-label="Close picture">×</button><img alt="Expanded birthday memory"><span class="image-caption"></span></div>';
document.body.appendChild(imageLightbox);
const expandedImage = imageLightbox.querySelector('img');
document.querySelectorAll('#seventeenGift .dashboard-gallery img').forEach((image, index) => image.addEventListener('click', () => { expandedImage.src = image.src; expandedImage.alt = image.alt; imageLightbox.querySelector('.image-caption').textContent = `seventeen memories / ${String(index + 1).padStart(2, '0')}`; imageLightbox.classList.remove('is-hidden'); }));
function closeImage() { imageLightbox.classList.add('is-hidden'); expandedImage.removeAttribute('src'); }
imageLightbox.querySelector('.image-close').addEventListener('click', closeImage); imageLightbox.querySelector('.image-lightbox-backdrop').addEventListener('click', closeImage);

const canvas = document.querySelector('#sceneCanvas'); const context = canvas.getContext('2d'); const glyphs = 'アカサタナハマヤラワ0123456789♡✦'; let drops = [];
function resizeCanvas() { canvas.width = innerWidth * devicePixelRatio; canvas.height = innerHeight * devicePixelRatio; context.setTransform(devicePixelRatio, 0, 0, devicePixelRatio, 0, 0); drops = Array.from({ length: Math.ceil(innerWidth / 18) }, () => Math.random() * innerHeight / 18); }
function drawRain() { context.fillStyle = 'rgba(9, 4, 17, .13)'; context.fillRect(0, 0, innerWidth, innerHeight); context.font = '13px DM Mono'; drops.forEach((drop, index) => { const x = index * 18; context.fillStyle = index % 5 === 0 ? '#ffb0d3' : '#ff559e'; context.fillText(glyphs[Math.floor(Math.random() * glyphs.length)], x, drop * 18); drops[index] = drop * 18 > innerHeight && Math.random() > .975 ? 0 : drop + .55; }); requestAnimationFrame(drawRain); }
addEventListener('resize', resizeCanvas); resizeCanvas(); drawRain();
