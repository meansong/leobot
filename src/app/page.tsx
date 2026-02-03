'use client';

import { useState } from 'react';
import RunningEventForm from '@/components/RunningEventForm';
import RankingsTable from '@/components/RankingsTable';
import EventInfo from '@/components/EventInfo';

export default function HomePage() {
  const [activeTab, setActiveTab] = useState<'event' | 'register' | 'rankings'>('event');

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-green-50">
      <header className="bg-white shadow-sm">
        <div className="container mx-auto px-4 py-6">
          <h1 className="text-3xl font-bold text-center text-green-700">公益跑步报名系统</h1>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <div className="flex justify-center mb-8">
          <div className="flex space-x-2 bg-white rounded-lg p-1 shadow">
            <button
              onClick={() => setActiveTab('event')}
              className={`px-6 py-3 rounded-md transition-colors ${
                activeTab === 'event'
                  ? 'bg-green-600 text-white'
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              活动信息
            </button>
            <button
              onClick={() => setActiveTab('register')}
              className={`px-6 py-3 rounded-md transition-colors ${
                activeTab === 'register'
                  ? 'bg-green-600 text-white'
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              报名参赛
            </button>
            <button
              onClick={() => setActiveTab('rankings')}
              className={`px-6 py-3 rounded-md transition-colors ${
                activeTab === 'rankings'
                  ? 'bg-green-600 text-white'
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              查看排名
            </button>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6 max-w-4xl mx-auto">
          {activeTab === 'event' && <EventInfo />}
          {activeTab === 'register' && <RunningEventForm />}
          {activeTab === 'rankings' && <RankingsTable />}
        </div>
      </main>

      <footer className="bg-white border-t mt-12 py-6">
        <div className="container mx-auto px-4 text-center text-gray-600">
          © {new Date().getFullYear()} 公益跑步报名系统 - 为爱奔跑，为公益助力
        </div>
      </footer>
    </div>
  );
}