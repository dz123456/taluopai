# 塔罗牌占卜 - 部署指南

## 方式一：Vercel 部署（推荐）

### 1. 登录 Vercel
```bash
npx vercel login
```

### 2. 部署
```bash
cd /Users/doris/AI/opencode/test/taluopai
npx vercel
```

### 3. 生产环境部署
```bash
npx vercel --prod
```

访问：https://vercel.com 查看部署状态和自定义域名

---

## 方式二：Netlify 部署

### 1. 访问 Netlify
打开 https://app.netlify.com/drop

### 2. 拖拽部署
将 `dist` 文件夹拖拽到网页上即可

### 3. 或使用 CLI
```bash
npm install -g netlify-cli
netlify deploy --prod --dir=dist
```

---

## 方式三：GitHub Pages

### 1. 安装 gh-pages
```bash
npm install -D gh-pages
```

### 2. 添加到 package.json
在 scripts 中添加：
```json
"predeploy": "npm run build",
"deploy": "gh-pages -d dist"
```

### 3. 部署
```bash
npm run deploy
```

### 4. 设置 GitHub Pages
进入仓库 Settings → Pages → 选择 gh-pages 分支

---

## 自定义域名

部署完成后，在 Vercel/Netlify 后台添加自定义域名：
1. 进入项目设置
2. 找到 Domains 选项
3. 添加你的域名
4. 按提示配置 DNS

---

## 访问统计

建议添加网站统计：
- **Vercel Analytics** - 内置，隐私友好
- **Google Analytics** - 功能强大
- **Umami** - 开源，隐私友好

在 `index.html` 的 `<head>` 中添加统计代码即可。
