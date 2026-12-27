# Push notification setup

Expo sends our notifications, but it needs permission from Google for Android phones and from Apple for iPhones.

Do `docs/EXPO_SETUP.md`, sections 1 and 2, first. The API needs no key for this.

*Checked against Expo's and Google's documentation on 2026-12-28. Button names may change.*

## 1. Add Firebase to our Google project

Firebase is the part of Google that delivers notifications. This can't be undone, but it is free and changes nothing for Google login.

1. Open the [Firebase console](https://console.firebase.google.com) with the Google account that has `ejaab-dev`.
2. Click to create a new project. At the bottom, click **Add Firebase to Google Cloud project**.
3. Choose `ejaab-dev` and follow the steps.
4. Turn **Google Analytics off**. We don't want Google to follow our users.

## 2. Add the Android app

1. On the project page, click the Android icon to add an app.
2. Package name: `app.ejaab`. Leave the rest empty.
3. Download `google-services.json` and put it in the main folder of `ejaab-mobile`, next to `app.json`.
4. Skip the other steps that Firebase shows.

This file has no secret and belongs in Git. The session that builds M2-23 connects it in `app.json`.

## 3. Give Expo the Android key

**This file is a secret.** Never put it in a project folder, in Git or in a chat.

1. In Firebase, open **Settings > Service accounts**.
2. Click **Generate new private key**, then **Generate key**. Save the file in `C:\ejaab-keys`.
3. On [expo.dev](https://expo.dev), open the project, then **Project settings > Credentials**.
4. Under **Android**, choose `app.ejaab`, or click **Add application identifier** and enter it.
5. Under **FCM V1 service account key**, click **Add a service account key**, upload the file and click **Save**.
6. Delete the file from your computer and empty the recycle bin. You can always make a new one.

## 4. iPhone

This needs the paid Apple account. Expo does it for you with the first iPhone build (`docs/EXPO_SETUP.md`, section 4). Answer **yes** to both questions:

- Setup Push Notifications for your project
- Generating a new Apple Push Notifications service key

## 5. Test it

Do this after M2-23 is built in this project:

1. Install a new development build and log in. Allow notifications.
2. In the table `push_tokens` in Neon, copy the token of your phone. Don't share it: whoever has it can send you notifications.
3. Open [Expo's test page](https://expo.dev/notifications), paste the token, write a text and send it.
4. It must arrive on your phone, also when the app is closed.

## Problems

| What you see | Cause and fix |
|---|---|
| Nothing arrives on Android, or `InvalidCredentials` | Do section 3 again |
| The app gets no token on Android | `google-services.json` is missing, or the build is older than the file. Make a new build |
| Nothing arrives on an iPhone | Run `eas credentials`, choose **iOS**, and set up the push key |
| `DeviceNotRegistered` | The app was removed, or notifications are off. Open the app and log in again |

## Sources

- [Set up notifications](https://docs.expo.dev/push-notifications/push-notifications-setup/) and [the Android key](https://docs.expo.dev/push-notifications/fcm-credentials/)
- [Add Firebase to a Google project](https://firebase.google.com/docs/projects/use-firebase-with-existing-cloud-project)
