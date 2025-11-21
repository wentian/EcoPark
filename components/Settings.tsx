
import React, { useState } from 'react';
import { MOCK_SYSTEM_LOGS, MOCK_ROLES, MOCK_USERS, MOCK_DEPARTMENTS, MOCK_EMPLOYEES } from '../constants';
import { UserAccount, Department, Employee } from '../types';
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
  Building2,
  Users,
  Edit,
  Trash2,
  UserPlus,
  Unlock,
  X,
  CheckCircle2,
  Ban,
  Building,
  Briefcase,
  Plus,
  Mail,
  Phone
} from 'lucide-react';

const Settings: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'config' | 'roles' | 'logs' | 'users' | 'depts' | 'employees'>('config');
  const [selectedRole, setSelectedRole] = useState(MOCK_ROLES[0].id);

  // --- Departments State ---
  const [departments, setDepartments] = useState<Department[]>(MOCK_DEPARTMENTS);
  const [isDeptModalOpen, setIsDeptModalOpen] = useState(false);
  const [currentDept, setCurrentDept] = useState<Department | null>(null);
  const [deptFormData, setDeptFormData] = useState({ name: '', manager: '', description: '' });

  // --- Employees State ---
  const [employees, setEmployees] = useState<Employee[]>(MOCK_EMPLOYEES);
  const [isEmpModalOpen, setIsEmpModalOpen] = useState(false);
  const [currentEmp, setCurrentEmp] = useState<Employee | null>(null);
  const [empFormData, setEmpFormData] = useState<Omit<Employee, 'id' | 'avatar'>>({
    name: '', department: '', position: '', phone: '', email: '', status: 'Active', joinDate: ''
  });
  const [empSearchTerm, setEmpSearchTerm] = useState('');

  // --- Users State ---
  const [users, setUsers] = useState<UserAccount[]>(MOCK_USERS);
  const [isUserModalOpen, setIsUserModalOpen] = useState(false);
  const [currentUser, setCurrentUser] = useState<UserAccount | null>(null);
  const [userSearchTerm, setUserSearchTerm] = useState('');
  const [userFormData, setUserFormData] = useState({
    username: '', name: '', role: '', department: '', email: '', phone: ''
  });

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
    alert('配置已保存');
  };

  // --- Department Handlers ---
  const openCreateDeptModal = () => {
    setCurrentDept(null);
    setDeptFormData({ name: '', manager: '', description: '' });
    setIsDeptModalOpen(true);
  };

  const openEditDeptModal = (dept: Department) => {
    setCurrentDept(dept);
    setDeptFormData({ name: dept.name, manager: dept.manager, description: dept.description });
    setIsDeptModalOpen(true);
  };

  const handleSaveDept = (e: React.FormEvent) => {
    e.preventDefault();
    if (currentDept) {
      setDepartments(departments.map(d => d.id === currentDept.id ? { ...d, ...deptFormData } : d));
    } else {
      const newDept: Department = {
        id: `D${Math.floor(Math.random() * 1000)}`,
        ...deptFormData,
        memberCount: 0,
        createTime: new Date().toISOString().split('T')[0]
      };
      setDepartments([...departments, newDept]);
    }
    setIsDeptModalOpen(false);
  };

  const handleDeleteDept = (id: string) => {
    if (window.confirm('确定要删除该部门吗？')) {
      setDepartments(departments.filter(d => d.id !== id));
    }
  };

  // --- Employee Handlers ---
  const openCreateEmpModal = () => {
    setCurrentEmp(null);
    setEmpFormData({ name: '', department: departments[0]?.name || '', position: '', phone: '', email: '', status: 'Active', joinDate: new Date().toISOString().split('T')[0] });
    setIsEmpModalOpen(true);
  };

  const openEditEmpModal = (emp: Employee) => {
    setCurrentEmp(emp);
    setEmpFormData({
      name: emp.name, department: emp.department, position: emp.position,
      phone: emp.phone, email: emp.email, status: emp.status, joinDate: emp.joinDate
    });
    setIsEmpModalOpen(true);
  };

  const handleSaveEmp = (e: React.FormEvent) => {
    e.preventDefault();
    if (currentEmp) {
      setEmployees(employees.map(e => e.id === currentEmp.id ? { ...e, ...empFormData } : e));
    } else {
      const newEmp: Employee = {
        id: `EMP${Math.floor(Math.random() * 10000)}`,
        ...empFormData
      };
      setEmployees([...employees, newEmp]);
    }
    setIsEmpModalOpen(false);
  };

  const handleDeleteEmp = (id: string) => {
    if (window.confirm('确定要删除该员工档案吗？')) {
      setEmployees(employees.filter(e => e.id !== id));
    }
  };

  // --- User Handlers ---
  const openCreateUserModal = () => {
    setCurrentUser(null);
    setUserFormData({ username: '', name: '', role: MOCK_ROLES[0].name, department: '', email: '', phone: '' });
    setIsUserModalOpen(true);
  };

  const openEditUserModal = (user: UserAccount) => {
    setCurrentUser(user);
    setUserFormData({
      username: user.username, name: user.name, role: user.role, department: user.department, email: user.email, phone: user.phone
    });
    setIsUserModalOpen(true);
  };

  const handleSaveUser = (e: React.FormEvent) => {
    e.preventDefault();
    if (currentUser) {
      setUsers(users.map(u => u.id === currentUser.id ? { ...u, ...userFormData } : u));
      alert(`账号 ${userFormData.username} 更新成功`);
    } else {
      const newUser: UserAccount = {
        id: `U${Math.floor(Math.random() * 10000)}`,
        ...userFormData,
        status: 'Active',
        lastLogin: 'Never'
      };
      setUsers([...users, newUser]);
      alert(`账号 ${userFormData.username} 创建成功`);
    }
    setIsUserModalOpen(false);
  };

  const handleDeleteUser = (id: string) => {
    if (window.confirm('确定要删除该账号吗？此操作不可恢复。')) {
      setUsers(users.filter(u => u.id !== id));
    }
  };

  const handleToggleUserStatus = (id: string) => {
    setUsers(users.map(u => {
      if (u.id === id) {
        return { ...u, status: u.status === 'Active' ? 'Frozen' : 'Active' };
      }
      return u;
    }));
  };

  const filteredUsers = users.filter(u => 
    u.name.includes(userSearchTerm) || u.username.includes(userSearchTerm) || u.department.includes(userSearchTerm)
  );
  
  const filteredEmployees = employees.filter(e => 
    e.name.includes(empSearchTerm) || e.position.includes(empSearchTerm) || e.department.includes(empSearchTerm)
  );

  return (
    <div className="p-6 animate-fade-in h-full flex flex-col relative">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-slate-900">系统管理与设置</h1>
        <p className="text-slate-500 text-sm">组织架构 • 账号权限 • 基础配置</p>
      </div>

      {/* Tabs */}
      <div className="flex space-x-1 bg-slate-100 p-1 rounded-xl w-fit mb-6 overflow-x-auto">
        <button 
          onClick={() => setActiveTab('config')}
          className={`px-4 py-2 rounded-lg text-sm font-medium flex items-center transition-all whitespace-nowrap ${activeTab === 'config' ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
        >
          <SettingsIcon size={16} className="mr-2" /> 基础配置
        </button>
        <button 
          onClick={() => setActiveTab('depts')}
          className={`px-4 py-2 rounded-lg text-sm font-medium flex items-center transition-all whitespace-nowrap ${activeTab === 'depts' ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
        >
          <Building size={16} className="mr-2" /> 部门管理
        </button>
        <button 
          onClick={() => setActiveTab('employees')}
          className={`px-4 py-2 rounded-lg text-sm font-medium flex items-center transition-all whitespace-nowrap ${activeTab === 'employees' ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
        >
          <Briefcase size={16} className="mr-2" /> 员工管理
        </button>
        <button 
          onClick={() => setActiveTab('users')}
          className={`px-4 py-2 rounded-lg text-sm font-medium flex items-center transition-all whitespace-nowrap ${activeTab === 'users' ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
        >
          <Users size={16} className="mr-2" /> 账号管理
        </button>
        <button 
          onClick={() => setActiveTab('roles')}
          className={`px-4 py-2 rounded-lg text-sm font-medium flex items-center transition-all whitespace-nowrap ${activeTab === 'roles' ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
        >
          <Shield size={16} className="mr-2" /> 权限管理
        </button>
        <button 
          onClick={() => setActiveTab('logs')}
          className={`px-4 py-2 rounded-lg text-sm font-medium flex items-center transition-all whitespace-nowrap ${activeTab === 'logs' ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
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
                <button onClick={handleSaveConfig} className="bg-blue-600 text-white px-6 py-2.5 rounded-lg font-medium hover:bg-blue-700 flex items-center shadow-sm">
                  <Save size={18} className="mr-2" /> 保存配置更改
                </button>
              </div>
            </div>
          </div>
        )}

        {/* === Department Management Tab === */}
        {activeTab === 'depts' && (
          <div className="flex flex-col h-full">
             <div className="p-4 border-b border-slate-200 bg-slate-50 flex justify-between items-center">
               <h3 className="font-bold text-slate-700">部门列表 ({departments.length})</h3>
               <button onClick={openCreateDeptModal} className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium flex items-center hover:bg-blue-700 shadow-sm">
                 <Plus size={16} className="mr-2" /> 新建部门
               </button>
             </div>
             <div className="flex-1 overflow-auto p-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                   {departments.map(dept => (
                     <div key={dept.id} className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow relative group">
                        <div className="flex justify-between items-start mb-4">
                           <div className="p-3 bg-blue-50 text-blue-600 rounded-lg">
                              <Building2 size={24} />
                           </div>
                           <div className="flex space-x-1 opacity-0 group-hover:opacity-100 transition-opacity">
                              <button onClick={() => openEditDeptModal(dept)} className="p-1.5 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded"><Edit size={16}/></button>
                              <button onClick={() => handleDeleteDept(dept.id)} className="p-1.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded"><Trash2 size={16}/></button>
                           </div>
                        </div>
                        <h4 className="text-lg font-bold text-slate-900 mb-1">{dept.name}</h4>
                        <p className="text-sm text-slate-500 mb-4 h-10 overflow-hidden">{dept.description}</p>
                        <div className="flex items-center justify-between text-sm pt-4 border-t border-slate-100">
                           <div className="flex items-center text-slate-600">
                              <User size={14} className="mr-1.5 text-slate-400" />
                              负责人: <span className="font-medium ml-1">{dept.manager}</span>
                           </div>
                           <div className="flex items-center text-slate-600">
                              <Users size={14} className="mr-1.5 text-slate-400" />
                              <span className="font-medium mr-1">{dept.memberCount}</span> 人
                           </div>
                        </div>
                     </div>
                   ))}
                </div>
             </div>
          </div>
        )}

        {/* === Employee Management Tab === */}
        {activeTab === 'employees' && (
          <div className="flex flex-col h-full">
             <div className="p-4 border-b border-slate-200 bg-slate-50 flex flex-col sm:flex-row justify-between items-center space-y-3 sm:space-y-0">
                <div className="relative w-full sm:w-72">
                   <Search size={16} className="absolute left-3 top-2.5 text-slate-400" />
                   <input 
                     type="text" 
                     placeholder="搜索姓名、职位或部门..." 
                     value={empSearchTerm}
                     onChange={(e) => setEmpSearchTerm(e.target.value)}
                     className="pl-9 pr-3 py-2 border border-slate-300 rounded-lg text-sm focus:ring-1 focus:ring-blue-500 focus:outline-none w-full" 
                   />
                </div>
                <button onClick={openCreateEmpModal} className="w-full sm:w-auto px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium flex items-center justify-center hover:bg-blue-700 shadow-sm">
                   <Plus size={16} className="mr-2" /> 新增员工
                </button>
             </div>
             <div className="flex-1 overflow-auto">
                <table className="w-full text-left border-collapse">
                   <thead className="bg-white sticky top-0 shadow-sm z-10">
                      <tr>
                         <th className="px-6 py-3 text-xs font-semibold text-slate-500 uppercase border-b border-slate-200">员工姓名</th>
                         <th className="px-6 py-3 text-xs font-semibold text-slate-500 uppercase border-b border-slate-200">所属部门 / 职位</th>
                         <th className="px-6 py-3 text-xs font-semibold text-slate-500 uppercase border-b border-slate-200">联系方式</th>
                         <th className="px-6 py-3 text-xs font-semibold text-slate-500 uppercase border-b border-slate-200">入职日期</th>
                         <th className="px-6 py-3 text-xs font-semibold text-slate-500 uppercase border-b border-slate-200">状态</th>
                         <th className="px-6 py-3 text-xs font-semibold text-slate-500 uppercase border-b border-slate-200 text-right">操作</th>
                      </tr>
                   </thead>
                   <tbody className="divide-y divide-slate-100">
                      {filteredEmployees.map(emp => (
                         <tr key={emp.id} className="hover:bg-slate-50 transition-colors">
                            <td className="px-6 py-4">
                               <div className="flex items-center">
                                  <div className="h-9 w-9 rounded-full bg-slate-200 flex items-center justify-center text-slate-600 font-bold text-sm mr-3">
                                     {emp.name.charAt(0)}
                                  </div>
                                  <div className="text-sm font-medium text-slate-900">{emp.name}</div>
                               </div>
                            </td>
                            <td className="px-6 py-4">
                               <div className="text-sm text-slate-900 font-medium">{emp.department}</div>
                               <div className="text-xs text-slate-500">{emp.position}</div>
                            </td>
                            <td className="px-6 py-4 text-sm text-slate-600 space-y-1">
                               <div className="flex items-center"><Phone size={12} className="mr-1.5 text-slate-400"/> {emp.phone}</div>
                               <div className="flex items-center"><Mail size={12} className="mr-1.5 text-slate-400"/> {emp.email}</div>
                            </td>
                            <td className="px-6 py-4 text-sm text-slate-500 font-mono">
                               {emp.joinDate}
                            </td>
                            <td className="px-6 py-4">
                               <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium 
                                  ${emp.status === 'Active' ? 'bg-emerald-100 text-emerald-800' : emp.status === 'Leave' ? 'bg-amber-100 text-amber-800' : 'bg-slate-100 text-slate-600'}`}>
                                  {emp.status === 'Active' ? '在职' : emp.status === 'Leave' ? '休假' : '离职'}
                               </span>
                            </td>
                            <td className="px-6 py-4 text-right space-x-2">
                               <button onClick={() => openEditEmpModal(emp)} className="text-slate-400 hover:text-blue-600 transition-colors p-1"><Edit size={16}/></button>
                               <button onClick={() => handleDeleteEmp(emp.id)} className="text-slate-400 hover:text-rose-600 transition-colors p-1"><Trash2 size={16}/></button>
                            </td>
                         </tr>
                      ))}
                   </tbody>
                </table>
             </div>
          </div>
        )}

        {/* === User Management Tab === */}
        {activeTab === 'users' && (
          <div className="flex flex-col h-full">
            <div className="p-4 border-b border-slate-200 bg-slate-50 flex flex-col sm:flex-row justify-between items-center space-y-3 sm:space-y-0">
               <div className="flex space-x-3 w-full sm:w-auto">
                 <div className="relative w-full sm:w-64">
                    <Search size={16} className="absolute left-3 top-2.5 text-slate-400" />
                    <input 
                      type="text" 
                      placeholder="搜索姓名、账号或部门..." 
                      value={userSearchTerm}
                      onChange={(e) => setUserSearchTerm(e.target.value)}
                      className="pl-9 pr-3 py-2 border border-slate-300 rounded-lg text-sm focus:ring-1 focus:ring-blue-500 focus:outline-none w-64" 
                    />
                 </div>
               </div>
               <button onClick={openCreateUserModal} className="w-full sm:w-auto px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium flex items-center justify-center hover:bg-blue-700 shadow-sm">
                 <UserPlus size={16} className="mr-2" /> 新建账号
               </button>
            </div>
            <div className="flex-1 overflow-auto">
               <table className="w-full text-left border-collapse">
                 <thead className="bg-white sticky top-0 shadow-sm z-10">
                   <tr>
                     <th className="px-6 py-3 text-xs font-semibold text-slate-500 uppercase border-b border-slate-200">用户信息</th>
                     <th className="px-6 py-3 text-xs font-semibold text-slate-500 uppercase border-b border-slate-200">角色 / 部门</th>
                     <th className="px-6 py-3 text-xs font-semibold text-slate-500 uppercase border-b border-slate-200">联系方式</th>
                     <th className="px-6 py-3 text-xs font-semibold text-slate-500 uppercase border-b border-slate-200">状态</th>
                     <th className="px-6 py-3 text-xs font-semibold text-slate-500 uppercase border-b border-slate-200">最后登录</th>
                     <th className="px-6 py-3 text-xs font-semibold text-slate-500 uppercase border-b border-slate-200 text-right">操作</th>
                   </tr>
                 </thead>
                 <tbody className="divide-y divide-slate-100">
                   {filteredUsers.map(user => (
                     <tr key={user.id} className="hover:bg-slate-50 transition-colors">
                       <td className="px-6 py-4">
                         <div className="flex items-center">
                           <div className="h-10 w-10 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600 font-bold text-lg mr-3">
                             {user.name.charAt(0)}
                           </div>
                           <div>
                             <div className="text-sm font-medium text-slate-900">{user.name}</div>
                             <div className="text-xs text-slate-500">@{user.username}</div>
                           </div>
                         </div>
                       </td>
                       <td className="px-6 py-4">
                         <div className="text-sm text-slate-900">{user.role}</div>
                         <div className="text-xs text-slate-500">{user.department}</div>
                       </td>
                       <td className="px-6 py-4 text-sm text-slate-600">
                         <div>{user.phone}</div>
                         <div className="text-xs text-slate-400">{user.email}</div>
                       </td>
                       <td className="px-6 py-4">
                         {user.status === 'Active' ? (
                           <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-emerald-100 text-emerald-800">
                             <CheckCircle2 size={12} className="mr-1" /> 正常
                           </span>
                         ) : (
                           <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-slate-100 text-slate-600">
                             <Ban size={12} className="mr-1" /> 已冻结
                           </span>
                         )}
                       </td>
                       <td className="px-6 py-4 text-sm text-slate-500 font-mono">{user.lastLogin}</td>
                       <td className="px-6 py-4 text-right space-x-2">
                         <button onClick={() => openEditUserModal(user)} className="text-slate-400 hover:text-blue-600 transition-colors p-1"><Edit size={16} /></button>
                         <button onClick={() => handleToggleUserStatus(user.id)} className={`text-slate-400 transition-colors p-1 ${user.status === 'Active' ? 'hover:text-amber-600' : 'hover:text-emerald-600'}`}>
                           {user.status === 'Active' ? <Lock size={16} /> : <Unlock size={16} />}
                         </button>
                         <button onClick={() => handleDeleteUser(user.id)} className="text-slate-400 hover:text-rose-600 transition-colors p-1"><Trash2 size={16} /></button>
                       </td>
                     </tr>
                   ))}
                 </tbody>
               </table>
            </div>
            <div className="p-4 border-t border-slate-200 bg-slate-50 text-xs text-slate-500 flex justify-between">
               <span>显示 {filteredUsers.length} 个账号</span>
            </div>
          </div>
        )}

        {/* === Roles & Permissions Tab === */}
        {activeTab === 'roles' && (
          <div className="flex h-full flex-col md:flex-row">
            <div className="w-full md:w-64 border-r border-slate-200 bg-slate-50 p-4 overflow-y-auto">
               <div className="flex justify-between items-center mb-4">
                 <h3 className="font-bold text-slate-700">角色列表</h3>
                 <button className="text-blue-600 hover:bg-blue-50 p-1 rounded"><User size={16} className="inline mr-1"/>新增</button>
               </div>
               <ul className="space-y-2">
                 {MOCK_ROLES.map(role => (
                   <li key={role.id} onClick={() => setSelectedRole(role.id)} className={`p-3 rounded-lg cursor-pointer transition-colors ${selectedRole === role.id ? 'bg-white shadow-sm border border-blue-200 text-blue-700' : 'hover:bg-slate-100 text-slate-600'}`}>
                     <div className="font-medium">{role.name}</div>
                     <div className="text-xs text-slate-400 mt-1">{role.users} 位用户</div>
                   </li>
                 ))}
               </ul>
            </div>
            <div className="flex-1 p-6 overflow-y-auto">
               <div className="mb-6 pb-6 border-b border-slate-100">
                 <h3 className="text-xl font-bold text-slate-900 mb-2">{MOCK_ROLES.find(r => r.id === selectedRole)?.name} 权限配置</h3>
                 <p className="text-slate-500 text-sm">{MOCK_ROLES.find(r => r.id === selectedRole)?.description}</p>
               </div>
               <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div>
                    <h4 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-3 flex items-center"><ShieldAlert size={16} className="mr-2 text-slate-400" /> 安全管控模块</h4>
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
                    <h4 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-3 flex items-center"><Car size={16} className="mr-2 text-slate-400" /> 人员车辆通行</h4>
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
                    <h4 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-3 flex items-center"><Building2 size={16} className="mr-2 text-slate-400" /> 企业全周期管理</h4>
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
                     <h4 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-3 flex items-center"><Lock size={16} className="mr-2 text-slate-400" /> 系统管理</h4>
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
                       <td className="px-6 py-3 text-sm text-slate-600"><span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-slate-100 text-slate-800">{log.module}</span></td>
                       <td className="px-6 py-3 text-sm text-slate-800">{log.action}</td>
                       <td className="px-6 py-3 text-sm text-slate-500 font-mono">{log.ip}</td>
                       <td className="px-6 py-3">
                         {log.status === 'Success' ? (
                           <span className="inline-flex items-center text-xs font-medium text-emerald-600"><span className="w-1.5 h-1.5 bg-emerald-600 rounded-full mr-1.5"></span> 成功</span>
                         ) : (
                           <span className="inline-flex items-center text-xs font-medium text-rose-600"><span className="w-1.5 h-1.5 bg-rose-600 rounded-full mr-1.5"></span> 失败</span>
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

      {/* === Modals === */}
      
      {/* Department Modal */}
      {isDeptModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4 animate-fade-in">
           <div className="bg-white rounded-xl shadow-2xl w-full max-w-md overflow-hidden">
              <div className="flex justify-between items-center p-6 border-b border-slate-100">
                 <h3 className="text-xl font-bold text-slate-900">{currentDept ? '编辑部门' : '新建部门'}</h3>
                 <button onClick={() => setIsDeptModalOpen(false)} className="text-slate-400 hover:text-slate-600"><X size={24} /></button>
              </div>
              <form onSubmit={handleSaveDept} className="p-6 space-y-4">
                 <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">部门名称</label>
                    <input type="text" required className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" 
                       value={deptFormData.name} onChange={e => setDeptFormData({...deptFormData, name: e.target.value})} placeholder="如: 运营中心" />
                 </div>
                 <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">部门负责人</label>
                    <input type="text" className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" 
                       value={deptFormData.manager} onChange={e => setDeptFormData({...deptFormData, manager: e.target.value})} placeholder="姓名" />
                 </div>
                 <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">职能描述</label>
                    <textarea rows={3} className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none resize-none" 
                       value={deptFormData.description} onChange={e => setDeptFormData({...deptFormData, description: e.target.value})} placeholder="简述部门职责..."></textarea>
                 </div>
                 <div className="pt-4 flex justify-end space-x-3">
                    <button type="button" onClick={() => setIsDeptModalOpen(false)} className="px-4 py-2 border border-slate-300 rounded-lg text-slate-700 hover:bg-slate-50 font-medium">取消</button>
                    <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium shadow-sm">保存</button>
                 </div>
              </form>
           </div>
        </div>
      )}

      {/* Employee Modal */}
      {isEmpModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4 animate-fade-in">
           <div className="bg-white rounded-xl shadow-2xl w-full max-w-lg overflow-hidden">
              <div className="flex justify-between items-center p-6 border-b border-slate-100">
                 <h3 className="text-xl font-bold text-slate-900">{currentEmp ? '编辑员工档案' : '新增员工档案'}</h3>
                 <button onClick={() => setIsEmpModalOpen(false)} className="text-slate-400 hover:text-slate-600"><X size={24} /></button>
              </div>
              <form onSubmit={handleSaveEmp} className="p-6 space-y-4">
                 <div className="grid grid-cols-2 gap-4">
                    <div>
                       <label className="block text-sm font-medium text-slate-700 mb-1">姓名</label>
                       <input type="text" required className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" 
                          value={empFormData.name} onChange={e => setEmpFormData({...empFormData, name: e.target.value})} />
                    </div>
                    <div>
                       <label className="block text-sm font-medium text-slate-700 mb-1">入职日期</label>
                       <input type="date" required className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" 
                          value={empFormData.joinDate} onChange={e => setEmpFormData({...empFormData, joinDate: e.target.value})} />
                    </div>
                 </div>
                 <div className="grid grid-cols-2 gap-4">
                    <div>
                       <label className="block text-sm font-medium text-slate-700 mb-1">所属部门</label>
                       <select className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none bg-white"
                          value={empFormData.department} onChange={e => setEmpFormData({...empFormData, department: e.target.value})}>
                          <option value="">请选择部门</option>
                          {departments.map(d => <option key={d.id} value={d.name}>{d.name}</option>)}
                       </select>
                    </div>
                    <div>
                       <label className="block text-sm font-medium text-slate-700 mb-1">职位</label>
                       <input type="text" className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" 
                          value={empFormData.position} onChange={e => setEmpFormData({...empFormData, position: e.target.value})} />
                    </div>
                 </div>
                 <div className="grid grid-cols-2 gap-4">
                    <div>
                       <label className="block text-sm font-medium text-slate-700 mb-1">联系电话</label>
                       <input type="tel" className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" 
                          value={empFormData.phone} onChange={e => setEmpFormData({...empFormData, phone: e.target.value})} />
                    </div>
                    <div>
                       <label className="block text-sm font-medium text-slate-700 mb-1">电子邮箱</label>
                       <input type="email" className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" 
                          value={empFormData.email} onChange={e => setEmpFormData({...empFormData, email: e.target.value})} />
                    </div>
                 </div>
                 <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">员工状态</label>
                    <div className="flex space-x-4 mt-2">
                       {['Active', 'Leave', 'Resigned'].map(status => (
                          <label key={status} className="flex items-center cursor-pointer">
                             <input type="radio" name="status" value={status} checked={empFormData.status === status} onChange={() => setEmpFormData({...empFormData, status: status as any})} className="w-4 h-4 text-blue-600 focus:ring-blue-500 border-gray-300" />
                             <span className="ml-2 text-sm text-slate-700">{status === 'Active' ? '在职' : status === 'Leave' ? '休假' : '离职'}</span>
                          </label>
                       ))}
                    </div>
                 </div>
                 <div className="pt-4 flex justify-end space-x-3">
                    <button type="button" onClick={() => setIsEmpModalOpen(false)} className="px-4 py-2 border border-slate-300 rounded-lg text-slate-700 hover:bg-slate-50 font-medium">取消</button>
                    <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium shadow-sm">保存</button>
                 </div>
              </form>
           </div>
        </div>
      )}

      {/* User Modal */}
      {isUserModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4 animate-fade-in">
          <div className="bg-white rounded-xl shadow-2xl w-full max-w-lg overflow-hidden">
            <div className="flex justify-between items-center p-6 border-b border-slate-100">
              <h3 className="text-xl font-bold text-slate-900">{currentUser ? '编辑账号' : '新建账号'}</h3>
              <button onClick={() => setIsUserModalOpen(false)} className="text-slate-400 hover:text-slate-600">
                <X size={24} />
              </button>
            </div>
            <form onSubmit={handleSaveUser} className="p-6 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">账号 (Username)</label>
                  <input 
                    type="text" 
                    required 
                    disabled={!!currentUser}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none disabled:bg-slate-100 disabled:text-slate-500" 
                    placeholder="登录用户名" 
                    value={userFormData.username}
                    onChange={(e) => setUserFormData({...userFormData, username: e.target.value})}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">姓名</label>
                  <input 
                    type="text" 
                    required 
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" 
                    placeholder="真实姓名" 
                    value={userFormData.name}
                    onChange={(e) => setUserFormData({...userFormData, name: e.target.value})}
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">所属角色</label>
                  <select 
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none bg-white"
                    value={userFormData.role}
                    onChange={(e) => setUserFormData({...userFormData, role: e.target.value})}
                  >
                    {MOCK_ROLES.map(role => (
                      <option key={role.id} value={role.name}>{role.name}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">部门</label>
                   <select className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none bg-white"
                          value={userFormData.department} onChange={e => setUserFormData({...userFormData, department: e.target.value})}>
                          <option value="">请选择部门</option>
                          {departments.map(d => <option key={d.id} value={d.name}>{d.name}</option>)}
                   </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">联系电话</label>
                <input 
                  type="tel" 
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" 
                  placeholder="手机号码" 
                  value={userFormData.phone}
                  onChange={(e) => setUserFormData({...userFormData, phone: e.target.value})}
                />
              </div>
               <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">电子邮箱</label>
                <input 
                  type="email" 
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" 
                  placeholder="example@ecopark.com" 
                  value={userFormData.email}
                  onChange={(e) => setUserFormData({...userFormData, email: e.target.value})}
                />
              </div>

              {!currentUser && (
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">初始密码</label>
                  <input 
                    type="text" 
                    disabled
                    className="w-full px-3 py-2 border border-slate-200 bg-slate-50 text-slate-500 rounded-lg outline-none" 
                    value="EcoPark@2023 (默认)"
                  />
                </div>
              )}
              
              <div className="pt-4 flex justify-end space-x-3">
                <button 
                  type="button" 
                  onClick={() => setIsUserModalOpen(false)}
                  className="px-4 py-2 border border-slate-300 rounded-lg text-slate-700 hover:bg-slate-50 font-medium"
                >
                  取消
                </button>
                <button 
                  type="submit" 
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium shadow-sm"
                >
                  {currentUser ? '保存更改' : '创建账号'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Settings;
