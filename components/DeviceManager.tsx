
import React, { useState } from 'react';
import { MOCK_SENSORS, MOCK_CAMERAS } from '../constants';
import { HazmatSensor, CameraDevice } from '../types';
import { 
  Wifi, 
  Video, 
  Plus, 
  Edit, 
  Trash2, 
  Activity, 
  X 
} from 'lucide-react';

const DeviceManager: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'iot' | 'cameras'>('iot');

  // --- IoT Sensors State ---
  const [sensors, setSensors] = useState<HazmatSensor[]>(MOCK_SENSORS);
  const [isSensorModalOpen, setIsSensorModalOpen] = useState(false);
  const [currentSensor, setCurrentSensor] = useState<HazmatSensor | null>(null);
  const [sensorFormData, setSensorFormData] = useState<Omit<HazmatSensor, 'id' | 'lastUpdated' | 'value' | 'status'>>({
    location: '', type: 'Temperature', unit: '°C'
  });

  // --- Cameras State ---
  const [cameras, setCameras] = useState<CameraDevice[]>(MOCK_CAMERAS);
  const [isCameraModalOpen, setIsCameraModalOpen] = useState(false);
  const [currentCamera, setCurrentCamera] = useState<CameraDevice | null>(null);
  const [cameraFormData, setCameraFormData] = useState<Omit<CameraDevice, 'id'>>({
    name: '', location: '', ipAddress: '', status: 'Online', installDate: ''
  });

  // --- IoT Sensor Handlers ---
  const openCreateSensorModal = () => {
    setCurrentSensor(null);
    setSensorFormData({ location: '', type: 'Temperature', unit: '°C' });
    setIsSensorModalOpen(true);
  };

  const openEditSensorModal = (sensor: HazmatSensor) => {
    setCurrentSensor(sensor);
    setSensorFormData({ location: sensor.location, type: sensor.type, unit: sensor.unit });
    setIsSensorModalOpen(true);
  };

  const handleSaveSensor = (e: React.FormEvent) => {
    e.preventDefault();
    if (currentSensor) {
      setSensors(sensors.map(s => s.id === currentSensor.id ? { ...s, ...sensorFormData } : s));
    } else {
      const newSensor: HazmatSensor = {
        id: `S${Math.floor(Math.random() * 10000)}`,
        ...sensorFormData,
        value: 0,
        status: 'Normal',
        lastUpdated: new Date().toLocaleTimeString()
      };
      setSensors([...sensors, newSensor]);
    }
    setIsSensorModalOpen(false);
  };

  const handleDeleteSensor = (id: string) => {
    if (window.confirm('确定要删除该传感器设备吗？')) {
      setSensors(sensors.filter(s => s.id !== id));
    }
  };

  // --- Camera Handlers ---
  const openCreateCameraModal = () => {
    setCurrentCamera(null);
    setCameraFormData({ name: '', location: '', ipAddress: '', status: 'Online', installDate: new Date().toISOString().split('T')[0] });
    setIsCameraModalOpen(true);
  };

  const openEditCameraModal = (camera: CameraDevice) => {
    setCurrentCamera(camera);
    setCameraFormData({
      name: camera.name, location: camera.location, ipAddress: camera.ipAddress,
      status: camera.status, installDate: camera.installDate
    });
    setIsCameraModalOpen(true);
  };

  const handleSaveCamera = (e: React.FormEvent) => {
    e.preventDefault();
    if (currentCamera) {
      setCameras(cameras.map(c => c.id === currentCamera.id ? { ...c, ...cameraFormData } : c));
    } else {
      const newCamera: CameraDevice = {
        id: `CAM${Math.floor(Math.random() * 10000)}`,
        ...cameraFormData
      };
      setCameras([...cameras, newCamera]);
    }
    setIsCameraModalOpen(false);
  };

  const handleDeleteCamera = (id: string) => {
    if (window.confirm('确定要删除该监控设备吗？')) {
      setCameras(cameras.filter(c => c.id !== id));
    }
  };

  return (
    <div className="p-6 animate-fade-in h-full flex flex-col relative">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-slate-900">园区设备管理</h1>
        <p className="text-slate-500 text-sm">物联网传感器 • 安防监控系统 • 设备全生命周期管理</p>
      </div>

      {/* Tabs */}
      <div className="flex space-x-1 bg-slate-100 p-1 rounded-xl w-fit mb-6">
        <button 
          onClick={() => setActiveTab('iot')}
          className={`px-4 py-2 rounded-lg text-sm font-medium flex items-center transition-all whitespace-nowrap ${activeTab === 'iot' ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
        >
          <Wifi size={16} className="mr-2" /> 物联网设备
        </button>
        <button 
          onClick={() => setActiveTab('cameras')}
          className={`px-4 py-2 rounded-lg text-sm font-medium flex items-center transition-all whitespace-nowrap ${activeTab === 'cameras' ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
        >
          <Video size={16} className="mr-2" /> 安防监控
        </button>
      </div>

      {/* Content */}
      <div className="flex-1 bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        
        {/* === IoT Device Management Tab === */}
        {activeTab === 'iot' && (
          <div className="flex flex-col h-full">
             <div className="p-4 border-b border-slate-200 bg-slate-50 flex justify-between items-center">
               <h3 className="font-bold text-slate-700">物联网传感器列表 ({sensors.length})</h3>
               <button onClick={openCreateSensorModal} className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium flex items-center hover:bg-blue-700 shadow-sm">
                 <Plus size={16} className="mr-2" /> 新增设备
               </button>
             </div>
             <div className="flex-1 overflow-auto">
               <table className="w-full text-left border-collapse">
                 <thead className="bg-white sticky top-0 shadow-sm z-10">
                   <tr>
                     <th className="px-6 py-3 text-xs font-semibold text-slate-500 uppercase border-b border-slate-200">设备 ID</th>
                     <th className="px-6 py-3 text-xs font-semibold text-slate-500 uppercase border-b border-slate-200">安装位置</th>
                     <th className="px-6 py-3 text-xs font-semibold text-slate-500 uppercase border-b border-slate-200">监测类型</th>
                     <th className="px-6 py-3 text-xs font-semibold text-slate-500 uppercase border-b border-slate-200">当前数值</th>
                     <th className="px-6 py-3 text-xs font-semibold text-slate-500 uppercase border-b border-slate-200">单位</th>
                     <th className="px-6 py-3 text-xs font-semibold text-slate-500 uppercase border-b border-slate-200">采集时间</th>
                     <th className="px-6 py-3 text-xs font-semibold text-slate-500 uppercase border-b border-slate-200">当前状态</th>
                     <th className="px-6 py-3 text-xs font-semibold text-slate-500 uppercase border-b border-slate-200 text-right">操作</th>
                   </tr>
                 </thead>
                 <tbody className="divide-y divide-slate-100">
                   {sensors.map(sensor => (
                     <tr key={sensor.id} className="hover:bg-slate-50 transition-colors">
                       <td className="px-6 py-4 text-sm font-mono text-slate-600">{sensor.id}</td>
                       <td className="px-6 py-4 text-sm text-slate-900 font-medium">{sensor.location}</td>
                       <td className="px-6 py-4">
                         <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-50 text-blue-700 border border-blue-100">
                           <Activity size={12} className="mr-1"/> {sensor.type}
                         </span>
                       </td>
                       <td className="px-6 py-4 text-sm font-bold text-slate-800">{sensor.value}</td>
                       <td className="px-6 py-4 text-sm text-slate-500">{sensor.unit}</td>
                       <td className="px-6 py-4 text-sm text-slate-500 font-mono">{sensor.lastUpdated}</td>
                       <td className="px-6 py-4">
                          <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium 
                            ${sensor.status === 'Normal' ? 'bg-emerald-100 text-emerald-800' : sensor.status === 'Warning' ? 'bg-amber-100 text-amber-800' : 'bg-rose-100 text-rose-800'}`}>
                            {sensor.status}
                          </span>
                       </td>
                       <td className="px-6 py-4 text-right space-x-2">
                         <button onClick={() => openEditSensorModal(sensor)} className="text-slate-400 hover:text-blue-600 transition-colors p-1"><Edit size={16} /></button>
                         <button onClick={() => handleDeleteSensor(sensor.id)} className="text-slate-400 hover:text-rose-600 transition-colors p-1"><Trash2 size={16} /></button>
                       </td>
                     </tr>
                   ))}
                 </tbody>
               </table>
             </div>
          </div>
        )}

        {/* === Security Camera Management Tab === */}
        {activeTab === 'cameras' && (
          <div className="flex flex-col h-full">
             <div className="p-4 border-b border-slate-200 bg-slate-50 flex justify-between items-center">
               <h3 className="font-bold text-slate-700">安防监控列表 ({cameras.length})</h3>
               <button onClick={openCreateCameraModal} className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium flex items-center hover:bg-blue-700 shadow-sm">
                 <Plus size={16} className="mr-2" /> 新增监控
               </button>
             </div>
             <div className="flex-1 overflow-auto">
               <table className="w-full text-left border-collapse">
                 <thead className="bg-white sticky top-0 shadow-sm z-10">
                   <tr>
                     <th className="px-6 py-3 text-xs font-semibold text-slate-500 uppercase border-b border-slate-200">设备 ID</th>
                     <th className="px-6 py-3 text-xs font-semibold text-slate-500 uppercase border-b border-slate-200">设备名称</th>
                     <th className="px-6 py-3 text-xs font-semibold text-slate-500 uppercase border-b border-slate-200">位置</th>
                     <th className="px-6 py-3 text-xs font-semibold text-slate-500 uppercase border-b border-slate-200">IP 地址</th>
                     <th className="px-6 py-3 text-xs font-semibold text-slate-500 uppercase border-b border-slate-200">状态</th>
                     <th className="px-6 py-3 text-xs font-semibold text-slate-500 uppercase border-b border-slate-200 text-right">操作</th>
                   </tr>
                 </thead>
                 <tbody className="divide-y divide-slate-100">
                   {cameras.map(camera => (
                     <tr key={camera.id} className="hover:bg-slate-50 transition-colors">
                       <td className="px-6 py-4 text-sm font-mono text-slate-600">{camera.id}</td>
                       <td className="px-6 py-4 text-sm text-slate-900 font-medium">{camera.name}</td>
                       <td className="px-6 py-4 text-sm text-slate-500">{camera.location}</td>
                       <td className="px-6 py-4 text-sm text-slate-500 font-mono">{camera.ipAddress}</td>
                       <td className="px-6 py-4">
                          <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium 
                            ${camera.status === 'Online' ? 'bg-emerald-100 text-emerald-800' : camera.status === 'Maintenance' ? 'bg-amber-100 text-amber-800' : 'bg-slate-100 text-slate-600'}`}>
                            {camera.status === 'Online' ? '在线' : camera.status === 'Maintenance' ? '维护中' : '离线'}
                          </span>
                       </td>
                       <td className="px-6 py-4 text-right space-x-2">
                         <button onClick={() => openEditCameraModal(camera)} className="text-slate-400 hover:text-blue-600 transition-colors p-1"><Edit size={16} /></button>
                         <button onClick={() => handleDeleteCamera(camera.id)} className="text-slate-400 hover:text-rose-600 transition-colors p-1"><Trash2 size={16} /></button>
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
      
      {/* Sensor Modal */}
      {isSensorModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4 animate-fade-in">
          <div className="bg-white rounded-xl shadow-2xl w-full max-w-md overflow-hidden">
            <div className="flex justify-between items-center p-6 border-b border-slate-100">
              <h3 className="text-xl font-bold text-slate-900">{currentSensor ? '编辑传感器配置' : '新增物联网传感器'}</h3>
              <button onClick={() => setIsSensorModalOpen(false)} className="text-slate-400 hover:text-slate-600">
                <X size={24} />
              </button>
            </div>
            <form onSubmit={handleSaveSensor} className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">安装位置</label>
                <input 
                  type="text" 
                  required
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" 
                  placeholder="如: A区-危化库-1号" 
                  value={sensorFormData.location}
                  onChange={(e) => setSensorFormData({...sensorFormData, location: e.target.value})}
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                   <label className="block text-sm font-medium text-slate-700 mb-1">传感器类型</label>
                   <select 
                      className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none bg-white"
                      value={sensorFormData.type} 
                      onChange={(e) => setSensorFormData({...sensorFormData, type: e.target.value as any})}
                    >
                      <option value="Temperature">Temperature (温度)</option>
                      <option value="Gas">Gas (气体)</option>
                      <option value="Humidity">Humidity (湿度)</option>
                      <option value="Pressure">Pressure (压力)</option>
                   </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">计量单位</label>
                  <input 
                    type="text" 
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" 
                    placeholder="如: °C, ppm" 
                    value={sensorFormData.unit}
                    onChange={(e) => setSensorFormData({...sensorFormData, unit: e.target.value})}
                  />
                </div>
              </div>
              <div className="pt-4 flex justify-end space-x-3">
                <button 
                  type="button" 
                  onClick={() => setIsSensorModalOpen(false)}
                  className="px-4 py-2 border border-slate-300 rounded-lg text-slate-700 hover:bg-slate-50 font-medium"
                >
                  取消
                </button>
                <button 
                  type="submit" 
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium shadow-sm"
                >
                  保存
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Camera Modal */}
      {isCameraModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4 animate-fade-in">
          <div className="bg-white rounded-xl shadow-2xl w-full max-w-md overflow-hidden">
            <div className="flex justify-between items-center p-6 border-b border-slate-100">
              <h3 className="text-xl font-bold text-slate-900">{currentCamera ? '编辑监控设备' : '新增监控设备'}</h3>
              <button onClick={() => setIsCameraModalOpen(false)} className="text-slate-400 hover:text-slate-600">
                <X size={24} />
              </button>
            </div>
            <form onSubmit={handleSaveCamera} className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">设备名称</label>
                <input 
                  type="text" 
                  required
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" 
                  placeholder="如: 北门主路监控" 
                  value={cameraFormData.name}
                  onChange={(e) => setCameraFormData({...cameraFormData, name: e.target.value})}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">安装位置</label>
                <input 
                  type="text" 
                  required
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" 
                  placeholder="具体物理位置" 
                  value={cameraFormData.location}
                  onChange={(e) => setCameraFormData({...cameraFormData, location: e.target.value})}
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                 <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">IP 地址</label>
                    <input 
                      type="text" 
                      required
                      className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" 
                      placeholder="192.168.x.x" 
                      value={cameraFormData.ipAddress}
                      onChange={(e) => setCameraFormData({...cameraFormData, ipAddress: e.target.value})}
                    />
                 </div>
                 <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">状态</label>
                    <select 
                      className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none bg-white"
                      value={cameraFormData.status} 
                      onChange={(e) => setCameraFormData({...cameraFormData, status: e.target.value as any})}
                    >
                      <option value="Online">Online (在线)</option>
                      <option value="Offline">Offline (离线)</option>
                      <option value="Maintenance">Maintenance (维护)</option>
                    </select>
                 </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">安装/启用日期</label>
                <input 
                  type="date" 
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" 
                  value={cameraFormData.installDate}
                  onChange={(e) => setCameraFormData({...cameraFormData, installDate: e.target.value})}
                />
              </div>
              <div className="pt-4 flex justify-end space-x-3">
                <button 
                  type="button" 
                  onClick={() => setIsCameraModalOpen(false)}
                  className="px-4 py-2 border border-slate-300 rounded-lg text-slate-700 hover:bg-slate-50 font-medium"
                >
                  取消
                </button>
                <button 
                  type="submit" 
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium shadow-sm"
                >
                  保存
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default DeviceManager;
