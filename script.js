/* ===== EDIT HERE ===== */
const CONFIG = {
    hello: "Today is your day. You are a great friend. I am so happy I know you.",
    note: ["Happy 14th birthday! I’m so happy you’re my friend. You make even ordinary days brighter.", "I hope this year brings you big laughs, good surprises and everything you’ve been wishing for. Keep being kind, funny and completely yourself.", "I hope today brings you all your favorite things and gives you happy memories to carry with you into the year ahead!"],
    sign: "From your friend, Ibrahim",
    wishes: ["I wish you a happy year.", "I wish you lots of fun.", "I hope your dreams come true.", "I wish you good friends.", "I hope you smile every day.", "I wish you yummy cake."]
};
/* ===================== */
const $ = s => document.querySelector(s), still = matchMedia('(prefers-reduced-motion:reduce)').matches;
const COLORS = ['#e9b4b6', '#f4cfc9', '#d98f9c', '#f3d9a4', '#a9bc9f', '#fff3e4'];
function bloom(c, r, delay = 0) {
    let s = '';
    [[r, 9, 0], [r * .7, 7, 22], [r * .43, 5, 8]].forEach(([l, n, o], k) => { for (let i = 0; i < n; i++)s += `<g transform="rotate(${i * 360 / n + o})"><path class="petal" style="transition-delay:${delay + k * .18 + i * .025}s" d="M0 0C${-l * .65} ${-l * .35} ${-l * .45} ${-l * 1.1} 0 ${-l}C${l * .45} ${-l * 1.1} ${l * .65} ${-l * .35} 0 0" fill="${c}" stroke="#b8924a" stroke-width=".8"/></g>` });
    return s + `<circle r="${r * .14}" fill="#c9a04f"/>`
}
const svg = (c) => `<svg viewBox="-60 -60 120 120" aria-hidden="true">${bloom(c, 55)}</svg>`;
document.querySelectorAll('[data-flower]').forEach(e => e.innerHTML = svg(e.dataset.flower));

/* bouquet: exactly 101 blooms, in a round spiral */
const spots = Array.from({ length: 101 }, (_, i) => { const r = 19 * Math.sqrt(i + .5), a = i * 2.39996; return [260 + 1.65 * r * Math.cos(a), 215 + r * Math.sin(a)] });
$('#bouquet').innerHTML = `<svg viewBox="-95 0 710 520">${spots.map(([x, y]) => `<path class="stem" pathLength="1" d="M260 480Q260 360 ${x} ${y}"/>`).join('')}${spots.map(([x, y], i) => `<g transform="translate(${x} ${y})"><g class="head" style="transition-delay:${i * .004}s">${bloom(COLORS[i % 6], 24)}</g></g>`).join('')}<path d="M260 420C180 370 180 455 260 425C340 455 340 370 260 420M260 425L225 505M260 425L295 505" fill="none" stroke="#b8924a" stroke-width="9" stroke-linecap="round"/></svg>`;

function burst() {
    if (still) return; for (let i = 0; i < 30; i++) {
        const p = document.createElement('i'); p.className = 'fall'; p.setAttribute('aria-hidden', 'true'); p.style.left = Math.random() * 100 + 'vw'; p.style.background = COLORS[i % 5]; document.body.append(p);
        p.animate([{ transform: 'translate(0,0) rotate(0)', opacity: 1 }, { transform: `translate(${Math.random() * 160 - 80}px,105vh) rotate(${Math.random() * 720}deg)`, opacity: .3 }], { duration: 1800 + Math.random() * 1200, delay: Math.random() * 300, easing: 'ease-in', fill: 'backwards' }).onfinish = () => p.remove()
    }
}

let timer;
function openBouquet() { clearTimeout(timer); $('#surprise').scrollIntoView(); timer = setTimeout(() => { $('#bouquet').classList.remove('closed'); $('#revealTitle').textContent = 'Here are 101 flowers for you'; $('#open').hidden = true; burst() }, still ? 0 : 250) }
$('#start').onclick = $('#open').onclick = openBouquet;

$('#title').innerHTML = $('#title').textContent.split(' ').map((w, i) => `<span class="word" style="animation-delay:${i * .14}s">${w}</span>`).join(' ');
$('#hello').textContent = CONFIG.hello;
CONFIG.note.forEach(t => { const p = document.createElement('p'); p.textContent = t; $('#note').append(p) });
$('#sign').textContent = CONFIG.sign;

['Cake for you!', 'Lots of luck for you!', 'A big smile for you!'].forEach((g, i) => { const b = document.createElement('button'); b.className = 'btn'; b.style.cssText = 'padding:12px clamp(8px,3vw,28px);white-space:nowrap;font-size:clamp(.8rem,3.8vw,1rem)'; b.textContent = '🎁 Gift ' + (i + 1); b.onclick = () => { $('#giftText').textContent = g; burst() }; $('#gifts').append(b) });
$('#replay').addEventListener('click', () => $('#giftText').textContent = '');

const candles = [];
function check() { const n = candles.filter(c => !c.classList.contains('out')).length; $('#cakeMsg').textContent = n == 14 ? '' : n ? `Candles left: ${n}` : 'Make a wish! Have a sweet year.'; if (!n) burst() }
for (let i = 0; i < 14; i++) { const c = document.createElement('button'); c.className = 'candle'; c.setAttribute('aria-label', `Blow out candle ${i + 1}`); c.setAttribute('aria-pressed', 'false'); c.onclick = () => { if (c.classList.contains('out')) return; c.classList.add('out'); c.setAttribute('aria-pressed', 'true'); check() }; candles.push(c); $('#candles').append(c) }
$('#blow').onclick = () => { if (candles.every(c => c.classList.contains('out'))) return; candles.forEach(c => { c.classList.add('out'); c.setAttribute('aria-pressed', 'true') }); check() };

CONFIG.wishes.forEach((w, i) => { const b = document.createElement('button'); b.className = 'wish closed'; b.innerHTML = svg(COLORS[i % 5]) + `Wish ${i + 1}`; b.onclick = () => { b.classList.remove('closed'); $('#wishText').textContent = w }; const a = (i / CONFIG.wishes.length) * 2 * Math.PI - Math.PI / 2; b.style.left = 50 + 36 * Math.cos(a) + '%'; b.style.top = 50 + 36 * Math.sin(a) + '%'; $('#garden').append(b) });
/* buds are partly open so they read as flowers */
const st = document.createElement('style'); st.textContent = '.wish.closed .petal{transform:scale(.6)!important;opacity:.85}'; document.head.append(st);

if ('IntersectionObserver' in window) { document.documentElement.classList.add('js'); const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); e.target.classList.remove('closed'); io.unobserve(e.target) } }), { threshold: .15 }); document.querySelectorAll('.reveal,#finale').forEach(e => io.observe(e)) } else $('#finale').classList.remove('closed');

$('#replay').onclick = () => { $('#bouquet').classList.add('closed'); $('#open').hidden = false; $('#revealTitle').textContent = 'I have flowers for you'; candles.forEach(c => { c.classList.remove('out'); c.setAttribute('aria-pressed', 'false') }); $('#cakeMsg').textContent = ''; $('#wishText').textContent = ''; document.querySelectorAll('.wish').forEach(b => b.classList.add('closed')); openBouquet() };
setTimeout(burstSoft, 600);
function burstSoft() { if (still) return; for (let i = 0; i < 9; i++) { const p = document.createElement('i'); p.className = 'fall'; p.style.left = Math.random() * 100 + 'vw'; p.style.background = COLORS[i % 3]; document.body.append(p); p.animate([{ transform: 'none', opacity: .8 }, { transform: `translate(60px,105vh) rotate(400deg)`, opacity: 0 }], { duration: 9000, delay: i * 500, fill: 'both' }).onfinish = () => p.remove() } }
