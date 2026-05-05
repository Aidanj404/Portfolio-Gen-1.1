# 🚀 Deployment Guide — aidan.dev Portfolio

## Project Structure

```
portfolio/          ← Next.js App (Frontend + API)
```

---

## Deploy to Vercel (Recommended)

Vercel is perfect for Next.js projects with built-in API routes.

### Steps
1. Push your project to GitHub:
```bash
git add .
git commit -m "portfolio with Next.js"
git push origin main
```

2. Connect to Vercel:
   - Go to https://vercel.com → Sign in with GitHub
   - Click "New Project" → Import your GitHub repo
   - Configure environment variables in Vercel dashboard:
     - `EMAIL_USER` = your.email@gmail.com
     - `EMAIL_PASS` = your_app_password (from Gmail App Passwords)
   - Deploy!

Every `git push` auto-deploys. ✓

### Custom Domain (Optional)
- Buy a domain on Namecheap / Porkbun (~$10/yr)
- In Vercel: Project Settings → Domains → Add custom domain
- Follow the DNS instructions (takes ~5 mins to propagate)

---

## Alternative: Deploy to Netlify

If you prefer Netlify:
1. Build the project: `npm run build`
2. Drag the `.next` folder to Netlify's deploy zone
3. Set environment variables in Netlify dashboard
4. Done!

But Vercel is better for Next.js features.
git remote add origin https://github.com/YOUR_USERNAME/portfolio-backend.git
git push -u origin main
```

2. Go to https://railway.app → New Project → Deploy from GitHub → pick `portfolio-backend`

3. Add Environment Variables in Railway dashboard:
   - `EMAIL_USER` = your.email@gmail.com
   - `EMAIL_PASS` = your Gmail App Password
   - `FRONTEND_URL` = https://aidan-dev.netlify.app  ← your Netlify URL
   - `PORT` = 3000

4. Railway gives you a URL like: `https://portfolio-backend-production.up.railway.app`

### Update Frontend to use live backend
In `portfolio/js/main.js`, change:
```js
const API_URL = 'http://localhost:3000/api/contact';
```
to:
```js
const API_URL = 'https://YOUR-APP.up.railway.app/api/contact';
```

Then redeploy frontend (just push to GitHub if using Option B).

---

## 3. Gmail App Password Setup

> ⚠️ Never use your real Gmail password. Use an App Password.

1. Go to https://myaccount.google.com/security
2. Enable 2-Step Verification if not already on
3. Search "App passwords" → Create one → Select "Mail" → Copy the 16-char password
4. Paste it as `EMAIL_PASS` in your Railway environment variables

---

## 4. Customise Before Publishing

Edit `portfolio/index.html`:
- [ ] Replace `Aidan` with your real name
- [ ] Update project names, descriptions, and links
- [ ] Add real GitHub/LinkedIn/email URLs
- [ ] Update CTF challenges count and stats

Edit `portfolio/js/main.js`:
- [ ] Set `API_URL` to your Railway backend URL

---

## 5. Quick Test Checklist

- [ ] Home page loads, terminal types correctly
- [ ] Nav links scroll to correct sections
- [ ] Skill bars animate on scroll
- [ ] Projects grid looks good on mobile (resize browser)
- [ ] Contact form sends email (check both inbox + auto-reply)
- [ ] Footer year is current

---

## Tech Stack Summary

| Layer     | Tech                  | Host       |
|-----------|-----------------------|------------|
| Frontend  | HTML + CSS + JS       | Netlify    |
| Backend   | Node.js + Express     | Railway    |
| Email     | Nodemailer + Gmail    | —          |
| Security  | Helmet + Rate Limiter | —          |

---

Good luck! 🔐
