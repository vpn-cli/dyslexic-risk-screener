# Deployment Guide

This guide covers deploying the Dyslexia Assessment Prototype to various platforms.

## Table of Contents

1. [Vercel (Recommended)](#vercel-recommended)
2. [Netlify](#netlify)
3. [GitHub Pages](#github-pages)
4. [Docker](#docker)
5. [Self-Hosted](#self-hosted)

---

## Vercel (Recommended)

Vercel is optimized for Vite projects and offers free hosting with automatic deployments.

### Prerequisites

- GitHub account
- Vercel account (free)

### Steps

1. **Push to GitHub**

   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin https://github.com/YOUR_USERNAME/dyslexia-assessment.git
   git push -u origin main
   ```

2. **Connect to Vercel**

   - Go to https://vercel.com
   - Click "New Project"
   - Select your GitHub repository
   - Click "Import"

3. **Configure Build Settings**

   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
   - **Environment Variables**: (leave empty for now)
   - Click "Deploy"

4. **Access Your App**
   - Vercel will provide a URL like `https://dyslexia-assessment.vercel.app`
   - Your app is now live!

### Auto-Deployment

- Every push to `main` triggers an automatic build and deployment
- Preview deployments for pull requests

---

## Netlify

Netlify offers easy drag-and-drop deployment or Git integration.

### Option A: Git Integration (Recommended)

1. **Connect Repository**

   - Go to https://netlify.com
   - Click "New site from Git"
   - Select GitHub
   - Authorize and select your repository

2. **Configure Build Settings**
   - **Build command**: `npm run build`
   - **Publish directory**: `dist`
   - Click "Deploy site"

### Option B: Drag & Drop

1. **Build locally**

   ```bash
   npm run build
   ```

2. **Deploy**
   - Go to https://app.netlify.com/drop
   - Drag the `dist` folder into the Netlify drop zone
   - Your site is deployed!

---

## GitHub Pages

Host directly from your GitHub repository.

### Prerequisites

- Repository must be public
- GitHub account

### Steps

1. **Update `vite.config.js`**

   ```javascript
   export default defineConfig({
     base: "/dyslexia-assessment/", // Replace with your repo name
     // ... rest of config
   });
   ```

2. **Add Deploy Script to `package.json`**

   ```json
   {
     "scripts": {
       "deploy": "npm run build && gh-pages -d dist"
     },
     "devDependencies": {
       "gh-pages": "^6.0.0"
     }
   }
   ```

3. **Install Dependencies**

   ```bash
   npm install --save-dev gh-pages
   ```

4. **Deploy**

   ```bash
   npm run deploy
   ```

5. **Configure GitHub Pages**

   - Go to your repository settings
   - Navigate to "Pages"
   - Select "Deploy from a branch"
   - Choose `gh-pages` branch
   - Save

6. **Access Your App**
   - URL: `https://YOUR_USERNAME.github.io/dyslexia-assessment/`

---

## Docker

Containerize the application for deployment anywhere.

### Create `Dockerfile`

```dockerfile
# Build stage
FROM node:18-alpine AS builder

WORKDIR /app

COPY package*.json ./
RUN npm ci

COPY . .
RUN npm run build

# Production stage
FROM node:18-alpine

WORKDIR /app

# Install simple HTTP server
RUN npm install -g serve

COPY --from=builder /app/dist ./dist

EXPOSE 3000

CMD ["serve", "-s", "dist", "-l", "3000"]
```

### Create `.dockerignore`

```
node_modules
npm-debug.log
.git
.gitignore
README.md
.env
.DS_Store
dist
build
```

### Build and Run Locally

```bash
# Build image
docker build -t dyslexia-assessment:latest .

# Run container
docker run -p 3000:3000 dyslexia-assessment:latest

# Access at http://localhost:3000
```

### Deploy to Docker Hub

```bash
# Tag image
docker tag dyslexia-assessment:latest YOUR_DOCKERHUB_USERNAME/dyslexia-assessment:latest

# Push to Docker Hub
docker push YOUR_DOCKERHUB_USERNAME/dyslexia-assessment:latest
```

---

## Self-Hosted

Deploy to your own server or VPS.

### Prerequisites

- Server with Node.js or a web server (Nginx/Apache)
- SSH access

### Option A: Node.js Server

1. **Build on Local Machine**

   ```bash
   npm run build
   ```

2. **Upload to Server**

   ```bash
   scp -r dist/ user@your-server.com:/var/www/dyslexia-assessment/
   ```

3. **Install `serve` on Server**

   ```bash
   npm install -g serve
   ```

4. **Start Application**

   ```bash
   serve -s /var/www/dyslexia-assessment/dist -l 3000
   ```

5. **Setup Reverse Proxy (Nginx)**

   ```nginx
   server {
       listen 80;
       server_name your-domain.com;

       location / {
           proxy_pass http://localhost:3000;
           proxy_http_version 1.1;
           proxy_set_header Upgrade $http_upgrade;
           proxy_set_header Connection 'upgrade';
           proxy_set_header Host $host;
           proxy_cache_bypass $http_upgrade;
       }
   }
   ```

### Option B: Static File Server (Nginx/Apache)

1. **Build Locally**

   ```bash
   npm run build
   ```

2. **Upload `dist` Folder**

   ```bash
   scp -r dist/* user@your-server.com:/var/www/html/dyslexia-assessment/
   ```

3. **Nginx Configuration**

   ```nginx
   server {
       listen 80;
       server_name your-domain.com;
       root /var/www/html;

       location /dyslexia-assessment/ {
           try_files $uri /dyslexia-assessment/index.html;
       }
   }
   ```

4. **Restart Nginx**
   ```bash
   sudo systemctl restart nginx
   ```

---

## Environment Variables

For production deployments with backend integration:

Create `.env.production` in the root:

```env
VITE_API_URL=https://api.your-domain.com
VITE_ENVIRONMENT=production
```

Access in your code:

```javascript
const apiUrl = import.meta.env.VITE_API_URL;
```

---

## Performance Optimization

### Before Deploying

1. **Build Analysis**

   ```bash
   npm run build
   ```

2. **Check Bundle Size**

   - The `dist` folder should be < 500KB

3. **Test Production Build Locally**
   ```bash
   npm run preview
   ```

### Deployment Optimization

1. **Enable Gzip Compression**

   - Vercel: Automatic
   - Netlify: Automatic
   - Self-hosted: Configure in Nginx/Apache

2. **Add Caching Headers**

   ```nginx
   location ~* \.(js|css|png|jpg|jpeg|svg|gif|ico)$ {
       expires 1y;
       add_header Cache-Control "public, immutable";
   }
   ```

3. **Enable HTTPS**
   - Use Let's Encrypt (free SSL)
   - All platforms support HTTPS by default

---

## Monitoring & Analytics

### Add Analytics (Optional)

```javascript
// In src/main.jsx
if (import.meta.env.PROD) {
  // Add your analytics script
  // e.g., Google Analytics, Mixpanel, etc.
}
```

### Health Checks

Monitor your deployment:

- **Vercel**: Built-in analytics
- **Netlify**: Built-in analytics
- **Self-hosted**: Use Uptime Robot or similar

---

## Troubleshooting

### Build Fails

```bash
# Clear cache and rebuild
rm -rf node_modules dist
npm install
npm run build
```

### Blank Page on Deployment

- Check browser console for errors
- Verify `base` path in `vite.config.js`
- Check routing configuration

### Performance Issues

- Check network tab in DevTools
- Verify assets are compressed
- Monitor bundle size

### CORS Errors

- Configure CORS headers on backend
- Use proxy middleware if needed

---

## Continuous Integration (CI/CD)

### GitHub Actions Example

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy to Vercel

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: "18"
      - run: npm ci
      - run: npm run build
      - name: Deploy to Vercel
        env:
          VERCEL_TOKEN: ${{ secrets.VERCEL_TOKEN }}
        run: npx vercel --prod --token $VERCEL_TOKEN
```

---

## Support & Resources

- **Vercel Docs**: https://vercel.com/docs
- **Netlify Docs**: https://docs.netlify.com
- **Vite Docs**: https://vitejs.dev
- **React Docs**: https://react.dev

---

Happy deploying! 🚀
