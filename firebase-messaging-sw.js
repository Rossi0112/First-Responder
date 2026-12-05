importScripts('https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js','https://www.gstatic.com/firebasejs/10.12.2/firebase-messaging-compat.js');
firebase.initializeApp({"apiKey": "AIzaSyCYi-0-g5TMcsdxk7EDZIX6TopVbPRA3lM", "authDomain": "first-ff5ff.firebaseapp.com", "projectId": "first-ff5ff", "storageBucket": "first-ff5ff.firebasestorage.app", "messagingSenderId": "984320998908", "appId": "1:984320998908:web:434f6546872353a42e0679"});
const messaging=firebase.messaging();
messaging.onBackgroundMessage(p=>{const d=p.data||{};return self.registration.showNotification(d.title||'FRS Dienstplan',{body:d.body||'',icon:'icon-192.png',badge:'icon-192.png',tag:d.tag})});
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(clients.matchAll({type:'window',includeUncontrolled:true}).then(l=>l.length?l[0].focus():clients.openWindow('./')))});
