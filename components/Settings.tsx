
import React, { useState } from 'react';
import { MOCK_SYSTEM_LOGS, MOCK_ROLES } from '../constants';
import { 
  Save, 
  Shield, 
  FileText, 
  Settings as SettingsIcon, 
  Bell, 
  Clock, 
  AlertTriangle, 
  Search, 
  Filter, 
  User, 
  Lock,
  Download,
  ShieldAlert,
  Car,
  Building2
} from 'lucide-react';

const Settings: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'config' | 'roles' | 'logs'>('config');
  const [selectedRole, setSelectedRole] = useState(MOCK_ROLES[0].id);

  // Configuration State (Mock)
  const [configs, setConfigs] = useState({
    tempThreshold: '50',
    gasThreshold: '0.05',
    accessStart: '06:00',
    accessEnd: '22:00',
    autoBackup: true,
    smsAlerts: true,
    emailReports: false
  });

  const handleSaveConfig = () => {
    // Simulate save API call
    alert('配置已保存');
  };

  return (
    <div className="p-6 animate-fade-in h-full flex flex-col">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-slate-900">系统管理与设置</h1>
        <p className="text-slate-500 text-sm">权限分配 • 日志审计 • 基础参数配置</p>
      </div>

      {/* Tabs */}
      <div className="flex space-x-1 bg-slate-100 p-1 rounded-xl w-fit mb-6">
        <button 
          onClick={() => setActiveTab('config')}
          className={`px-4 py-2 rounded-lg text-sm font-medium flex items-center transition-all ${activeTab === 'config' ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
        >
          <SettingsIcon size={16} className="mr-2" /> 基础配置
        </button>
        <button 
          onClick={() => setActiveTab('roles')}
          className={`px-4 py-2 rounded-lg text-sm font-medium flex items-center transition-all ${activeTab === 'roles' ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
        >
          <Shield size={16} className="mr-2" /> 权限管理
        </button>
        <button 
          onClick={() => setActiveTab('logs')}
          className={`px-4 py-2 rounded-lg text-sm font-medium flex items-center transition-all ${activeTab === 'logs' ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
        >
          <FileText size={16} className="mr-2" /> 日志审计
        </button>
      </div>

      {/* Content */}
      <div className="flex-1 bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        
        {/* === Basic Configuration Tab === */}
        {activeTab === 'config' && (
          <div className="p-6 max-w-4xl">
            <div className="space-y-8">
              
              {/* Safety Thresholds */}
              <section>
                <h3 className="text-lg font-bold text-slate-800 mb-4 flex items-center">
                  <AlertTriangle size={20} className="mr-2 text-amber-500" /> 安全预警阈值
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">危化品库房高温预警 (°C)</label>
                    <input 
                      type="number" 
                      value={configs.tempThreshold}
                      onChange={(e) => setConfigs({...configs, tempThreshold: e.target.value})}
                      className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
                    />
                    <p className="mt-1 text-xs text-slate-400">超过该温度将触发一级声光报警及短信通知。</p>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">有毒气体浓度限值 (ppm)</label>
                    <input 
                      type="number" 
                      value={configs.gasThreshold}
                      onChange={(e) => setConfigs({...configs, gasThreshold: e.target.value})}
                      className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
                    />
                  </div>
                </div>
              </section>

              <hr className="border-slate-100" />

              {/* Access Rules */}
              <section>
                <h3 className="text-lg font-bold text-slate-800 mb-4 flex items-center">
                  <Clock size={20} className="mr-2 text-blue-500" /> 通行时段规则
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                   <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">访客最早入园时间</label>
                    <input 
                      type="time" 
                      value={configs.accessStart}
                      onChange={(e) => setConfigs({...configs, accessStart: e.target.value})}
                      className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
                    />
                   </div>
                   <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">访客最晚离园时间</label>
                    <input 
                      type="time" 
                      value={configs.accessEnd}
                      onChange={(e) => setConfigs({...configs, accessEnd: e.target.value})}
                      className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
                    />
                   </div>
                </div>
              </section>

              <hr className="border-slate-100" />

              {/* System Notifications */}
              <section>
                <h3 className="text-lg font-bold text-slate-800 mb-4 flex items-center">
                  <Bell size={20} className="mr-2 text-indigo-500" /> 通知与备份
                </h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-slate-900">启用短信实时告警</p>
                      <p className="text-xs text-slate-500">重大隐患及突发事件自动发送短信给责任人</p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input type="checkbox" checked={configs.smsAlerts} onChange={e => setConfigs({...configs, smsAlerts: e.target.checked})} className="sr-only peer" />
                      <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                    </label>
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-slate-900">每日自动数据备份</p>
                      <p className="text-xs text-slate-500">每日凌晨 02:00 自动备份数据库至云端</p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input type="checkbox" checked={configs.autoBackup} onChange={e => setConfigs({...configs, autoBackup: e.target.checked})} className="sr-only peer" />
                      <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                    </label>
                  </div>
                </div>
              </section>

              <div className="pt-6">
                <button 
                  onClick={handleSaveConfig}
                  className="bg-blue-600 text-white px-6 py-2.5 rounded-lg font-medium hover:bg-blue-700 flex items-center shadow-sm"
                >
                  <Save size={18} className="mr-2" /> 保存配置更改
                </button>
              </div>
            </div>
          </div>
        )}

        {/* === Roles & Permissions Tab === */}
        {activeTab === 'roles' && (
          <div className="flex h-full flex-col md:flex-row">
            {/* Roles List */}
            <div className="w-full md:w-64 border-r border-slate-200 bg-slate-50 p-4 overflow-y-auto">
               <div className="flex justify-between items-center mb-4">
                 <h3 className="font-bold text-slate-700">角色列表</h3>
                 <button className="text-blue-600 hover:bg-blue-50 p-1 rounded"><User size={16} className="inline mr-1"/>新增</button>
               </div>
               <ul className="space-y-2">
                 {MOCK_ROLES.map(role => (
                   <li 
                    key={role.id}
                    onClick={() => setSelectedRole(role.id)}
                    className={`p-3 rounded-lg cursor-pointer transition-colors ${selectedRole === role.id ? 'bg-white shadow-sm border border-blue-200 text-blue-700' : 'hover:bg-slate-100 text-slate-600'}`}
                   >
                     <div className="font-medium">{role.name}</div>
                     <div className="text-xs text-slate-400 mt-1">{role.users} 位用户</div>
                   </li>
                 ))}
               </ul>
            </div>
            
            {/* Permissions Matrix */}
            <div className="flex-1 p-6 overflow-y-auto">
               <div className="mb-6 pb-6 border-b border-slate-100">
                 <h3 className="text-xl font-bold text-slate-900 mb-2">
                   {MOCK_ROLES.find(r => r.id === selectedRole)?.name} 权限配置
                 </h3>
                 <p className="text-slate-500 text-sm">
                   {MOCK_ROLES.find(r => r.id === selectedRole)?.description}
                 </p>
               </div>

               <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {/* Module Group */}
                  <div>
                    <h4 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-3 flex items-center">
                      <ShieldAlert size={16} className="mr-2 text-slate-400" /> 安全管控模块
                    </h4>
                    <div className="space-y-2">
                      {['查看传感器数据', '接收报警通知', '编辑应急预案', '启动应急响应'].map((perm, i) => (
                        <label key={i} className="flex items-center space-x-3 p-2 hover:bg-slate-50 rounded">
                          <input type="checkbox" defaultChecked={i < 2} className="w-4 h-4 text-blue-600 rounded border-slate-300 focus:ring-blue-500" />
                          <span className="text-sm text-slate-700">{perm}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h4 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-3 flex items-center">
                      <Car size={16} className="mr-2 text-slate-400" /> 人员车辆通行
                    </h4>
                    <div className="space-y-2">
                      {['查看通行记录', '审批访客预约', '车辆备案审核', '门禁强制控制'].map((perm, i) => (
                        <label key={i} className="flex items-center space-x-3 p-2 hover:bg-slate-50 rounded">
                          <input type="checkbox" defaultChecked={true} className="w-4 h-4 text-blue-600 rounded border-slate-300 focus:ring-blue-500" />
                          <span className="text-sm text-slate-700">{perm}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h4 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-3 flex items-center">
                      <Building2 size={16} className="mr-2 text-slate-400" /> 企业全周期管理
                    </h4>
                    <div className="space-y-2">
                      {['查看企业档案', '企业入驻审核', '资质到期管理', '信用评级调整'].map((perm, i) => (
                        <label key={i} className="flex items-center space-x-3 p-2 hover:bg-slate-50 rounded">
                          <input type="checkbox" defaultChecked={i === 0} className="w-4 h-4 text-blue-600 rounded border-slate-300 focus:ring-blue-500" />
                          <span className="text-sm text-slate-700">{perm}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  <div>
                     <h4 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-3 flex items-center">
                      <Lock size={16} className="mr-2 text-slate-400" /> 系统管理
                    </h4>
                    <div className="space-y-2">
                      {['用户账号管理', '角色权限分配', '查看操作日志', '系统参数配置'].map((perm, i) => (
                        <label key={i} className="flex items-center space-x-3 p-2 hover:bg-slate-50 rounded">
                          <input type="checkbox" defaultChecked={false} className="w-4 h-4 text-blue-600 rounded border-slate-300 focus:ring-blue-500" />
                          <span className="text-sm text-slate-700">{perm}</span>
                        </label>
                      ))}
                    </div>
                  </div>
               </div>
               
               <div className="mt-8 pt-6 border-t border-slate-100">
                 <button className="bg-blue-600 text-white px-6 py-2 rounded-lg text-sm font-medium hover:bg-blue-700">保存权限设置</button>
               </div>
            </div>
          </div>
        )}

        {/* === System Logs Tab === */}
        {activeTab === 'logs' && (
          <div className="flex flex-col h-full">
            {/* Toolbar */}
            <div className="p-4 border-b border-slate-200 bg-slate-50 flex justify-between items-center">
               <div className="flex space-x-3">
                 <div className="relative">
                    <Search size={16} className="absolute left-3 top-2.5 text-slate-400" />
                    <input type="text" placeholder="搜索用户或操作..." className="pl-9 pr-3 py-2 border border-slate-300 rounded-lg text-sm focus:ring-1 focus:ring-blue-500 focus:outline-none w-64" />
                 </div>
                 <button className="px-3 py-2 bg-white border border-slate-300 rounded-lg text-sm text-slate-600 flex items-center hover:bg-slate-50">
                   <Filter size={16} className="mr-2" /> 筛选
                 </button>
               </div>
               <button className="text-blue-600 text-sm font-medium hover:underline flex items-center">
                  <Download size={16} className="mr-1" /> 导出日志
               </button>
            </div>

            {/* Table */}
            <div className="flex-1 overflow-auto">
               <table className="w-full text-left border-collapse">
                 <thead className="bg-white sticky top-0 shadow-sm z-10">
                   <tr>
                     <th className="px-6 py-3 text-xs font-semibold text-slate-500 uppercase border-b border-slate-200">时间</th>
                     <th className="px-6 py-3 text-xs font-semibold text-slate-500 uppercase border-b border-slate-200">操作人 / 角色</th>
                     <th className="px-6 py-3 text-xs font-semibold text-slate-500 uppercase border-b border-slate-200">模块</th>
                     <th className="px-6 py-3 text-xs font-semibold text-slate-500 uppercase border-b border-slate-200">操作内容</th>
                     <th className="px-6 py-3 text-xs font-semibold text-slate-500 uppercase border-b border-slate-200">IP 地址</th>
                     <th className="px-6 py-3 text-xs font-semibold text-slate-500 uppercase border-b border-slate-200">状态</th>
                   </tr>
                 </thead>
                 <tbody className="divide-y divide-slate-100">
                   {MOCK_SYSTEM_LOGS.map(log => (
                     <tr key={log.id} className="hover:bg-slate-50 transition-colors">
                       <td className="px-6 py-3 text-sm text-slate-600 font-mono">{log.timestamp}</td>
                       <td className="px-6 py-3">
                         <div className="text-sm font-medium text-slate-900">{log.user}</div>
                         <div className="text-xs text-slate-500">{log.role}</div>
                       </td>
                       <td className="px-6 py-3 text-sm text-slate-600">
                         <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-slate-100 text-slate-800">
                           {log.module}
                         </span>
                       </td>
                       <td className="px-6 py-3 text-sm text-slate-800">{log.action}</td>
                       <td className="px-6 py-3 text-sm text-slate-500 font-mono">{log.ip}</td>
                       <td className="px-6 py-3">
                         {log.status === 'Success' ? (
                           <span className="inline-flex items-center text-xs font-medium text-emerald-600">
                             <span className="w-1.5 h-1.5 bg-emerald-600 rounded-full mr-1.5"></span> 成功
                           </span>
                         ) : (
                           <span className="inline-flex items-center text-xs font-medium text-rose-600">
                             <span className="w-1.5 h-1.5 bg-rose-600 rounded-full mr-1.5"></span> 失败
                           </span>
                         )}
                       </td>
                     </tr>
                   ))}
                 </tbody>
               </table>
            </div>
            
            <div className="p-4 border-t border-slate-200 bg-slate-50 text-xs text-slate-500 flex justify-between">
               <span>显示 5 条，共 1,240 条记录</span>
               <div className="space-x-2">
                 <button className="hover:text-blue-600">上一页</button>
                 <button className="hover:text-blue-600">下一页</button>
               </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Settings;
