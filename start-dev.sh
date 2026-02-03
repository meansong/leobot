#!/bin/bash
cd /workspaces/leobot

echo "公益跑步报名应用开发服务器启动脚本"
echo "==================================="
echo ""
echo "确保已安装依赖后，运行以下命令启动开发服务器："
echo "npm run dev"
echo ""
echo "或者使用 yarn："
echo "yarn dev"
echo ""
echo "应用将在 http://localhost:3000 启动"
echo ""
echo "项目特性："
echo "- 活动信息展示页面"
echo "- 用户报名表单"
echo "- 实时排名查看"
echo "- 响应式设计"
echo "- 使用 Next.js 14 App Router"
echo ""

# 检查是否已安装依赖
if [ -d "node_modules" ]; then
    echo "✓ 依赖已安装"
else
    echo "⚠ 依赖未安装，运行 'npm install' 或 'yarn install' 安装依赖"
    echo "正在尝试安装依赖..."
    if command -v yarn &> /dev/null; then
        yarn install
    elif command -v npm &> /dev/null; then
        npm install
    fi
fi

echo ""
echo "要启动开发服务器，请运行："
echo "  cd /workspaces/leobot && npm run dev"