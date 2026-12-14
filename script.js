<script>
const liens = document.querySelectorAll('nav a');
const parties = [...document.querySelectorAll('#accueil, section')];
function suivre(){
  let id = 'accueil';
  parties.forEach(s => { if (s.getBoundingClientRect().top < innerHeight / 2) id = s.id; });
  liens.forEach(a => a.getAttribute('href') === '#' + id ? a.setAttribute('aria-current','true') : a.removeAttribute('aria-current'));
  document.body.classList.toggle('bas', scrollY > innerHeight * .5);
}
function incliner(){
  document.documentElement.style.setProperty('--angle', -Math.atan2(innerHeight, innerWidth * .43) * 180 / Math.PI + 'deg');
}
addEventListener('scroll', suivre);
addEventListener('resize', incliner);
suivre(); incliner();

const boutons = document.querySelectorAll('.filtres button');
boutons.forEach(b => b.onclick = () => {
  boutons.forEach(x => x.setAttribute('aria-pressed', x === b));
  document.querySelectorAll('.projets article').forEach(a => a.hidden = b.dataset.f !== 'tout' && a.dataset.c !== b.dataset.f);
});

const ecran = document.getElementById('chargement');
const toile = ecran.querySelector('canvas');
const ctx = toile.getContext('2d');
toile.width = innerWidth; toile.height = innerHeight;
const gouttes = Array.from({length: Math.ceil(innerWidth / 16)}, () => Math.random() * -40);
let n = 0;
const pluie = setInterval(() => {
  ctx.fillStyle = 'rgba(0,0,0,.12)';
  ctx.fillRect(0, 0, toile.width, toile.height);
  ctx.fillStyle = '#a4ff6b';
  ctx.font = '16px monospace';
  gouttes.forEach((y, i) => {
    ctx.fillText('01アイウエオカキクケコ'[Math.floor(Math.random() * 12)], i * 16, y * 16);
    gouttes[i] = y * 16 > toile.height && Math.random() > .95 ? 0 : y + 1;
  });
  n = Math.min(100, n + 2);
  document.getElementById('pourcent').textContent = n + ' %';
  if (n === 100) { ecran.classList.add('fini'); clearInterval(pluie); }
}, 50);
</script>
