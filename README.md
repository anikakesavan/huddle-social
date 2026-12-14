<div align="center">

<img src="assets/huddle-social-banner.svg" alt="Huddle Social. Your people. Your place." width="100%">

<p>A browser hangout for friends, with real-time chats, group calls, and shared games.</p>

![JavaScript](https://img.shields.io/badge/JavaScript-fde68a?style=for-the-badge&logo=javascript&logoColor=422006)
![Firebase](https://img.shields.io/badge/Firebase-fecdd3?style=for-the-badge&logo=firebase&logoColor=881337)
![WebRTC](https://img.shields.io/badge/WebRTC-c4b5fd?style=for-the-badge&logo=webrtc&logoColor=1e1b4b)

### Your people. Your place.

[Open Huddle Social ↗](https://anikakesavan.github.io/huddle-social/) · [Read the source](index.html) · [Report an issue](https://github.com/anikakesavan/huddle-social/issues)

</div>

---

## Meet Huddle Social

Message a friend, bring a group into a call, share your screen, or play a round of Connect 4 together. Huddle Social puts conversation and shared activities in the same browser app.

Built with vanilla JavaScript, Firebase, and WebRTC. No frontend framework or build pipeline.

## What is inside

| Feature | Details |
| :--- | :--- |
| Direct and group chats | Real-time messages, replies, reactions, editing, chat search, and pinned conversations. |
| Photos and voice messages | Send images, record audio, take a photo, and make stickers. |
| Voice and video calls | Group calls, microphone and camera controls, screen sharing, and a minimized call view. |
| Shared games | Tic-tac-toe and Connect 4 inside a call. |
| Profiles and presence | Usernames, profile photos, statuses, online indicators, and read receipts. |
| Personal settings | Light and dark themes, notification controls, and profile editing. |
| Community controls | Block users and report messages or profiles. |

## Get started

1. [Open Huddle Social](https://anikakesavan.github.io/huddle-social/).
2. Continue with Google, create an email account, or use the guest option.
3. Choose a username and search for friends.
4. Start a direct chat or create a group.
5. Start a voice or video call from a conversation. Allow microphone or camera access when prompted.

## Built with

| Layer | Technology |
| :--- | :--- |
| Interface | HTML, CSS, inline SVG icons, and vanilla JavaScript. |
| Authentication | Firebase Authentication with Google, email/password, and anonymous sign-in. |
| Chats and call signaling | Cloud Firestore listeners and document updates. |
| Presence | Firebase Realtime Database and disconnect handling. |
| Calls | Browser WebRTC peer connections with STUN/TURN configuration. |
| Notifications | Firebase Cloud Messaging service worker. |
| Hosting | GitHub Pages with a web app manifest and icons. |

Chat data and call signaling use Firebase. Audio, video, and screen streams use WebRTC, with relay support when direct connections fail.

## Run locally

Serve the repository with Node.js:

```sh
git clone https://github.com/anikakesavan/huddle-social.git
cd huddle-social
npx serve .
```

Open the local address printed in your terminal. Internet access is required for Firebase and its SDK imports. Camera, microphone, screen capture, and service workers require a supported browser on HTTPS or localhost.

### Set up your own instance

For a separate deployment, configure your own Firebase project in `index.html`, enable the authentication providers, and provision Cloud Firestore and Realtime Database. Add your deployment domain to Firebase Authentication's authorized domains.

Configure database access rules, notification setup, and your own STUN/TURN service before inviting users. This repository contains frontend code, not the deployed Firebase rules or supporting backend services.

## Optional integrations

| Integration | Current scope |
| :--- | :--- |
| Spotify listening | OAuth and shared-listening code are included. The Spotify client ID is empty, so setup is required before connecting. |
| Huddle+ | UI for backgrounds, shortcuts, chat pets, and badges is included. The subscription API URL is empty, so paid subscription flows require a backend. |
| Push notifications | A messaging service worker is included. Delivery also depends on Firebase configuration, browser support, permissions, and a sending service. |

## Project files

| File | Purpose |
| :--- | :--- |
| [index.html](index.html) | Main interface, styling, Firebase integration, chats, calls, and activities. |
| [firebase-messaging-sw.js](firebase-messaging-sw.js) | Firebase messaging service worker. |
| [manifest.webmanifest](manifest.webmanifest) | Web app name, icons, and launch settings. |
| [spotify.html](spotify.html) | Spotify OAuth callback page. |
| [icon-192.png](icon-192.png) and [icon-512.png](icon-512.png) | App icons. |
| [assets/huddle-social-banner.svg](assets/huddle-social-banner.svg) | Repository banner. |

---

<div align="center">
<sub>Built by <a href="https://github.com/anikakesavan">Anika Kesavan</a> · JavaScript + Firebase + WebRTC</sub>
</div>
