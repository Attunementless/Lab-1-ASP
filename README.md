# Frontend-only Hello World API (HTML/CSS/JS + Service Worker)

Acest proiect demonstrează cum poți expune *fără backend* o rută **`/api/hello-world`** folosind un **Service Worker** care interceptează cererea și răspunde cu JSON.

## Cum rulezi
```bash
# 1) Pornește un server static în acest folder
python -m http.server 5173

# 2) Deschide în browser
http://localhost:5173

# 3) Testează
# a) Din UI: apasă butonul “GET /api/hello-world”
# b) Direct în browser: deschide http://localhost:5173/api/hello-world
```
> Notă: Service Worker funcționează pe HTTP/HTTPS sau localhost, nu din fișier (`file://`).

## Cum publici pe GitLab (Public)
1. Creează un repository Public pe GitLab (ex: `HelloWorldFrontend`).
2. Inițializează și publică:
```bash
git init
git branch -M main
git add .
git commit -m "feat: frontend-only hello-world api via service worker"
git remote add origin <URL-ul-repo-ului-tau>
git push -u origin main
```
3. Pune link-ul în Google Sheets / Teme-ASP.

## Cum funcționează
- `service-worker.js` interceptează `fetch`-urile către `/api/hello-world` și răspunde cu `{"message":"Hello, world!"}`.
- `app.js` înregistrează SW și face `fetch('/api/hello-world')`, afișând răspunsul pe pagină.
- `index.html` și `style.css` oferă interfața de test.

## Limitări
- Interceptarea are efect doar în contextul browserului. `curl` din terminal nu trece prin SW.
- Pentru demonstrație/temă în browser este suficient.
