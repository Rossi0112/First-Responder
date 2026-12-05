# UHG Dienstplan (GitHub Pages)

Statische Web-App ohne Build-Schritt: nur `index.html`.

## 1. Auf GitHub veröffentlichen
1. Neues Repository anlegen, `index.html` hochladen.
2. **Settings → Pages → Branch: main / root → Save.**
3. Die App läuft unter `https://<name>.github.io/<repo>/`.

Ohne weitere Einrichtung läuft sie im **Demo-Modus** (Daten nur im Browser dieses Geräts).

## 2. Gemeinsame Daten für alle Mitglieder (Firebase, kostenlos)
1. https://console.firebase.google.com → Projekt anlegen.
2. **Build → Authentication → Sign-in method → Anonym** aktivieren.
3. **Build → Firestore Database** anlegen.
4. **Projekteinstellungen → Web-App (</>) hinzufügen** und die Konfiguration in `index.html` bei `CONFIG.firebase` eintragen.
5. In Authentication → Settings → Authorized domains `<name>.github.io` eintragen.
6. Firestore-Regeln:
```
rules_version = '2';
service cloud.firestore {
  match /databases/{db}/documents {
    match /{document=**} { allow read, write: if request.auth != null; }
  }
}
```
7. `CONFIG.planerCode` in `index.html` ändern.

## Hinweise
- Dienstplaner-Rechte werden per Code im Browser freigeschaltet (nicht serverseitig abgesichert) – für ein kleines, vertrauenswürdiges Team gedacht.
- Die Anmeldung ist anonym pro Browser. Wer Browserdaten löscht oder das Gerät wechselt, muss sich neu mit Namen anmelden und seine Zeiten neu eintragen.
- Erinnerungen (24 Std. / 1 Std. vorher) erscheinen nur bei geöffneter App; echte Push-Nachrichten bräuchten zusätzlich Firebase Cloud Messaging.
