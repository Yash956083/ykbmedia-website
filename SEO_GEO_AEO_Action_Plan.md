# YKB Media — SEO / AEO / GEO Launch Guide & Ahrefs Report Audit

## Is Upgraded Website Mein Kya Fix Hua Hai?
1. **Broken CSS & JS Fix:** Purani website me `styles.css` aur `index.html` ke class names match nahi kar rahe the aur `script.js` me runtime error aa raha tha (`wa-form` vs `enquiry-form`). Ab poora theme, animations, counters, portfolio filter, FAQ accordion, mobile menu, aur WhatsApp enquiry form 100% smoothly kaam karte hain.
2. **Real Domain & Full Schema (SEO + AEO + GEO):** `example.com` ko replace karke `https://ykbmedia.com` set kiya hai. Saare 11 pages par JSON-LD structured data (`Organization`, `ProfessionalService`, `WebSite`, `Service`, `BreadcrumbList`, `FAQPage`) laga diya hai.
3. **AI Search Readiness (ChatGPT, Gemini, Perplexity, Claude):**
   - `llms.txt` aur `llms-full.txt` add kiya hai.
   - `robots.txt` me `OAI-SearchBot`, `GPTBot`, `Google-Extended`, `PerplexityBot`, `ClaudeBot`, `Applebot-Extended` sabko allow kiya hai.
   - Har page par **Quick Summary** callout diya hai jo AI tools directly quote kar sakte hain.
4. **4 Naye High-Demand Service Pages Add Kiye:**
   - `services/restaurant-cafe-club-marketing.html`
   - `services/digital-marketing-growth.html`
   - `services/video-editing-reels.html`
   - `services/website-development.html`

## Upload Se Pehle Zaroori Edits
1. `assets/config.js` open karke apna **asli WhatsApp number**, **phoneDisplay**, **email**, aur **Instagram/YouTube/Facebook/LinkedIn URLs** update karein.
2. `index.html` ke JSON-LD aur footer me agar email/social URLs alag hon to wahan bhi same URLs update kar dein.
3. Placeholder Unsplash images ko dheere-dheere apne real client shoot photos se replace karein (`assets/styles.css` me `.card-img.*` aur `.port*`).
4. Folder ka saara content hosting ke `public_html` (root) me upload karein.

## Ahrefs Report Analysis (`ykbmedia.com`)
- **Domain Rating (DR): 0**
- **Backlinks: 1.4K (41% dofollow)**
- **Linking Websites: 1.2K (49% dofollow)**

**Important Warning:** 1.2K alag-alag websites se 1.4K backlinks hone ke bawajood **DR 0** hai — iska matlab mostly ye links **low-quality / spam / scraper / automated directory** sites se aa rahe hain (ya purane expired domain history ke hain). Google aise links ko count nahi karta.

## Ranking Badhane Ka Practical Action Plan
1. **Google Search Console (GSC):** `ykbmedia.com` verify karke `https://ykbmedia.com/sitemap.xml` submit karein. Links tab check karein aur Manual Actions check karein. (Spam links ke liye disavow SIRF tab use karein jab GSC me Manual Action warning aaye ya clearly toxic spam domain attack ho.)
2. **Google Business Profile (Local SEO — Sabse Fast Result!):** Apna GBP banao "YKB Media" naam se, category **Marketing Agency / Video Production Service**, Delhi NCR service areas add karo, aur clients se reviews lo.
3. **Real High-Trust Citations / Backlinks:** LinkedIn Company Page, Instagram Bio, YouTube About, Clutch, GoodFirms, Justdial, IndiaMART, Sulekha, Behance, aur jis cafe/restaurant/business ke liye website ya shoot karo, unke footer/caption me apna credit link lo.
4. **Portfolio & Case Studies:** Har client project ke baad 1 short case study reel/blog post add karo (e.g., "Cafe Shoot & Instagram Growth in Noida").
