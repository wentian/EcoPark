
import React, { useState } from 'react';
import { MOCK_WORK_ORDERS, MOCK_NOTIFICATIONS, MOCK_INSPECTIONS } from '../constants';
import { WorkOrder, ParkNotification, InspectionTask } from '../types';
import { 
  ClipboardList, 
  Bell, 
  ClipboardCheck, 
  Plus, 
  Search, 
  Filter, 
  Edit, 
  Trash2, 
  X, 
  CheckCircle2, 
  AlertCircle, 
  Clock 
} from 'lucide-react';

const Operations: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'workorders' | 'notifications' | 'inspections'>('workorders');

  // --- Work Orders State ---
  const [workOrders, setWorkOrders] = useState<WorkOrder[]>(MOCK_WORK_ORDERS);
  const [isWOModalOpen, setIsWOModalOpen] = useState(false);
  const [currentWO, setCurrentWO] = useState<WorkOrder | null>(null);
  const [woFormData, setWoFormData] = useState<Omit<WorkOrder, 'id'>>({
    title: '', priority: 'Medium', status: 'Open', assignee: '', dueDate: '', type: 'Maintenance'
  });

  // --- Notifications State ---
  const [notifications, setNotifications] = useState<ParkNotification[]>(MOCK_NOTIFICATIONS);
  const [isNotifModalOpen, setIsNotifModalOpen] = useState(false);
  const [notifFormData, setNotifFormData] = useState<Omit<ParkNotification, 'id'>>({
    title: '', type: 'Operation', content: '', publishDate: '', publisher: ''
  });

  // --- Inspections State ---
  const [inspections, setInspections] = useState<InspectionTask[]>(MOCK_INSPECTIONS);
  const [isInspModalOpen, setIsInspModalOpen] = useState(false);
  const [inspFormData, setInspFormData] = useState<Omit<InspectionTask, 'id'>>({
    name: '', area: '', inspector: '', scheduledDate: '', status: 'Pending', result: 'Pending'
  });

  // --- Work Order Handlers ---
  const openCreateWO = () => {
    setCurrentWO(null);
    setWoFormData({ title: '', priority: 'Medium', status: 'Open', assignee: '', dueDate: new Date().toISOString().split('T')[0], type: 'Maintenance' });
    setIsWOModalOpen(true);
  };

  const openEditWO = (wo: WorkOrder) => {
    setCurrentWO(wo);
    setWoFormData({ title: wo.title, priority: wo.priority, status: wo.status, assignee: wo.assignee, dueDate: wo.dueDate, type: wo.type });
    setIsWOModalOpen(true);
  };

  const handleSaveWO = (e: React.FormEvent) => {
    e.preventDefault();
    if (currentWO) {
      setWorkOrders(workOrders.map(w => w.id === currentWO.id ? { ...w, ...woFormData } : w));
    } else {
      const newWO: WorkOrder = { id: `W${Math.floor(Math.random() * 10000)}`, ...woFormData };
      setWorkOrders([...workOrders, newWO]);
    }
    setIsWOModalOpen(false);
  };

  const handleDeleteWO = (id: string) => {
    if(window.confirm('确认删除该工单吗？')) setWorkOrders(workOrders.filter(w => w.id !== id));
  };

  // --- Notification Handlers ---
  const openCreateNotif = () => {
    setNotifFormData({ title: '', type: 'Operation', content: '', publishDate: new Date().toISOString().split('T')[0], publisher: '运营中心' });
    setIsNotifModalOpen(true);
  };

  const handleSaveNotif = (e: React.FormEvent) => {
    e.preventDefault();
    const newNotif: ParkNotification = { id: `N${Math.floor(Math.random() * 10000)}`, ...notifFormData };
    setNotifications([...notifications, newNotif]);
    setIsNotifModalOpen(false);
  };

  const handleDeleteNotif = (id: string) => {
    if(window.confirm('确认删除该通知吗？')) setNotifications(notifications.filter(n => n.id !== id));
  };

  // --- Inspection Handlers ---
  const openCreateInsp = () => {
    setInspFormData({ name: '', area: '', inspector: '', scheduledDate: new Date().toISOString().split('T')[0], status: 'Pending', result: 'Pending' });
    setIsInspModalOpen(true);
  };

  const handleSaveInsp = (e: React.FormEvent) => {
    e.preventDefault();
    const newInsp: InspectionTask = { id: `INS${Math.floor(Math.random() * 10000)}`, ...inspFormData };
    setInspections([...inspections, newInsp]);
    setIsInspModalOpen(false);
  };

  const handleDeleteInsp = (id: string) => {
    if(window.confirm('确认删除该巡检任务吗？')) setInspections(inspections.filter(i => i.id !== id));
  };

  return (
    <div className="p-6 animate-fade-in h-full flex flex-col relative">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-slate-900">日常运营管理</h1>
        <p className="text-slate-500 text-sm">工单调度 • 园区通知 • 巡检任务</p>
      </div>

      {/* Tabs */}
      <div className="flex space-x-1 bg-slate-100 p-1 rounded-xl w-fit mb-6">
        <button 
          onClick={() => setActiveTab('workorders')}
          className={`px-4 py-2 rounded-lg text-sm font-medium flex items-center transition-all whitespace-nowrap ${activeTab === 'workorders' ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
        >
          <ClipboardList size={16} className="mr-2" /> 工单管理
        </button>
        <button 
          onClick={() => setActiveTab('notifications')}
          className={`px-4 py-2 rounded-lg text-sm font-medium flex items-center transition-all whitespace-nowrap ${activeTab === 'notifications' ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
        >
          <Bell size={16} className="mr-2" /> 园区通知
        </button>
        <button 
          onClick={() => setActiveTab('inspections')}
          className={`px-4 py-2 rounded-lg text-sm font-medium flex items-center transition-all whitespace-nowrap ${activeTab === 'inspections' ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
        >
          <ClipboardCheck size={16} className="mr-2" /> 巡检管理
        </button>
      </div>

      {/* Content Area */}
      <div className="flex-1 bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        
        {/* --- Work Orders Tab --- */}
        {activeTab === 'workorders' && (
          <div className="flex flex-col h-full">
            <div className="p-4 border-b border-slate-200 bg-slate-50 flex justify-between items-center">
              <div className="flex items-center space-x-3">
                 <h3 className="font-bold text-slate-700">工单列表</h3>
                 <span className="px-2 py-0.5 rounded-full bg-blue-100 text-blue-700 text-xs font-bold">{workOrders.length}</span>
              </div>
              <div className="flex space-x-2">
                 <div className="relative hidden sm:block">
                    <Search size={16} className="absolute left-2.5 top-2.5 text-slate-400" />
                    <input type="text" placeholder="搜索工单..." className="pl-8 pr-3 py-2 border border-slate-300 rounded-lg text-sm focus:outline-none focus:border-blue-500 w-48" />
                 </div>
                 <button onClick={openCreateWO} className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium flex items-center hover:bg-blue-700 shadow-sm">
                   <Plus size={16} className="mr-1" /> 新建工单
                 </button>
              </div>
            </div>
            <div className="flex-1 overflow-auto">
              <table className="w-full text-left border-collapse">
                <thead className="bg-white sticky top-0 shadow-sm z-10">
                  <tr>
                    <th className="px-6 py-3 text-xs font-semibold text-slate-500 uppercase border-b border-slate-200">工单标题 / ID</th>
                    <th className="px-6 py-3 text-xs font-semibold text-slate-500 uppercase border-b border-slate-200">类型</th>
                    <th className="px-6 py-3 text-xs font-semibold text-slate-500 uppercase border-b border-slate-200">优先级</th>
                    <th className="px-6 py-3 text-xs font-semibold text-slate-500 uppercase border-b border-slate-200">指派给</th>
                    <th className="px-6 py-3 text-xs font-semibold text-slate-500 uppercase border-b border-slate-200">截止日期</th>
                    <th className="px-6 py-3 text-xs font-semibold text-slate-500 uppercase border-b border-slate-200">状态</th>
                    <th className="px-6 py-3 text-xs font-semibold text-slate-500 uppercase border-b border-slate-200 text-right">操作</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                   {workOrders.map(wo => (
                     <tr key={wo.id} className="hover:bg-slate-50 transition-colors">
                        <td className="px-6 py-4">
                          <div className="text-sm font-medium text-slate-900">{wo.title}</div>
                          <div className="text-xs text-slate-400 font-mono">{wo.id}</div>
                        </td>
                        <td className="px-6 py-4 text-sm text-slate-600">{wo.type}</td>
                        <td className="px-6 py-4">
                          <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium 
                            ${wo.priority === 'High' ? 'bg-rose-100 text-rose-800' : wo.priority === 'Medium' ? 'bg-amber-100 text-amber-800' : 'bg-blue-100 text-blue-800'}`}>
                            {wo.priority}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-sm text-slate-600">{wo.assignee}</td>
                        <td className="px-6 py-4 text-sm text-slate-500 font-mono">{wo.dueDate}</td>
                        <td className="px-6 py-4">
                          <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium 
                            ${wo.status === 'Open' ? 'bg-blue-50 text-blue-700' : wo.status === 'In Progress' ? 'bg-amber-50 text-amber-700' : 'bg-emerald-50 text-emerald-700'}`}>
                            {wo.status === 'In Progress' ? '处理中' : wo.status === 'Resolved' ? '已解决' : '待处理'}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-right space-x-2">
                           <button onClick={() => openEditWO(wo)} className="text-slate-400 hover:text-blue-600 transition-colors p-1"><Edit size={16}/></button>
                           <button onClick={() => handleDeleteWO(wo.id)} className="text-slate-400 hover:text-rose-600 transition-colors p-1"><Trash2 size={16}/></button>
                        </td>
                     </tr>
                   ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* --- Notifications Tab --- */}
        {activeTab === 'notifications' && (
          <div className="flex flex-col h-full">
            <div className="p-4 border-b border-slate-200 bg-slate-50 flex justify-between items-center">
              <h3 className="font-bold text-slate-700">园区公告列表</h3>
              <button onClick={openCreateNotif} className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium flex items-center hover:bg-blue-700 shadow-sm">
                 <Plus size={16} className="mr-1" /> 发布通知
              </button>
            </div>
            <div className="flex-1 overflow-auto">
               <table className="w-full text-left border-collapse">
                 <thead className="bg-white sticky top-0 shadow-sm z-10">
                   <tr>
                     <th className="px-6 py-3 text-xs font-semibold text-slate-500 uppercase border-b border-slate-200">通知标题</th>
                     <th className="px-6 py-3 text-xs font-semibold text-slate-500 uppercase border-b border-slate-200">类型</th>
                     <th className="px-6 py-3 text-xs font-semibold text-slate-500 uppercase border-b border-slate-200">内容摘要</th>
                     <th className="px-6 py-3 text-xs font-semibold text-slate-500 uppercase border-b border-slate-200">发布日期</th>
                     <th className="px-6 py-3 text-xs font-semibold text-slate-500 uppercase border-b border-slate-200">发布部门</th>
                     <th className="px-6 py-3 text-xs font-semibold text-slate-500 uppercase border-b border-slate-200 text-right">操作</th>
                   </tr>
                 </thead>
                 <tbody className="divide-y divide-slate-100">
                   {notifications.map(notif => (
                      <tr key={notif.id} className="hover:bg-slate-50 transition-colors">
                         <td className="px-6 py-4 text-sm font-medium text-slate-900">{notif.title}</td>
                         <td className="px-6 py-4">
                            <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium 
                              ${notif.type === 'Important' ? 'bg-rose-100 text-rose-800' : notif.type === 'Operation' ? 'bg-blue-100 text-blue-800' : 'bg-purple-100 text-purple-800'}`}>
                              {notif.type === 'Important' ? '重要通知' : notif.type === 'Operation' ? '运营公告' : '活动通知'}
                            </span>
                         </td>
                         <td className="px-6 py-4 text-sm text-slate-500 max-w-xs truncate">{notif.content}</td>
                         <td className="px-6 py-4 text-sm text-slate-500 font-mono">{notif.publishDate}</td>
                         <td className="px-6 py-4 text-sm text-slate-600">{notif.publisher}</td>
                         <td className="px-6 py-4 text-right space-x-2">
                            <button onClick={() => handleDeleteNotif(notif.id)} className="text-slate-400 hover:text-rose-600 transition-colors p-1"><Trash2 size={16}/></button>
                         </td>
                      </tr>
                   ))}
                 </tbody>
               </table>
            </div>
          </div>
        )}

        {/* --- Inspections Tab --- */}
        {activeTab === 'inspections' && (
          <div className="flex flex-col h-full">
             <div className="p-4 border-b border-slate-200 bg-slate-50 flex justify-between items-center">
              <h3 className="font-bold text-slate-700">巡检任务管理</h3>
              <button onClick={openCreateInsp} className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium flex items-center hover:bg-blue-700 shadow-sm">
                 <Plus size={16} className="mr-1" /> 创建巡检
              </button>
            </div>
            <div className="flex-1 overflow-auto">
               <table className="w-full text-left border-collapse">
                 <thead className="bg-white sticky top-0 shadow-sm z-10">
                   <tr>
                     <th className="px-6 py-3 text-xs font-semibold text-slate-500 uppercase border-b border-slate-200">任务名称 / ID</th>
                     <th className="px-6 py-3 text-xs font-semibold text-slate-500 uppercase border-b border-slate-200">巡检区域</th>
                     <th className="px-6 py-3 text-xs font-semibold text-slate-500 uppercase border-b border-slate-200">责任人</th>
                     <th className="px-6 py-3 text-xs font-semibold text-slate-500 uppercase border-b border-slate-200">计划日期</th>
                     <th className="px-6 py-3 text-xs font-semibold text-slate-500 uppercase border-b border-slate-200">执行状态</th>
                     <th className="px-6 py-3 text-xs font-semibold text-slate-500 uppercase border-b border-slate-200">检查结果</th>
                     <th className="px-6 py-3 text-xs font-semibold text-slate-500 uppercase border-b border-slate-200 text-right">操作</th>
                   </tr>
                 </thead>
                 <tbody className="divide-y divide-slate-100">
                    {inspections.map(insp => (
                       <tr key={insp.id} className="hover:bg-slate-50 transition-colors">
                          <td className="px-6 py-4">
                             <div className="text-sm font-medium text-slate-900">{insp.name}</div>
                             <div className="text-xs text-slate-400 font-mono">{insp.id}</div>
                          </td>
                          <td className="px-6 py-4 text-sm text-slate-600">{insp.area}</td>
                          <td className="px-6 py-4 text-sm text-slate-600">{insp.inspector}</td>
                          <td className="px-6 py-4 text-sm text-slate-500 font-mono">{insp.scheduledDate}</td>
                          <td className="px-6 py-4">
                             <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium 
                                ${insp.status === 'Completed' ? 'bg-emerald-100 text-emerald-800' : insp.status === 'In Progress' ? 'bg-blue-100 text-blue-800' : 'bg-slate-100 text-slate-600'}`}>
                                {insp.status === 'Completed' ? '已完成' : insp.status === 'In Progress' ? '进行中' : '未开始'}
                             </span>
                          </td>
                          <td className="px-6 py-4">
                             {insp.result === 'Issues Found' ? (
                                <span className="flex items-center text-xs text-rose-600 font-bold"><AlertCircle size={12} className="mr-1"/> 发现隐患</span>
                             ) : insp.result === 'Normal' ? (
                                <span className="flex items-center text-xs text-emerald-600 font-bold"><CheckCircle2 size={12} className="mr-1"/> 正常</span>
                             ) : (
                                <span className="text-xs text-slate-400">-</span>
                             )}
                          </td>
                          <td className="px-6 py-4 text-right space-x-2">
                             <button onClick={() => handleDeleteInsp(insp.id)} className="text-slate-400 hover:text-rose-600 transition-colors p-1"><Trash2 size={16}/></button>
                          </td>
                       </tr>
                    ))}
                 </tbody>
               </table>
            </div>
          </div>
        )}
      </div>

      {/* === Modals === */}

      {/* Work Order Modal */}
      {isWOModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4 animate-fade-in">
           <div className="bg-white rounded-xl shadow-2xl w-full max-w-lg overflow-hidden">
              <div className="flex justify-between items-center p-6 border-b border-slate-100">
                 <h3 className="text-xl font-bold text-slate-900">{currentWO ? '编辑工单' : '新建工单'}</h3>
                 <button onClick={() => setIsWOModalOpen(false)} className="text-slate-400 hover:text-slate-600"><X size={24} /></button>
              </div>
              <form onSubmit={handleSaveWO} className="p-6 space-y-4">
                 <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">工单标题</label>
                    <input type="text" required className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" 
                       value={woFormData.title} onChange={e => setWoFormData({...woFormData, title: e.target.value})} placeholder="简述问题..." />
                 </div>
                 <div className="grid grid-cols-2 gap-4">
                    <div>
                       <label className="block text-sm font-medium text-slate-700 mb-1">优先级</label>
                       <select className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none bg-white"
                          value={woFormData.priority} onChange={e => setWoFormData({...woFormData, priority: e.target.value as any})}>
                          <option value="Low">Low (普通)</option>
                          <option value="Medium">Medium (重要)</option>
                          <option value="High">High (紧急)</option>
                       </select>
                    </div>
                    <div>
                       <label className="block text-sm font-medium text-slate-700 mb-1">工单类型</label>
                       <select className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none bg-white"
                          value={woFormData.type} onChange={e => setWoFormData({...woFormData, type: e.target.value as any})}>
                          <option value="Maintenance">Maintenance (维修)</option>
                          <option value="Inspection">Inspection (巡检)</option>
                          <option value="Audit">Audit (审计)</option>
                          <option value="Cleaning">Cleaning (清洁)</option>
                       </select>
                    </div>
                 </div>
                 <div className="grid grid-cols-2 gap-4">
                    <div>
                       <label className="block text-sm font-medium text-slate-700 mb-1">指派给</label>
                       <input type="text" className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" 
                          value={woFormData.assignee} onChange={e => setWoFormData({...woFormData, assignee: e.target.value})} placeholder="部门或人员" />
                    </div>
                    <div>
                       <label className="block text-sm font-medium text-slate-700 mb-1">截止日期</label>
                       <input type="date" className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" 
                          value={woFormData.dueDate} onChange={e => setWoFormData({...woFormData, dueDate: e.target.value})} />
                    </div>
                 </div>
                 <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">状态</label>
                    <select className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none bg-white"
                       value={woFormData.status} onChange={e => setWoFormData({...woFormData, status: e.target.value as any})}>
                       <option value="Open">Open (待处理)</option>
                       <option value="In Progress">In Progress (处理中)</option>
                       <option value="Resolved">Resolved (已解决)</option>
                    </select>
                 </div>
                 <div className="pt-4 flex justify-end space-x-3">
                    <button type="button" onClick={() => setIsWOModalOpen(false)} className="px-4 py-2 border border-slate-300 rounded-lg text-slate-700 hover:bg-slate-50 font-medium">取消</button>
                    <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium shadow-sm">保存</button>
                 </div>
              </form>
           </div>
        </div>
      )}

      {/* Notification Modal */}
      {isNotifModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4 animate-fade-in">
           <div className="bg-white rounded-xl shadow-2xl w-full max-w-md overflow-hidden">
              <div className="flex justify-between items-center p-6 border-b border-slate-100">
                 <h3 className="text-xl font-bold text-slate-900">发布园区通知</h3>
                 <button onClick={() => setIsNotifModalOpen(false)} className="text-slate-400 hover:text-slate-600"><X size={24} /></button>
              </div>
              <form onSubmit={handleSaveNotif} className="p-6 space-y-4">
                 <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">通知标题</label>
                    <input type="text" required className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" 
                       value={notifFormData.title} onChange={e => setNotifFormData({...notifFormData, title: e.target.value})} />
                 </div>
                 <div className="grid grid-cols-2 gap-4">
                    <div>
                       <label className="block text-sm font-medium text-slate-700 mb-1">类型</label>
                       <select className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none bg-white"
                          value={notifFormData.type} onChange={e => setNotifFormData({...notifFormData, type: e.target.value as any})}>
                          <option value="Important">重要通知</option>
                          <option value="Operation">运营公告</option>
                          <option value="Activity">活动通知</option>
                       </select>
                    </div>
                    <div>
                       <label className="block text-sm font-medium text-slate-700 mb-1">发布日期</label>
                       <input type="date" required className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" 
                          value={notifFormData.publishDate} onChange={e => setNotifFormData({...notifFormData, publishDate: e.target.value})} />
                    </div>
                 </div>
                 <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">内容内容</label>
                    <textarea rows={4} className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none resize-none" 
                       value={notifFormData.content} onChange={e => setNotifFormData({...notifFormData, content: e.target.value})} placeholder="通知详情..."></textarea>
                 </div>
                 <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">发布部门</label>
                    <input type="text" className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" 
                       value={notifFormData.publisher} onChange={e => setNotifFormData({...notifFormData, publisher: e.target.value})} />
                 </div>
                 <div className="pt-4 flex justify-end space-x-3">
                    <button type="button" onClick={() => setIsNotifModalOpen(false)} className="px-4 py-2 border border-slate-300 rounded-lg text-slate-700 hover:bg-slate-50 font-medium">取消</button>
                    <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium shadow-sm">发布</button>
                 </div>
              </form>
           </div>
        </div>
      )}

      {/* Inspection Modal */}
      {isInspModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4 animate-fade-in">
           <div className="bg-white rounded-xl shadow-2xl w-full max-w-md overflow-hidden">
              <div className="flex justify-between items-center p-6 border-b border-slate-100">
                 <h3 className="text-xl font-bold text-slate-900">创建巡检任务</h3>
                 <button onClick={() => setIsInspModalOpen(false)} className="text-slate-400 hover:text-slate-600"><X size={24} /></button>
              </div>
              <form onSubmit={handleSaveInsp} className="p-6 space-y-4">
                 <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">任务名称</label>
                    <input type="text" required className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" 
                       value={inspFormData.name} onChange={e => setInspFormData({...inspFormData, name: e.target.value})} />
                 </div>
                 <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">巡检区域</label>
                    <input type="text" required className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" 
                       value={inspFormData.area} onChange={e => setInspFormData({...inspFormData, area: e.target.value})} placeholder="如: A区危化库" />
                 </div>
                 <div className="grid grid-cols-2 gap-4">
                    <div>
                       <label className="block text-sm font-medium text-slate-700 mb-1">责任人</label>
                       <input type="text" required className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" 
                          value={inspFormData.inspector} onChange={e => setInspFormData({...inspFormData, inspector: e.target.value})} />
                    </div>
                    <div>
                       <label className="block text-sm font-medium text-slate-700 mb-1">计划日期</label>
                       <input type="date" required className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" 
                          value={inspFormData.scheduledDate} onChange={e => setInspFormData({...inspFormData, scheduledDate: e.target.value})} />
                    </div>
                 </div>
                 <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">初始状态</label>
                    <select className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none bg-white"
                       value={inspFormData.status} onChange={e => setInspFormData({...inspFormData, status: e.target.value as any})}>
                       <option value="Pending">Pending (未开始)</option>
                       <option value="In Progress">In Progress (进行中)</option>
                       <option value="Completed">Completed (已完成)</option>
                    </select>
                 </div>
                 <div className="pt-4 flex justify-end space-x-3">
                    <button type="button" onClick={() => setIsInspModalOpen(false)} className="px-4 py-2 border border-slate-300 rounded-lg text-slate-700 hover:bg-slate-50 font-medium">取消</button>
                    <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium shadow-sm">创建任务</button>
                 </div>
              </form>
           </div>
        </div>
      )}
    </div>
  );
};

export default Operations;
