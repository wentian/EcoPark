
import React from 'react';
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  PieChart, Pie, Cell, Legend, BarChart, Bar 
} from 'recharts';
import { MOCK_ENTERPRISES, MOCK_ACCESS_LOGS, CHART_COLORS, MOCK_SENSORS, MOCK_WORK_ORDERS, MOCK_INSPECTIONS } from '../constants';
import { Users, Truck, AlertTriangle, Activity, MapPin, ShieldAlert, Building2, ClipboardList, ClipboardCheck } from 'lucide-react';

const dataTrend = [
  { name: '06:00', people: 40, vehicles: 24 },
  { name: '08:00', people: 300, vehicles: 139 },
  { name: '10:00', people: 520, vehicles: 280 },
  { name: '12:00', people: 450, vehicles: 200 },
  { name: '14:00', people: 480, vehicles: 250 },
  { name: '16:00', people: 390, vehicles: 180 },
  { name: '18:00', people: 150, vehicles: 90 },
];

const riskData = [
  { name: '低风险', value: 12 },
  { name: '中风险', value: 5 },
  { name: '高风险', value: 2 },
];

const StatCard: React.FC<{ title: string; value: string | number; subValue?: string; icon: React.ReactNode; color: string }> = ({ title, value, subValue, icon, color }) => (
  <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-100 flex items-center justify-between">
    <div>
      <p className="text-slate-500 text-sm font-medium mb-1">{title}</p>
      <h3 className="text-2xl font-bold text-slate-900">{value}</h3>
      {subValue && <p className={`text-xs font-medium mt-1 ${color === 'rose' ? 'text-rose-600' : 'text-emerald-600'}`}>{subValue}</p>}
    </div>
    <div className={`p-3 rounded-lg bg-opacity-10 ${color === 'blue' ? 'bg-blue-500 text-blue-600' : color === 'rose' ? 'bg-rose-500 text-rose-600' : color === 'amber' ? 'bg-amber-500 text-amber-600' : 'bg-emerald-500 text-emerald-600'}`}>
      {icon}
    </div>
  </div>
);

const Dashboard: React.FC = () => {
  const activeEnterprises = MOCK_ENTERPRISES.filter(e => e.status === 'Active').length;
  const criticalSensors = MOCK_SENSORS.filter(s => s.status === 'Critical').length;

  // Work Order Stats Calculation
  const woStats = [
    { name: '待处理', value: MOCK_WORK_ORDERS.filter(w => w.status === 'Open').length, fill: CHART_COLORS.rose },
    { name: '进行中', value: MOCK_WORK_ORDERS.filter(w => w.status === 'In Progress').length, fill: CHART_COLORS.amber },
    { name: '已解决', value: MOCK_WORK_ORDERS.filter(w => w.status === 'Resolved').length, fill: CHART_COLORS.emerald },
  ];

  // Inspection Stats Calculation
  const inspStats = [
    { name: '正常', value: MOCK_INSPECTIONS.filter(i => i.result === 'Normal').length },
    { name: '隐患', value: MOCK_INSPECTIONS.filter(i => i.result === 'Issues Found').length },
    { name: '待定', value: MOCK_INSPECTIONS.filter(i => i.result === 'Pending').length },
  ];

  return (
    <div className="space-y-6 p-6 animate-fade-in">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-2">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">园区综合驾驶舱</h1>
          <p className="text-slate-500 text-sm">实时监控园区运营、安全及通行状态</p>
        </div>
        <div className="flex space-x-2 mt-4 md:mt-0">
          <span className="bg-emerald-100 text-emerald-700 px-3 py-1 rounded-full text-xs font-medium flex items-center">
            <span className="w-2 h-2 bg-emerald-500 rounded-full mr-2 animate-pulse"></span>
            系统运行正常
          </span>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard 
          title="入驻企业" 
          value={MOCK_ENTERPRISES.length} 
          subValue={`${activeEnterprises} 在营`}
          icon={<Building2 size={24} />}
          color="blue" 
        />
        <StatCard 
          title="今日车辆通行" 
          value="1,284" 
          subValue="+12% 较昨日"
          icon={<Truck size={24} />}
          color="emerald" 
        />
        <StatCard 
          title="今日人员通行" 
          value="4,532" 
          subValue="+5% 较昨日"
          icon={<Users size={24} />}
          color="indigo" 
        />
        <StatCard 
          title="当前安全隐患" 
          value={criticalSensors + 2} 
          subValue="2 处严重待处理"
          icon={<ShieldAlert size={24} />}
          color="rose" 
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Trend Chart */}
        <div className="lg:col-span-2 bg-white rounded-xl shadow-sm border border-slate-100 p-6">
          <h3 className="text-lg font-bold text-slate-800 mb-4">通行流量实时趋势</h3>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={dataTrend} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorPeople" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor={CHART_COLORS.indigo} stopOpacity={0.3}/>
                    <stop offset="95%" stopColor={CHART_COLORS.indigo} stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorVehicles" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor={CHART_COLORS.blue} stopOpacity={0.3}/>
                    <stop offset="95%" stopColor={CHART_COLORS.blue} stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fontSize: 12}} />
                <YAxis axisLine={false} tickLine={false} tick={{fontSize: 12}} />
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <Tooltip contentStyle={{borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'}} />
                <Area type="monotone" dataKey="people" stroke={CHART_COLORS.indigo} fillOpacity={1} fill="url(#colorPeople)" name="人员" />
                <Area type="monotone" dataKey="vehicles" stroke={CHART_COLORS.blue} fillOpacity={1} fill="url(#colorVehicles)" name="车辆" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Risk Distribution */}
        <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-6">
          <h3 className="text-lg font-bold text-slate-800 mb-4">企业安全等级分布</h3>
          <div className="h-72 relative">
             <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={riskData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {riskData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={[CHART_COLORS.emerald, CHART_COLORS.amber, CHART_COLORS.rose][index % 3]} />
                  ))}
                </Pie>
                <Legend verticalAlign="bottom" height={36}/>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-center pointer-events-none mb-8">
              <span className="text-3xl font-bold text-slate-800">{MOCK_ENTERPRISES.length}</span>
              <p className="text-xs text-slate-500">总企业数</p>
            </div>
          </div>
        </div>
      </div>

      {/* Operational Stats Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Work Order Statistics */}
        <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-6">
           <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold text-slate-800 flex items-center">
                 <ClipboardList className="mr-2 text-slate-500" size={20} /> 工单状态统计
              </h3>
              <span className="text-xs font-medium bg-slate-100 text-slate-600 px-2 py-1 rounded-full">总计: {MOCK_WORK_ORDERS.length}</span>
           </div>
           <div className="h-56">
              <ResponsiveContainer width="100%" height="100%">
                 <BarChart data={woStats} layout="vertical" margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#f1f5f9" />
                    <XAxis type="number" hide />
                    <YAxis dataKey="name" type="category" width={60} tick={{fontSize: 12}} axisLine={false} tickLine={false} />
                    <Tooltip cursor={{fill: 'transparent'}} contentStyle={{borderRadius: '8px'}} />
                    <Bar dataKey="value" radius={[0, 4, 4, 0]} barSize={24}>
                      {woStats.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.fill} />
                      ))}
                    </Bar>
                 </BarChart>
              </ResponsiveContainer>
           </div>
        </div>

        {/* Inspection Statistics */}
        <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-6">
           <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold text-slate-800 flex items-center">
                 <ClipboardCheck className="mr-2 text-slate-500" size={20} /> 巡检结果分布
              </h3>
              <span className="text-xs font-medium bg-slate-100 text-slate-600 px-2 py-1 rounded-full">总任务: {MOCK_INSPECTIONS.length}</span>
           </div>
           <div className="h-56 flex items-center justify-center">
              <ResponsiveContainer width="100%" height="100%">
                 <PieChart>
                    <Pie
                       data={inspStats}
                       cx="50%"
                       cy="50%"
                       innerRadius={50}
                       outerRadius={70}
                       paddingAngle={5}
                       dataKey="value"
                       label={({name, percent}) => `${name} ${(percent * 100).toFixed(0)}%`}
                    >
                       {inspStats.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={[CHART_COLORS.emerald, CHART_COLORS.rose, CHART_COLORS.slate][index % 3]} />
                       ))}
                    </Pie>
                    <Tooltip />
                 </PieChart>
              </ResponsiveContainer>
           </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
         {/* Map Placeholder */}
        <div className="lg:col-span-2 bg-white rounded-xl shadow-sm border border-slate-100 p-6 overflow-hidden relative">
           <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-bold text-slate-800">园区实时地图</h3>
              <div className="flex space-x-2 text-xs">
                <span className="flex items-center"><span className="w-2 h-2 bg-rose-500 rounded-full mr-1"></span> 告警</span>
                <span className="flex items-center"><span className="w-2 h-2 bg-blue-500 rounded-full mr-1"></span> 正常</span>
              </div>
           </div>
           <div className="bg-slate-100 rounded-lg w-full h-64 flex items-center justify-center relative group cursor-pointer border border-dashed border-slate-300">
              <div 
                className="absolute inset-0 opacity-20 bg-cover bg-center" 
                style={{ backgroundImage: "url('https://img.freepik.com/free-vector/city-map-background-concept_23-2148599338.jpg?w=1380&t=st=1709123456~exp=1709124056~hmac=mock')" }}
              ></div>
              <div className="absolute top-10 left-20 group hover:scale-110 transition-transform">
                 <MapPin className="text-blue-600 drop-shadow-md" size={32} />
                 <div className="bg-white text-xs p-1 rounded shadow -mt-1 text-center font-bold">A区</div>
              </div>
              <div className="absolute bottom-16 right-32 group hover:scale-110 transition-transform">
                 <MapPin className="text-rose-600 drop-shadow-md animate-bounce" size={32} />
                 <div className="bg-white text-xs p-1 rounded shadow -mt-1 text-center font-bold text-rose-600">危化品异常</div>
              </div>
              <span className="text-slate-400 z-10 font-medium">GIS 地图交互区域 (Simulated)</span>
           </div>
        </div>

        {/* Live Access Feed */}
        <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-6">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-bold text-slate-800">实时通行记录</h3>
            <button className="text-blue-600 text-xs hover:underline">查看全部</button>
          </div>
          <div className="space-y-4">
            {MOCK_ACCESS_LOGS.slice(0, 5).map((log) => (
              <div key={log.id} className="flex items-center justify-between text-sm border-b border-slate-50 pb-2 last:border-0">
                <div className="flex items-center space-x-3">
                  <div className={`p-2 rounded-full ${log.type === 'Vehicle' ? 'bg-blue-50 text-blue-600' : 'bg-indigo-50 text-indigo-600'}`}>
                    {log.type === 'Vehicle' ? <Truck size={14} /> : <Users size={14} />}
                  </div>
                  <div>
                    <p className="font-medium text-slate-900">{log.nameOrPlate}</p>
                    <p className="text-xs text-slate-500">{log.category} • {log.gate}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-slate-900 font-mono">{log.timestamp}</p>
                  <span className={`text-xs px-2 py-0.5 rounded-full ${log.status === 'Allowed' ? 'bg-emerald-100 text-emerald-700' : 'bg-rose-100 text-rose-700'}`}>
                    {log.status === 'Allowed' ? '通行' : '拒绝'}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
