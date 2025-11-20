
import React, { useState } from 'react';
import { MOCK_WORK_ORDERS } from '../constants';
import { ClipboardList, Bell, CheckCircle, AlertCircle, Clock, X } from 'lucide-react';

const Operations: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('工单创建成功，已派发给相关责任人。');
    setIsModalOpen(false);
  };

  return (
    <div className="p-6 animate-fade-in relative">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-slate-900">日常运营管理</h1>
        <p className="text-slate-500 text-sm">工单管理 • 巡检记录 • 园区公告</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Work Orders Section */}
        <div className="lg:col-span-2 bg-white rounded-xl shadow-sm border border-slate-200 p-6">
           <div className="flex justify-between items-center mb-6">
              <h3 className="text-lg font-bold text-slate-800 flex items-center">
                 <ClipboardList className="mr-2 text-blue-600" /> 工单中心
              </h3>
              <button 
                onClick={() => setIsModalOpen(true)}
                className="bg-blue-600 text-white px-4 py-1.5 rounded-lg text-sm shadow-sm hover:bg-blue-700"
              >
                新建工单
              </button>
           </div>
           
           <div className="space-y-4">
              {MOCK_WORK_ORDERS.map((order) => (
                <div key={order.id} className="flex flex-col sm:flex-row sm:items-center justify-between p-4 border border-slate-100 rounded-lg hover:shadow-md transition-shadow bg-white">
                   <div className="flex-1">
                      <div className="flex items-center mb-1">
                         <span className={`w-2 h-2 rounded-full mr-2 ${order.priority === 'High' ? 'bg-rose-500' : order.priority === 'Medium' ? 'bg-amber-500' : 'bg-blue-500'}`}></span>
                         <h4 className="font-bold text-slate-800">{order.title}</h4>
                         <span className="ml-2 text-xs bg-slate-100 text-slate-500 px-2 py-0.5 rounded font-mono">{order.id}</span>
                      </div>
                      <p className="text-xs text-slate-500 pl-4">
                         {order.type} • 指派给: {order.assignee} • 截止: {order.dueDate}
                      </p>
                   </div>
                   <div className="mt-3 sm:mt-0 flex items-center sm:ml-4">
                      <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                        order.status === 'Open' ? 'bg-blue-50 text-blue-700' : 
                        order.status === 'In Progress' ? 'bg-amber-50 text-amber-700' : 
                        'bg-emerald-50 text-emerald-700'
                      }`}>
                        {order.status === 'In Progress' ? '处理中' : order.status === 'Resolved' ? '已解决' : '待处理'}
                      </span>
                   </div>
                </div>
              ))}
           </div>
        </div>

        {/* Notifications / Announcements */}
        <div className="space-y-6">
           {/* Announcements */}
           <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
              <h3 className="text-lg font-bold text-slate-800 mb-4 flex items-center">
                 <Bell className="mr-2 text-amber-500" /> 园区通知
              </h3>
              <ul className="space-y-4">
                 <li className="pb-4 border-b border-slate-100 last:border-0 last:pb-0">
                    <div className="flex justify-between items-start mb-1">
                       <span className="bg-red-100 text-red-700 text-[10px] px-1.5 rounded font-bold">重要</span>
                       <span className="text-xs text-slate-400">10-20</span>
                    </div>
                    <p className="text-sm font-medium text-slate-800 hover:text-blue-600 cursor-pointer">关于开展第四季度危化品专项安全检查的通知</p>
                 </li>
                 <li className="pb-4 border-b border-slate-100 last:border-0 last:pb-0">
                    <div className="flex justify-between items-start mb-1">
                       <span className="bg-blue-100 text-blue-700 text-[10px] px-1.5 rounded font-bold">运营</span>
                       <span className="text-xs text-slate-400">10-18</span>
                    </div>
                    <p className="text-sm font-medium text-slate-800 hover:text-blue-600 cursor-pointer">园区北门道路施工维护公告</p>
                 </li>
              </ul>
           </div>

           {/* Quick Stats */}
           <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-xl shadow-lg p-6 text-white">
              <h3 className="font-bold text-slate-200 mb-4">本月概览</h3>
              <div className="space-y-4">
                 <div className="flex justify-between items-center">
                    <span className="text-sm text-slate-400 flex items-center"><CheckCircle size={14} className="mr-2" /> 已完成巡检</span>
                    <span className="font-bold font-mono">24</span>
                 </div>
                 <div className="flex justify-between items-center">
                    <span className="text-sm text-slate-400 flex items-center"><AlertCircle size={14} className="mr-2" /> 发现隐患</span>
                    <span className="font-bold font-mono text-amber-400">3</span>
                 </div>
                 <div className="flex justify-between items-center">
                    <span className="text-sm text-slate-400 flex items-center"><Clock size={14} className="mr-2" /> 平均响应时间</span>
                    <span className="font-bold font-mono">15m</span>
                 </div>
              </div>
           </div>
        </div>
      </div>

      {/* Work Order Modal */}
      {isModalOpen && (
         <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4 animate-fade-in">
           <div className="bg-white rounded-xl shadow-2xl w-full max-w-lg overflow-hidden">
              <div className="flex justify-between items-center p-6 border-b border-slate-100">
                 <h3 className="text-xl font-bold text-slate-900">新建运维工单</h3>
                 <button onClick={() => setIsModalOpen(false)} className="text-slate-400 hover:text-slate-600">
                   <X size={24} />
                 </button>
              </div>
              <form onSubmit={handleSubmit} className="p-6 space-y-4">
                 <div>
                   <label className="block text-sm font-medium text-slate-700 mb-1">工单标题</label>
                   <input type="text" required className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none" placeholder="简述问题..." />
                 </div>
                 <div className="grid grid-cols-2 gap-4">
                    <div>
                       <label className="block text-sm font-medium text-slate-700 mb-1">优先级</label>
                       <select className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none bg-white">
                          <option value="Low">Low (普通)</option>
                          <option value="Medium">Medium (重要)</option>
                          <option value="High">High (紧急)</option>
                       </select>
                    </div>
                    <div>
                       <label className="block text-sm font-medium text-slate-700 mb-1">工单类型</label>
                       <select className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none bg-white">
                          <option value="Maintenance">设施维修</option>
                          <option value="Inspection">安全巡检</option>
                          <option value="Audit">合规审计</option>
                          <option value="Cleaning">清洁卫生</option>
                       </select>
                    </div>
                 </div>
                 <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">指派给 (部门/人员)</label>
                    <input type="text" className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none" placeholder="如: 工程部 - 张工" />
                 </div>
                 <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">详细描述</label>
                    <textarea rows={4} className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none resize-none" placeholder="请详细描述问题情况、位置及具体要求..."></textarea>
                 </div>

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
                     创建工单
                   </button>
                 </div>
              </form>
           </div>
         </div>
      )}
    </div>
  );
};

export default Operations;
