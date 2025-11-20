import React, { useState } from 'react';
import { MOCK_ENTERPRISES, CHART_COLORS } from '../constants';
import { Enterprise, EnterpriseStatus, RiskLevel } from '../types';
import { Search, Plus, Filter, FileText, MoreHorizontal, AlertCircle, CheckCircle2 } from 'lucide-react';

const EnterpriseManager: React.FC = () => {
  const [filterStatus, setFilterStatus] = useState<string>('All');
  const [searchTerm, setSearchTerm] = useState('');

  const filteredEnterprises = MOCK_ENTERPRISES.filter(ent => {
    const matchesSearch = ent.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterStatus === 'All' || ent.status === filterStatus;
    return matchesSearch && matchesFilter;
  });

  const getStatusBadge = (status: EnterpriseStatus) => {
    switch (status) {
      case EnterpriseStatus.ACTIVE:
        return <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-emerald-100 text-emerald-800"><CheckCircle2 size={12} className="mr-1"/> 正常运营</span>;
      case EnterpriseStatus.SUSPENDED:
        return <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-rose-100 text-rose-800"><AlertCircle size={12} className="mr-1"/> 停业整顿</span>;
      case EnterpriseStatus.PENDING_REVIEW:
        return <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-amber-100 text-amber-800">待审核</span>;
      default:
        return <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-slate-100 text-slate-800">已退出</span>;
    }
  };

  const getRiskBadge = (level: RiskLevel) => {
    const colorClass = level === RiskLevel.HIGH ? 'text-rose-600 bg-rose-50' : level === RiskLevel.MEDIUM ? 'text-amber-600 bg-amber-50' : 'text-blue-600 bg-blue-50';
    return <span className={`px-2 py-1 rounded text-xs font-bold ${colorClass}`}>{level}</span>;
  };

  return (
    <div className="p-6 animate-fade-in">
      <div className="flex flex-col md:flex-row justify-between items-center mb-8">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">入驻企业全周期管理</h1>
          <p className="text-slate-500 text-sm mt-1">资质审核 • 信息建档 • 日常监管 • 退出清算</p>
        </div>
        <button className="mt-4 md:mt-0 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center shadow-sm transition-colors">
          <Plus size={18} className="mr-2" />
          企业入驻登记
        </button>
      </div>

      {/* Controls */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-4 mb-6 flex flex-col md:flex-row md:items-center justify-between space-y-4 md:space-y-0">
        <div className="flex items-center space-x-4 overflow-x-auto">
          {['All', 'Active', 'Suspended', 'Pending Review'].map((status) => (
            <button
              key={status}
              onClick={() => setFilterStatus(status)}
              className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-colors ${
                filterStatus === status 
                  ? 'bg-slate-900 text-white' 
                  : 'bg-slate-50 text-slate-600 hover:bg-slate-100'
              }`}
            >
              {status === 'All' ? '全部企业' : status}
            </button>
          ))}
        </div>
        
        <div className="relative w-full md:w-72">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Search size={18} className="text-slate-400" />
          </div>
          <input
            type="text"
            placeholder="搜索企业名称或编号..."
            className="block w-full pl-10 pr-3 py-2 border border-slate-200 rounded-lg leading-5 bg-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-slate-200">
            <thead className="bg-slate-50">
              <tr>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">企业名称 / 编号</th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">状态</th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">安全等级</th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">行业类别</th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">危化品存量</th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">联系人</th>
                <th scope="col" className="px-6 py-3 text-right text-xs font-medium text-slate-500 uppercase tracking-wider">操作</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-slate-200">
              {filteredEnterprises.map((ent) => (
                <tr key={ent.id} className="hover:bg-slate-50 transition-colors">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="flex-shrink-0 h-10 w-10 bg-indigo-100 rounded-lg flex items-center justify-center text-indigo-600 font-bold">
                        {ent.name.charAt(0)}
                      </div>
                      <div className="ml-4">
                        <div className="text-sm font-medium text-slate-900">{ent.name}</div>
                        <div className="text-xs text-slate-500">ID: {ent.id}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    {getStatusBadge(ent.status)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    {getRiskBadge(ent.riskLevel)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500">
                    {ent.industry}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-900 font-mono">
                    {ent.hazmatStorage}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500">
                    {ent.contact}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                    <button className="text-slate-400 hover:text-blue-600 mx-1">
                       <FileText size={18} />
                    </button>
                    <button className="text-slate-400 hover:text-slate-600 mx-1">
                       <MoreHorizontal size={18} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="px-6 py-4 border-t border-slate-200 bg-slate-50 flex items-center justify-between">
          <span className="text-sm text-slate-500">显示 {filteredEnterprises.length} 家企业</span>
          <div className="flex space-x-2">
             <button className="px-3 py-1 border border-slate-300 rounded bg-white text-sm text-slate-600 disabled:opacity-50" disabled>上一页</button>
             <button className="px-3 py-1 border border-slate-300 rounded bg-white text-sm text-slate-600">下一页</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EnterpriseManager;
