# App store accounts setup

You need both accounts to publish the app. Apple's is also needed for Apple login, for notifications on iPhones, and to install our own build on an iPhone.

Start early: the checks can take weeks.

*Checked against Apple's and Google's documentation on 2026-12-28. Prices and button names may change.*

## Which kind of account

Open both **in the company's name** (DEC-188).

| | Company | Personal |
|---|---|---|
| Needs | A registered company, a D-U-N-S number and a website | Your own ID |
| Shown in the store | The company's name | Your legal name |
| Google's extra rule | None | 12 people must test the app for 14 days before you can publish |

If the company is not registered yet, do that first.

## The order

1. The company's registration papers.
2. The domain, with a working `admin@ejaab.app`: see `docs/DOMAIN_SETUP.md` in `ejaab-api`.
3. The D-U-N-S number (section 1).
4. **The website, live at `ejaab.app`.** Apple refuses an empty page, a page with very little on it, or a social media page. So M8-12, M8-13 and the website part of M8-10 come before Apple.
5. Google (section 2) and Apple (section 3).

## 1. D-U-N-S number

This free number proves that the company exists. Both stores ask for it.

1. Open [Apple's search page](https://developer.apple.com/enroll/duns-lookup/) and log in with your Apple account.
2. Enter the company's name and address **exactly** as in the registration papers.
3. If it is found, write down the number. If not, send the free request on the same page.
4. Dun & Bradstreet may call or email you. Keep the papers ready.

Apple says it takes up to 5 working days, plus 2 before Apple knows the number. Google says up to 30 days. Never pay a website that offers to do this for you.

## 2. Google Play Console

Cost: 25 US dollars, once. A prepaid card is not accepted.

1. Make a Google account for the company, or use the one that has the `ejaab-dev` project.
2. Open the [sign-up page](https://play.google.com/console/signup) and choose **Organization**.
3. Enter the D-U-N-S number, and the same name and address as before.
4. Enter the website, and `support@ejaab.app` as the developer email.
5. Confirm the email addresses and phone numbers with the codes you receive.
6. Pay, and send the papers that Google asks for.

**Google shows the company's name, address, D-U-N-S number, developer email and developer phone number to everyone.** Don't use your private phone number.

## 3. Apple Developer Program

Cost: 99 US dollars a year, or about that in your currency.

1. Use an Apple account with your **legal** first and last name and two-factor authentication. Its email should be `admin@ejaab.app`.
2. Open [Enroll](https://developer.apple.com/programs/enroll/) and click **Start your enrollment**.
3. Choose **Company / Organization**.
4. Enter the D-U-N-S number, the company's legal name and the website.
5. Say that you may sign contracts for the company. You must be its owner, or have its permission.
6. Wait for Apple's email or call. Then accept the agreement and pay.

## 4. Afterwards

1. Turn on two-step login for both accounts.
2. Write down when Apple's year ends. If you don't renew, the app disappears from the App Store.
3. Do `docs/APPLE_SETUP.md` in `ejaab-api`, for Apple login.
4. Don't create the app in the stores yet: that is M6-12.

## Problems

| What you see | Cause and fix |
|---|---|
| "Your organization is not listed as a legal entity" | The name is not exactly the registered one, or Dun & Bradstreet has the wrong company type. Email them with your papers |
| Apple refuses the website | It must be public, show real content and be on the company's own domain |
| Dun & Bradstreet can't give a number | Ask Google Play support for another way **before** you create the account |

## Sources

- [Join the Apple program](https://developer.apple.com/programs/enroll/) and [Apple about D-U-N-S](https://developer.apple.com/support/D-U-N-S/)
- [Start with Play Console](https://support.google.com/googleplay/android-developer/answer/6112435), [what Google asks for](https://support.google.com/googleplay/android-developer/answer/13628312) and [account types](https://support.google.com/googleplay/android-developer/answer/13634885)
- [The rule of 12 testers](https://support.google.com/googleplay/android-developer/answer/14151465)
