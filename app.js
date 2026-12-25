const $ = (s, el = document) => el.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const store = (k, v) => v === undefined ? JSON.parse(localStorage.getItem('aq.' + k) || 'null') : localStorage.setItem('aq.' + k, JSON.stringify(v));
const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };

let lang = store('lang') || 'bn';
const TEXT = {
  bn: { brand: 'কুরআন শুনে শিখুন', start: 'আলিফ বা তা', meet: '১. বর্ণের নাম', voweled: '২. হরকতসহ', join: '৩. জোড়া লাগান', quizme: '৪. শুনে বেছে নিন', silent: 'যে ধাপের রেকর্ডিং নেই, সেটি শুধু দেখানো হয়; পুরো শব্দটি শেষে শোনা যাবে।', tap: 'যেকোনো বর্ণে ক্লিক করে শুনুন।', inExample: 'আলাদা ধ্বনির রেকর্ডিং এখনো নেই। এই শব্দের শুরুতে শুনুন:', noPlay: 'অডিও বাজানো যায়নি। আবার ক্লিক করুন বা অন্য ব্রাউজারে খুলুন।', noVoice: 'এই ডিভাইসে আরবি কণ্ঠ নেই, তাই বর্ণের নাম বাজছে না।', computerName: 'বর্ণের নাম কম্পিউটার-কণ্ঠে; উচ্চারণ শিক্ষকের কাছে যাচাই করুন।', readAll: 'সব বর্ণ পড়ুন', notYet: 'এই ধ্বনি এখনো রেকর্ড হয়নি।', reciterIs: 'কণ্ঠ:', unchecked: 'যাচাই বাকি', needMore: 'অনুশীলনের জন্য আরও রেকর্ডিং দরকার।', course: 'কোর্স', month: 'মাস', week: 'সপ্তাহ', day: 'দিন', draft: '১৮০ দিনের এই পরিকল্পনা খসড়া; কোনো কুরআন শিক্ষক এখনো যাচাই করেননি।', progress: 'অগ্রগতি', cont: 'চালিয়ে যান', done: 'পাঠ শেষ করেছি', isDone: '✓ সম্পন্ন', quiz: 'মাসিক কুইজ', submit: 'জমা দিন', passed: 'উত্তীর্ণ', failed: 'উত্তীর্ণ হতে ৭০% লাগবে', answerAll: 'সব প্রশ্নের উত্তর দিন', soon: 'যোগ্য শিক্ষকের যাচাইয়ের পর যুক্ত হবে', hearLetters: 'এই পাঠের বর্ণ শুনুন', prev: '← আগেরটি', letters: 'বর্ণ', harakat: 'হারাকাত', surah: 'শুনে পড়ুন', listen: 'শুনে চিনুন', spell: 'বানান অনুশীলন',
    speed: 'গতি', repeat: 'পুনরাবৃত্তি', stop: 'থামান', play: 'শুনুন', playAll: 'পুরো আয়াত', forms: 'শুরুতে · মাঝে · শেষে',
    record: '🎙 নিজে বলুন', stopRec: '⏹ রেকর্ড শেষ', mine: 'আমার কণ্ঠ', pick: 'শব্দটি কোন বর্ণ দিয়ে শুরু?', again: '🔊 আবার শুনুন', next: 'পরেরটি →',
    right: '✓ সঠিক!', wrong: '✗ আবার চেষ্টা করুন', score: 'স্কোর', tiles: 'ধাপ ১: হরকতসহ সাজান', type: 'ধাপ ২: নিজে লিখুন', typeHint: 'শুধু বর্ণগুলো লিখুন (হরকত ছাড়া)',
    check: 'যাচাই করুন', clear: 'মুছুন', show: 'উত্তর দেখুন', loading: 'লোড হচ্ছে…', fail: 'আনা যায়নি। ইন্টারনেট সংযোগ দেখে আবার চেষ্টা করুন।',
    human: 'কুরআনের অডিও মানুষের তিলাওয়াত; বর্ণের নাম কম্পিউটার-কণ্ঠে। আলাদা বর্ণের ক্বারী-রেকর্ডিং এখনো যুক্ত হয়নি, তাই কুরআনের শব্দে বর্ণটি শুনুন।', inWords: 'কুরআনের শব্দে শুনুন', noExample: 'এই অংশে উদাহরণ নেই।', micFail: 'মাইক্রোফোন ব্যবহার করা যায়নি।',
    teacher: 'এটি অনুশীলনের সহায়ক, যোগ্য কুরআন শিক্ষকের বিকল্প নয়। মাখরাজ ও তাজবীদ শিক্ষকের কাছে শুনিয়ে ঠিক করুন।',
    credits: 'কুরআনের টেক্সট, শব্দ-অডিও ও অনুবাদ: Quran.com (Quran Foundation)। আয়াত তিলাওয়াত: মিশারি রাশিদ আল-আফাসি। বর্ণের ধ্বনি: Hijaiyah dataset, Aaz M Hafidz Azis (CC BY 4.0), ছাঁটা ও ভলিউম ঠিক করা; যাচাই বাকি।' },
  en: { brand: 'Learn Quran by Listening', start: 'Alif Ba Ta', meet: '1. Letter names', voweled: '2. With vowel marks', join: '3. Join them', quizme: '4. Hear and choose', silent: 'Steps without a recording are shown but not spoken; the whole word plays at the end.', tap: 'Click any letter to listen.', inExample: 'This sound is not recorded on its own yet. Hear it at the start of this word:', noPlay: 'The audio could not play. Click again or try another browser.', noVoice: 'This device has no Arabic voice, so letter names cannot play.', computerName: 'Letter names use a computer voice; check pronunciation with a teacher.', readAll: 'Read all letters', notYet: 'This sound has not been recorded yet.', reciterIs: 'Voice:', unchecked: 'not yet verified', needMore: 'More recordings are needed for this practice.', course: 'Course', month: 'Month', week: 'Week', day: 'Day', draft: 'This 180-day plan is a draft that no Quran teacher has reviewed yet.', progress: 'Progress', cont: 'Continue', done: 'Mark lesson complete', isDone: '✓ Completed', quiz: 'Monthly quiz', submit: 'Submit', passed: 'Passed', failed: 'You need 70% to pass', answerAll: 'Answer every question', soon: 'Added after review by a qualified teacher', hearLetters: 'Hear the letters in this lesson', prev: '← Previous', letters: 'Letters', harakat: 'Vowel marks', surah: 'Read along', listen: 'Hear & pick', spell: 'Spelling practice',
    speed: 'Speed', repeat: 'Repeat', stop: 'Stop', play: 'Listen', playAll: 'Whole ayah', forms: 'Start · middle · end',
    record: '🎙 Say it', stopRec: '⏹ Stop recording', mine: 'My voice', pick: 'Which letter does the word start with?', again: '🔊 Hear again', next: 'Next →',
    right: '✓ Correct!', wrong: '✗ Try again', score: 'Score', tiles: 'Level 1: arrange with vowel marks', type: 'Level 2: type it yourself', typeHint: 'Type the letters only (no vowel marks)',
    check: 'Check', clear: 'Clear', show: 'Show answer', loading: 'Loading…', fail: 'Could not load. Check your internet connection and try again.',
    human: 'Quran audio is human recitation; letter names use a computer voice. Recordings of single letters by a Qari are not added yet, so hear each letter inside Quran words.', inWords: 'Hear it in Quran words', noExample: 'No example in this selection.', micFail: 'Could not use the microphone.',
    teacher: 'This is a practice aid, not a replacement for a qualified Quran teacher. Have a teacher check your makhraj and tajweed.',
    credits: 'Quran text, word audio and translation: Quran.com (Quran Foundation). Ayah recitation: Mishary Rashid Alafasy. Letter sounds: Hijaiyah dataset by Aaz M Hafidz Azis (CC BY 4.0), trimmed and volume adjusted; not yet verified.' },
};
const t = k => TEXT[lang][k];
const L = x => ({ id: x[0], ch: x[1], say: x[2], name: lang === 'bn' ? x[3] : x[4], makhraj: lang === 'bn' ? x[5] : x[6] });

/* ---------- audio: human recordings; computer voice only for unrecorded letter names ---------- */
let player = new Audio(), run = 0;

function stop() { run++; player.pause(); window.speechSynthesis?.cancel(); document.querySelectorAll('.playing').forEach(e => e.classList.remove('playing')); }

// computer voice, used only for letter names that have no recording yet
const arabicVoice = () => window.speechSynthesis?.getVoices().find(v => /^ar([-_]|$)/i.test(v.lang));
window.speechSynthesis?.getVoices(); // voices load lazily; ask early
function playOne(item) {
  return new Promise(done => {
    if (item.name) {
      const voice = arabicVoice();
      if (!voice) { $('#notice').hidden = false; $('#notice').textContent = t('noVoice'); return done(); }
      const u = new SpeechSynthesisUtterance(item.name);
      u.voice = voice; u.lang = voice.lang; u.rate = +$('#speed').value * 0.7; u.onend = u.onerror = done;
      return speechSynthesis.speak(u);
    }
    if (!item.url) return setTimeout(done, 900); // a spelling step with no recording is shown, not spoken
    player.src = item.url; player.playbackRate = +$('#speed').value;
    player.onended = player.onpause = done;
    player.onerror = () => { $('#notice').hidden = false; $('#notice').textContent = t('fail'); done(); };
    player.play().catch(e => { if (e.name !== 'AbortError') { $('#notice').hidden = false; $('#notice').textContent = `${t('noPlay')} (${e.name})`; } done(); });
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
const bindWords = (el, list) => el.querySelectorAll('.word').forEach(b => b.onclick = () => spellOut(b, list[b.dataset.w]));

// one step per written letter: its name and vowel mark, with the teacher's recording when one matches exactly
const MARK_NAMES = { '\u064E': ['যবর', 'fatha'], '\u0650': ['যের', 'kasra'], '\u064F': ['পেশ', 'damma'], '\u0652': ['সুকূন', 'sukun'], '\u06E1': ['সুকূন', 'sukun'], '\u0651': ['তাশদীদ', 'shadda'],
  '\u064B': ['দুই যবর', 'fathatan'], '\u064D': ['দুই যের', 'kasratan'], '\u064C': ['দুই পেশ', 'dammatan'], '\u0670': ['খাড়া যবর', 'dagger alif'], '\u0653': ['মাদ্দ', 'madd'] };
function spelling(word, sounds) {
  return clusters(word).map(c => {
    const hamza = /[ءأإؤئ\u0654]/.test(c), base = c.replace(/\u0640/g, '')[0];
    const letter = LETTERS.find(x => x[1] === (hamza ? 'ء' : base === 'ٱ' ? 'ا' : base === 'ى' ? 'ي' : base));
    const marks = [...c].filter(x => MARK_NAMES[x]);
    const vowel = VOWELS.find(([, m]) => marks.length === 1 && marks[0] === m);
    const key = letter && (vowel ? `${letter[0]}-${vowel[0]}` : marks.every(m => m === '\u0652' || m === '\u06E1') ? `${letter[0]}-name` : null);
    const name = letter ? L(letter).name : base === 'ة' ? (lang === 'bn' ? 'গোল তা' : 'Ta marbuta') : '';
    return { text: c, label: [name, ...marks.map(m => MARK_NAMES[m][li()])].filter(Boolean).join(' + '), url: sounds[key] && 'audio/letters/' + sounds[key] };
  });
}
async function spellOut(button, word) {
  stop(); const mine = run, { sounds } = await manifest();
  if (mine !== run || !button.isConnected) return;
  document.querySelector('.spellout')?.remove();
  const steps = spelling(word.ar, sounds), box = document.createElement('div');
  box.className = 'spellout';
  box.innerHTML = `<div class="words rtl">${steps.map(x => `<span class="step"><span class="ar big">${esc(x.text)}</span><small dir="ltr">${esc(x.label)}</small></span>`).join('')}</div>${steps.some(x => !x.url) ? `<p class="hint">${t('silent')}</p>` : ''}`;
  button.parentElement.after(box);
  play([...steps.map((x, i) => ({ url: x.url, el: box.querySelectorAll('.step')[i] })), { url: word.url, el: button }]);
}

/* ---------- views ---------- */
// same six-month outline as the SkillDev course; months without material stay locked
const MONTHS = [['আরবি বর্ণমালা ও স্বরচিহ্ন', 'Arabic letters and vowel marks'], ['যুক্তবর্ণ ও পড়া', 'Joining letters and reading'], ['মাখরাজুল হুরূফ', 'Makharij al-Huruf'], ['সিফাত ও তাজবীদ', 'Sifat and Tajweed'], ['উন্নত তাজবীদ', 'Applied Tajweed'], ['সাবলীল তিলাওয়াত', 'Fluent Quran reading']];
const li = () => lang === 'bn' ? 0 : 1;
const lessonText = l => ({ title: l[li() * 2], body: l[li() * 2 + 1] });
const completed = () => new Set(store('lessons') || []);
const withArabic = s => esc(s).replace(/[\u0600-\u06FF]+(?: [\u0600-\u06FF]+)*/g, x => `<bdi class="ar">${x}</bdi>`);
const allLessons = () => COURSE.flatMap((m, i) => m.lessons.map((_, j) => `${i}-${j}`));

// teacher recordings, unpacked from the ZIP made by record.html
let manifestLoad;
const manifest = () => manifestLoad ||= fetch('audio/letters/manifest.json', { cache: 'no-cache' }).then(r => r.ok ? r.json() : null).catch(() => null).then(m => m || { sounds: {} });

const startsWith = (w, ch, mark) => {
  const first = clusters(w.ar)[0];
  return isLetter(first[0], ch === 'ا' && mark ? 'ء' : ch) && (!mark || (first.includes(mark) && !first.includes('\u0651')));
};
// shortest word first, so the opening sound is easy to hear
const exampleFor = (words, ch, mark) => words.filter(w => startsWith(w, ch, mark)).sort((a, b) => a.ar.length - b.ar.length)[0];
let playOnOpen = false;

// every letter name in order; els are the on-screen letters to highlight
const readAll = async els => { const { sounds } = await manifest(); play(LETTERS.map((x, i) => { const file = sounds[`${x[0]}-name`]; return { ...(file ? { url: 'audio/letters/' + file } : { name: x[2] }), el: els[i] }; })); };
const readAllButton = () => `<p><button type="button" class="primary" id="readall">▶ ${t('readAll')}</button></p>`;

const views = {
  async start(app, alive) {
    const m = await manifest(); if (!alive()) return;
    const wordsReady = allWords().catch(() => []);
    const url = id => m.sounds[id] && 'audio/letters/' + m.sounds[id];
    const cur = +(store('start') ?? 0), letter = LETTERS[cur], id = letter[0];
    const tile = (sid, text, label) => `<button type="button" class="tile ${url(sid) ? '' : 'missing'}" data-s="${sid}"><span class="ar huge">${text}</span><span>${label}</span></button>`;
    const pair = [syllable(letter[1], '\u064E'), syllable('ت', '\u064E')];
    app.innerHTML = `${m.reciter ? `<p class="hint">${t('reciterIs')} ${esc(m.reciter)}${m.verified ? '' : ` (${t('unchecked')})`}</p>` : ''}
      ${readAllButton()}<div class="chips rtl">${LETTERS.map((x, i) => `<button type="button" class="ar ${i === cur ? 'on' : ''}" data-i="${i}">${x[1]}</button>`).join('')}</div><div id="msg" role="status" class="card center">${t('tap')}</div>
      <section class="card center"><h3>${t('meet')}</h3>${url(id + '-name') ? '' : `<p class="hint">${t('computerName')}</p>`}<div class="grid">${tile(id + '-name', letter[1], esc(L(letter).name))}</div></section>
      <section class="card"><h3>${t('voweled')}</h3><div class="grid rtl">${VOWELS.map(([v, mark, bn, en]) => tile(`${id}-${v}`, syllable(letter[1], mark), lang === 'bn' ? bn : en)).join('')}</div></section>
      <section class="card center"><h3>${t('join')}</h3><p class="ar huge" dir="rtl">${pair[0]} + ${pair[1]} = ${pair.join('')}</p><button type="button" class="primary" id="joined">🔊 ${t('play')}</button></section>
      <section class="card center" id="drill"><h3>${t('quizme')}</h3></section><div id="recbox"></div>`;
    const missing = () => { $('#msg').textContent = t('notYet'); };
    app.querySelectorAll('[data-i]').forEach(b => b.onclick = () => { store('start', +b.dataset.i); playOnOpen = true; render(); });
    const hearTile = async b => {
      const sid = b.dataset.s;
      if (url(sid)) return play([{ url: url(sid), el: b }]);
      if (sid.endsWith('-name')) return play([{ name: letter[2], el: b }]);
      const mark = VOWELS.find(([v]) => sid.endsWith('-' + v))?.[1];
      const word = exampleFor(await wordsReady, letter[1], mark);
      if (!b.isConnected) return;
      if (!word) return missing();
      $('#msg').innerHTML = `${t('inExample')} <div class="ar huge" dir="rtl">${esc(word.ar)}</div><small dir="ltr">${esc(word.tr)} · ${esc(word.mean)}</small>`;
      play([{ url: word.url, el: b }]);
    };
    app.querySelectorAll('[data-s]').forEach(b => b.onclick = () => hearTile(b));
    if (playOnOpen) { playOnOpen = false; hearTile($(`[data-s="${id}-name"]`)); }
    $('#joined').onclick = () => { const both = [url(id + '-fatha'), url('ta-fatha')]; both.every(Boolean) ? play(both.map(u => ({ url: u }))) : missing(); };
    recorderUI($('#recbox'));
    $('#readall').onclick = () => readAll(app.querySelectorAll('[data-i]'));
    const have = VOWELS.filter(([v]) => url(`${id}-${v}`)), drill = $('#drill');
    if (have.length < 2) return drill.insertAdjacentHTML('beforeend', `<p class="hint">${t('needMore')}</p>`);
    const round = () => {
      const answer = shuffle(have)[0];
      drill.innerHTML = `<h3>${t('quizme')}</h3><button type="button" class="primary" data-again>${t('again')}</button><div class="grid rtl">${have.map(([v, mark]) => `<button type="button" class="tile" data-v="${v}"><span class="ar huge">${syllable(letter[1], mark)}</span></button>`).join('')}</div><p role="status"></p><button type="button" data-next>${t('next')}</button>`;
      const hear = () => play([{ url: url(`${id}-${answer[0]}`) }]);
      $('[data-again]', drill).onclick = hear;
      $('[data-next]', drill).onclick = () => { round(); $('[data-again]', drill).click(); };
      drill.querySelectorAll('[data-v]').forEach(b => b.onclick = () => { const ok = b.dataset.v === answer[0]; b.classList.add(ok ? 'ok' : 'bad'); $('[role=status]', drill).textContent = ok ? t('right') : t('wrong'); });
    };
    round();
  },

  course(app) {
    const lessons = completed(), ticked = new Set(store('days') || []), scores = store('quiz') || {};
    // a day is done when ticked, or when its lesson is completed or its quiz passed
    const isDone = (no, to = '') => ticked.has(no) || (to.startsWith('lesson-') && lessons.has(to.slice(7))) || (to.startsWith('quiz-') && scores[to.slice(5)] >= 70);
    const open = PLAN.flat().map((x, i) => [i + 1, x[2]]).filter(([, to]) => to);
    const count = open.filter(([no, to]) => isDone(no, to)).length, next = open.find(([no, to]) => !isDone(no, to));
    const day = ([bn, en, to], no) => `<li>${to ? `<input type="checkbox" data-day="${no}" ${isDone(no, to) ? 'checked' : ''} aria-label="${t('day')} ${no}">` : ''} <b>${t('day')} ${no}</b> ${to ? `<a href="#${to}">${withArabic(lang === 'bn' ? bn : en)}</a>` : `<span>${withArabic(lang === 'bn' ? bn : en)}</span>`}</li>`;
    app.innerHTML = `<p><a class="button" href="#start">${t('start')} →</a></p><div class="card"><b>${t('progress')}: ${count}/${open.length}</b><progress max="${open.length}" value="${count}"></progress><p class="hint">${t('draft')}</p>${next ? `<a class="button primary" href="#${next[1]}">${t('cont')}: ${t('day')} ${next[0]} →</a>` : ''}</div>` +
      MONTHS.map((title, m) => `<details class="card" ${next && Math.ceil(next[0] / 30) === m + 1 ? 'open' : ''}><summary><b>${t('month')} ${m + 1}: ${title[li()]}</b></summary>${PLAN[m][0][2] ? '' : `<p class="hint">${t('soon')}</p>`}${[0, 7, 14, 22].map((from, w) => `<h3>${t('week')} ${m * 4 + w + 1}</h3><ul class="lessons">${PLAN[m].slice(from, [7, 14, 22, 30][w]).map((x, k) => day(x, m * 30 + from + k + 1)).join('')}</ul>`).join('')}</details>`).join('');
    app.querySelectorAll('[data-day]').forEach(b => b.onchange = () => { const set = new Set(store('days') || []); set[b.checked ? 'add' : 'delete'](+b.dataset.day); store('days', [...set]); render(); });
  },

  lesson(app, alive, [m, n]) {
    const l = COURSE[m]?.lessons[n]; if (!l) return views.course(app);
    const { title, body } = lessonText(l), id = `${m}-${n}`, ids = allLessons(), at = ids.indexOf(id);
    const letters = [...new Set((body.match(/(?<![\u0600-\u06FF])[\u0621-\u064A](?![\u0600-\u06FF])/g) || []))];
    app.innerHTML = `<article class="card"><p><a href="#course">${t('course')}</a> · ${t('month')} ${+m + 1}</p><h2>${withArabic(title)}</h2><div class="body">${withArabic(body)}</div></article>` +
      (letters.length ? `<div class="card"><p>${t('hearLetters')}</p><div class="chips rtl">${letters.map(c => `<button type="button" class="ar" data-c="${c}">${c}</button>`).join('')}</div><div id="ex"></div></div>` : '') +
      `<div id="recbox"></div><p>${at > 0 ? `<a class="button" href="#lesson-${ids[at - 1]}">${t('prev')}</a> ` : ''}<button type="button" class="primary" id="done">${completed().has(id) ? t('isDone') : t('done')}</button> <a class="button" href="#${at + 1 < ids.length ? 'lesson-' + ids[at + 1] : 'course'}">${t('next')}</a></p>`;
    recorderUI($('#recbox'));
    $('#done').onclick = e => { store('lessons', [...completed().add(id)]); e.target.textContent = t('isDone'); };
    app.querySelectorAll('[data-c]').forEach(b => b.onclick = async () => {
      const box = $('#ex'); box.textContent = t('loading');
      try {
        const list = examples(await allWords(), b.dataset.c);
        if (!alive()) return;
        box.innerHTML = wordButtons(list); bindWords(box, list);
      } catch { box.textContent = t('fail'); }
    });
  },

  quiz(app, alive, [m]) {
    if (!COURSE[m]) return views.course(app);
    const [titles, questions] = COURSE[m].quiz;
    // question text and options are written once, in the course's own wording
    app.innerHTML = `<form class="card"><h2>${titles[li()]}</h2>${questions.map(([q, opts], i) => `<fieldset><legend>${withArabic(q)}</legend>${opts.map((o, j) => `<label><input type="radio" name="q${i}" value="${j}"> ${withArabic(o)}</label>`).join('')}</fieldset>`).join('')}<button class="primary">${t('submit')}</button> <a class="button" href="#course">${t('course')}</a><p id="res" role="status"></p></form>`;
    $('form', app).onsubmit = e => {
      e.preventDefault();
      const picked = questions.map((_, i) => e.target.elements['q' + i].value);
      if (picked.includes('')) return $('#res').textContent = t('answerAll');
      const right = questions.filter((q, i) => +picked[i] === q[2]).length, pct = Math.round(right * 100 / questions.length);
      app.querySelectorAll('fieldset').forEach((f, i) => { f.className = +picked[i] === questions[i][2] ? 'ok' : 'bad'; });
      store('quiz', { ...store('quiz'), [m]: Math.max(pct, (store('quiz') || {})[m] || 0) });
      $('#res').textContent = `${right}/${questions.length} (${pct}%): ${pct >= 70 ? t('passed') : t('failed')}`;
    };
  },

  async letters(app, alive) {
    const done = new Set(store('heard') || []);
    app.innerHTML = `<p class="hint">${t('human')}</p>${readAllButton()}<div id="detail" class="card" hidden></div><div class="grid rtl">${LETTERS.map((x, i) => { const l = L(x); return `<button type="button" class="tile ${done.has(l.id) ? 'done' : ''}" data-i="${i}"><span class="ar big">${l.ch}</span><span>${esc(l.name)}</span></button>`; }).join('')}</div>`;
    $('#readall').onclick = () => readAll(app.querySelectorAll('.tile'));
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
      manifest().then(m => {
        const file = m.sounds[`${l.id}-name`];
        if (box.isConnected) play([file ? { url: 'audio/letters/' + file, el: d } : { name: l.say, el: d }]);
      });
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
      bindWords(sec, v.words);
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
const parts = () => location.hash.slice(1).split('-');
const route = () => views[parts()[0]] ? parts()[0] : 'course';
const TABS = ['start', 'course', 'letters', 'harakat', 'surah', 'listen', 'spell'];
let renderId = 0;
async function render() {
  stop(); if (recorder?.state === 'recording') recorder.stop();
  const mine = ++renderId, alive = () => mine === renderId, name = route(), app = $('#app');
  document.documentElement.lang = lang;
  document.querySelectorAll('[data-t]').forEach(e => e.textContent = t(e.dataset.t));
  $('#lang').textContent = lang === 'bn' ? 'English' : 'বাংলা';
  $('#nav').innerHTML = TABS.map(v => `<a href="#${v}" class="${v === (['lesson', 'quiz'].includes(name) ? 'course' : name) ? 'on' : ''}">${t(v)}</a>`).join('');
  $('#notice').hidden = true;
  try { await views[name](app, alive, parts().slice(1)); }
  catch (e) { console.error(e); if (alive()) app.insertAdjacentHTML('beforeend', `<p class="card">${t('fail')}</p>`); }
}
$('#lang').onclick = () => { lang = lang === 'bn' ? 'en' : 'bn'; store('lang', lang); render(); };
$('#stop').onclick = stop;
addEventListener('hashchange', () => { scrollTo(0, 0); render(); });
render();
