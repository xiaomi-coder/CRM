
export enum AttendanceStatus {
  PRESENT = 'PRESENT',
  ABSENT = 'ABSENT',
  LATE = 'LATE'
}

export enum UserRole {
  DIRECTOR = 'DIRECTOR',
  TEACHER = 'TEACHER',
  SUPER_ADMIN = 'SUPER_ADMIN'
}

export enum LeadStatus {
  NEW = 'NEW',
  CONTACTED = 'CONTACTED',
  TRIAL = 'TRIAL',
  REGISTERED = 'REGISTERED',
  REJECTED = 'REJECTED'
}

export interface User {
  id: string;
  centerId: string;
  name: string;
  username: string;
  password?: string;
  role: UserRole;
  groupIds?: string[];
  salaryPercentage?: number;
}

export interface Student {
  id: string;
  centerId: string;
  name: string;
  phone: string;
  parentName: string;
  parentPhone: string;
  balance: number;
  coins: number;
  joinedDate: string;
  nextPaymentDate?: string;
  tgEnabled: boolean;
  tgChatId?: string;
  tgConnectionCode: string;
}

export interface Group {
  id: string;
  centerId: string;
  name: string;
  teacher: string;
  subject: string;
  days: string[];
  time: string;
  fee: number;
  studentIds: string[];
}

export interface Attendance {
  id: string;
  centerId: string;
  date: string;
  studentId: string;
  groupId: string;
  status: AttendanceStatus;
}

export interface Payment {
  id: string;
  centerId: string;
  studentId: string;
  amount: number;
  date: string;
  type: 'CASH' | 'CARD';
  forMonth: string;
}

export interface Expense {
  id: string;
  centerId: string;
  title: string;
  amount: number;
  date: string;
  category: 'RENT' | 'TAX' | 'ADVERTISING' | 'OTHER';
}

export interface Lead {
  id: string;
  centerId: string;
  name: string;
  phone: string;
  subject: string;
  status: LeadStatus;
  createdAt: string;
  note?: string;
}

export interface LibraryResource {
  id: string;
  centerId: string;
  title: string;
  description: string;
  fileType: string;
  fileData: string;
  uploadedBy: string;
  uploadedAt: string;
  category: string;
}

export interface SystemSettings {
  centerId: string;
  centerName: string;
  address: string;
  phone: string;
  botToken: string;
  notifyAttendance: boolean;
  notifyPayment: boolean;
  standardTeacherPercentage: number;
  licenseExpiry?: string; // Litsenziya tugash muddati
  isBlocked?: boolean;    // Bloklanganlik holati
}

export interface GlobalNotification {
  id: string;
  message: string;
  type: 'INFO' | 'WARNING' | 'ALERT';
  createdAt: string;
}
