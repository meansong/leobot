'use client';

import React from 'react';

const EventInfo = () => {
  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-gray-800 mb-2">公益跑步活动</h2>
        <p className="text-gray-600">为爱奔跑，为公益助力</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-blue-50 p-6 rounded-lg">
          <h3 className="text-xl font-semibold text-blue-800 mb-3">活动详情</h3>
          <ul className="space-y-2 text-gray-700">
            <li className="flex justify-between border-b pb-2">
              <span className="font-medium">活动名称:</span>
              <span>春日公益跑</span>
            </li>
            <li className="flex justify-between border-b pb-2">
              <span className="font-medium">活动时间:</span>
              <span>2024年4月21日 上午7:00</span>
            </li>
            <li className="flex justify-between border-b pb-2">
              <span className="font-medium">集合地点:</span>
              <span>市中心公园大广场</span>
            </li>
            <li className="flex justify-between border-b pb-2">
              <span className="font-medium">跑步距离:</span>
              <span>5公里/10公里</span>
            </li>
            <li className="flex justify-between border-b pb-2">
              <span className="font-medium">报名费用:</span>
              <span>免费（公益性质）</span>
            </li>
            <li className="flex justify-between border-b pb-2">
              <span className="font-medium">报名截止:</span>
              <span>2024年4月15日</span>
            </li>
          </ul>
        </div>

        <div className="bg-green-50 p-6 rounded-lg">
          <h3 className="text-xl font-semibold text-green-800 mb-3">公益活动说明</h3>
          <p className="text-gray-700 mb-4">
            本次跑步活动为公益性质，参与者无需缴纳费用。我们将为每位完赛者捐赠10元给儿童基金会。
          </p>
          <div className="bg-white p-4 rounded-md shadow-sm">
            <h4 className="font-medium text-gray-800 mb-2">活动收益用途</h4>
            <ul className="list-disc pl-5 space-y-1 text-gray-700">
              <li>儿童教育支持</li>
              <li>运动设施捐赠</li>
              <li>健康体检资助</li>
            </ul>
          </div>
        </div>
      </div>

      <div className="mt-8">
        <h3 className="text-xl font-semibold text-gray-800 mb-4">活动亮点</h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="bg-yellow-50 p-4 rounded-lg text-center">
            <div className="text-3xl mb-2">🏃‍♂️</div>
            <h4 className="font-medium text-gray-800">专业计时</h4>
            <p className="text-sm text-gray-600 mt-1">芯片计时，精确到秒</p>
          </div>
          <div className="bg-purple-50 p-4 rounded-lg text-center">
            <div className="text-3xl mb-2">🏆</div>
            <h4 className="font-medium text-gray-800">奖品激励</h4>
            <p className="text-sm text-gray-600 mt-1">完赛奖牌，纪念T恤</p>
          </div>
          <div className="bg-red-50 p-4 rounded-lg text-center">
            <div className="text-3xl mb-2">💝</div>
            <h4 className="font-medium text-gray-800">公益价值</h4>
            <p className="text-sm text-gray-600 mt-1">每一步都有意义</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EventInfo;