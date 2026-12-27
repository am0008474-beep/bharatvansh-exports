# Bharatvansh Exports — GitHub Pages Live Deployment Guide

**Founder & CEO:** Ashish Kumar Maurya  
**Brand:** Bharatvansh Exports (Authorised GST Exporter)

---

## 1. GitHub Pages Se Free Live Website (3–4 Minute, Zero Coding)

Aapke paas GitHub profile already hai — ye **100% free HTTPS live URL** deta hai (`https://<aapka-username>.github.io/bharatvansh-exports/`).

### Step-by-step:
1. [github.com/new](https://github.com/new) kholein.
2. **Repository name:** `bharatvansh-exports` rakhein.
3. **Public** select karein → **Create repository** click karein.
4. **"uploading an existing file"** link par click karein.
5. `C:\Users\lenovo\.gemini\antigravity\scratch\bharatvansh-exports` folder ke **andar ki saari files aur folders** (`index.html`, `.nojekyll`, `robots.txt`, `sitemap.xml`, `manifest.json`, aur `assets/` folder) drag-and-drop karein → **Commit changes** dabayein.
   *(Important: Agar zip upload karke unzip karte hain toh ensure karein `index.html` repo ke root folder mein ho.)*
6. Repository ke **Settings** → **Pages** par jayein.
7. **Source:** `Deploy from a branch` → Branch: `main` → Folder: `/ (root)` → **Save**.
8. 1–2 minute wait karein → upar aapko aapka **live public HTTPS link** dikh jayega!

---

## 2. Google Search Par Dikhane Ke Liye (Search Console)
Live link milne ke baad:
1. `sitemap.xml` aur `robots.txt` mein `https://bharatvanshexports.com/` ko apne exact GitHub Pages URL (`https://<username>.github.io/bharatvansh-exports/`) ya custom domain se replace karein.
2. [search.google.com/search-console](https://search.google.com/search-console) par jaakar site verify karein, `sitemap.xml` submit karein aur **Request Indexing** click karein.

---

## 3. Apne Real Email / WhatsApp / Auto-Inquiry Update Karein
`assets/js/app.js` ke top par `BVE_CONFIG`:
- `inquiryEmail`: apna official email daalein
- `whatsappNumber`: apna WhatsApp number (digits only, e.g. `9198XXXXXXXX`)
- `formEndpoint`: free [formspree.io](https://formspree.io) URL daal dein taaki buyer ki inquiry seedha aapke inbox mein aa jaye!
