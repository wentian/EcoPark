
export enum EnterpriseStatus {
  ACTIVE = 'Active',
  SUSPENDED = 'Suspended',
  EXITED = 'Exited',
  PENDING_REVIEW = 'Pending Review'
}

export enum RiskLevel {
  LOW = 'Low',
  MEDIUM = 'Medium',
  HIGH = 'High',
  CRITICAL = 'Critical'
}

export enum VehicleType {
  COMMUTER = 'Commuter',
  HAZMAT = 'Hazmat',
  LOGISTICS = 'Logistics',
  VISITOR = 'Visitor'
}

export interface Enterprise {
  id: string;
  name: string;
  status: EnterpriseStatus;
  riskLevel: RiskLevel;
  industry: string;
  entryDate: string;
  employees: number;
  hazmatStorage: string; // e.g., "500kg"
  contact: string;
}

export interface HazmatSensor {
  id: string;
  location: string;
  type: 'Temperature' | 'Gas' | 'Humidity' | 'Pressure';
  value: number;
  unit: string;
  status: 'Normal' | 'Warning' | 'Critical';
  lastUpdated: string;
}

export interface AccessLog {
  id: string;
  type: 'Person' | 'Vehicle';
  nameOrPlate: string;
  category: string; // e.g., "Staff", "Visitor", "Hazmat Truck"
  direction: 'In' | 'Out';
  timestamp: string;
  gate: string;
  status: 'Allowed' | 'Denied';
  image?: string;
}

export interface WorkOrder {
  id: string;
  title: string;
  priority: 'Low' | 'Medium' | 'High';
  status: 'Open' | 'In Progress' | 'Resolved';
  assignee: string;
  dueDate: string;
  type: 'Maintenance' | 'Inspection' | 'Audit';
}

export interface SystemLog {
  id: string;
  user: string;
  role: string;
  action: string;
  module: string;
  timestamp: string;
  ip: string;
  status: 'Success' | 'Failure';
}

export interface Role {
  id: string;
  name: string;
  description: string;
  users: number;
  permissions: string[];
}

export interface UserAccount {
  id: string;
  username: string;
  name: string;
  role: string;
  department: string;
  email: string;
  phone: string;
  status: 'Active' | 'Frozen';
  lastLogin: string;
}