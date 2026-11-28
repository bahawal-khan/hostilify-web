<div align="center">

# 🏠 Hostilify

### Verified hostels for students. Real photos, one honest price, payment protected until check-in.

[![Live Demo](https://img.shields.io/badge/%F0%9F%9A%80_Live_Demo-hostilify--web.vercel.app-0B7A5C?style=for-the-badge)](https://hostilify-web.vercel.app)

![Next.js](https://img.shields.io/badge/Next.js-16-000000?style=for-the-badge&logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React-19-149ECA?style=for-the-badge&logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-v4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-animated-E4005A?style=for-the-badge&logo=framer&logoColor=white)
![Vercel](https://img.shields.io/badge/Deploy-Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white)

![Tests](https://img.shields.io/badge/unit_tests-17_passing-0B7A5C?style=flat-square)
![E2E](https://img.shields.io/badge/e2e-Playwright-45BA4B?style=flat-square&logo=playwright&logoColor=white)
![Cities](https://img.shields.io/badge/cities-Lahore_·_Islamabad_·_Karachi-F59E0B?style=flat-square)
![Hostels](https://img.shields.io/badge/sample_hostels-12-0EA5E9?style=flat-square)
![License](https://img.shields.io/badge/status-front--end_prototype-8B5CF6?style=flat-square)

<br />

<a href="https://hostilify-web.vercel.app"><img src="docs/screenshots/home.jpg" alt="Hostilify home page" width="92%" /></a>

**🌐 Live site: [hostilify-web.vercel.app](https://hostilify-web.vercel.app)**

</div>

---

## 💡 The business idea

Students moving to a new city struggle to find a safe, honest hostel. Photos are often fake, the price changes at check-in, and deposits get lost.

**Hostilify** lists only **verified hostels**, shows **real dated photos** and one clear price, gives students a **5–15% discount** on rent and security, and **holds the payment until check-in**. Owners get verified listings, steady bookings and a dashboard to manage them.

| For students | For owners | For the platform |
| --- | --- | --- |
| 🔎 Search by city, university and budget | ✅ Verified listing badge | 💰 Commission on confirmed bookings |
| 📸 Real, dated photos | 📈 Steady demand, fewer empty seats | 🛡️ Trust through inspection |
| 🔒 Payment protected until check-in | 🧾 Simple dashboard | 📊 Business-model simulator |

> ⚠️ This is a **front-end prototype**. All hostels, prices, photos, reviews and payments are **sample data** and nothing is sent to a server. The room photos are AI-generated samples.

---

## ✨ Features

- 🏙️ **Browse** 12 hostels across 3 cities with filters, sorting, search and a map view
- 🖼️ **Hostel detail** with gallery, seat and duration picker and a live price breakdown
- 💳 **Booking flow**: register, details, pay with NayaPay, JazzCash, Easypaisa, card, bank transfer or pay at check-in
- 🎓 **Student dashboard** with booking tracker, move-in pass and chat quick replies
- 🏢 **Owner portal** with a 5-step listing wizard
- 🛠️ **Admin panel** to review and approve listings
- ⚖️ **Compare** up to 3 hostels side by side
- 🌙 **Dark mode** that is remembered
- 🎬 **Demo mode**: guided tour, role switcher (Visitor, Student, Owner, Admin) and autofill buttons
- 📱 **Fully responsive**, tested on desktop and mobile

---

## 🖼️ Screenshots

<table>
  <tr>
    <td width="50%"><img src="docs/screenshots/browse.jpg" alt="Browse hostels" /><br /><sub><b>Browse and filter hostels</b></sub></td>
    <td width="50%"><img src="docs/screenshots/detail.jpg" alt="Hostel detail" /><br /><sub><b>Hostel detail and price breakdown</b></sub></td>
  </tr>
  <tr>
    <td width="50%"><img src="docs/screenshots/business.jpg" alt="Business model" /><br /><sub><b>Business model and simulator</b></sub></td>
    <td width="50%" align="center"><img src="docs/screenshots/mobile.jpg" alt="Mobile view" width="40%" /><br /><sub><b>Mobile view</b></sub></td>
  </tr>
</table>

---

## 🧰 Tech stack

| Layer | Tools |
| --- | --- |
| Framework | Next.js 16 (App Router), React 19 |
| Language | TypeScript |
| Styling | Tailwind CSS v4 |
| Animation | Framer Motion |
| Charts and icons | Recharts, Lucide |
| State | React context, saved in `localStorage` |
| Unit tests | Vitest, Testing Library |
| End-to-end tests | Playwright (desktop and mobile) |
| Hosting | Vercel |

---

## 🚀 Run locally

```bash
git clone https://github.com/bahawal-khan/hostilify-web.git
cd hostilify-web
npm install
npm run dev
```

Open **http://localhost:3000**

Production check:

```bash
npm run build
npm start
```

## 🧪 Tests

```bash
npm test                          # unit tests (Vitest)
npx playwright install chromium   # first time only
npm run e2e                       # end-to-end tests (Playwright)
npm run e2e:report                # open the HTML report
```

## ☁️ Deploy to Vercel

1. Push this repository to GitHub.
2. On vercel.com choose **Add New → Project**, import the repo, keep the defaults and press **Deploy**.
   No environment variables are needed.

---

## 🎤 Presenting it

- Press the floating **Demo guide** button (bottom right) for an 8-step tour with a talking point for each page.
- The header **Demo view** menu switches between Visitor, Student, Owner and Admin instantly.
- Every form has an **Autofill** button. Use **Reset demo data** in the guide to start fresh.
- Suggested flow: Home → Browse → Hostel detail → Book → Student dashboard → Owner → Admin → Business model.

## 🗂️ Where to change things

| What | File |
| --- | --- |
| Brand name and course | `lib/brand.ts` |
| Hostels, prices, FAQs, payment methods | `lib/data.ts` |
| Colours and fonts | `app/globals.css` |
| Hostel photos and fallback illustrations | `components/HostelArt.tsx`, `public/hostels/<slug>/` |
| Business-model numbers and simulator | `components/BusinessModel.tsx` |

## 📁 Project structure

```
app/          routes: /, /hostels, /hostels/[slug], /book/[slug], /dashboard, /owner, /admin,
              /owners, /owners/list, /business-model, /how-it-works, /why-hostilify, /compare, /auth
components/   Header, Footer, HostelCard, booking flow, dashboards, DemoGuide, UI primitives
lib/          data.ts (sample data), store.tsx (state), validate.ts, brand.ts
public/       hero and owner images, hostel photos (12 hostels × 4 rooms)
tests/        unit tests (Vitest)
e2e/          end-to-end tests (Playwright)
docs/         README screenshots
```

---

## 🎓 University project

This project was built as a **semester project for the Entrepreneurship (ENT) course**, at **The University of Lahore**. It presents a startup idea together with a working front-end prototype.
