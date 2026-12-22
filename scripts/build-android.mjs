// Creates the Android project in android/ from app.config.json, the icon and the built app in out/.
import sharp from 'sharp';
import { execSync } from 'node:child_process';
import { readFileSync as read, writeFileSync as write, existsSync, rmSync, readdirSync, copyFileSync, mkdirSync } from 'node:fs';

const app = JSON.parse(read('app.config.json', 'utf8')), n = Number(process.env.GITHUB_RUN_NUMBER || 1);
const gs = 'firebase/google-services.json', google = existsSync(gs) && JSON.parse(read(gs, 'utf8')).client?.some(c => c.client_info?.android_client_info?.package_name === app.androidId);
if (existsSync(gs) && !google) throw new Error(`firebase/google-services.json is not for ${app.androidId}. Add an Android app with exactly that package name in Firebase.`);
const plugins = ['@capacitor/app', '@capacitor/local-notifications', '@capacitor/filesystem', '@capacitor/share', ...(google ? ['@capacitor-firebase/authentication'] : [])];
write('capacitor.config.json', JSON.stringify({ appId: app.androidId, appName: app.name, webDir: 'out', backgroundColor: app.splashBackground, android: { includePlugins: plugins },
  plugins: { LocalNotifications: { smallIcon: 'ic_stat', iconColor: '#58B47C' }, FirebaseAuthentication: { skipNativeAuth: true, providers: ['google.com'] } } }, null, 2));
rmSync('android', { recursive: true, force: true });
execSync('npx cap add android', { stdio: 'inherit' });

const edit = (f, list) => { let s = read(f, 'utf8'); for (const [a, b] of list) { if (!s.includes(a)) throw new Error(`${f}: could not find ${a}`); s = s.replace(a, () => b); } write(f, s); };
const res = 'android/app/src/main/res/';
edit('android/variables.gradle', [['ext {', 'ext {\n    rgcfaIncludeGoogle = true']]);
edit('android/app/build.gradle', [
  ['versionCode 1', `versionCode ${n}`], ['versionName "1.0"', `versionName "1.${n}"`], ['minifyEnabled true', 'minifyEnabled false'],
  ['    buildTypes {\n        release {', `    signingConfigs {
        release {
            storeFile file(System.getenv("KEYSTORE_FILE"))
            storePassword System.getenv("KEYSTORE_PASSWORD")
            keyAlias "app"
            keyPassword System.getenv("KEYSTORE_PASSWORD")
        }
    }
    buildTypes {
        release {
            signingConfig signingConfigs.release`]]);
edit('android/app/src/main/AndroidManifest.xml', [['<uses-permission android:name="android.permission.INTERNET" />', '<uses-permission android:name="android.permission.INTERNET" />\n    <uses-permission android:name="android.permission.USE_EXACT_ALARM" />']]);
edit(res + 'values/styles.xml', [['<item name="android:background">@drawable/splash</item>', '<item name="windowSplashScreenBackground">@color/splash_background</item>\n        <item name="windowSplashScreenAnimatedIcon">@mipmap/ic_launcher_foreground</item>\n        <item name="postSplashScreenTheme">@style/AppTheme.NoActionBar</item>']]);
write(res + 'values/splash_background.xml', `<?xml version="1.0" encoding="utf-8"?>\n<resources><color name="splash_background">${app.splashBackground}</color></resources>\n`);
write(res + 'values/ic_launcher_background.xml', `<?xml version="1.0" encoding="utf-8"?>\n<resources><color name="ic_launcher_background">${app.iconBackground}</color></resources>\n`);
mkdirSync(res + 'drawable', { recursive: true });
write(res + 'drawable/ic_stat.xml', '<vector xmlns:android="http://schemas.android.com/apk/res/android" android:width="24dp" android:height="24dp" android:viewportWidth="24" android:viewportHeight="24"><path android:fillColor="#FFFFFFFF" android:pathData="M12,2a10,10 0,1 0,0 20a10,10 0,1 0,0 -20zM10.6,16.6l-4.2,-4.2l1.7,-1.7l2.5,2.5l5.6,-5.8l1.7,1.7z"/></vector>');
rmSync(res + 'drawable-v24/ic_launcher_foreground.xml', { force: true });
rmSync(res + 'drawable/ic_launcher_background.xml', { force: true });
for (const d of readdirSync(res)) if (existsSync(res + d + '/splash.png')) rmSync(res + d + '/splash.png');

const src = existsSync('icon.png') ? 'icon.png' : 'icon.svg', clear = { r: 0, g: 0, b: 0, alpha: 0 };
const art = s => sharp(src, { density: 300 }).resize(s, s, { fit: 'contain', background: clear }).png().toBuffer();
for (const [d, k] of Object.entries({ mdpi: 1, hdpi: 1.5, xhdpi: 2, xxhdpi: 3, xxxhdpi: 4 })) {
  const dir = `${res}mipmap-${d}/`, F = 108 * k, L = 48 * k, a = await art(Math.round(F * 0.7)), b = await art(Math.round(L * 0.86));
  await sharp({ create: { width: F, height: F, channels: 4, background: clear } }).composite([{ input: a }]).png().toFile(dir + 'ic_launcher_foreground.png');
  for (const [f, r] of [['ic_launcher', L * 0.22], ['ic_launcher_round', L / 2]])
    await sharp(Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${L}" height="${L}"><rect width="${L}" height="${L}" rx="${r}" fill="${app.iconBackground}"/></svg>`)).composite([{ input: b }]).png().toFile(dir + f + '.png');
}
if (google) copyFileSync(gs, 'android/app/google-services.json');
console.log(`Android project ready: ${app.name} (${app.androidId}), version 1.${n}, Google sign-in ${google ? 'on' : 'off until firebase/google-services.json is added'}`);
