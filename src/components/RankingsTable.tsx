'use client';

import React, { useState, useEffect } from 'react';

interface Participant {
  id: number;
  rank: number;
  name: string;
  distance: string;
  time: string;
  pace: string;
  category: string;
}

const RankingsTable = () => {
  const [participants, setParticipants] = useState<Participant[]>([]);
  const [filter, setFilter] = useState<'all' | '5km' | '10km'>('all');
  const [loading, setLoading] = useState(true);

  // 模拟数据加载
  useEffect(() => {
    const mockData: Participant[] = [
      { id: 1, rank: 1, name: '张三', distance: '10km', time: '0:32:15', pace: '3:13/km', category: '男子组' },
      { id: 2, rank: 2, name: '李四', distance: '10km', time: '0:33:42', pace: '3:22/km', category: '男子组' },
      { id: 3, rank: 3, name: '王五', distance: '10km', time: '0:34:18', pace: '3:26/km', category: '女子组' },
      { id: 4, rank: 4, name: '赵六', distance: '10km', time: '0:35:05', pace: '3:31/km', category: '男子组' },
      { id: 5, rank: 5, name: '钱七', distance: '10km', time: '0:36:22', pace: '3:39/km', category: '女子组' },
      { id: 6, rank: 1, name: '孙八', distance: '5km', time: '0:18:45', pace: '3:45/km', category: '男子组' },
      { id: 7, rank: 2, name: '周九', distance: '5km', time: '0:19:32', pace: '3:55/km', category: '女子组' },
      { id: 8, rank: 3, name: '吴十', distance: '5km', time: '0:20:15', pace: '4:03/km', category: '男子组' },
      { id: 9, rank: 4, name: '郑十一', distance: '5km', time: '0:21:08', pace: '4:14/km', category: '女子组' },
      { id: 10, rank: 5, name: '王十二', distance: '5km', time: '0:22:30', pace: '4:30/km', category: '男子组' },
    ];

    // 模拟API调用延迟
    setTimeout(() => {
      setParticipants(mockData);
      setLoading(false);
    }, 500);
  }, []);

  const filteredParticipants = participants.filter(p => 
    filter === 'all' || p.distance === filter
  );

  const getCategoryColor = (category: string) => {
    switch(category) {
      case '男子组': return 'bg-blue-100 text-blue-800';
      case '女子组': return 'bg-pink-100 text-pink-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-gray-800 mb-2">实时排名</h2>
        <p className="text-gray-600">查看当前活动参与者的排名情况</p>
      </div>

      <div className="flex justify-center mb-6">
        <div className="inline-flex rounded-md shadow-sm" role="group">
          <button
            type="button"
            onClick={() => setFilter('all')}
            className={`px-4 py-2 text-sm font-medium rounded-l-lg ${
              filter === 'all'
                ? 'bg-green-600 text-white'
                : 'bg-white text-gray-700 hover:bg-gray-100'
            }`}
          >
            全部
          </button>
          <button
            type="button"
            onClick={() => setFilter('5km')}
            className={`px-4 py-2 text-sm font-medium ${
              filter === '5km'
                ? 'bg-green-600 text-white'
                : 'bg-white text-gray-700 hover:bg-gray-100'
            }`}
          >
            5公里
          </button>
          <button
            type="button"
            onClick={() => setFilter('10km')}
            className={`px-4 py-2 text-sm font-medium rounded-r-lg ${
              filter === '10km'
                ? 'bg-green-600 text-white'
                : 'bg-white text-gray-700 hover:bg-gray-100'
            }`}
          >
            10公里
          </button>
        </div>
      </div>

      {loading ? (
        <div className="text-center py-12">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-green-500"></div>
          <p className="mt-4 text-gray-600">正在加载排名数据...</p>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  排名
                </th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  参赛者
                </th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  距离
                </th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  完成时间
                </th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  配速
                </th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  组别
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredParticipants.length > 0 ? (
                filteredParticipants.map((participant) => (
                  <tr key={participant.id} className={participant.rank <= 3 ? 'bg-yellow-50' : ''}>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        {participant.rank <= 3 ? (
                          <span className={`inline-flex items-center justify-center w-8 h-8 rounded-full ${
                            participant.rank === 1 ? 'bg-yellow-400' : 
                            participant.rank === 2 ? 'bg-gray-300' : 'bg-amber-800 text-white'
                          } text-white font-bold`}>
                            {participant.rank}
                          </span>
                        ) : (
                          <span className="text-gray-900 font-medium">{participant.rank}</span>
                        )}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-medium text-gray-900">{participant.name}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">{participant.distance}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900 font-medium">{participant.time}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {participant.pace}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${getCategoryColor(participant.category)}`}>
                        {participant.category}
                      </span>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={6} className="px-6 py-4 text-center text-gray-500">
                    暂无 {filter === 'all' ? '' : filter} 距离的参赛者数据
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}

      <div className="bg-blue-50 p-4 rounded-lg">
        <h3 className="font-medium text-blue-800 mb-2">排名说明</h3>
        <ul className="text-sm text-blue-700 list-disc pl-5 space-y-1">
          <li>排名按完成时间排序，时间越短排名越高</li>
          <li>不同距离单独排名（5公里和10公里分开计算）</li>
          <li>排名数据实时更新，请刷新页面获取最新信息</li>
        </ul>
      </div>
    </div>
  );
};

export default RankingsTable;