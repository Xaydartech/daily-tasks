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

Do not change `androidId` after people have installed the app. Phones would treat it as a different app.

## Set up once

1. **Website:** Settings > Pages > Source > **GitHub Actions**.
2. **Signing key:** Settings > Secrets and variables > Actions > add `KEYSTORE_PASSWORD` and `KEYSTORE_BASE64` from the private key file.
3. **Google sign-in,** at https://console.firebase.google.com
   1. Create a project.
   2. Authentication > Sign-in method > turn on **Google**.
   3. Authentication > Settings > Authorised domains > add the website's domain, such as `xaydartech.github.io`.
   4. Firestore Database > create it in production mode, then paste `firebase/firestore.rules` into its **Rules** tab and publish. These rules keep each person's data private.
   5. Project settings > add a **Web** app. Put its `firebaseConfig` values into `firebase/web-config.json`, with double quotes around every name.
   6. Project settings > add an **Android** app with package name `com.xaydartech.dailytasks` and this SHA-1:
      `25:C4:44:EF:71:83:6D:F3:BC:84:E0:A8:66:85:EA:57:A2:FD:60:FF`
      Download `google-services.json` and upload it to the `firebase` folder.
4. **Actions** tab > Website and APK > **Run workflow**.

Until step 3 is done, everything works except sign-in, and tasks stay on each device.

## Run it on a computer

Install Node.js 24, then run `npm install` and `npm run dev` and open http://localhost:3000.
