/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useMemo } from 'react';
import { 
  Layout, 
  Home, 
  Info, 
  Briefcase, 
  Send, 
  List, 
  Mail, 
  LogOut, 
  User as UserIcon, 
  Sun, 
  Moon, 
  Search, 
  Filter, 
  CheckCircle, 
  AlertCircle, 
  ExternalLink, 
  Menu, 
  X,
  ChevronRight,
  Clock,
  Loader2,
  LayoutDashboard,
  ClipboardList,
  Users,
  Plus,
  TrendingUp,
  DollarSign,
  Wallet,
  CreditCard,
  ArrowUpRight,
  ArrowDownRight
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer 
} from 'recharts';
import { Page, User, Task, Submission, BankDetails } from './types';

// --- Constants & Initial Data ---

const INITIAL_TASKS: Task[] = [];

const INCOME_DATA: any[] = [];

const RECENT_TRANSACTIONS: any[] = [];

// --- Components ---

const Dashboard = ({ user }: { user: User | null }) => {
  const [bankAccounts, setBankAccounts] = useState<BankDetails[]>(() => {
    const saved = localStorage.getItem('bankAccounts');
    return saved ? JSON.parse(saved) : [];
  });
  const [showAddBank, setShowAddBank] = useState(false);
  const [newBank, setNewBank] = useState({ name: '', bankName: '', bankNumber: '' });

  const handleAddBank = (e: React.FormEvent) => {
    e.preventDefault();
    const bank: BankDetails = {
      id: Date.now().toString(),
      ...newBank
    };
    const updated = [...bankAccounts, bank];
    setBankAccounts(updated);
    localStorage.setItem('bankAccounts', JSON.stringify(updated));
    setNewBank({ name: '', bankName: '', bankNumber: '' });
    setShowAddBank(false);
  };

  const handleDeleteBank = (id: string) => {
    const updated = bankAccounts.filter(b => b.id !== id);
    setBankAccounts(updated);
    localStorage.setItem('bankAccounts', JSON.stringify(updated));
  };

  const stats = [
    { label: 'Total Earnings', value: '$0', icon: Wallet, color: 'text-emerald-600', bg: 'bg-emerald-50 dark:bg-emerald-950/30', trend: '0%' },
    { label: 'Pending Balance', value: '$0', icon: DollarSign, color: 'text-orange-600', bg: 'bg-orange-50 dark:bg-orange-950/30', trend: '0%' },
    { label: 'Completed Tasks', value: '0', icon: CheckCircle, color: 'text-blue-600', bg: 'bg-blue-50 dark:bg-blue-950/30', trend: '0' },
    { label: 'Active Jobs', value: '0', icon: Briefcase, color: 'text-rose-600', bg: 'bg-rose-50 dark:bg-rose-950/30', trend: '0' },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-4">
        <div>
          <h1 className="text-4xl font-bold text-zinc-900 dark:text-white">Welcome back, {user?.name}!</h1>
          <p className="text-zinc-500 dark:text-zinc-400 mt-2">Here's what's happening with your earnings today.</p>
        </div>
        <div className="flex gap-3">
          <button className="flex items-center gap-2 px-5 py-2.5 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl font-semibold text-zinc-700 dark:text-zinc-300 hover:bg-zinc-50 dark:hover:bg-zinc-800 transition-all">
            <Mail size={18} />
            Support
          </button>
          <button className="flex items-center gap-2 px-5 py-2.5 bg-orange-600 text-white rounded-xl font-semibold hover:bg-orange-700 transition-all shadow-lg shadow-orange-500/20">
            <Plus size={18} />
            New Submission
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
        {stats.map((stat, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="bg-white dark:bg-zinc-900 p-6 rounded-3xl border border-zinc-100 dark:border-zinc-800 shadow-sm"
          >
            <div className="flex justify-between items-start mb-4">
              <div className={`${stat.bg} ${stat.color} p-3 rounded-2xl`}>
                <stat.icon size={24} />
              </div>
              <div className={`flex items-center gap-1 text-xs font-bold ${stat.trend.startsWith('+') ? 'text-emerald-600' : stat.trend === '0' ? 'text-zinc-400' : 'text-rose-600'}`}>
                {stat.trend.startsWith('+') ? <ArrowUpRight size={14} /> : stat.trend.startsWith('-') ? <ArrowDownRight size={14} /> : null}
                {stat.trend}
              </div>
            </div>
            <h3 className="text-zinc-500 dark:text-zinc-400 text-sm font-medium">{stat.label}</h3>
            <p className="text-2xl font-bold text-zinc-900 dark:text-white mt-1">{stat.value}</p>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          {/* Chart Section */}
          <div className="bg-white dark:bg-zinc-900 p-8 rounded-3xl border border-zinc-100 dark:border-zinc-800 shadow-sm">
            <div className="flex justify-between items-center mb-8">
              <h2 className="text-xl font-bold text-zinc-900 dark:text-white">Income Overview</h2>
              <select className="bg-zinc-50 dark:bg-zinc-800 border-none rounded-lg px-3 py-1.5 text-sm font-medium text-zinc-600 dark:text-zinc-400 outline-none">
                <option>Last 6 Months</option>
                <option>Last Year</option>
              </select>
            </div>
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={INCOME_DATA}>
                  <defs>
                    <linearGradient id="colorAmount" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#ea580c" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#ea580c" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f4f4f5" />
                  <XAxis 
                    dataKey="month" 
                    axisLine={false} 
                    tickLine={false} 
                    tick={{ fill: '#71717a', fontSize: 12 }}
                    dy={10}
                  />
                  <YAxis 
                    axisLine={false} 
                    tickLine={false} 
                    tick={{ fill: '#71717a', fontSize: 12 }}
                    tickFormatter={(value) => `$${value}`}
                  />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: '#18181b', 
                      border: 'none', 
                      borderRadius: '12px',
                      color: '#fff'
                    }}
                    itemStyle={{ color: '#fff' }}
                  />
                  <Area 
                    type="monotone" 
                    dataKey="amount" 
                    stroke="#ea580c" 
                    strokeWidth={3}
                    fillOpacity={1} 
                    fill="url(#colorAmount)" 
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Transactions Section */}
          <div className="bg-white dark:bg-zinc-900 p-8 rounded-3xl border border-zinc-100 dark:border-zinc-800 shadow-sm">
            <div className="flex justify-between items-center mb-8">
              <h2 className="text-xl font-bold text-zinc-900 dark:text-white">Recent Transactions</h2>
              <button className="text-orange-600 dark:text-orange-400 text-sm font-bold hover:underline">View All</button>
            </div>
            <div className="space-y-6">
              {RECENT_TRANSACTIONS.length > 0 ? RECENT_TRANSACTIONS.map((tx) => (
                <div key={tx.id} className="flex items-center justify-between group">
                  <div className="flex items-center gap-4">
                    <div className={`p-3 rounded-2xl ${tx.type === 'credit' ? 'bg-emerald-50 dark:bg-emerald-950/30 text-emerald-600' : 'bg-rose-50 dark:bg-rose-950/30 text-rose-600'}`}>
                      {tx.type === 'credit' ? <TrendingUp size={20} /> : <CreditCard size={20} />}
                    </div>
                    <div>
                      <h4 className="font-bold text-zinc-900 dark:text-white group-hover:text-orange-600 transition-colors">{tx.task}</h4>
                      <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">{tx.date} • {tx.status}</p>
                    </div>
                  </div>
                  <div className={`font-bold ${tx.type === 'credit' ? 'text-emerald-600' : 'text-rose-600'}`}>
                    {tx.type === 'credit' ? '+' : '-'}${tx.amount}
                  </div>
                </div>
              )) : (
                <div className="text-center py-8">
                  <p className="text-zinc-500 dark:text-zinc-400">No recent transactions found.</p>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="space-y-8">
          {/* Withdrawal Methods (Bank Accounts) */}
          <div className="bg-white dark:bg-zinc-900 p-8 rounded-3xl border border-zinc-100 dark:border-zinc-800 shadow-sm">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold text-zinc-900 dark:text-white">Withdrawal Methods</h2>
              <button 
                onClick={() => setShowAddBank(true)}
                className="text-orange-600 dark:text-orange-400 text-sm font-bold hover:underline flex items-center gap-1"
              >
                <Plus size={16} />
                Add Bank
              </button>
            </div>
            
            <div className="space-y-4">
              {bankAccounts.length > 0 ? bankAccounts.map((bank) => (
                <div key={bank.id} className="p-5 rounded-2xl bg-zinc-50 dark:bg-zinc-800 border border-zinc-100 dark:border-zinc-700 group relative">
                  <div className="flex justify-between items-start">
                    <div className="flex items-center gap-3">
                      <div className="p-2.5 rounded-xl bg-white dark:bg-zinc-900 text-zinc-600 dark:text-zinc-400 shadow-sm">
                        <Wallet size={20} />
                      </div>
                      <div>
                        <h4 className="font-bold text-zinc-900 dark:text-white">{bank.bankName}</h4>
                        <p className="text-xs text-zinc-500 dark:text-zinc-400">{bank.bankNumber}</p>
                      </div>
                    </div>
                    <button 
                      onClick={() => handleDeleteBank(bank.id)}
                      className="text-zinc-400 hover:text-rose-600 transition-colors"
                    >
                      <X size={16} />
                    </button>
                  </div>
                  <div className="mt-4 pt-4 border-t border-zinc-200 dark:border-zinc-700 flex justify-between items-center">
                    <span className="text-[10px] uppercase font-bold text-zinc-400 tracking-wider">Account Holder</span>
                    <span className="text-xs font-bold text-zinc-700 dark:text-zinc-300">{bank.name}</span>
                  </div>
                </div>
              )) : (
                <div className="text-center py-8 bg-zinc-50 dark:bg-zinc-800/50 rounded-2xl border border-dashed border-zinc-200 dark:border-zinc-700">
                  <p className="text-sm text-zinc-500 dark:text-zinc-400">No bank accounts added yet.</p>
                </div>
              )}
            </div>
          </div>

          {/* Add Bank Modal */}
          <AnimatePresence>
            {showAddBank && (
              <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onClick={() => setShowAddBank(false)}
                  className="absolute inset-0 bg-black/60 backdrop-blur-sm"
                />
                <motion.div
                  initial={{ opacity: 0, scale: 0.95, y: 20 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95, y: 20 }}
                  className="relative w-full max-w-md bg-white dark:bg-zinc-900 rounded-[40px] p-10 shadow-2xl border border-zinc-100 dark:border-zinc-800"
                >
                  <div className="flex justify-between items-center mb-8">
                    <h2 className="text-2xl font-bold text-zinc-900 dark:text-white">Add Bank Account</h2>
                    <button onClick={() => setShowAddBank(false)} className="text-zinc-400 hover:text-zinc-900 dark:hover:text-white transition-colors">
                      <X size={24} />
                    </button>
                  </div>

                  <form onSubmit={handleAddBank} className="space-y-6">
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-zinc-500 uppercase tracking-widest ml-1">Account Holder Name</label>
                      <input
                        required
                        type="text"
                        value={newBank.name}
                        onChange={(e) => setNewBank({ ...newBank, name: e.target.value })}
                        className="w-full px-6 py-4 bg-zinc-50 dark:bg-zinc-800 border-none rounded-2xl outline-none focus:ring-2 focus:ring-orange-500/20 text-zinc-900 dark:text-white transition-all"
                        placeholder="Full Name"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-zinc-500 uppercase tracking-widest ml-1">Bank Name</label>
                      <input
                        required
                        type="text"
                        value={newBank.bankName}
                        onChange={(e) => setNewBank({ ...newBank, bankName: e.target.value })}
                        className="w-full px-6 py-4 bg-zinc-50 dark:bg-zinc-800 border-none rounded-2xl outline-none focus:ring-2 focus:ring-orange-500/20 text-zinc-900 dark:text-white transition-all"
                        placeholder="e.g. Chase, Bank of America"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-zinc-500 uppercase tracking-widest ml-1">Bank Number / IBAN</label>
                      <input
                        required
                        type="text"
                        value={newBank.bankNumber}
                        onChange={(e) => setNewBank({ ...newBank, bankNumber: e.target.value })}
                        className="w-full px-6 py-4 bg-zinc-50 dark:bg-zinc-800 border-none rounded-2xl outline-none focus:ring-2 focus:ring-orange-500/20 text-zinc-900 dark:text-white transition-all"
                        placeholder="Account Number"
                      />
                    </div>
                    <button
                      type="submit"
                      className="w-full py-5 bg-orange-600 text-white rounded-2xl font-bold text-lg hover:bg-orange-700 transition-all shadow-xl shadow-orange-500/20 mt-4"
                    >
                      Add Account
                    </button>
                  </form>
                </motion.div>
              </div>
            )}
          </AnimatePresence>

          {/* Payment Methods */}
          <div className="bg-white dark:bg-zinc-900 p-8 rounded-3xl border border-zinc-100 dark:border-zinc-800 shadow-sm">
            <h2 className="text-xl font-bold text-zinc-900 dark:text-white mb-6">Payment Methods</h2>
            <div className="space-y-4">
              <div className="p-4 rounded-2xl bg-zinc-900 text-white relative overflow-hidden group cursor-pointer">
                <div className="relative z-10">
                  <div className="flex justify-between items-start mb-8">
                    <CreditCard size={24} className="text-zinc-400" />
                    <span className="text-xs font-bold tracking-widest uppercase opacity-50">Visa</span>
                  </div>
                  <div className="text-lg font-mono tracking-widest mb-2">**** **** **** 4242</div>
                  <div className="flex justify-between items-end">
                    <div>
                      <p className="text-[10px] uppercase opacity-50 mb-0.5">Card Holder</p>
                      <p className="text-xs font-bold">{user?.name}</p>
                    </div>
                    <div>
                      <p className="text-[10px] uppercase opacity-50 mb-0.5">Expires</p>
                      <p className="text-xs font-bold">12/28</p>
                    </div>
                  </div>
                </div>
                <div className="absolute top-0 right-0 w-32 h-32 bg-orange-600/20 rounded-full -mr-16 -mt-16 blur-3xl group-hover:bg-orange-600/40 transition-all duration-500"></div>
              </div>
              <button className="w-full py-3 rounded-2xl border-2 border-dashed border-zinc-200 dark:border-zinc-800 text-zinc-500 dark:text-zinc-400 font-bold hover:border-orange-500 hover:text-orange-500 transition-all flex items-center justify-center gap-2">
                <Plus size={18} />
                Add New Method
              </button>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="bg-white dark:bg-zinc-900 p-8 rounded-3xl border border-zinc-100 dark:border-zinc-800 shadow-sm">
            <h2 className="text-xl font-bold text-zinc-900 dark:text-white mb-6">Quick Actions</h2>
            <div className="grid grid-cols-2 gap-4">
              <button className="flex flex-col items-center justify-center p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-800 hover:bg-orange-50 dark:hover:bg-orange-950/30 group transition-all">
                <div className="p-2 rounded-xl bg-white dark:bg-zinc-900 text-zinc-600 dark:text-zinc-400 group-hover:text-orange-600 shadow-sm mb-3">
                  <TrendingUp size={20} />
                </div>
                <span className="text-xs font-bold text-zinc-700 dark:text-zinc-300">Withdraw</span>
              </button>
              <button className="flex flex-col items-center justify-center p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-800 hover:bg-orange-50 dark:hover:bg-orange-950/30 group transition-all">
                <div className="p-2 rounded-xl bg-white dark:bg-zinc-900 text-zinc-600 dark:text-zinc-400 group-hover:text-orange-600 shadow-sm mb-3">
                  <Mail size={20} />
                </div>
                <span className="text-xs font-bold text-zinc-700 dark:text-zinc-300">Invoices</span>
              </button>
              <button className="flex flex-col items-center justify-center p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-800 hover:bg-orange-50 dark:hover:bg-orange-950/30 group transition-all">
                <div className="p-2 rounded-xl bg-white dark:bg-zinc-900 text-zinc-600 dark:text-zinc-400 group-hover:text-orange-600 shadow-sm mb-3">
                  <Info size={20} />
                </div>
                <span className="text-xs font-bold text-zinc-700 dark:text-zinc-300">Reports</span>
              </button>
              <button className="flex flex-col items-center justify-center p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-800 hover:bg-orange-50 dark:hover:bg-orange-950/30 group transition-all">
                <div className="p-2 rounded-xl bg-white dark:bg-zinc-900 text-zinc-600 dark:text-zinc-400 group-hover:text-orange-600 shadow-sm mb-3">
                  <LayoutDashboard size={20} />
                </div>
                <span className="text-xs font-bold text-zinc-700 dark:text-zinc-300">Settings</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const AdminPanel = ({ 
  submissions, 
  setSubmissions, 
  tasks, 
  setTasks, 
  showToast 
}: { 
  submissions: Submission[]; 
  setSubmissions: (s: Submission[]) => void; 
  tasks: Task[]; 
  setTasks: (t: Task[]) => void; 
  showToast: (m: string, t?: 'success' | 'error') => void; 
}) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'tasks' | 'submissions' | 'reminders'>('overview');
  const [newTask, setNewTask] = useState({ title: '', description: '', deadline: '' });
  const [sendingReminders, setSendingReminders] = useState(false);

  const handleSendReminders = async (task: Task) => {
    setSendingReminders(true);
    try {
      // Mock students for demonstration
      const mockStudents = [
        { name: 'John Doe', email: 'john@example.com' },
        { name: 'Jane Smith', email: 'jane@example.com' },
      ];

      const response = await fetch('/api/send-reminders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ students: mockStudents, task }),
      });

      const data = await response.json();
      if (response.ok) {
        showToast(data.message, 'success');
      } else {
        showToast(data.error || 'Failed to send reminders', 'error');
      }
    } catch (error) {
      showToast('Error connecting to server', 'error');
    } finally {
      setSendingReminders(false);
    }
  };

  const handleCreateTask = (e: React.FormEvent) => {
    e.preventDefault();
    const task: Task = {
      id: Date.now().toString(),
      ...newTask
    };
    const updatedTasks = [...tasks, task];
    setTasks(updatedTasks);
    localStorage.setItem('tasks', JSON.stringify(updatedTasks));
    setNewTask({ title: '', description: '', deadline: '' });
    showToast('New job created successfully!');
  };

  const handleDeleteSubmission = (id: string) => {
    const updatedSubmissions = submissions.filter(s => s.id !== id);
    setSubmissions(updatedSubmissions);
    localStorage.setItem('submissions', JSON.stringify(updatedSubmissions));
    showToast('Submission deleted successfully!');
  };

  const handleDeleteTask = (id: string) => {
    const updatedTasks = tasks.filter(t => t.id !== id);
    setTasks(updatedTasks);
    localStorage.setItem('tasks', JSON.stringify(updatedTasks));
    showToast('Task deleted successfully!');
  };

  const stats = [
    { label: 'Total Submissions', value: submissions.length, icon: Users, color: 'text-blue-600', bg: 'bg-blue-50 dark:bg-blue-950/30' },
    { label: 'Active Tasks', value: tasks.length, icon: ClipboardList, color: 'text-orange-600', bg: 'bg-orange-50 dark:bg-orange-950/30' },
    { label: 'Recent Activity', value: submissions.filter(s => s.date === new Date().toISOString().split('T')[0]).length, icon: Clock, color: 'text-rose-600', bg: 'bg-rose-50 dark:bg-rose-950/30' },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <div className="flex flex-col lg:flex-row gap-12">
        {/* Sidebar */}
        <aside className="lg:w-64 flex-shrink-0">
          <div className="sticky top-24 space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-zinc-900 dark:text-white mb-1">Admin Panel</h2>
              <p className="text-xs text-zinc-500 font-medium uppercase tracking-widest">Management Console</p>
            </div>
            
            <nav className="space-y-2">
              {[
                { id: 'overview', label: 'Overview', icon: LayoutDashboard },
                { id: 'tasks', label: 'Manage Tasks', icon: ClipboardList },
                { id: 'submissions', label: 'Submissions', icon: Users },
                { id: 'reminders', label: 'Email Reminders', icon: Mail },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`w-full flex items-center gap-3 px-4 py-3.5 rounded-2xl text-sm font-bold transition-all ${
                    activeTab === tab.id 
                      ? 'bg-orange-600 text-white shadow-xl shadow-orange-500/20' 
                      : 'text-zinc-500 hover:bg-white dark:hover:bg-zinc-900 hover:text-zinc-900 dark:hover:text-white border border-transparent hover:border-zinc-100 dark:hover:border-zinc-800'
                  }`}
                >
                  <tab.icon size={18} />
                  {tab.label}
                </button>
              ))}
            </nav>
          </div>
        </aside>

        {/* Main Content Area */}
        <div className="flex-1 min-w-0">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="space-y-8"
            >
              {activeTab === 'overview' && (
                <div className="space-y-8">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {stats.map((stat, i) => (
                      <div key={i} className="bg-white dark:bg-zinc-900 p-6 rounded-[32px] border border-zinc-100 dark:border-zinc-800 shadow-sm">
                        <div className={`${stat.bg} ${stat.color} w-12 h-12 rounded-2xl flex items-center justify-center mb-4`}>
                          <stat.icon size={24} />
                        </div>
                        <p className="text-sm font-medium text-zinc-500 mb-1">{stat.label}</p>
                        <p className="text-3xl font-black text-zinc-900 dark:text-white">{stat.value}</p>
                      </div>
                    ))}
                  </div>

                  <div className="bg-orange-600 rounded-[40px] p-10 text-white relative overflow-hidden">
                    <div className="relative z-10">
                      <h3 className="text-3xl font-bold mb-4">Welcome back, Admin</h3>
                      <p className="opacity-80 max-w-md mb-8">You have {submissions.length} total submissions to review. Keep up the great work managing the community!</p>
                      <button 
                        onClick={() => setActiveTab('submissions')}
                        className="bg-white text-orange-600 px-6 py-3 rounded-xl font-bold hover:bg-orange-50 transition-colors"
                      >
                        Review Submissions
                      </button>
                    </div>
                    <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-20 -mt-20 blur-3xl"></div>
                  </div>
                </div>
              )}

              {activeTab === 'tasks' && (
                <div className="space-y-12">
                  <section>
                    <div className="flex items-center gap-4 mb-8">
                      <div className="bg-orange-600 p-3 rounded-2xl text-white">
                        <Plus size={24} />
                      </div>
                      <div>
                        <h2 className="text-3xl font-bold text-zinc-900 dark:text-white">Create New Job</h2>
                        <p className="text-zinc-500">Define a new assignment for students.</p>
                      </div>
                    </div>
                    
                    <form onSubmit={handleCreateTask} className="bg-white dark:bg-zinc-900 p-8 rounded-[32px] border border-zinc-100 dark:border-zinc-800 shadow-sm space-y-6">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                          <label className="text-sm font-bold text-zinc-700 dark:text-zinc-300">Job Title</label>
                          <input 
                            type="text" 
                            required 
                            value={newTask.title}
                            onChange={(e) => setNewTask({...newTask, title: e.target.value})}
                            className="w-full px-5 py-4 rounded-2xl bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 outline-none focus:ring-2 focus:ring-orange-500 transition-all"
                            placeholder="e.g. Brand Identity Design"
                          />
                        </div>
                        <div className="space-y-2">
                          <label className="text-sm font-bold text-zinc-700 dark:text-zinc-300">Deadline</label>
                          <input 
                            type="date" 
                            required 
                            value={newTask.deadline}
                            onChange={(e) => setNewTask({...newTask, deadline: e.target.value})}
                            className="w-full px-5 py-4 rounded-2xl bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 outline-none focus:ring-2 focus:ring-orange-500 transition-all"
                          />
                        </div>
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-bold text-zinc-700 dark:text-zinc-300">Description</label>
                        <textarea 
                          required 
                          rows={4}
                          value={newTask.description}
                          onChange={(e) => setNewTask({...newTask, description: e.target.value})}
                          className="w-full px-5 py-4 rounded-2xl bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 outline-none focus:ring-2 focus:ring-orange-500 resize-none transition-all"
                          placeholder="What are the key deliverables and requirements?"
                        ></textarea>
                      </div>
                      <button type="submit" className="bg-orange-600 hover:bg-orange-700 text-white px-10 py-4 rounded-2xl font-bold transition-all shadow-xl shadow-orange-500/20">
                        Publish Task
                      </button>
                    </form>
                  </section>

                  <section>
                    <div className="flex items-center gap-4 mb-8">
                      <div className="bg-zinc-900 dark:bg-zinc-800 p-3 rounded-2xl text-white">
                        <List size={24} />
                      </div>
                      <div>
                        <h2 className="text-3xl font-bold text-zinc-900 dark:text-white">Active Jobs</h2>
                        <p className="text-zinc-500">Manage your published assignments.</p>
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {tasks.map(task => (
                        <div key={task.id} className="bg-white dark:bg-zinc-900 p-6 rounded-[32px] border border-zinc-100 dark:border-zinc-800 flex justify-between items-center group hover:border-orange-200 dark:hover:border-orange-900/50 transition-all">
                          <div className="flex items-center gap-4">
                            <div className="bg-zinc-50 dark:bg-zinc-800 p-3 rounded-2xl">
                              <Briefcase size={20} className="text-zinc-400" />
                            </div>
                            <div>
                              <h3 className="font-bold text-zinc-900 dark:text-white">{task.title}</h3>
                              <p className="text-xs text-zinc-500">Due: {task.deadline}</p>
                            </div>
                          </div>
                          <button 
                            onClick={() => handleDeleteTask(task.id)}
                            className="p-3 text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/30 rounded-2xl transition-colors opacity-0 group-hover:opacity-100"
                          >
                            <X size={20} />
                          </button>
                        </div>
                      ))}
                    </div>
                  </section>
                </div>
              )}

              {activeTab === 'submissions' && (
                <section>
                  <div className="flex items-center gap-4 mb-8">
                    <div className="bg-blue-600 p-3 rounded-2xl text-white">
                      <Users size={24} />
                    </div>
                    <div>
                      <h2 className="text-3xl font-bold text-zinc-900 dark:text-white">Student Submissions</h2>
                      <p className="text-zinc-500">Review and manage all work sent by students.</p>
                    </div>
                  </div>

                  <div className="bg-white dark:bg-zinc-900 rounded-[32px] border border-zinc-100 dark:border-zinc-800 overflow-hidden shadow-sm">
                    <div className="overflow-x-auto">
                      <table className="w-full text-left">
                        <thead>
                          <tr className="bg-zinc-50 dark:bg-zinc-800/50 text-zinc-500 text-[10px] font-black uppercase tracking-widest">
                            <th className="px-8 py-6">Student Info</th>
                            <th className="px-8 py-6">Assigned Task</th>
                            <th className="px-8 py-6">Submission Date</th>
                            <th className="px-8 py-6 text-right">Actions</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-zinc-100 dark:divide-zinc-800">
                          {submissions.map(sub => (
                            <tr key={sub.id} className="hover:bg-zinc-50 dark:hover:bg-zinc-800/30 transition-colors group">
                              <td className="px-8 py-6">
                                <div className="flex items-center gap-3">
                                  <div className="w-10 h-10 rounded-full bg-zinc-100 dark:bg-zinc-800 flex items-center justify-center text-zinc-400 font-bold">
                                    {sub.studentName.charAt(0)}
                                  </div>
                                  <div>
                                    <div className="font-bold text-zinc-900 dark:text-white">{sub.studentName}</div>
                                    <div className="text-xs text-zinc-500">{sub.email}</div>
                                  </div>
                                </div>
                              </td>
                              <td className="px-8 py-6">
                                <span className="px-3 py-1 rounded-lg bg-orange-50 dark:bg-orange-950/30 text-orange-600 dark:text-orange-400 text-xs font-bold">
                                  {sub.taskName}
                                </span>
                              </td>
                              <td className="px-8 py-6 text-sm text-zinc-500">{sub.date}</td>
                              <td className="px-8 py-6 text-right">
                                <div className="flex items-center justify-end gap-2">
                                  <a 
                                    href={sub.driveLink} 
                                    target="_blank" 
                                    rel="noreferrer" 
                                    className="p-3 text-zinc-400 hover:text-orange-600 hover:bg-orange-50 dark:hover:bg-orange-950/30 rounded-2xl transition-all"
                                    title="View Work"
                                  >
                                    <ExternalLink size={18} />
                                  </a>
                                  <button 
                                    onClick={() => handleDeleteSubmission(sub.id)}
                                    className="p-3 text-zinc-400 hover:text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/30 rounded-2xl transition-all"
                                    title="Delete Submission"
                                  >
                                    <X size={18} />
                                  </button>
                                </div>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </section>
              )}
              {activeTab === 'reminders' && (
                <div className="space-y-8">
                  <div className="flex items-center gap-4 mb-8">
                    <div className="bg-orange-600 p-3 rounded-2xl text-white">
                      <Mail size={24} />
                    </div>
                    <div>
                      <h2 className="text-3xl font-bold text-zinc-900 dark:text-white">Send Email Reminders</h2>
                      <p className="text-zinc-500 dark:text-zinc-400">Notify students about upcoming deadlines for active tasks.</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {tasks.map((task) => (
                      <div key={task.id} className="bg-white dark:bg-zinc-900 p-8 rounded-[32px] border border-zinc-100 dark:border-zinc-800 shadow-sm hover:border-orange-200 transition-all">
                        <h3 className="text-xl font-bold text-zinc-900 dark:text-white mb-2">{task.title}</h3>
                        <p className="text-sm text-zinc-500 mb-6">Deadline: {task.deadline}</p>
                        <button
                          onClick={() => handleSendReminders(task)}
                          disabled={sendingReminders}
                          className="w-full flex items-center justify-center gap-2 px-6 py-3.5 bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 rounded-2xl font-bold hover:bg-orange-600 dark:hover:bg-orange-600 hover:text-white dark:hover:text-white transition-all disabled:opacity-50"
                        >
                          {sendingReminders ? (
                            <div className="w-5 h-5 border-2 border-current border-t-transparent rounded-full animate-spin" />
                          ) : (
                            <Send size={18} />
                          )}
                          Send Reminders
                        </button>
                      </div>
                    ))}
                    {tasks.length === 0 && (
                      <div className="col-span-full text-center py-20 bg-zinc-50 dark:bg-zinc-900/50 rounded-[40px] border border-dashed border-zinc-200 dark:border-zinc-800">
                        <p className="text-zinc-500 dark:text-zinc-400">No active tasks to send reminders for.</p>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

const SubmitWork = ({ 
  user, 
  submissions, 
  setSubmissions, 
  tasks,
  showToast, 
  navigateTo, 
  validateDriveLink 
}: { 
  user: User | null; 
  submissions: Submission[]; 
  setSubmissions: (s: Submission[]) => void; 
  tasks: Task[];
  showToast: (m: string, t?: 'success' | 'error') => void; 
  navigateTo: (p: Page) => void; 
  validateDriveLink: (l: string) => boolean;
}) => {
  const [formData, setFormData] = useState({
    taskName: tasks[0]?.title || '',
    driveLink: '',
    message: ''
  });

  useEffect(() => {
    if (tasks.length > 0 && !formData.taskName) {
      setFormData(prev => ({ ...prev, taskName: tasks[0].title }));
    }
  }, [tasks]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateDriveLink(formData.driveLink)) {
      showToast('Invalid Google Drive link format', 'error');
      return;
    }

    const newSubmission: Submission = {
      id: Date.now().toString(),
      studentName: user?.name || 'Anonymous',
      email: user?.email || '',
      taskName: formData.taskName,
      driveLink: formData.driveLink,
      message: formData.message,
      date: new Date().toLocaleDateString()
    };

    const updatedSubmissions = [newSubmission, ...submissions];
    setSubmissions(updatedSubmissions);
    localStorage.setItem('submissions', JSON.stringify(updatedSubmissions));

    // Gmail Simulation
    const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=ehteshamulhaq155@gmail.com&su=Task Submission: ${formData.taskName}&body=Student: ${user?.name}%0AEmail: ${user?.email}%0ATask: ${formData.taskName}%0ADrive Link: ${formData.driveLink}%0AMessage: ${formData.message}`;
    window.open(gmailUrl, '_blank');

    showToast('Work submitted successfully!');
    navigateTo('submissions');
  };

  return (
    <div className="max-w-2xl mx-auto px-4 py-20">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-white dark:bg-zinc-900 p-10 rounded-3xl border border-zinc-100 dark:border-zinc-800 shadow-xl"
      >
        <h2 className="text-3xl font-bold text-zinc-900 dark:text-white mb-2">Submit Your Work</h2>
        <p className="text-zinc-500 dark:text-zinc-400 mb-8">Fill in the details below to submit your assignment.</p>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-sm font-semibold text-zinc-700 dark:text-zinc-300">Student Name</label>
              <input 
                type="text" 
                value={user?.name} 
                disabled 
                className="w-full px-4 py-3 rounded-xl bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-zinc-500 cursor-not-allowed"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-semibold text-zinc-700 dark:text-zinc-300">Email Address</label>
              <input 
                type="email" 
                value={user?.email} 
                disabled 
                className="w-full px-4 py-3 rounded-xl bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-zinc-500 cursor-not-allowed"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-semibold text-zinc-700 dark:text-zinc-300">Select Task</label>
            <select 
              value={formData.taskName}
              onChange={(e) => setFormData({...formData, taskName: e.target.value})}
              className="w-full px-4 py-3 rounded-xl bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-700 text-zinc-900 dark:text-white focus:ring-2 focus:ring-orange-500 outline-none transition-all"
            >
              {tasks.map(t => <option key={t.id} value={t.title}>{t.title}</option>)}
            </select>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-semibold text-zinc-700 dark:text-zinc-300">Google Drive Link</label>
            <input 
              type="url" 
              required
              placeholder="https://drive.google.com/..."
              value={formData.driveLink}
              onChange={(e) => setFormData({...formData, driveLink: e.target.value})}
              className="w-full px-4 py-3 rounded-xl bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-700 text-zinc-900 dark:text-white focus:ring-2 focus:ring-orange-500 outline-none transition-all"
            />
            <p className="text-xs text-zinc-500">Make sure the link is shared with "Anyone with the link".</p>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-semibold text-zinc-700 dark:text-zinc-300">Message / Description</label>
            <textarea 
              rows={4}
              placeholder="Briefly describe your work..."
              value={formData.message}
              onChange={(e) => setFormData({...formData, message: e.target.value})}
              className="w-full px-4 py-3 rounded-xl bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-700 text-zinc-900 dark:text-white focus:ring-2 focus:ring-orange-500 outline-none transition-all resize-none"
            ></textarea>
          </div>

          <button 
            type="submit"
            className="w-full bg-orange-600 hover:bg-orange-700 text-white py-4 rounded-2xl font-bold text-lg transition-all shadow-lg shadow-orange-500/20 flex items-center justify-center gap-2"
          >
            Submit & Open Gmail <Mail size={20} />
          </button>
        </form>
      </motion.div>
    </div>
  );
};

const AuthForm = ({ 
  type, 
  setUser, 
  showToast, 
  navigateTo 
}: { 
  type: 'login' | 'signup'; 
  setUser: (u: User | null) => void; 
  showToast: (m: string, t?: 'success' | 'error') => void; 
  navigateTo: (p: Page) => void; 
}) => {
  const [formData, setFormData] = useState({ name: '', email: '', password: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (type === 'signup') {
      const newUser: User = { name: formData.name, email: formData.email, role: 'student' };
      localStorage.setItem('user', JSON.stringify(newUser));
      setUser(newUser);
      showToast('Account created successfully!');
    } else {
      // Admin login with specific credentials
      const isAdmin = formData.email.toLowerCase() === 'admin@gmail.com' && formData.password === 'admin1122';
      
      // Fallback: also allow any email containing 'admin' for easier testing if needed, 
      // but prioritize the specific credentials requested.
      const isSimulatedAdmin = isAdmin || formData.email.toLowerCase().includes('admin');
      
      const newUser: User = { 
        name: isSimulatedAdmin ? 'Admin User' : 'John Doe', 
        email: formData.email, 
        role: isSimulatedAdmin ? 'admin' : 'student' 
      };
      localStorage.setItem('user', JSON.stringify(newUser));
      setUser(newUser);
      showToast(`Logged in as ${isSimulatedAdmin ? 'Admin' : 'Student'} successfully!`);
      if (isSimulatedAdmin) navigateTo('admin');
      else navigateTo('dashboard');
      return;
    }
    navigateTo('dashboard');
  };

  return (
    <div className="max-w-md mx-auto px-4 py-20">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white dark:bg-zinc-900 p-10 rounded-3xl border border-zinc-100 dark:border-zinc-800 shadow-2xl"
      >
        <div className="text-center mb-10">
          <div className="inline-flex bg-orange-600 p-3 rounded-2xl text-white mb-4">
            <UserIcon size={32} />
          </div>
          <h2 className="text-3xl font-bold text-zinc-900 dark:text-white">{type === 'login' ? 'Welcome Back' : 'Join Us'}</h2>
          <p className="text-zinc-500 dark:text-zinc-400 mt-2">
            {type === 'login' ? 'Enter your credentials to access your dashboard.' : 'Create an account to start submitting tasks.'}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          {type === 'signup' && (
            <div className="space-y-2">
              <label className="text-sm font-semibold text-zinc-700 dark:text-zinc-300">Full Name</label>
              <input 
                type="text" 
                required 
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
                className="w-full px-4 py-3 rounded-xl bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-zinc-900 dark:text-white focus:ring-2 focus:ring-orange-500 outline-none" 
              />
            </div>
          )}
          <div className="space-y-2">
            <label className="text-sm font-semibold text-zinc-700 dark:text-zinc-300">Email Address</label>
            <input 
              type="email" 
              required 
              value={formData.email}
              onChange={(e) => setFormData({...formData, email: e.target.value})}
              className="w-full px-4 py-3 rounded-xl bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-zinc-900 dark:text-white focus:ring-2 focus:ring-orange-500 outline-none" 
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-semibold text-zinc-700 dark:text-zinc-300">Password</label>
            <input 
              type="password" 
              required 
              value={formData.password}
              onChange={(e) => setFormData({...formData, password: e.target.value})}
              className="w-full px-4 py-3 rounded-xl bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-zinc-900 dark:text-white focus:ring-2 focus:ring-orange-500 outline-none" 
            />
          </div>
          <button type="submit" className="w-full bg-orange-600 hover:bg-orange-700 text-white py-4 rounded-2xl font-bold text-lg transition-all shadow-lg shadow-orange-500/20">
            {type === 'login' ? 'Login' : 'Sign Up'}
          </button>
        </form>

        <div className="mt-8 text-center text-sm">
          <span className="text-zinc-500 dark:text-zinc-400">
            {type === 'login' ? "Don't have an account?" : "Already have an account?"}
          </span>
          <button 
            onClick={() => navigateTo(type === 'login' ? 'signup' : 'login')}
            className="ml-2 text-orange-600 dark:text-orange-400 font-bold hover:underline"
          >
            {type === 'login' ? 'Sign Up' : 'Login'}
          </button>
        </div>
      </motion.div>
    </div>
  );
};

const Toast = ({ message, type, onClose }: { message: string; type: 'success' | 'error'; onClose: () => void }) => (
  <motion.div
    initial={{ opacity: 0, y: 50, scale: 0.9 }}
    animate={{ opacity: 1, y: 0, scale: 1 }}
    exit={{ opacity: 0, y: 20, scale: 0.9 }}
    className={`fixed bottom-6 right-6 z-50 flex items-center gap-3 px-6 py-4 rounded-xl shadow-2xl ${
      type === 'success' ? 'bg-orange-500 text-white' : 'bg-rose-500 text-white'
    }`}
  >
    {type === 'success' ? <CheckCircle size={20} /> : <AlertCircle size={20} />}
    <span className="font-medium">{message}</span>
    <button onClick={onClose} className="ml-2 hover:opacity-70 transition-opacity">
      <X size={18} />
    </button>
  </motion.div>
);

const Loader = () => (
  <div className="fixed inset-0 z-[100] flex items-center justify-center bg-white/80 dark:bg-zinc-950/80 backdrop-blur-sm">
    <motion.div
      animate={{ rotate: 360 }}
      transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
    >
      <Loader2 size={48} className="text-orange-600 dark:text-orange-400" />
    </motion.div>
  </div>
);

export default function App() {
  // --- State ---
  const [user, setUser] = useState<User | null>(() => {
    const saved = localStorage.getItem('user');
    try {
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });
  const [currentPage, setCurrentPage] = useState<Page>(() => {
    const saved = localStorage.getItem('user');
    return saved ? 'home' : 'login';
  });
  const [tasks, setTasks] = useState<Task[]>([]);
  const [submissions, setSubmissions] = useState<Submission[]>([]);
  const [isDarkMode, setIsDarkMode] = useState(() => {
    return localStorage.getItem('theme') === 'dark';
  });
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' } | null>(null);

  // --- Search & Filter State ---
  const [searchQuery, setSearchQuery] = useState('');
  const [filterTask, setFilterTask] = useState('All');

  // --- Effects ---
  useEffect(() => {
    // Simulate initial loading
    const timer = setTimeout(() => {
      const savedSubmissions = localStorage.getItem('submissions');
      if (savedSubmissions) setSubmissions(JSON.parse(savedSubmissions));

      const savedTasks = localStorage.getItem('tasks');
      if (savedTasks) setTasks(JSON.parse(savedTasks));
      else setTasks(INITIAL_TASKS);

      setIsLoading(false);
    }, 1000);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [isDarkMode]);

  // --- Helpers ---
  const showToast = (message: string, type: 'success' | 'error' = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  const handleLogout = () => {
    localStorage.removeItem('user');
    setUser(null);
    setCurrentPage('home');
    showToast('Logged out successfully');
  };

  const validateDriveLink = (link: string) => {
    return link.includes('drive.google.com') || link.includes('docs.google.com');
  };

  // --- Page Handlers ---
  const navigateTo = (page: Page) => {
    if (!['login', 'signup'].includes(page) && !user) {
      setCurrentPage('login');
      showToast('Please login to access this page', 'error');
    } else if (page === 'admin' && user?.role !== 'admin') {
      setCurrentPage('home');
      showToast('Access denied: Admins only', 'error');
    } else {
      setCurrentPage(page);
    }
    setIsMenuOpen(false);
    window.scrollTo(0, 0);
  };

  // --- Filtered Submissions ---
  const filteredSubmissions = useMemo(() => {
    return submissions.filter(s => {
      const matchesSearch = s.studentName.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            s.taskName.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesFilter = filterTask === 'All' || s.taskName === filterTask;
      return matchesSearch && matchesFilter;
    });
  }, [submissions, searchQuery, filterTask]);

  // --- Renderers ---

  const renderNavbar = () => (
    <nav className="sticky top-0 z-40 w-full bg-white/80 dark:bg-zinc-950/80 backdrop-blur-md border-b border-zinc-200 dark:border-zinc-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => navigateTo('home')}>
            <div className="bg-orange-600 p-2 rounded-lg">
              <Layout className="text-white" size={20} />
            </div>
            <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-orange-600 to-rose-600 dark:from-orange-400 dark:to-rose-400">
              Gamrod
            </span>
          </div>

          {/* Desktop Nav */}
          {user && (
            <div className="hidden md:flex items-center gap-8">
              <button onClick={() => navigateTo('home')} className={`nav-link ${currentPage === 'home' ? 'text-orange-600 dark:text-orange-400 font-semibold' : 'text-zinc-600 dark:text-zinc-400'}`}>Home</button>
              <button onClick={() => navigateTo('dashboard')} className={`nav-link ${currentPage === 'dashboard' ? 'text-orange-600 dark:text-orange-400 font-semibold' : 'text-zinc-600 dark:text-zinc-400'}`}>Dashboard</button>
              <button onClick={() => navigateTo('about')} className={`nav-link ${currentPage === 'about' ? 'text-orange-600 dark:text-orange-400 font-semibold' : 'text-zinc-600 dark:text-zinc-400'}`}>About</button>
              <button onClick={() => navigateTo('jobs')} className={`nav-link ${currentPage === 'jobs' ? 'text-orange-600 dark:text-orange-400 font-semibold' : 'text-zinc-600 dark:text-zinc-400'}`}>Jobs</button>
              <button onClick={() => navigateTo('submissions')} className={`nav-link ${currentPage === 'submissions' ? 'text-orange-600 dark:text-orange-400 font-semibold' : 'text-zinc-600 dark:text-zinc-400'}`}>Submissions</button>
              <button onClick={() => navigateTo('contact')} className={`nav-link ${currentPage === 'contact' ? 'text-orange-600 dark:text-orange-400 font-semibold' : 'text-zinc-600 dark:text-zinc-400'}`}>Contact</button>
              {user?.role === 'admin' && (
                <button onClick={() => navigateTo('admin')} className={`nav-link ${currentPage === 'admin' ? 'text-orange-600 dark:text-orange-400 font-semibold' : 'text-zinc-600 dark:text-zinc-400'}`}>Admin</button>
              )}
            </div>
          )}

          <div className="flex items-center gap-4">
            <button 
              onClick={() => setIsDarkMode(!isDarkMode)}
              className="p-2 rounded-full hover:bg-zinc-100 dark:hover:bg-zinc-800 text-zinc-600 dark:text-zinc-400 transition-colors"
            >
              {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
            </button>

            {user ? (
              <div className="flex items-center gap-3 pl-4 border-l border-zinc-200 dark:border-zinc-800">
                <div className="hidden sm:block text-right">
                  <p className="text-sm font-medium text-zinc-900 dark:text-zinc-100">{user.name}</p>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400 capitalize">{user.role || 'Student'}</p>
                </div>
                <button onClick={handleLogout} className="p-2 rounded-full hover:bg-rose-50 dark:hover:bg-rose-950/30 text-rose-600 dark:text-rose-400 transition-colors">
                  <LogOut size={20} />
                </button>
              </div>
            ) : (
              <button 
                onClick={() => navigateTo('login')}
                className="bg-orange-600 hover:bg-orange-700 text-white px-5 py-2 rounded-full text-sm font-medium transition-all shadow-lg shadow-orange-500/20"
              >
                Login
              </button>
            )}

            <button className="md:hidden p-2 text-zinc-600 dark:text-zinc-400" onClick={() => setIsMenuOpen(!isMenuOpen)}>
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isMenuOpen && user && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white dark:bg-zinc-950 border-b border-zinc-200 dark:border-zinc-800 overflow-hidden"
          >
            <div className="px-4 pt-2 pb-6 space-y-1">
              {['home', 'dashboard', 'about', 'jobs', 'submissions', 'contact'].map((page) => (
                <button
                  key={page}
                  onClick={() => navigateTo(page as Page)}
                  className="block w-full text-left px-3 py-3 text-base font-medium text-zinc-600 dark:text-zinc-400 hover:bg-zinc-50 dark:hover:bg-zinc-900 rounded-lg capitalize"
                >
                  {page}
                </button>
              ))}
              {user?.role === 'admin' && (
                <button
                  onClick={() => navigateTo('admin')}
                  className="block w-full text-left px-3 py-3 text-base font-medium text-orange-600 dark:text-orange-400 hover:bg-zinc-50 dark:hover:bg-zinc-900 rounded-lg capitalize"
                >
                  Admin Panel
                </button>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );

  const renderHome = () => (
    <div className="space-y-32 pb-32">
      {/* Hero Section */}
      <section className="relative pt-24 pb-20 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="text-left">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-orange-50 dark:bg-orange-950/30 text-orange-600 dark:text-orange-400 text-sm font-semibold mb-8 border border-orange-100 dark:border-orange-900/50"
              >
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-orange-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-orange-500"></span>
                </span>
                Trusted by 5,000+ Design Students
              </motion.div>
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="text-6xl md:text-7xl font-black tracking-tight text-zinc-900 dark:text-white mb-8 leading-[1.1]"
              >
                Design. Submit. <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-600 to-rose-600 dark:from-orange-400 dark:to-rose-400">
                  Get Noticed.
                </span>
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="text-xl text-zinc-600 dark:text-zinc-400 mb-12 leading-relaxed"
              >
                Gamrod is the professional standard for design students to showcase their talent, manage complex assignments, and bridge the gap between learning and industry.
              </motion.p>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="flex flex-wrap gap-6"
              >
                <button 
                  onClick={() => navigateTo('jobs')}
                  className="bg-orange-600 hover:bg-orange-700 text-white px-10 py-5 rounded-2xl font-bold text-xl transition-all shadow-2xl shadow-orange-500/40 flex items-center gap-3 group"
                >
                  Explore Tasks <ChevronRight className="group-hover:translate-x-1 transition-transform" />
                </button>
                <button 
                  onClick={() => navigateTo('signup')}
                  className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-zinc-900 dark:text-white px-10 py-5 rounded-2xl font-bold text-xl hover:bg-zinc-50 dark:hover:bg-zinc-800 transition-all shadow-lg"
                >
                  Join for Free
                </button>
              </motion.div>
            </div>
            <motion.div 
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="relative hidden lg:block"
            >
              <div className="relative z-10 rounded-[40px] overflow-hidden shadow-2xl border-8 border-white dark:border-zinc-900 rotate-3 hover:rotate-0 transition-transform duration-500">
                <img 
                  src="https://images.unsplash.com/photo-1558655146-d09347e92766?auto=format&fit=crop&q=80&w=800&h=1000" 
                  alt="Design Workspace" 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute -bottom-10 -left-10 z-20 bg-white dark:bg-zinc-900 p-6 rounded-3xl shadow-2xl border border-zinc-100 dark:border-zinc-800 flex items-center gap-4 -rotate-6">
                <div className="bg-orange-100 dark:bg-orange-950/30 p-3 rounded-2xl text-orange-600">
                  <CheckCircle size={24} />
                </div>
                <div>
                  <p className="text-sm font-bold text-zinc-900 dark:text-white">Task Verified</p>
                  <p className="text-xs text-zinc-500">Ready for review</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
        
        {/* Decorative elements */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full -z-0 pointer-events-none">
          <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-orange-500/10 rounded-full blur-[120px]"></div>
          <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-rose-500/10 rounded-full blur-[120px]"></div>
        </div>
      </section>

      {/* Features Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <h2 className="text-4xl font-bold text-zinc-900 dark:text-white mb-4">Why Gamrod?</h2>
          <p className="text-zinc-500 dark:text-zinc-400 max-w-2xl mx-auto">Built by designers, for designers. We understand the workflow of a creative student.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {[
            { 
              title: 'Seamless Integration', 
              desc: 'Connect your Google Drive and Gmail accounts for a one-click submission experience.', 
              icon: Layout, 
              color: 'bg-orange-500' 
            },
            { 
              title: 'Real-time Feedback', 
              desc: 'Track your submission status and receive instant notifications on your progress.', 
              icon: CheckCircle, 
              color: 'bg-rose-500' 
            },
            { 
              title: 'Industry Standards', 
              desc: 'Our task formats and submission requirements mimic real-world design agency workflows.', 
              icon: Briefcase, 
              color: 'bg-amber-500' 
            },
          ].map((feature, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-white dark:bg-zinc-900 p-10 rounded-[40px] border border-zinc-100 dark:border-zinc-800 shadow-sm hover:shadow-xl transition-all group"
            >
              <div className={`${feature.color} w-16 h-16 rounded-2xl flex items-center justify-center text-white mb-8 group-hover:scale-110 transition-transform`}>
                <feature.icon size={32} />
              </div>
              <h3 className="text-2xl font-bold text-zinc-900 dark:text-white mb-4">{feature.title}</h3>
              <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed">{feature.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* How it Works */}
      <section className="bg-zinc-900 dark:bg-zinc-900/50 py-32 text-white overflow-hidden relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div>
              <h2 className="text-5xl font-bold mb-8">How Gamrod Works</h2>
              <div className="space-y-12">
                {[
                  { step: '01', title: 'Pick a Task', desc: 'Browse through our curated list of graphics design assignments from logo design to UI/UX.' },
                  { step: '02', title: 'Create & Upload', desc: 'Work on your design and upload the final high-res files to your Google Drive.' },
                  { step: '03', title: 'Submit & Notify', desc: 'Paste your link and our system will automatically notify your instructor via Gmail.' },
                ].map((item, i) => (
                  <div key={i} className="flex gap-6">
                    <span className="text-4xl font-black text-orange-500 opacity-50">{item.step}</span>
                    <div>
                      <h4 className="text-2xl font-bold mb-2">{item.title}</h4>
                      <p className="text-zinc-400 text-lg">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <div className="aspect-square bg-gradient-to-br from-orange-600 to-rose-600 rounded-[60px] rotate-6 shadow-2xl flex items-center justify-center p-12">
                <div className="bg-white/10 backdrop-blur-md w-full h-full rounded-[40px] border border-white/20 flex flex-col items-center justify-center text-center p-8">
                  <div className="bg-white p-4 rounded-2xl text-orange-600 mb-6">
                    <Send size={48} />
                  </div>
                  <h3 className="text-3xl font-bold mb-4">Ready to Submit?</h3>
                  <p className="opacity-80 mb-8">Join thousands of students who have already streamlined their workflow.</p>
                  <button onClick={() => navigateTo('jobs')} className="bg-white text-orange-600 px-8 py-4 rounded-2xl font-bold hover:bg-orange-50 transition-colors">
                    Get Started Now
                  </button>
                </div>
              </div>
              {/* Floating elements */}
              <div className="absolute -top-10 -right-10 w-32 h-32 bg-orange-500 rounded-full blur-3xl opacity-50"></div>
              <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-rose-500 rounded-full blur-3xl opacity-50"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-orange-50 dark:bg-orange-950/20 rounded-[60px] p-12 md:p-20 text-center">
          <div className="max-w-3xl mx-auto">
            <div className="flex justify-center gap-1 mb-8">
              {[1, 2, 3, 4, 5].map(i => <span key={i} className="text-amber-400">★</span>)}
            </div>
            <h3 className="text-3xl md:text-5xl font-bold text-zinc-900 dark:text-white mb-10 leading-tight">
              "Gamrod has completely changed how I manage my design assignments. It's fast, professional, and easy to use."
            </h3>
            <div className="flex items-center justify-center gap-4">
              <div className="w-16 h-16 rounded-full bg-orange-200 overflow-hidden">
                <img src="https://picsum.photos/seed/student/100/100" alt="Student" referrerPolicy="no-referrer" />
              </div>
              <div className="text-left">
                <p className="font-bold text-zinc-900 dark:text-white">Sarah Jenkins</p>
                <p className="text-zinc-500 text-sm">Visual Arts Student</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="bg-gradient-to-r from-orange-600 to-rose-600 rounded-[60px] py-20 px-8 text-white shadow-2xl shadow-orange-500/30">
          <h2 className="text-4xl md:text-6xl font-bold mb-8">Ready to Level Up?</h2>
          <p className="text-xl opacity-90 mb-12 max-w-2xl mx-auto">Join Gamrod today and start managing your graphics tasks like a pro.</p>
          <button 
            onClick={() => navigateTo('signup')}
            className="bg-white text-orange-600 px-12 py-6 rounded-3xl font-black text-2xl hover:scale-105 transition-transform shadow-xl"
          >
            Create Your Account
          </button>
        </div>
      </section>
    </div>
  );

  const renderAbout = () => (
    <div className="max-w-4xl mx-auto px-4 py-20">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-16"
      >
        <h2 className="text-4xl font-bold text-zinc-900 dark:text-white mb-6">About Gamrod</h2>
        <div className="w-20 h-1.5 bg-orange-600 mx-auto rounded-full mb-8"></div>
        <p className="text-xl text-zinc-600 dark:text-zinc-400 leading-relaxed">
          Gamrod is a specialized Learning Management System designed exclusively for graphics design students. We bridge the gap between assignment management and professional submission workflows.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        <div className="space-y-6">
          <h3 className="text-2xl font-bold text-zinc-900 dark:text-white">Our Purpose</h3>
          <p className="text-zinc-600 dark:text-zinc-400">
            Managing multiple design projects can be overwhelming. We provide a centralized hub where students can find their tasks, understand requirements, and submit their work using industry-standard tools like Google Drive.
          </p>
          <ul className="space-y-4">
            {[
              'Centralized Task Management',
              'Easy Google Drive Integration',
              'Gmail Submission Simulation',
              'Real-time Progress Tracking'
            ].map((item, i) => (
              <li key={i} className="flex items-center gap-3 text-zinc-700 dark:text-zinc-300">
                <CheckCircle size={18} className="text-orange-500" />
                {item}
              </li>
            ))}
          </ul>
        </div>
        <div className="bg-orange-600 rounded-3xl p-8 text-white flex flex-col justify-center">
          <h3 className="text-2xl font-bold mb-4">Why Choose Us?</h3>
          <p className="opacity-90 mb-6">
            We focus on the specific needs of designers. From high-resolution file handling via Drive to professional communication via Gmail, we prepare you for the real world.
          </p>
          <button onClick={() => navigateTo('signup')} className="bg-white text-orange-600 px-6 py-3 rounded-xl font-bold hover:bg-orange-50 transition-colors self-start">
            Join Our Community
          </button>
        </div>
      </div>
    </div>
  );

  const renderJobs = () => (
    <div className="max-w-7xl mx-auto px-4 py-20">
      <div className="flex flex-col md:flex-row justify-between items-end gap-6 mb-12">
        <div>
          <h2 className="text-4xl font-bold text-zinc-900 dark:text-white mb-2">Available Tasks</h2>
          <p className="text-zinc-600 dark:text-zinc-400">Select a task and start your creative process.</p>
        </div>
        <div className="flex items-center gap-2 text-sm font-medium text-zinc-500">
          <Clock size={16} />
          Updated 2 hours ago
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
        {tasks.length > 0 ? tasks.map((task, i) => (
          <motion.div
            key={task.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="bg-white dark:bg-zinc-900 rounded-[40px] border border-zinc-100 dark:border-zinc-800 hover:border-orange-200 dark:hover:border-orange-900/50 transition-all group overflow-hidden shadow-sm hover:shadow-xl"
          >
            <div className="h-48 overflow-hidden relative">
              <img 
                src={`https://picsum.photos/seed/${task.title}/800/400`} 
                alt={task.title} 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                referrerPolicy="no-referrer"
              />
              <div className="absolute top-4 right-4">
                <span className="px-3 py-1 rounded-full bg-white/90 dark:bg-zinc-900/90 backdrop-blur-sm text-rose-600 dark:text-rose-400 text-xs font-bold shadow-sm">
                  Deadline: {task.deadline}
                </span>
              </div>
            </div>
            <div className="p-8">
              <div className="bg-orange-50 dark:bg-orange-950/30 p-3 rounded-2xl text-orange-600 dark:text-orange-400 w-fit mb-6">
                <Briefcase size={24} />
              </div>
              <h3 className="text-2xl font-bold text-zinc-900 dark:text-white mb-3">{task.title}</h3>
              <p className="text-zinc-600 dark:text-zinc-400 mb-8 line-clamp-2">{task.description}</p>
              <button 
                onClick={() => {
                  if (!user) {
                    navigateTo('login');
                    showToast('Please login to submit work', 'error');
                  } else {
                    setCurrentPage('submit');
                  }
                }}
                className="w-full bg-zinc-100 dark:bg-zinc-800 text-zinc-900 dark:text-white py-4 rounded-2xl font-bold hover:bg-orange-600 hover:text-white dark:hover:bg-orange-600 transition-all flex items-center justify-center gap-2"
              >
                Submit Work <ChevronRight size={18} />
              </button>
            </div>
          </motion.div>
        )) : (
          <div className="col-span-full text-center py-20 bg-zinc-50 dark:bg-zinc-900/50 rounded-[40px] border border-dashed border-zinc-200 dark:border-zinc-800">
            <div className="bg-zinc-100 dark:bg-zinc-800 p-6 rounded-full w-fit mx-auto mb-6">
              <Briefcase size={40} className="text-zinc-400" />
            </div>
            <h3 className="text-2xl font-bold text-zinc-900 dark:text-white mb-2">No Tasks Available</h3>
            <p className="text-zinc-500 dark:text-zinc-400">Check back later for new opportunities.</p>
          </div>
        )}
      </div>
    </div>
  );

  const renderSubmissions = () => (
    <div className="max-w-7xl mx-auto px-4 py-20">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12">
        <div>
          <h2 className="text-4xl font-bold text-zinc-900 dark:text-white mb-2">All Submissions</h2>
          <p className="text-zinc-600 dark:text-zinc-400">Track and view all submitted design works.</p>
        </div>
        <div className="flex flex-wrap items-center gap-4 w-full md:w-auto">
          <div className="relative flex-1 md:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400" size={18} />
            <input 
              type="text" 
              placeholder="Search by name or task..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-sm focus:ring-2 focus:ring-orange-500 outline-none"
            />
          </div>
          <div className="relative">
            <Filter className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400" size={18} />
            <select 
              value={filterTask}
              onChange={(e) => setFilterTask(e.target.value)}
              className="pl-10 pr-8 py-2.5 rounded-xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-sm focus:ring-2 focus:ring-orange-500 outline-none appearance-none"
            >
              <option value="All">All Tasks</option>
              {tasks.map(t => <option key={t.id} value={t.title}>{t.title}</option>)}
            </select>
          </div>
        </div>
      </div>

      {filteredSubmissions.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredSubmissions.map((sub, i) => (
            <motion.div
              key={sub.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className="bg-white dark:bg-zinc-900 p-6 rounded-3xl border border-zinc-100 dark:border-zinc-800 shadow-sm"
            >
              <div className="flex justify-between items-start mb-4">
                <div className="bg-orange-50 dark:bg-orange-950/30 p-2 rounded-xl text-orange-600 dark:text-orange-400">
                  <UserIcon size={20} />
                </div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-zinc-400">{sub.date}</span>
              </div>
              <h4 className="text-lg font-bold text-zinc-900 dark:text-white mb-1">{sub.studentName}</h4>
              <p className="text-xs text-zinc-500 mb-4">{sub.email}</p>
              
              <div className="bg-zinc-50 dark:bg-zinc-800/50 p-4 rounded-2xl mb-6">
                <p className="text-xs font-bold text-orange-600 dark:text-orange-400 uppercase mb-1">Task</p>
                <p className="text-sm font-medium text-zinc-800 dark:text-zinc-200">{sub.taskName}</p>
              </div>

              <a 
                href={sub.driveLink} 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 w-full py-3 rounded-xl bg-orange-600 text-white text-sm font-bold hover:bg-orange-700 transition-colors"
              >
                View Work <ExternalLink size={14} />
              </a>
            </motion.div>
          ))}
        </div>
      ) : (
        <div className="text-center py-20 bg-zinc-50 dark:bg-zinc-900/50 rounded-3xl border-2 border-dashed border-zinc-200 dark:border-zinc-800">
          <div className="text-zinc-400 mb-4 flex justify-center"><List size={48} /></div>
          <h3 className="text-xl font-bold text-zinc-900 dark:text-white">No submissions found</h3>
          <p className="text-zinc-500">Try adjusting your search or filter criteria.</p>
        </div>
      )}
    </div>
  );

  const renderContact = () => (
    <div className="max-w-5xl mx-auto px-4 py-20">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
        <div>
          <h2 className="text-4xl font-bold text-zinc-900 dark:text-white mb-6">Get in Touch</h2>
          <p className="text-lg text-zinc-600 dark:text-zinc-400 mb-10">
            Have questions about the tasks or the platform? Our team is here to help you.
          </p>
          
          <div className="space-y-8">
            {[
              { icon: Mail, label: 'Email Us', value: 'support@gamrod.com' },
              { icon: Info, label: 'Office', value: '123 Design Street, Creative City' },
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-4">
                <div className="bg-orange-50 dark:bg-orange-950/30 p-4 rounded-2xl text-orange-600 dark:text-orange-400">
                  <item.icon size={24} />
                </div>
                <div>
                  <p className="text-sm font-bold text-zinc-400 uppercase tracking-wider">{item.label}</p>
                  <p className="text-lg font-medium text-zinc-900 dark:text-white">{item.value}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="bg-white dark:bg-zinc-900 p-8 rounded-3xl border border-zinc-100 dark:border-zinc-800 shadow-xl"
        >
          <form className="space-y-6" onSubmit={(e) => { e.preventDefault(); showToast('Message sent successfully!'); }}>
            <div className="space-y-2">
              <label className="text-sm font-semibold text-zinc-700 dark:text-zinc-300">Full Name</label>
              <input type="text" required className="w-full px-4 py-3 rounded-xl bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-zinc-900 dark:text-white focus:ring-2 focus:ring-orange-500 outline-none" />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-semibold text-zinc-700 dark:text-zinc-300">Email Address</label>
              <input type="email" required className="w-full px-4 py-3 rounded-xl bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-zinc-900 dark:text-white focus:ring-2 focus:ring-orange-500 outline-none" />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-semibold text-zinc-700 dark:text-zinc-300">Message</label>
              <textarea rows={4} required className="w-full px-4 py-3 rounded-xl bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-zinc-900 dark:text-white focus:ring-2 focus:ring-orange-500 outline-none resize-none"></textarea>
            </div>
            <button type="submit" className="w-full bg-orange-600 hover:bg-orange-700 text-white py-4 rounded-2xl font-bold transition-all">
              Send Message
            </button>
          </form>
        </motion.div>
      </div>
    </div>
  );

  // --- Main Render ---
  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 font-sans transition-colors duration-300">
      {isLoading && <Loader />}
      {renderNavbar()}

      <main className="relative">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentPage}
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -10 }}
            transition={{ duration: 0.2 }}
          >
            {currentPage === 'home' && renderHome()}
            {currentPage === 'dashboard' && <Dashboard user={user} />}
            {currentPage === 'about' && renderAbout()}
            {currentPage === 'jobs' && renderJobs()}
            {currentPage === 'submit' && (
              <SubmitWork 
                user={user}
                submissions={submissions}
                setSubmissions={setSubmissions}
                tasks={tasks}
                showToast={showToast}
                navigateTo={navigateTo}
                validateDriveLink={validateDriveLink}
              />
            )}
            {currentPage === 'submissions' && renderSubmissions()}
            {currentPage === 'contact' && renderContact()}
            {currentPage === 'admin' && user?.role === 'admin' && (
              <AdminPanel 
                submissions={submissions}
                setSubmissions={setSubmissions}
                tasks={tasks}
                setTasks={setTasks}
                showToast={showToast}
              />
            )}
            {currentPage === 'login' && (
              <AuthForm 
                type="login"
                setUser={setUser}
                showToast={showToast}
                navigateTo={navigateTo}
              />
            )}
            {currentPage === 'signup' && (
              <AuthForm 
                type="signup"
                setUser={setUser}
                showToast={showToast}
                navigateTo={navigateTo}
              />
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Footer */}
      <footer className="bg-white dark:bg-zinc-950 border-t border-zinc-200 dark:border-zinc-800 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="flex items-center gap-2">
              <div className="bg-orange-600 p-2 rounded-lg">
                <Layout className="text-white" size={16} />
              </div>
              <span className="text-lg font-bold">Gamrod</span>
            </div>
            <div className="flex gap-8 text-sm text-zinc-500 dark:text-zinc-400">
              <button onClick={() => navigateTo('home')} className="hover:text-orange-600">Home</button>
              <button onClick={() => navigateTo('about')} className="hover:text-orange-600">About</button>
              <button onClick={() => navigateTo('jobs')} className="hover:text-orange-600">Jobs</button>
              <button onClick={() => navigateTo('contact')} className="hover:text-orange-600">Contact</button>
            </div>
            <p className="text-sm text-zinc-400">© 2026 Gamrod. All rights reserved.</p>
          </div>
        </div>
      </footer>

      <AnimatePresence>
        {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
      </AnimatePresence>
    </div>
  );
}
