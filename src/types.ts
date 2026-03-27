export type Page = 'home' | 'about' | 'jobs' | 'submit' | 'submissions' | 'contact' | 'login' | 'signup' | 'admin' | 'dashboard';

export interface User {
  name: string;
  email: string;
  password?: string;
  role?: 'admin' | 'student';
}

export interface Task {
  id: string;
  title: string;
  description: string;
  deadline: string;
}

export interface Submission {
  id: string;
  studentName: string;
  email: string;
  taskName: string;
  driveLink: string;
  message: string;
  date: string;
}

export interface BankDetails {
  id: string;
  name: string;
  bankName: string;
  bankNumber: string;
}
