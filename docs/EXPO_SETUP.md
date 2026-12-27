# Expo account and app key setup

Expo builds the app on its own servers, so you need no Mac. It also keeps the keys that sign the app, and sends our notifications.

You need this for Google and Apple login (M1-07, M1-08) and notifications (M2-23). Until then the free **Expo Go** app on your phone is enough.

*Checked against Expo's documentation on 2026-12-28. Button names and questions may change.*

## 1. Create the account

1. Sign up at [expo.dev](https://expo.dev/signup), with `admin@ejaab.app` if it works already.
2. Turn on two-step login in the account settings.
3. Stay on the **Free** plan. It has a limited number of builds each month and never charges you.

## 2. Connect the project

Do this when no Claude session is working in `ejaab-mobile`. In that folder, run:

```
bun add --global eas-cli
eas login
eas init
eas build:configure
```

- `eas init` asks to create a project for `ejaab`: answer yes.
- `eas build:configure` asks for the platform: choose **All**.

This changes `app.json` and creates `eas.json`. Neither has a secret. Put them on a new branch and merge it before the next slice, or ask Claude to do it.

## 3. Create the Android key

Google login needs the fingerprint of the key that signs the app.

1. Run `eas credentials` and choose **Android**, then **development**.
2. Choose **Keystore**, then to set up a new one. Let Expo generate it.
3. Copy the **SHA1 Fingerprint** that it shows.
4. Continue with section 4 of `docs/GOOGLE_SETUP.md` in `ejaab-api`.

Expo keeps the key. After the app is in the store, never delete it there.

## 4. Your own build (later)

Expo Go can't do Google login, and Apple login doesn't work there with our app ID. You then need our own version of it, a **development build**. The session that builds M1-07 adds what is missing in the project. Then:

- **Android:** run `eas build --platform android --profile development`. Open the link on your phone and install the app.
- **iPhone:** you need the paid Apple account (`docs/STORE_ACCOUNTS_SETUP.md`).
  1. Run `eas device:create` and open its link on your iPhone.
  2. Run `eas build --platform ios --profile development` and log in to Apple when it asks.
  3. On the iPhone, turn on **Settings > Privacy & Security > Developer Mode**.

Then start the project with `bun run start` as always, and open the new app instead of Expo Go. You need a new build only when Claude says so.

## Problems

| What you see | Cause and fix |
|---|---|
| `eas` is not recognized | Open a new terminal, or write `bunx eas-cli@latest` instead of `eas` |
| "Bundle identifier is not available" | Another Apple account has registered `app.ejaab`. Log in with the company's account |
| The build waits for a long time | Free builds wait in a queue. Try again later in the day |
| Google login fails in your build | The fingerprint in Google is not the one from section 3 |

## Sources

- [First build](https://docs.expo.dev/build/setup/)
- [Development builds](https://docs.expo.dev/develop/development-builds/create-a-build/) and [installing them on phones](https://docs.expo.dev/build/internal-distribution/)
- [How Expo keeps the keys](https://docs.expo.dev/app-signing/managed-credentials/)
