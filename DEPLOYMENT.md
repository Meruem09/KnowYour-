# 🚀 Deployment Guide

## Quick Deploy Options

### 1. Vercel (Recommended) ⚡

The easiest way to deploy your Next.js app:

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

Or use the Vercel Dashboard:
1. Go to [vercel.com](https://vercel.com)
2. Import your Git repository
3. Click "Deploy"
4. Done! 🎉

**Vercel Features:**
- ✅ Automatic HTTPS
- ✅ Global CDN
- ✅ Automatic deployments on git push
- ✅ Preview deployments for PRs
- ✅ Zero configuration needed

### 2. Netlify 🌐

```bash
# Install Netlify CLI
npm i -g netlify-cli

# Build
npm run build

# Deploy
netlify deploy --prod
```

Or use Netlify Dashboard:
1. Go to [netlify.com](https://netlify.com)
2. Connect your Git repository
3. Build command: `npm run build`
4. Publish directory: `.next`
5. Deploy!

### 3. Docker 🐳

```dockerfile
# Dockerfile
FROM node:18-alpine AS base

# Install dependencies
FROM base AS deps
WORKDIR /app
COPY package*.json ./
RUN npm ci

# Build
FROM base AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .
RUN npm run build

# Production
FROM base AS runner
WORKDIR /app
ENV NODE_ENV production

RUN addgroup --system --gid 1001 nodejs
RUN adduser --system --uid 1001 nextjs

COPY --from=builder /app/public ./public
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static

USER nextjs
EXPOSE 3000
ENV PORT 3000

CMD ["node", "server.js"]
```

Build and run:
```bash
docker build -t red-flags .
docker run -p 3000:3000 red-flags
```

### 4. Static Export (GitHub Pages, etc.) 📄

Add to `next.config.ts`:
```typescript
output: 'export',
```

Then:
```bash
npm run build
# Deploy the 'out' folder to any static host
```

## 🔧 Pre-Deployment Checklist

- [ ] Run `npm run build` locally to verify
- [ ] Test on mobile devices
- [ ] Check all screens work correctly
- [ ] Verify social sharing works
- [ ] Test on different browsers
- [ ] Check console for errors
- [ ] Verify PWA manifest loads
- [ ] Test responsive breakpoints
- [ ] Check accessibility with screen reader
- [ ] Verify SEO meta tags

## 📊 Performance Optimization

### Already Included ✅
- SWC minification
- CSS optimization
- Font optimization (Google Fonts)
- Image optimization ready
- Code splitting
- Tree shaking
- Gzip compression

### Optional Enhancements

**Add Analytics:**
```bash
npm install @vercel/analytics
```

**Add Speed Insights:**
```bash
npm install @vercel/speed-insights
```

**Add Error Tracking (Sentry):**
```bash
npm install @sentry/nextjs
```

## 🌍 Custom Domain

### Vercel
1. Go to Project Settings → Domains
2. Add your domain
3. Update DNS records as instructed

### Netlify
1. Go to Domain Settings
2. Add custom domain
3. Configure DNS

## 🔒 Security Headers

Already configured in `next.config.ts`:
- X-Frame-Options
- X-Content-Type-Options
- Referrer-Policy
- DNS Prefetch Control

## 📱 PWA Configuration

The app is PWA-ready with:
- ✅ manifest.json
- ✅ Proper meta tags
- ✅ Theme color
- ✅ Icons

To add offline support, install a service worker:
```bash
npm install next-pwa
```

## 🐛 Troubleshooting

**Build fails:**
```bash
# Clear cache and reinstall
rm -rf .next node_modules
npm install
npm run build
```

**Deployment issues:**
- Check Node.js version (18+)
- Verify all dependencies are in package.json
- Check build logs for errors

## 📈 Monitoring

### Recommended Tools
- **Vercel Analytics** - Built-in for Vercel
- **Google Analytics** - Free web analytics
- **Sentry** - Error tracking
- **LogRocket** - Session replay

## 🎯 Post-Deployment

1. **Test the live site** on multiple devices
2. **Share on social media** to test sharing
3. **Monitor performance** with Lighthouse
4. **Check mobile experience** thoroughly
5. **Set up monitoring** for uptime

## 💡 Tips

- Use environment variables for any API keys
- Enable preview deployments for testing
- Set up automatic deployments from main branch
- Monitor Core Web Vitals
- Test on real devices, not just emulators

---

**Need help?** Check the [Next.js deployment docs](https://nextjs.org/docs/deployment)
