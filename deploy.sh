#!/bin/bash

# 塔罗牌占卜 - GitHub Pages 部署脚本

echo "🔮 开始部署到 GitHub Pages..."

# 检查是否已配置 git
if ! git config user.name &> /dev/null; then
    echo "⚠️  请先配置 git 用户信息"
    read -p "输入你的 Git 用户名：" git_user
    read -p "输入你的 Git 邮箱：" git_email
    git config --global user.name "$git_user"
    git config --global user.email "$git_email"
fi

# 检查是否有远程仓库
if ! git remote get-url origin &> /dev/null; then
    echo "⚠️  请先在 GitHub 上创建仓库，然后添加远程地址"
    read -p "输入你的 GitHub 仓库地址（如：https://github.com/你的用户名/taluopai.git）：" repo_url
    git remote add origin "$repo_url"
fi

# 构建并部署
echo "📦 开始构建..."
npm run build

echo "🚀 部署到 gh-pages 分支..."
npx gh-pages -d dist

echo "✅ 部署完成！"
echo ""
echo "📝 下一步："
echo "1. 打开 https://github.com/你的用户名/taluopai"
echo "2. 进入 Settings → Pages"
echo "3. Source 选择 'gh-pages' 分支"
echo "4. 等待几分钟后，你的网站就会上线！"
echo ""
echo "访问地址：https://你的用户名.github.io/taluopai/"
