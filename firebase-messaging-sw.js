// Shows Huddle notifications while the app is closed. Firebase draws them and opens the chat when tapped.
importScripts('https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js', 'https://www.gstatic.com/firebasejs/10.12.2/firebase-messaging-compat.js');
firebase.initializeApp({
  apiKey: "AIzaSyCqL-Jnp6HhQMhyTMIbfpZUe8q8aNDlHfY",
  authDomain: "huddle-social-558fc.firebaseapp.com",
  projectId: "huddle-social-558fc",
  storageBucket: "huddle-social-558fc.firebasestorage.app",
  messagingSenderId: "916376403531",
  appId: "1:916376403531:web:650f24a51bcf2fbf0ed7ce"
});
firebase.messaging();
