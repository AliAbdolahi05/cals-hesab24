
# استقرار روی GitHub Pages (Vite + React)

## مراحل سریع
1) این پروژه را در یک ریپوی GitHub (برنچ main) قرار دهید.
2) Settings → Pages → Source = GitHub Actions
3) ورک‌فلو `.github/workflows/deploy-gh-pages.yml` وجود دارد؛ هر push روی main منتشر می‌کند.

## روتینگ
- از HashRouter استفاده شده، پس URLها به صورت `/#/currency` خواهند بود و 404 رخ نمی‌دهد.

## نرخ ارز (Proxy)
- GitHub Pages سرور ندارد. برای `/api/navasan` یک پروکسی (مثل Vercel) لازم است.
- آدرس پروکسی را در `.env` این پروژه ست کنید:
```
VITE_PROXY_BASE=https://your-vercel-app.vercel.app
```
- سپس build کنید یا push کنید تا Action اجرا شود.
