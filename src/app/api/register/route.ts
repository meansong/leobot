import { NextRequest, NextResponse } from 'next/server';

// 模拟数据库存储
let registrations: any[] = [];
let nextId = 1;

export async function POST(request: NextRequest) {
  try {
    const data = await request.json();
    
    // 添加ID和注册时间
    const newRegistration = {
      id: nextId++,
      ...data,
      registeredAt: new Date().toISOString(),
    };
    
    registrations.push(newRegistration);
    
    return NextResponse.json({ 
      success: true, 
      message: '报名成功', 
      id: newRegistration.id 
    }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ 
      success: false, 
      message: '报名失败', 
      error: (error as Error).message 
    }, { status: 500 });
  }
}

export async function GET() {
  // 返回所有注册者信息（不含敏感信息）
  const publicRegistrations = registrations.map(({ email, phone, ...rest }) => rest);
  return NextResponse.json({ registrations: publicRegistrations });
}