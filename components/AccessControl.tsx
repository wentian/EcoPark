
import React, { useState } from 'react';
import { MOCK_ACCESS_LOGS } from '../constants';
import { AccessLog } from '../types';
import { Search, Filter, Truck, UserCheck, ShieldCheck, Clock, X } from 'lucide-react';

const AccessControl: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'vehicle' | 'person'>('vehicle');
  const [isModalOpen, setIsModalOpen] = useState(false);

  const filteredLogs = MOCK_ACCESS_LOGS.filter(log => 
    activeTab === 'vehicle' ? log.type === 'Vehicle' : log.type === 'Person'
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('车辆预约备案已提交成功！');
    setIsModalOpen(false);
  };

  return (
    <div className="p-6 animate-fade-in relative">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-slate-900">人员与车辆进出管理</h1>
        <p className="text-slate-500 text-sm">身份备案 • 预约审批 • 实时管控</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="bg-indigo-600 rounded-xl p-5 text-white shadow-md flex items-center justify-between">
           <div>
             <p className="text-indigo-100 text-sm">今日入园人数</p>
             <h2 className="text-3xl font-bold">4,532</h2>
           </div>
           <UserCheck size={32} className="text-indigo-300 opacity-50" />
        </div>
        <div className="bg-blue-600 rounded-xl p-5 text-white shadow-md flex items-center justify-between">
           <div>
             <p className="text-blue-100 text-sm">今日入园车辆</p>
             <h2 className="text-3xl font-bold">1,284</h2>
           </div>
           <Truck size={32} className="text-blue-300 opacity-50" />
        </div>
        <div className="bg-slate-800 rounded-xl p-5 text-white shadow-md flex items-center justify-between">
           <div>
             <p className="text-slate-300 text-sm">危化品车辆监控</p>
             <h2 className="text-3xl font-bold text-amber-400">12 <span className="text-sm font-normal text-slate-400">在园</span></h2>
           </div>
           <ShieldCheck size={32} className="text-slate-500 opacity-50" />
        </div>
      </div>

      {/* Main Content */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        {/* Tab Header */}
        <div className="border-b border-slate-200 flex">
           <button 
             onClick={() => setActiveTab('vehicle')}
             className={`flex-1 py-4 text-center font-medium text-sm transition-colors border-b-2 ${activeTab === 'vehicle' ? 'border-blue-600 text-blue-600 bg-blue-50/50' : 'border-transparent text-slate-500 hover:text-slate-700'}`}
           >
             车辆通行管理
           </button>
           <button 
             onClick={() => setActiveTab('person')}
             className={`flex-1 py-4 text-center font-medium text-sm transition-colors border-b-2 ${activeTab === 'person' ? 'border-blue-600 text-blue-600 bg-blue-50/50' : 'border-transparent text-slate-500 hover:text-slate-700'}`}
           >
             人员通行管理
           </button>
        </div>

        {/* Toolbar */}
        <div className="p-4 flex flex-col md:flex-row justify-between items-center gap-4 bg-slate-50">
           <div className="relative w-full md:w-64">
              <Search size={16} className="absolute left-3 top-3 text-slate-400" />
              <input 
                type="text" 
                placeholder={activeTab === 'vehicle' ? "搜索车牌号..." : "搜索人员姓名..."} 
                className="w-full pl-9 pr-3 py-2 rounded-lg border border-slate-300 text-sm focus:outline-none focus:border-blue-500"
              />
           </div>
           <div className="flex gap-2">
             <button className="px-3 py-2 bg-white border border-slate-300 rounded-lg text-sm text-slate-600 flex items-center hover:bg-slate-50">
               <Filter size={16} className="mr-2" /> 筛选
             </button>
             <button 
              onClick={() => setIsModalOpen(true)}
              className="px-3 py-2 bg-blue-600 text-white rounded-lg text-sm flex items-center hover:bg-blue-700 shadow-sm"
             >
               {activeTab === 'vehicle' ? '车辆备案 / 预约' : '人员登记 / 访客预约'}
             </button>
           </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
             <thead className="bg-slate-100 text-slate-500 text-xs uppercase font-semibold">
                <tr>
                   <th className="px-6 py-3">ID</th>
                   <th className="px-6 py-3">{activeTab === 'vehicle' ? '车牌号' : '姓名'}</th>
                   <th className="px-6 py-3">类别</th>
                   <th className="px-6 py-3">进出方向</th>
                   <th className="px-6 py-3">时间</th>
                   <th className="px-6 py-3">闸口</th>
                   <th className="px-6 py-3">状态</th>
                </tr>
             </thead>
             <tbody className="divide-y divide-slate-200 bg-white">
               {filteredLogs.map(log => (
                 <tr key={log.id} className="hover:bg-slate-50">
                    <td className="px-6 py-4 text-xs font-mono text-slate-400">{log.id}</td>
                    <td className="px-6 py-4 font-medium text-slate-900">{log.nameOrPlate}</td>
                    <td className="px-6 py-4">
                       <span className={`inline-flex px-2 py-1 rounded-full text-xs font-medium 
                         ${log.category === 'Hazmat' ? 'bg-amber-100 text-amber-800 border border-amber-200' : 'bg-slate-100 text-slate-600'}`}>
                         {log.category}
                       </span>
                    </td>
                    <td className="px-6 py-4 text-sm text-slate-600">{log.direction === 'In' ? '入园' : '出园'}</td>
                    <td className="px-6 py-4 text-sm text-slate-600 flex items-center">
                      <Clock size={14} className="mr-1 text-slate-400"/> {log.timestamp}
                    </td>
                    <td className="px-6 py-4 text-sm text-slate-600">{log.gate}</td>
                    <td className="px-6 py-4">
                       {log.status === 'Allowed' ? (
                         <span className="text-emerald-600 text-xs font-bold bg-emerald-50 px-2 py-1 rounded border border-emerald-100">放行</span>
                       ) : (
                         <span className="text-rose-600 text-xs font-bold bg-rose-50 px-2 py-1 rounded border border-rose-100">拦截</span>
                       )}
                    </td>
                 </tr>
               ))}
               {filteredLogs.length === 0 && (
                 <tr><td colSpan={7} className="p-8 text-center text-slate-400">暂无数据</td></tr>
               )}
             </tbody>
          </table>
        </div>
      </div>

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4 animate-fade-in">
          <div className="bg-white rounded-xl shadow-2xl w-full max-w-lg overflow-hidden">
             <div className="flex justify-between items-center p-6 border-b border-slate-100">
              <h3 className="text-xl font-bold text-slate-900">
                {activeTab === 'vehicle' ? '车辆备案 / 预约' : '人员通行登记'}
              </h3>
              <button onClick={() => setIsModalOpen(false)} className="text-slate-400 hover:text-slate-600">
                <X size={24} />
              </button>
            </div>
            <form onSubmit={handleSubmit} className="p-6 space-y-4">
               {activeTab === 'vehicle' ? (
                 <>
                   <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1">车牌号码</label>
                      <input type="text" required className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none" placeholder="如: 苏E·88888" />
                   </div>
                   <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1">车辆类型</label>
                      <select className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none bg-white">
                        <option value="Logistics">普通物流车</option>
                        <option value="Hazmat">危化品运输车</option>
                        <option value="Visitor">访客车辆</option>
                        <option value="Commuter">通勤班车</option>
                      </select>
                   </div>
                   <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">驾驶员姓名</label>
                        <input type="text" required className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none" />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">联系电话</label>
                        <input type="tel" required className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none" />
                      </div>
                   </div>
                   <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1">预计入园时间</label>
                      <input type="datetime-local" className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none" />
                   </div>
                 </>
               ) : (
                 <div className="text-center py-8 text-slate-500">
                   人员登记表单功能开发中...
                 </div>
               )}

               <div className="pt-4 flex justify-end space-x-3">
                  <button 
                    type="button" 
                    onClick={() => setIsModalOpen(false)}
                    className="px-4 py-2 border border-slate-300 rounded-lg text-slate-700 hover:bg-slate-50 font-medium"
                  >
                    取消
                  </button>
                  <button 
                    type="submit" 
                    className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium shadow-sm"
                  >
                    确认提交
                  </button>
               </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AccessControl;
