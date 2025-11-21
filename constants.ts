
import { Enterprise, EnterpriseStatus, RiskLevel, HazmatSensor, AccessLog, WorkOrder, VehicleType, SystemLog, Role, UserAccount } from './types';
import { 
  LayoutDashboard, 
  Building2, 
  ShieldAlert, 
  Car, 
  ClipboardList, 
  Settings 
} from 'lucide-react';

export const MENU_ITEMS = [
  { path: '/', label: '综合驾驶舱', icon: LayoutDashboard },
  { path: '/enterprises', label: '企业全周期', icon: Building2 },
  { path: '/safety', label: '安全管控', icon: ShieldAlert },
  { path: '/access', label: '人员车辆通行', icon: Car },
  { path: '/operations', label: '日常运营', icon: ClipboardList },
  { path: '/settings', label: '系统设置', icon: Settings },
];

export const MOCK_ENTERPRISES: Enterprise[] = [
  { id: 'E001', name: '宏达电镀有限公司', status: EnterpriseStatus.ACTIVE, riskLevel: RiskLevel.MEDIUM, industry: '五金电镀', entryDate: '2022-03-15', employees: 120, hazmatStorage: '1.2t', contact: '张经理' },
  { id: 'E002', name: '精工表面处理厂', status: EnterpriseStatus.ACTIVE, riskLevel: RiskLevel.LOW, industry: '塑料电镀', entryDate: '2021-11-02', employees: 85, hazmatStorage: '0.5t', contact: '李工' },
  { id: 'E003', name: '安防科技材料', status: EnterpriseStatus.PENDING_REVIEW, riskLevel: RiskLevel.LOW, industry: '新材料', entryDate: '2023-10-20', employees: 0, hazmatStorage: '0t', contact: '王总' },
  { id: 'E004', name: '蓝天化学处理', status: EnterpriseStatus.SUSPENDED, riskLevel: RiskLevel.HIGH, industry: '化学镍', entryDate: '2020-06-10', employees: 45, hazmatStorage: '2.5t', contact: '赵经理' },
  { id: 'E005', name: '迅捷物流配送', status: EnterpriseStatus.ACTIVE, riskLevel: RiskLevel.LOW, industry: '物流仓储', entryDate: '2023-01-15', employees: 200, hazmatStorage: '0t', contact: '刘主管' },
];

export const MOCK_SENSORS: HazmatSensor[] = [
  { id: 'S001', location: 'A区-1号仓', type: 'Temperature', value: 24.5, unit: '°C', status: 'Normal', lastUpdated: '10:00:05' },
  { id: 'S002', location: 'A区-1号仓', type: 'Gas', value: 0.02, unit: 'ppm', status: 'Normal', lastUpdated: '10:00:05' },
  { id: 'S003', location: 'B区-危化库', type: 'Temperature', value: 55.2, unit: '°C', status: 'Critical', lastUpdated: '10:00:02' },
  { id: 'S004', location: 'B区-危化库', type: 'Pressure', value: 101.3, unit: 'kPa', status: 'Normal', lastUpdated: '10:00:02' },
  { id: 'S005', location: 'C区-废水池', type: 'Humidity', value: 88, unit: '%', status: 'Warning', lastUpdated: '10:00:10' },
];

export const MOCK_ACCESS_LOGS: AccessLog[] = [
  { id: 'L101', type: 'Vehicle', nameOrPlate: '苏E·A8892', category: 'Hazmat', direction: 'In', timestamp: '10:05', gate: 'North Gate', status: 'Allowed' },
  { id: 'L102', type: 'Person', nameOrPlate: '张伟', category: 'Staff', direction: 'In', timestamp: '10:04', gate: 'South Gate', status: 'Allowed' },
  { id: 'L103', type: 'Vehicle', nameOrPlate: '苏E·X9921', category: 'Logistics', direction: 'Out', timestamp: '09:58', gate: 'North Gate', status: 'Allowed' },
  { id: 'L104', type: 'Person', nameOrPlate: 'Unknown', category: 'Visitor', direction: 'In', timestamp: '09:55', gate: 'Main Lobby', status: 'Denied' },
  { id: 'L105', type: 'Vehicle', nameOrPlate: '沪A·B1234', category: 'Visitor', direction: 'In', timestamp: '09:50', gate: 'East Gate', status: 'Allowed' },
];

export const MOCK_WORK_ORDERS: WorkOrder[] = [
  { id: 'W001', title: 'B区消防栓压力异常', priority: 'High', status: 'Open', assignee: '维修组-A', dueDate: '2023-10-25', type: 'Maintenance' },
  { id: 'W002', title: '宏达电镀月度安全巡检', priority: 'Medium', status: 'In Progress', assignee: '安全科-李', dueDate: '2023-10-26', type: 'Inspection' },
  { id: 'W003', title: '园区主干道监控维护', priority: 'Low', status: 'Resolved', assignee: 'IT部', dueDate: '2023-10-20', type: 'Maintenance' },
];

export const MOCK_SYSTEM_LOGS: SystemLog[] = [
  { id: 'LOG001', user: 'admin', role: '园区管理员', action: '修改危化品阈值', module: '安全管控', timestamp: '2023-10-24 10:15:32', ip: '192.168.1.101', status: 'Success' },
  { id: 'LOG002', user: 'security01', role: '安保人员', action: '拒绝访客入园', module: '人员通行', timestamp: '2023-10-24 09:55:12', ip: '192.168.1.205', status: 'Success' },
  { id: 'LOG003', user: 'admin', role: '园区管理员', action: '导出月度报表', module: '日常运营', timestamp: '2023-10-24 09:30:00', ip: '192.168.1.101', status: 'Success' },
  { id: 'LOG004', user: 'enterprise_user', role: '企业操作员', action: '提交入驻申请', module: '企业管理', timestamp: '2023-10-23 16:45:22', ip: '114.23.45.12', status: 'Failure' },
  { id: 'LOG005', user: 'system', role: '系统', action: '自动备份数据', module: '系统管理', timestamp: '2023-10-24 02:00:00', ip: '127.0.0.1', status: 'Success' },
];

export const MOCK_ROLES: Role[] = [
  { id: 'R001', name: '园区管理员', description: '拥有系统所有模块的完全控制权限', users: 3, permissions: ['all'] },
  { id: 'R002', name: '安保人员', description: '负责人员车辆进出核验、实时监控查看', users: 12, permissions: ['access.view', 'access.approve', 'monitor.view'] },
  { id: 'R003', name: '巡检人员', description: '负责日常隐患排查、设施维保记录录入', users: 8, permissions: ['inspection.create', 'inspection.view', 'workorder.update'] },
  { id: 'R004', name: '企业管理员', description: '负责本企业信息上报、人员车辆备案申请', users: 45, permissions: ['enterprise.edit', 'access.apply', 'hazard.report'] },
];

export const MOCK_USERS: UserAccount[] = [
  { id: 'U001', username: 'admin', name: '系统管理员', role: '园区管理员', department: '运营中心', email: 'admin@ecopark.com', phone: '13800138000', status: 'Active', lastLogin: '2023-10-26 09:00:00' },
  { id: 'U002', username: 'security_lead', name: '张建国', role: '安保人员', department: '安保部', email: 'zhang.jg@ecopark.com', phone: '13912345678', status: 'Active', lastLogin: '2023-10-26 08:30:00' },
  { id: 'U003', username: 'ops_manager', name: '李运维', role: '巡检人员', department: '工程部', email: 'li.yw@ecopark.com', phone: '13787654321', status: 'Frozen', lastLogin: '2023-10-20 14:20:00' },
  { id: 'U004', username: 'ent_user_01', name: '宏达管理员', role: '企业管理员', department: '宏达电镀', email: 'admin@hongda.com', phone: '13666666666', status: 'Active', lastLogin: '2023-10-25 16:00:00' },
];

export const CHART_COLORS = {
  blue: '#3b82f6',
  indigo: '#6366f1',
  emerald: '#10b981',
  amber: '#f59e0b',
  rose: '#f43f5e',
  slate: '#64748b'
};