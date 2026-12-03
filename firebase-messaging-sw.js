importScripts('https://www.gstatic.com/firebasejs/10.14.1/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/10.14.1/firebase-messaging-compat.js');
firebase.initializeApp({apiKey:"AIzaSyAUSY3-Ly1vUp6gpVEH_Af5TaxkJ5qXeeI",authDomain:"vizumake.firebaseapp.com",projectId:"vizumake",storageBucket:"vizumake.firebasestorage.app",messagingSenderId:"1086984514489",appId:"1:1086984514489:web:8081108a56934d80316468"});
const messaging = firebase.messaging();
messaging.onBackgroundMessage(payload => {
  if (payload.notification) return;
  const data = payload.data || {};
  return self.registration.showNotification(data.title || 'VizuMake', {body: data.body || '', icon: '/icons/icon-192.png'});
});
