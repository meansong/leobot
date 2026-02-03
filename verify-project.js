const fs = require('fs');
const path = require('path');

const projectDir = '/workspaces/leobot';
const requiredFiles = [
  'package.json',
  'tsconfig.json',
  'next.config.js',
  'tailwind.config.js',
  'postcss.config.js',
  'README.md',
  'public',
  'src/app/layout.tsx',
  'src/app/page.tsx',
  'src/app/globals.css',
  'src/components/EventInfo.tsx',
  'src/components/RunningEventForm.tsx',
  'src/components/RankingsTable.tsx',
  'src/types/index.ts',
  'src/app/api/register/route.ts',
  'src/app/api/rankings/route.ts'
];

console.log('正在验证项目结构...\n');

let allGood = true;

for (const file of requiredFiles) {
  const filePath = path.join(projectDir, file);
  const exists = fs.existsSync(filePath);
  const stat = exists ? fs.statSync(filePath) : null;
  const type = stat ? (stat.isDirectory() ? '目录' : '文件') : '';
  
  if (exists) {
    console.log(`✓ ${file} (${type})`);
  } else {
    console.log(`✗ ${file} (缺少)`);
    allGood = false;
  }
}

console.log('\n' + (allGood ? '项目结构完整!' : '项目结构不完整!'));

// 检查 package.json 内容
if (fs.existsSync(path.join(projectDir, 'package.json'))) {
  const pkg = JSON.parse(fs.readFileSync(path.join(projectDir, 'package.json'), 'utf8'));
  console.log('\n检测到的依赖:');
  const deps = Object.keys(pkg.dependencies || {});
  console.log(deps.slice(0, 10).join(', ') + (deps.length > 10 ? '...' : ''));
}