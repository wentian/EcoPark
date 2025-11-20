import React from 'react';
import { MOCK_SENSORS } from '../constants';
import { HazmatSensor } from '../types';
import { AlertTriangle, Thermometer, Gauge, Droplets, Wind, Siren, Video } from 'lucide-react';

const SensorCard: React.FC<{ sensor: HazmatSensor }> = ({ sensor }) => {
  const isCritical = sensor.status === 'Critical';
  const isWarning = sensor.status === 'Warning';
  
  let Icon = Thermometer;
  if (sensor.type === 'Pressure') Icon = Gauge;
  if (sensor.type === 'Humidity') Icon = Droplets;
  if (sensor.type === 'Gas') Icon = Wind;

  return (
    <div className={`relative p-4 rounded-xl border ${isCritical ? 'bg-rose-50 border-rose-200' : isWarning ? 'bg-amber-50 border-amber-200' : 'bg-white border-slate-200'} transition-all hover:shadow-md`}>
      <div className="flex justify-between items-start mb-2">
        <div className="flex items-center space-x-2">
          <Icon size={18} className={isCritical ? 'text-rose-600' : isWarning ? 'text-amber-600' : 'text-slate-400'} />
          <span className={`text-xs font-bold uppercase tracking-wider ${isCritical ? 'text-rose-700' : 'text-slate-500'}`}>{sensor.type}</span>
        </div>
        {isCritical && <AlertTriangle size={16} className="text-rose-600 animate-pulse" />}
      </div>
      <div className="mt-2">
        <span className={`text-3xl font-bold ${isCritical ? 'text-rose-900' : 'text-slate-800'}`}>{sensor.value}</span>
        <span className="text-sm text-slate-500 ml-1">{sensor.unit}</span>
      </div>
      <div className="mt-3 flex justify-between items-center border-t border-dashed border-slate-300 pt-2">
        <span className="text-xs text-slate-500 truncate max-w-[100px]">{sensor.location}</span>
        <span className="text-xs text-slate-400 font-mono">{sensor.lastUpdated}</span>
      </div>
    </div>
  );
};

const SafetyControl: React.FC = () => {
  return (
    <div className="p-6 animate-fade-in space-y-6">
      <div className="flex justify-between items-center">
        <div>
           <h1 className="text-2xl font-bold text-slate-900">安全管控中心</h1>
           <p className="text-slate-500 text-sm">危化品全流程 • 隐患排查 • 应急响应</p>
        </div>
        <button className="bg-rose-600 hover:bg-rose-700 text-white px-6 py-2 rounded-lg shadow-lg shadow-rose-200 flex items-center font-bold animate-pulse">
           <Siren className="mr-2" />
           启动应急预案
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left: Sensor Grid */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-slate-900 rounded-xl p-6 text-white shadow-lg">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-lg font-bold flex items-center"><ActivityIcon className="mr-2 text-emerald-400" /> 实时监测物联网 (IoT)</h3>
              <div className="flex space-x-4 text-sm">
                 <span className="flex items-center"><span className="w-2 h-2 bg-emerald-500 rounded-full mr-2"></span> 在线: 128</span>
                 <span className="flex items-center"><span className="w-2 h-2 bg-rose-500 rounded-full mr-2"></span> 告警: 1</span>
              </div>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {MOCK_SENSORS.map(sensor => (
                <SensorCard key={sensor.id} sensor={sensor} />
              ))}
              {/* Fillers for layout */}
              <div className="bg-slate-800 rounded-xl p-4 border border-slate-700 flex flex-col items-center justify-center text-slate-500">
                <span className="text-xs">B区-2号仓</span>
                <span className="text-lg font-mono text-slate-400 mt-1">--</span>
              </div>
              <div className="bg-slate-800 rounded-xl p-4 border border-slate-700 flex flex-col items-center justify-center text-slate-500">
                <span className="text-xs">C区-废气塔</span>
                <span className="text-lg font-mono text-slate-400 mt-1">--</span>
              </div>
            </div>
          </div>

          {/* Inspection Tasks */}
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
             <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-bold text-slate-800">今日巡检任务</h3>
                <button className="text-blue-600 text-sm font-medium">查看全部</button>
             </div>
             <div className="space-y-3">
                {[1, 2, 3].map((i) => (
                   <div key={i} className="flex items-center p-3 rounded-lg border border-slate-100 hover:bg-slate-50 transition-colors">
                      <div className="w-10 h-10 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold mr-4">
                         {i}
                      </div>
                      <div className="flex-1">
                         <h4 className="text-sm font-bold text-slate-900">A区消防设施专项检查</h4>
                         <p className="text-xs text-slate-500">责任人: 安全科-张三 • 进度: 2/5</p>
                      </div>
                      <span className="px-2 py-1 rounded text-xs bg-amber-100 text-amber-700">进行中</span>
                   </div>
                ))}
             </div>
          </div>
        </div>

        {/* Right: Camera Feeds (Simulated) */}
        <div className="space-y-6">
           <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
              <h3 className="text-lg font-bold text-slate-800 mb-4 flex items-center">
                 <Video size={20} className="mr-2" /> 重点区域监控
              </h3>
              <div className="space-y-4">
                 <div className="relative bg-black rounded-lg overflow-hidden aspect-video group">
                    <img src="https://picsum.photos/400/225?random=1" alt="CCTV 1" className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity" />
                    <div className="absolute top-2 left-2 bg-red-600 text-white text-[10px] px-2 py-0.5 rounded animate-pulse">LIVE</div>
                    <div className="absolute bottom-2 left-2 text-white text-xs font-mono">CAM-01 危化品库房</div>
                 </div>
                 <div className="relative bg-black rounded-lg overflow-hidden aspect-video group">
                    <img src="https://picsum.photos/400/225?random=2" alt="CCTV 2" className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity" />
                     <div className="absolute top-2 left-2 bg-red-600 text-white text-[10px] px-2 py-0.5 rounded animate-pulse">LIVE</div>
                    <div className="absolute bottom-2 left-2 text-white text-xs font-mono">CAM-02 园区主入口</div>
                 </div>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
};

// Helper
const ActivityIcon = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg>
);

export default SafetyControl;
