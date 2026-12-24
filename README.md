# Daily Tasks

A daily task, prayer, sleep and habit tracker: a website and an Android app made from one Next.js project.
Every change saved to the `main` branch rebuilds both by itself in a few minutes. Progress shows in the **Actions** tab.

- **Website:** Settings > Pages shows the address
- **Android app:** Releases > `app.apk`

## Change things

| To change | Do this |
|---|---|
| Tasks, categories, colours, icons, text size | In the app: Settings > Customise |
| App name | Edit `name` and `shortName` in `app.config.json` |
| App icon | Upload a square `icon.png` (1024 x 1024) next to `icon.svg` |
| Screens | Edit the files in `components` |
| How the app works | Edit `lib/app.js` |
| Styles | Edit `app/globals.css` |
| Monthly Excel report | Edit `lib/report.js` |

Do not change `androidId` after people have installed the app. Phones would treat it as a different app.

## Set up once

1. **Website:** Settings > Pages > Source > **GitHub Actions**.
2. **Signing key:** Settings > Secrets and variables > Actions > add `KEYSTORE_PASSWORD` and `KEYSTORE_BASE64` from the private key file.
3. **Google sign-in** is already set up in the Firebase project `daily-tasks-ea11d`: https://console.firebase.google.com/project/daily-tasks-ea11d
   - The files in `firebase` connect the website and the Android app to it. They are identifiers, not passwords.
   - `firebase/firestore.rules` is a copy of the rules that keep each person's data private and let in only the owner and the people the owner adds in Settings. Put the owner's email in place of `OWNER_EMAIL` when you publish it in the Firebase console.
4. **Actions** tab > Website and APK > **Run workflow**.

Until step 2 is done, the APK is a test build: Google sign-in will not work in it and it cannot be updated later.

## Run it on a computer

Install Node.js 24, then run `npm install` and `npm run dev` and open http://localhost:3000.
