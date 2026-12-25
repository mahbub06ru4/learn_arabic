const $ = s => document.querySelector(s);
const say = m => { $('#msg').textContent = m; };
let db, recorder;
const clips = new Map();

const open = () => new Promise((ok, no) => { const r = indexedDB.open('aq-recordings', 1); r.onupgradeneeded = () => r.result.createObjectStore('clips'); r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error); });
const save = (id, blob) => new Promise((ok, no) => { const tx = db.transaction('clips', 'readwrite'); tx.objectStore('clips').put(blob, id); tx.oncomplete = ok; tx.onabort = () => no(tx.error); });
const load = () => new Promise((ok, no) => { const r = db.transaction('clips').objectStore('clips').openCursor(); r.onsuccess = () => { const c = r.result; if (!c) return ok(); clips.set(c.key, c.value); c.continue(); }; r.onerror = () => no(r.error); });

function paint(id) {
  const row = document.getElementById(id), audio = row.querySelector('audio'), blob = clips.get(id);
  if (blob) { audio.src = URL.createObjectURL(blob); audio.hidden = false; row.classList.add('has'); }
  $('#count').textContent = `${clips.size} / ${SOUNDS.length}`;
}

async function toggle(id, button) {
  if (recorder?.state === 'recording') { const same = recorder.id === id; recorder.stop(); if (same) return; }
  try {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true }), chunks = [];
    const rec = recorder = new MediaRecorder(stream);
    rec.id = id;
    rec.ondataavailable = e => chunks.push(e.data);
    rec.onstop = async () => {
      stream.getTracks().forEach(x => x.stop()); button.textContent = '🎙 রেকর্ড';
      const blob = new Blob(chunks, { type: rec.mimeType });
      if (!blob.size) return;
      clips.set(id, blob); paint(id);
      try { await save(id, blob); } catch { say('সংরক্ষণ করা যায়নি। পাতা বন্ধ করার আগে ZIP ডাউনলোড করুন।'); }
    };
    rec.start(); button.textContent = '⏹ থামান';
  } catch { say('মাইক্রোফোন ব্যবহার করা যায়নি। ব্রাউজারে অনুমতি দিন।'); }
}

async function exportZip() {
  const reciter = $('#reciter').value.trim();
  if (!reciter) return say('আগে ক্বারী/শিক্ষকের নাম লিখুন।');
  if (!clips.size) return say('এখনো কোনো রেকর্ডিং নেই।');
  const files = [], sounds = {};
  for (const [id, blob] of clips) {
    const name = `${id}.${blob.type.includes('mp4') ? 'm4a' : blob.type.includes('ogg') ? 'ogg' : 'webm'}`;
    sounds[id] = name;
    files.push({ name: 'audio/letters/' + name, data: new Uint8Array(await blob.arrayBuffer()) });
  }
  const manifest = { reciter, riwayah: 'Hafs an Asim', verified: false, sounds };
  files.push({ name: 'audio/letters/manifest.json', data: new TextEncoder().encode(JSON.stringify(manifest, null, 2)) });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob(zip(files), { type: 'application/zip' }));
  a.download = 'letter-recordings.zip'; a.click();
  say(`${clips.size}টি রেকর্ডিং ডাউনলোড হলো।`);
}

$('#list').innerHTML = SOUNDS.map(s => `<div class="card row" id="${s.id}"><span class="ar big">${s.text}</span><span>${s.hint}</span><button type="button">🎙 রেকর্ড</button><audio controls hidden></audio></div>`).join('');
document.querySelectorAll('.row button').forEach(b => b.onclick = () => toggle(b.parentElement.id, b));
$('#export').onclick = exportZip;
$('#reciter').value = localStorage.getItem('aq.reciter') || '';
$('#reciter').oninput = e => localStorage.setItem('aq.reciter', e.target.value);
open().then(async d => { db = d; await load(); SOUNDS.forEach(s => paint(s.id)); }).catch(() => say('এই ব্রাউজারে রেকর্ডিং সংরক্ষণ করা যাবে না। অন্য ব্রাউজার ব্যবহার করুন।'));
