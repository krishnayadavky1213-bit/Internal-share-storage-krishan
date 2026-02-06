const page1 = document.getElementById('page1'); const page2 = document.getElementById('page2'); const acceptBtn = document.getElementById('acceptBtn'); const rejectBtn = document.getElementById('rejectBtn'); const hearts = document.getElementById('hearts'); const music = document.getElementById('bgMusic');

let scale = 1;

acceptBtn.addEventListener('click', () => { page1.classList.add('hidden'); page2.classList.remove('hidden'); music.play(); startHearts(); });

rejectBtn.addEventListener('click', () => { rejectBtn.textContent = 'Please 🥺'; scale += 0.15; acceptBtn.style.transform = scale(${scale}); });

function startHearts(){ setInterval(() => { const heart = document.createElement('span'); heart.innerText = '❤️'; heart.style.left = Math.random()*100 + 'vw'; heart.style.fontSize = Math.random()*20 + 14 + 'px'; hearts.appendChild(heart);

setTimeout(() => heart.remove(), 6000);

}, 300); }
Write to Denish Yadav