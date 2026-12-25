const $ = (s, el = document) => el.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const store = (k, v) => v === undefined ? JSON.parse(localStorage.getItem('aq.' + k) || 'null') : localStorage.setItem('aq.' + k, JSON.stringify(v));
const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };

let lang = store('lang') || 'bn';
const TEXT = {
  bn: { brand: 'কুরআন শুনে শিখুন', letters: 'বর্ণ', harakat: 'হারাকাত', surah: 'শুনে পড়ুন', listen: 'শুনে চিনুন', spell: 'বানান অনুশীলন',
    speed: 'গতি', repeat: 'পুনরাবৃত্তি', stop: 'থামান', play: 'শুনুন', playAll: 'পুরো আয়াত', forms: 'শুরুতে · মাঝে · শেষে',
    record: '🎙 নিজে বলুন', stopRec: '⏹ রেকর্ড শেষ', mine: 'আমার কণ্ঠ', pick: 'শব্দটি কোন বর্ণ দিয়ে শুরু?', again: '🔊 আবার শুনুন', next: 'পরেরটি →',
    right: '✓ সঠিক!', wrong: '✗ আবার চেষ্টা করুন', score: 'স্কোর', tiles: 'ধাপ ১: হরকতসহ সাজান', type: 'ধাপ ২: নিজে লিখুন', typeHint: 'শুধু বর্ণগুলো লিখুন (হরকত ছাড়া)',
    check: 'যাচাই করুন', clear: 'মুছুন', show: 'উত্তর দেখুন', loading: 'লোড হচ্ছে…', fail: 'আনা যায়নি। ইন্টারনেট সংযোগ দেখে আবার চেষ্টা করুন।',
    human: 'সব অডিও মানুষের তিলাওয়াত; কম্পিউটার-কণ্ঠ নেই। আলাদা বর্ণের ক্বারী-রেকর্ডিং এখনো যুক্ত হয়নি, তাই কুরআনের শব্দে বর্ণটি শুনুন।', inWords: 'কুরআনের শব্দে শুনুন', noExample: 'এই অংশে উদাহরণ নেই।', micFail: 'মাইক্রোফোন ব্যবহার করা যায়নি।',
    teacher: 'এটি অনুশীলনের সহায়ক, যোগ্য কুরআন শিক্ষকের বিকল্প নয়। মাখরাজ ও তাজবীদ শিক্ষকের কাছে শুনিয়ে ঠিক করুন।',
    credits: 'কুরআনের টেক্সট, শব্দ-অডিও ও অনুবাদ: Quran.com (Quran Foundation)। আয়াত তিলাওয়াত: মিশারি রাশিদ আল-আফাসি।' },
  en: { brand: 'Learn Quran by Listening', letters: 'Letters', harakat: 'Vowel marks', surah: 'Read along', listen: 'Hear & pick', spell: 'Spelling practice',
    speed: 'Speed', repeat: 'Repeat', stop: 'Stop', play: 'Listen', playAll: 'Whole ayah', forms: 'Start · middle · end',
    record: '🎙 Say it', stopRec: '⏹ Stop recording', mine: 'My voice', pick: 'Which letter does the word start with?', again: '🔊 Hear again', next: 'Next →',
    right: '✓ Correct!', wrong: '✗ Try again', score: 'Score', tiles: 'Level 1: arrange with vowel marks', type: 'Level 2: type it yourself', typeHint: 'Type the letters only (no vowel marks)',
    check: 'Check', clear: 'Clear', show: 'Show answer', loading: 'Loading…', fail: 'Could not load. Check your internet connection and try again.',
    human: 'All audio is human recitation; there is no computer voice. Recordings of single letters by a Qari are not added yet, so hear each letter inside Quran words.', inWords: 'Hear it in Quran words', noExample: 'No example in this selection.', micFail: 'Could not use the microphone.',
    teacher: 'This is a practice aid, not a replacement for a qualified Quran teacher. Have a teacher check your makhraj and tajweed.',
    credits: 'Quran text, word audio and translation: Quran.com (Quran Foundation). Ayah recitation: Mishary Rashid Alafasy.' },
};
const t = k => TEXT[lang][k];
const L = x => ({ id: x[0], ch: x[1], say: x[2], name: lang === 'bn' ? x[3] : x[4], makhraj: lang === 'bn' ? x[5] : x[6] });

/* ---------- audio: human recordings only, never a computer voice ---------- */
let player = new Audio(), run = 0;

function stop() { run++; player.pause(); document.querySelectorAll('.playing').forEach(e => e.classList.remove('playing')); }

function playOne(item) {
  return new Promise(done => {
    player.src = item.url; player.playbackRate = +$('#speed').value;
    player.onended = player.onpause = done;
    player.onerror = () => { $('#notice').hidden = false; $('#notice').textContent = t('fail'); done(); };
    player.play().catch(done);
  });
}
// items: [{url, el?}], el is highlighted while it plays
async function play(items) {
  stop(); const mine = run, times = +$('#repeat').value;
  for (let n = 0; n < times; n++) for (const item of items) {
    if (mine !== run) return;
    item.el?.classList.add('playing');
    await playOne(item);
    item.el?.classList.remove('playing');
    await new Promise(r => setTimeout(r, 350));
  }
}

/* ---------- record own voice ---------- */
let recorder = null;
function recorderUI(box) {
  box.innerHTML = `<button type="button" class="rec">${t('record')}</button> <audio controls hidden aria-label="${t('mine')}"></audio>`;
  const btn = $('.rec', box), out = $('audio', box);
  btn.onclick = async () => {
    if (recorder?.state === 'recording') return recorder.stop();
    try {
      stop();
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true }), chunks = [];
      recorder = new MediaRecorder(stream);
      recorder.ondataavailable = e => chunks.push(e.data);
      recorder.onstop = () => { stream.getTracks().forEach(x => x.stop()); out.src = URL.createObjectURL(new Blob(chunks, { type: recorder.mimeType })); out.hidden = false; btn.textContent = t('record'); };
      recorder.start(); btn.textContent = t('stopRec');
    } catch { btn.textContent = t('micFail'); }
  };
}

/* ---------- Quran data ---------- */
const cache = {};
async function surah(id) {
  const key = id + lang;
  if (cache[key]) return cache[key];
  const r = await fetch(`https://api.quran.com/api/v4/verses/by_chapter/${id}?words=true&word_fields=text_uthmani&language=${lang}&per_page=50`);
  if (!r.ok) throw new Error(r.status);
  const pad = n => String(n).padStart(3, '0');
  return cache[key] = (await r.json()).verses.map(v => ({
    n: v.verse_number,
    url: `https://verses.quran.com/Alafasy/mp3/${pad(id)}${pad(v.verse_number)}.mp3`,
    words: v.words.filter(w => w.char_type_name === 'word').map(w => ({ ar: w.text_uthmani, tr: w.transliteration?.text, mean: w.translation?.text, url: 'https://audio.qurancdn.com/' + w.audio_url })),
  }));
}
function surahSelect(id) {
  return `<select id="surah">${SURAHS.map(([n, ar, en]) => `<option value="${n}" ${n == id ? 'selected' : ''}>${n}. ${en} — ${ar}</option>`).join('')}</select>`;
}
// every word of Al-Fatihah and Juz Amma, used as recited examples for letters and vowel marks
const allWords = async () => (await Promise.all(SURAHS.map(([n]) => surah(n)))).flat().flatMap(v => v.words);

const SEATS = { 'ء': 'ءأإؤئ\u0654', 'ا': 'اٱ' };
const isLetter = (c, ch) => (SEATS[ch] || ch).includes(c);
const MARKS = { '\u0652': '[\u0652\u06E1]', '\u064B': '[\u064B\u08F0]', '\u064C': '[\u064C\u08F1]', '\u064D': '[\u064D\u08F2]' };
const hasMark = (w, ch, mark) => clusters(w.ar).some(c => (isLetter(c[0], ch) || [...c].some(x => ch === 'ء' && x === '\u0654')) && [...mark].every(m => new RegExp(MARKS[m] || m).test(c)));
// up to n different words, those beginning with the letter first
const examples = (words, ch, n = 6) => {
  const seen = new Set(), uniq = words.filter(w => !seen.has(w.ar) && seen.add(w.ar));
  const first = uniq.filter(w => isLetter(w.ar[0], ch)), rest = uniq.filter(w => !isLetter(w.ar[0], ch) && [...w.ar].some(c => isLetter(c, ch)));
  return [...first, ...rest].slice(0, n);
};
const wordButtons = list => `<div class="words rtl">${list.map((w, j) => `<button type="button" class="word" data-w="${j}"><span class="ar big">${esc(w.ar)}</span><small dir="ltr">${esc(w.tr)}</small><small dir="ltr">${esc(w.mean)}</small></button>`).join('')}</div>`;
const bindWords = (el, list) => el.querySelectorAll('.word').forEach(b => b.onclick = () => play([{ url: list[b.dataset.w].url, el: b }]));

/* ---------- views ---------- */
const views = {
  async letters(app, alive) {
    const done = new Set(store('heard') || []);
    app.innerHTML = `<p class="hint">${t('human')}</p><div id="detail" class="card" hidden></div><div class="grid rtl">${LETTERS.map((x, i) => { const l = L(x); return `<button type="button" class="tile ${done.has(l.id) ? 'done' : ''}" data-i="${i}"><span class="ar big">${l.ch}</span><span>${esc(l.name)}</span></button>`; }).join('')}</div>`;
    app.querySelectorAll('.tile').forEach(b => b.onclick = async () => {
      const l = L(LETTERS[b.dataset.i]), d = $('#detail'), z = '\u200D';
      // alif, dal, dhal, ra, zay, waw join only to the letter before; hamza never joins
      const forms = l.ch === 'ء' ? 'ء' : 'ادذرزو'.includes(l.ch) ? `${l.ch} · ${z}${l.ch} · ${z}${l.ch}` : `${l.ch}${z} · ${z}${l.ch}${z} · ${z}${l.ch}`;
      d.hidden = false;
      d.innerHTML = `<div class="ar huge">${l.ch}</div><h2>${esc(l.name)}</h2><p>${esc(l.makhraj)}</p><p><small>${t('forms')}</small><br><span class="ar big" dir="rtl">${forms}</span></p><p>${t('inWords')}</p><div id="ex">${t('loading')}</div><div id="recbox"></div>`;
      recorderUI($('#recbox'));
      const box = $('#ex');
      allWords().then(words => {
        if (!alive() || !box.isConnected) return;
        const list = examples(words, l.ch);
        box.innerHTML = wordButtons(list); bindWords(box, list);
      }).catch(() => { box.textContent = t('fail'); });
      done.add(l.id); store('heard', [...done]); b.classList.add('done');
      d.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    });
  },

  async harakat(app, alive) {
    const cur = +(store('letter') ?? 1), ch = LETTERS[cur][1];
    app.innerHTML = `<p class="hint">${t('human')}</p><div class="chips rtl">${LETTERS.map((x, i) => x[1] === 'ا' ? '' : `<button type="button" class="ar ${i === cur ? 'on' : ''}" data-i="${i}">${x[1]}</button>`).join('')}</div><div id="marks">${t('loading')}</div><div id="recbox"></div>`;
    app.querySelectorAll('.chips button').forEach(b => b.onclick = () => { store('letter', +b.dataset.i); render(); });
    recorderUI($('#recbox'));
    const words = await allWords(); if (!alive()) return;
    const lists = HARAKAT.map(([m]) => { const seen = new Set(); return words.filter(w => hasMark(w, ch, m) && !seen.has(w.ar) && seen.add(w.ar)).slice(0, 4); });
    $('#marks').innerHTML = HARAKAT.map(([m, bn, en], i) => `<section class="card" data-m="${i}"><h3><span class="ar big">${(ch === 'ء' ? (m === '\u0650' || m === '\u064D' ? 'إ' : 'أ') : ch) + m}</span> ${lang === 'bn' ? bn : en}</h3>${lists[i].length ? wordButtons(lists[i]) : `<p class="hint">${t('noExample')}</p>`}</section>`).join('');
    app.querySelectorAll('section[data-m]').forEach(sec => bindWords(sec, lists[sec.dataset.m]));
  },

  async surah(app, alive) {
    const id = store('surah') || 1;
    app.innerHTML = `${surahSelect(id)}<div id="ayahs">${t('loading')}</div><div id="recbox"></div>`;
    $('#surah').onchange = e => { store('surah', +e.target.value); render(); };
    recorderUI($('#recbox'));
    const verses = await surah(id); if (!alive()) return;
    $('#ayahs').innerHTML = verses.map((v, i) => `<section class="card" data-v="${i}"><div class="words rtl">${v.words.map((w, j) => `<button type="button" class="word" data-w="${j}"><span class="ar big">${esc(w.ar)}</span><small dir="ltr">${esc(w.tr)}</small><small dir="ltr">${esc(w.mean)}</small></button>`).join('')}</div><button type="button" class="all">▶ ${t('playAll')} ${v.n}</button></section>`).join('');
    app.querySelectorAll('section[data-v]').forEach(sec => {
      const v = verses[sec.dataset.v];
      sec.querySelectorAll('.word').forEach(b => b.onclick = () => play([{ url: v.words[b.dataset.w].url, el: b }]));
      $('.all', sec).onclick = () => play([{ url: v.url, el: sec }]);
    });
  },

  async listen(app, alive) {
    app.innerHTML = `<p class="card">${t('loading')}</p>`;
    const words = await allWords(); if (!alive()) return;
    const pool = LETTERS.filter(x => x[1] !== 'ا' && words.some(w => isLetter(w.ar[0], x[1])));
    let score = 0, total = 0;
    const round = () => {
      const opts = shuffle(pool).slice(0, 4), ans = L(opts[Math.random() * 4 | 0]);
      const word = shuffle(words.filter(w => isLetter(w.ar[0], ans.ch)))[0];
      let tried = false;
      app.innerHTML = `<div class="card center"><p>${t('pick')}</p><button type="button" class="primary" id="again">${t('again')}</button><div class="grid rtl four">${opts.map(o => `<button type="button" class="tile" data-ch="${o[1]}"><span class="ar huge">${o[1]}</span></button>`).join('')}</div><p id="res" role="status">${t('score')}: ${score}/${total}</p><button type="button" id="next">${t('next')}</button></div>`;
      const say = () => play([{ url: word.url }]);
      $('#again').onclick = say; $('#next').onclick = () => { round(); $('#again').click(); };
      app.querySelectorAll('.tile').forEach(b => b.onclick = () => {
        const ok = b.dataset.ch === ans.ch;
        if (!tried) { tried = true; total++; if (ok) score++; }
        b.classList.add(ok ? 'ok' : 'bad');
        $('#res').innerHTML = `${ok ? `${t('right')} <span class="ar big">${esc(word.ar)}</span>` : t('wrong')} — ${t('score')}: ${score}/${total}`;
      });
    };
    round();
  },

  async spell(app, alive) {
    const id = store('surah') || 1, level = store('level') || 'tiles';
    app.innerHTML = `${surahSelect(id)}<div class="chips"><button type="button" data-l="tiles" class="${level === 'tiles' ? 'on' : ''}">${t('tiles')}</button><button type="button" data-l="type" class="${level === 'type' ? 'on' : ''}">${t('type')}</button></div><div id="quiz">${t('loading')}</div>`;
    $('#surah').onchange = e => { store('surah', +e.target.value); render(); };
    app.querySelectorAll('[data-l]').forEach(b => b.onclick = () => { store('level', b.dataset.l); render(); });
    const words = (await surah(id)).flatMap(v => v.words); if (!alive()) return;
    let pos = Math.min(store('pos.' + id) || 0, words.length - 1);
    const ask = () => {
      const w = words[pos], target = level === 'tiles' ? clusters(w.ar) : [...bare(w.ar)];
      // level 1 offers the word's own letters; level 2 offers the full keyboard
      const keys = level === 'tiles' ? shuffle(target) : [...'ضصثقفغعهخحجدشسيبلاتنمكطئءؤرىةوزظذأإآ'];
      let typed = [];
      $('#quiz').innerHTML = `<div class="card center"><small>${pos + 1} / ${words.length}</small><br><button type="button" class="primary" id="again">${t('again')}</button><p>${esc(w.mean)}</p>${level === 'type' ? `<p class="hint">${t('typeHint')}</p>` : ''}<div id="out" class="ar huge" dir="rtl"></div><div class="keys rtl">${keys.map((k, i) => `<button type="button" class="ar" data-i="${i}">${esc(k)}</button>`).join('')}</div><p><button type="button" id="del">⌫</button> <button type="button" id="clear">${t('clear')}</button> <button type="button" class="primary" id="check">${t('check')}</button> <button type="button" id="show">${t('show')}</button></p><p id="res" role="status"></p><button type="button" id="next">${t('next')}</button></div>`;
      const q = $('#quiz'), say = () => play([{ url: w.url }]);
      const paint = () => {
        $('#out').textContent = typed.map(i => keys[i]).join('') || '﹍';
        q.querySelectorAll('.keys button').forEach(b => b.disabled = level === 'tiles' && typed.includes(+b.dataset.i));
        $('#res').textContent = '';
      };
      q.querySelectorAll('.keys button').forEach(b => b.onclick = () => { typed.push(+b.dataset.i); paint(); });
      $('#del').onclick = () => { typed.pop(); paint(); };
      $('#clear').onclick = () => { typed = []; paint(); };
      $('#again').onclick = say;
      $('#check').onclick = () => { $('#res').textContent = typed.map(i => keys[i]).join('') === target.join('') ? t('right') : t('wrong'); };
      $('#show').onclick = () => { $('#res').innerHTML = `<span class="ar huge">${esc(w.ar)}</span>`; };
      $('#next').onclick = () => { pos = (pos + 1) % words.length; store('pos.' + id, pos); ask(); say(); };
      paint();
    };
    ask();
  },
};

// a base letter together with the marks written on it
const clusters = s => s.match(/\P{M}\p{M}*/gu).filter(c => c.trim());
// letters only: keep hamza written on a carrier-less seat, drop marks, tatweel and small Quranic signs
const bare = s => s.replace(/\u0640\u064E?\u0654/g, 'ء').normalize('NFC').replace(/[\p{M}\u0640\u06E5\u06E6\s]/gu, '').replace(/ٱ/g, 'ا');

/* ---------- shell ---------- */
const route = () => views[location.hash.slice(1)] ? location.hash.slice(1) : 'letters';
let renderId = 0;
async function render() {
  stop(); if (recorder?.state === 'recording') recorder.stop();
  const mine = ++renderId, alive = () => mine === renderId, name = route(), app = $('#app');
  document.documentElement.lang = lang;
  document.querySelectorAll('[data-t]').forEach(e => e.textContent = t(e.dataset.t));
  $('#lang').textContent = lang === 'bn' ? 'English' : 'বাংলা';
  $('#nav').innerHTML = Object.keys(views).map(v => `<a href="#${v}" class="${v === name ? 'on' : ''}">${t(v)}</a>`).join('');
  $('#notice').hidden = true;
  try { await views[name](app, alive); }
  catch (e) { console.error(e); if (alive()) app.insertAdjacentHTML('beforeend', `<p class="card">${t('fail')}</p>`); }
}
$('#lang').onclick = () => { lang = lang === 'bn' ? 'en' : 'bn'; store('lang', lang); render(); };
$('#stop').onclick = stop;
addEventListener('hashchange', render);
render();
