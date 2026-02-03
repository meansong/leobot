import { NextRequest, NextResponse } from 'next/server';

// 模拟排行榜数据
const rankings = [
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

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const distance = searchParams.get('distance');
  
  let filteredRankings = rankings;
  
  if (distance && distance !== 'all') {
    filteredRankings = rankings.filter(r => r.distance === distance);
  }
  
  return NextResponse.json({ rankings: filteredRankings });
}