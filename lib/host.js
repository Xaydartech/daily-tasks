// Connects the app (lib/app.js) to Google sign-in, cloud saving and phone notifications.
import { initializeApp } from 'firebase/app';
import { initializeAuth, indexedDBLocalPersistence, browserLocalPersistence, browserPopupRedirectResolver, onAuthStateChanged, GoogleAuthProvider, signInWithPopup, signInWithCredential, signOut } from 'firebase/auth';
import { initializeFirestore, persistentLocalCache, persistentMultipleTabManager, collection, doc, setDoc, deleteDoc, onSnapshot } from 'firebase/firestore';
import { Capacitor } from '@capacitor/core';
import { App } from '@capacitor/app';
import { LocalNotifications } from '@capacitor/local-notifications';
import { Filesystem, Directory } from '@capacitor/filesystem';
import { Share } from '@capacitor/share';
import { FirebaseAuthentication } from '@capacitor-firebase/authentication';

import CFG from '@/firebase/web-config.json';
import APP from '@/app.config.json';

const BUILD = Number(process.env.NEXT_PUBLIC_BUILD), SITE = process.env.NEXT_PUBLIC_SITE, APK = process.env.NEXT_PUBLIC_APK;
const native = Capacitor.isNativePlatform(), KEY = 'routine.v1', SKIP = 'routine.nosignin';
const get = k => { try { return localStorage.getItem(k); } catch { return null; } };
const put = (k, v) => { try { v == null ? localStorage.removeItem(k) : localStorage.setItem(k, v); } catch {} };

export function connectHost() {
let auth = null, db = null, account = null, authReady = Promise.resolve(null);
const canSignIn = !!CFG.apiKey && (!native || Capacitor.isPluginAvailable('FirebaseAuthentication'));
if (canSignIn) {
  const app = initializeApp(CFG);
  auth = initializeAuth(app, { persistence: [indexedDBLocalPersistence, browserLocalPersistence], ...(native ? {} : { popupRedirectResolver: browserPopupRedirectResolver }) });
  db = initializeFirestore(app, { localCache: persistentLocalCache({ tabManager: persistentMultipleTabManager() }) });
  authReady = new Promise(done => { const stop = onAuthStateChanged(auth, u => { account = u; stop(); done(u); }, () => done(null)); });
}

/* ---------- saving: the same small interface the app already uses ---------- */
const wrap = d => ({ id: d.id, exists: true, data: () => d.data(), metadata: d.metadata });
const store = uid => {
  const col = collection(db, 'users', uid, 'items');
  return {
    doc: id => ({ set: v => setDoc(doc(col, id), v), delete: () => deleteDoc(doc(col, id)) }),
    onSnapshot: (next, fail) => onSnapshot(col, { includeMetadataChanges: true }, s => next({ docs: s.docs.map(wrap), metadata: s.metadata }), fail)
  };
};
window.claude = {
  use: async name => {
    const u = await authReady;
    if (!u) return null;
    if (name === 'user') return { id: async () => u.uid };
    if (name === 'db') return { collection: () => store(u.uid) };
    return null;
  }
};

/* ---------- Google sign-in ---------- */
const MSG = {
  'auth/popup-closed-by-user': 'Sign-in was closed before it finished.',
  'auth/cancelled-popup-request': 'Sign-in was closed before it finished.',
  'auth/popup-blocked': 'Your browser blocked the Google window. Allow pop-ups for this site and try again.',
  'auth/unauthorized-domain': 'This website address is not on the approved list in Firebase yet.',
  'auth/network-request-failed': 'No internet connection. Connect and try again.',
  'auth/operation-not-allowed': 'Google sign-in is not turned on in Firebase yet.'
};
async function signIn() {
  if (native) {
    const r = await FirebaseAuthentication.signInWithGoogle();
    if (!r.credential?.idToken) throw new Error('Google did not return a sign-in.');
    await signInWithCredential(auth, GoogleAuthProvider.credential(r.credential.idToken));
  } else {
    const g = new GoogleAuthProvider();
    g.setCustomParameters({ prompt: 'select_account' });
    await signInWithPopup(auth, g);
  }
  put(SKIP, null);
  location.reload();
}
async function leave() {
  const d = (() => { try { return JSON.parse(get(KEY))?.dirty?.length; } catch { return 0; } })();
  if (d && !leave.sure) { leave.sure = true; return 'Some changes are still saving. Connect to the internet first, or tap again to sign out anyway.'; }
  if (native) { try { await FirebaseAuthentication.signOut(); await clearReminders(); } catch {} }
  await signOut(auth);
  put(KEY, null); put(KEY + '.fired', null); put(SKIP, null);
  location.reload();
}
const G = '<svg viewBox="0 0 24 24" width="21" height="21" aria-hidden="true"><path fill="#4285F4" d="M23 12.300c0-.8-.1-1.600-.2-2.300H12v4.500h6.200a5.300 5.300 0 01-2.300 3.500v2.900h3.700c2.200-2 3.400-5 3.400-8.600z"/><path fill="#34A853" d="M12 23.500c3.100 0 5.700-1 7.600-2.800l-3.700-2.900c-1 .7-2.300 1.100-3.900 1.100-3 0-5.500-2-6.400-4.700H1.800v3A11.500 11.500 0 0012 23.500z"/><path fill="#FBBC05" d="M5.600 14.200a7 7 0 010-4.400v-3H1.800a11.500 11.500 0 000 10.400z"/><path fill="#EA4335" d="M12 5.100c1.700 0 3.200.6 4.400 1.700l3.300-3.300A11.500 11.500 0 001.800 6.800l3.800 3C6.500 7.100 9 5.100 12 5.100z"/></svg>';
async function run(btn, err, fn) {
  btn.disabled = true; err.textContent = '';
  try { const m = await fn(); if (m) err.textContent = m; }
  catch (e) { if (!/cancel/i.test(e?.message || '') || e?.code) err.textContent = MSG[e?.code] || 'Sign-in did not work. ' + (e?.message || 'Try again.'); }
  btn.disabled = false;
}
function gate() {
  const d = document.createElement('div');
  d.id = 'gate';
  d.innerHTML = `<style>#gate{position:fixed;inset:0;z-index:50;background:var(--bg);display:grid;place-items:center;padding:28px;overflow:auto}#gate>div{width:min(360px,100%);text-align:center}#gate img{width:92px;height:92px;border-radius:26px;box-shadow:var(--shadow);margin-bottom:26px}#gate h1{margin-bottom:10px}.gbtn{display:flex;align-items:center;justify-content:center;gap:12px;width:100%;min-height:56px;border-radius:19px;background:var(--card);color:var(--ink);box-shadow:var(--shadow);font-weight:600;font-size:17px;margin-top:30px}.gbtn:disabled{opacity:.5}#gate .link{margin-top:14px;color:var(--sub)}</style>
  <div><img src="icon-192.png" alt=""><h1></h1><p class="sub">Sign in to keep your tasks and history safe on all your devices.</p><button class="gbtn">${G}Continue with Google</button><p class="err" role="alert"></p><button class="link">Use without an account</button></div>`;
  d.querySelector('h1').textContent = APP.name;
  document.body.append(d);
  d.querySelector('.gbtn').onclick = e => run(e.currentTarget, d.querySelector('.err'), signIn);
  d.querySelector('.link').onclick = () => { put(SKIP, '1'); d.remove(); };
}
function accountCard() {
  const el = document.getElementById('hostAccount');
  if (!el) return;
  const rows = [];
  if (canSignIn) rows.push(account
    ? `<li><div><b id="acN"></b><small id="acE"></small></div><button class="btn" id="acOut">Sign out</button></li>`
    : `<li><div><b>Not signed in</b><small>Your tasks are only on this device</small></div><button class="btn" id="acIn">Sign in</button></li>`);
  if (!native && APK) rows.push(`<li><div><b>Android app</b><small>Download it to your phone</small></div><a class="btn" style="display:inline-flex;align-items:center;text-decoration:none;color:inherit" href="${APK}">Download</a></li>`);
  if (!rows.length) return;
  el.innerHTML = `<p class="gt">Account</p><div class="card"><ul>${rows.join('')}</ul><p class="err" id="acErr" role="alert" style="margin:0 0 12px"></p></div>`;
  const q = i => el.querySelector(i);
  if (account && canSignIn) { q('#acN').textContent = account.displayName || 'Signed in'; q('#acE').textContent = account.email || ''; q('#acOut').onclick = e => run(e.currentTarget, q('#acErr'), leave); }
  else if (canSignIn) q('#acIn').onclick = e => run(e.currentTarget, q('#acErr'), signIn);
}

/* ---------- phone notifications ---------- */
let last = '', asked = false;
const num = s => { let h = 7; for (const c of s) h = (h * 31 + c.charCodeAt(0)) | 0; return Math.abs(h) % 2147483646 + 1; };
async function clearReminders() { const p = await LocalNotifications.getPending(); if (p.notifications.length) await LocalNotifications.cancel({ notifications: p.notifications.map(n => ({ id: n.id })) }); }
async function reminders(list, { sound }) {
  if (!native) return;
  const pick = list.slice(0, 200), sig = JSON.stringify([pick, sound]);
  if (sig === last) return;
  try {
    let p = await LocalNotifications.checkPermissions();
    if (pick.length && p.display !== 'granted' && !asked) { asked = true; p = await LocalNotifications.requestPermissions(); }
    if (p.display !== 'granted') return;
    last = sig;
    await LocalNotifications.createChannel({ id: 'reminders', name: 'Reminders', importance: 4, vibration: true });
    await LocalNotifications.createChannel({ id: 'quiet', name: 'Quiet reminders', importance: 2 });
    await clearReminders();
    if (pick.length) await LocalNotifications.schedule({ notifications: pick.map(r => ({ id: num(r.id), title: r.title, body: r.body, channelId: sound ? 'reminders' : 'quiet', schedule: { at: new Date(r.at), allowWhileIdle: true } })) });
  } catch (e) { last = ''; console.error('reminders', e); }
}
/* ---------- files: phones cannot download from inside an app, so Android's own menu opens the file or saves it ---------- */
async function saveFile(name, bytes) { // false when the person closes the menu without choosing
  let s = '';
  for (let i = 0; i < bytes.length; i += 32768) s += String.fromCharCode(...bytes.subarray(i, i + 32768));
  const { uri } = await Filesystem.writeFile({ path: name, data: btoa(s), directory: Directory.Cache });
  try { await Share.share({ title: name, files: [uri], dialogTitle: 'Save or open your report' }); return true; }
  catch (e) { if (/cancel/i.test(e?.message || '')) return false; throw e; }
}
window.appHost = { native, reminders, ...(native ? { saveFile } : {}) };

/* ---------- back button, updates, offline ---------- */
if (native) {
  App.addListener('backButton', () => {
    const open = [...document.querySelectorAll('dialog[open]')].pop();
    if (open) return open.close();
    if (!document.getElementById('gate') && location.hash && location.hash !== '#today') return document.querySelector('#nav [data-t=today]').click();
    App.minimizeApp();
  });
  if (SITE) fetch(SITE + 'version.json', { cache: 'no-store' }).then(r => r.json()).then(v => {
    if (!(v.build > BUILD) || !APK) return;
    const b = document.createElement('div');
    b.className = 'card';
    b.style.cssText = 'display:flex;align-items:center;gap:12px;padding:12px 12px 12px 20px;margin-bottom:16px';
    b.innerHTML = '<p style="flex:1;font-weight:500">A new version is ready</p><button class="btn">Update</button>';
    b.querySelector('button').onclick = () => window.open(APK, '_system');
    document.getElementById('v-today').prepend(b);
  }).catch(() => {});
} else if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js').catch(() => {});

return async () => {
  const u = await authReady;
  if (canSignIn && !u && !get(SKIP)) gate();
  accountCard();
};
}
