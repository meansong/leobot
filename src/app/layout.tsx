import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: '公益跑步报名系统',
  description: '公益跑步活动报名和排名查看平台',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="zh-CN">
      <body className="min-h-screen bg-gray-50">{children}</body>
    </html>
  );
}