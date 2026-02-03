#!/bin/bash
cd /workspaces/leobot

# 安装项目依赖
echo "正在安装项目依赖..."

# 检查是否有yarn
if command -v yarn &> /dev/null; then
    echo "使用 yarn 安装依赖..."
    yarn install
elif command -v npm &> /dev/null; then
    echo "使用 npm 安装依赖..."
    npm install
else
    echo "错误: 未找到 npm 或 yarn"
    exit 1
fi

echo "依赖安装完成!"