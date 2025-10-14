import { 
  Bell, UserCircle, TrendingUp, TrendingDown, AlertTriangle, 
  Activity, Calendar, DollarSign, Clock, Target, Zap, 
  Filter, Download, RefreshCw, Settings, Eye, BarChart3,
  PieChart as PieChartIcon, LineChart as LineChartIcon,
  IndianRupee
} from "lucide-react";
import { useState, useEffect } from "react";
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend,
  BarChart, Bar, PieChart, Pie, Cell, ResponsiveContainer, AreaChart, Area,
  ComposedChart, ReferenceLine
} from "recharts";

export default function Dashboard() {
  const [showAlert, setShowAlert] = useState(true);
  const [selectedTimeRange, setSelectedTimeRange] = useState('6M');
  const [selectedView, setSelectedView] = useState('overview');
  const [isRefreshing, setIsRefreshing] = useState(false);

  // Enhanced data with more realistic and detailed information
  const costData = [
    { month: 'Jan', predicted: 45, actual: 42, budget: 48, variance: -7.7 },
    { month: 'Feb', predicted: 52, actual: 58, budget: 55, variance: 3.4 },
    { month: 'Mar', predicted: 58, actual: 61, budget: 62, variance: -3.1 },
    { month: 'Apr', predicted: 65, actual: 63, budget: 68, variance: -7.4 },
    { month: 'May', predicted: 72, actual: 75, budget: 78, variance: -2.7 },
    { month: 'Jun', predicted: 80, actual: 85, budget: 88, variance: -2.5 },
    { month: 'Jul', predicted: 88, actual: 92, budget: 95, variance: -1.8 },
    { month: 'Aug', predicted: 95, actual: 98, budget: 102, variance: -2.1 },
  ];

  const projectsData = [
    { type: 'Substation', count: 40, completed: 32, inProgress: 8, delayed: 2 },
    { type: 'Overhead Line', count: 30, completed: 24, inProgress: 4, delayed: 3 },
    { type: 'Underground Cable', count: 25, completed: 18, inProgress: 5, delayed: 2 },
    { type: 'Renewable Integration', count: 10, completed: 8, inProgress: 2, delayed: 0 },
    { type: 'Grid Modernization', count: 15, completed: 10, inProgress: 3, delayed: 2 },
  ];

  const riskData = [
    { name: 'High Risk', value: 20, color: '#FF4D4F' },
    { name: 'Medium Risk', value: 50, color: '#FFA500' },
    { name: 'Low Risk', value: 30, color: '#4CAF50' },
  ];

  const performanceData = [
    { metric: 'Cost Accuracy', current: 87.3, target: 90, trend: -2.1 },
    { metric: 'Timeline Accuracy', current: 82.7, target: 85, trend: 3.2 },
    { metric: 'Quality Score', current: 94.1, target: 95, trend: 1.8 },
    { metric: 'Safety Index', current: 98.5, target: 99, trend: 0.5 },
  ];

  const recentActivities = [
    { id: 1, type: 'cost', message: 'Delhi Substation Phase II - Budget approved', time: '2 hours ago', status: 'success' },
    { id: 2, type: 'timeline', message: 'Mumbai Grid Expansion - Milestone achieved 2 days early', time: '4 hours ago', status: 'success' },
    { id: 3, type: 'risk', message: 'Bangalore Underground Cable - Risk assessment updated', time: '6 hours ago', status: 'warning' },
    { id: 4, type: 'quality', message: 'Chennai Transmission Line - Quality inspection passed', time: '8 hours ago', status: 'success' },
    { id: 5, type: 'budget', message: 'Pune Grid Modernization - Additional funding requested', time: '1 day ago', status: 'info' },
  ];

  const topProjects = [
    { name: 'Delhi Apex Transmission Line', progress: 85, budget: 450, spent: 382, risk: 'Medium' },
    { name: 'Mumbai Grid Expansion', progress: 92, budget: 320, spent: 294, risk: 'Low' },
    { name: 'Bangalore Underground Cable', progress: 68, budget: 280, spent: 190, risk: 'High' },
    { name: 'Chennai Substation Modernization', progress: 45, budget: 180, spent: 81, risk: 'Low' },
    { name: 'Pune Renewable Integration', progress: 78, budget: 220, spent: 171, risk: 'Medium' },
  ];

  const COLORS = ['#FF4D4F', '#FFA500', '#4CAF50'];

  const handleRefresh = () => {
    setIsRefreshing(true);
    setTimeout(() => setIsRefreshing(false), 1500);
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'success': return 'text-green-600 bg-green-50';
      case 'warning': return 'text-yellow-600 bg-yellow-50';
      case 'info': return 'text-blue-600 bg-blue-50';
      default: return 'text-gray-600 bg-gray-50';
    }
  };

  const getRiskColor = (risk) => {
    switch (risk) {
      case 'High': return 'text-red-600 bg-red-50 border-red-200';
      case 'Medium': return 'text-yellow-600 bg-yellow-50 border-yellow-200';
      case 'Low': return 'text-green-600 bg-green-50 border-green-200';
      default: return 'text-gray-600 bg-gray-50 border-gray-200';
    }
  };

  return (
    <div className="flex flex-col w-full h-screen bg-gray-50">
      {/* Clean Top Navbar */}
      <div className="flex justify-between items-center bg-gradient-to-r from-blue-50 to-indigo-50 shadow-xl px-8 py-5 sticky top-0 z-50 border-b-2 border-blue-100">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-blue-600 rounded-xl shadow-lg">
              <Zap className="text-white" size={28} />
            </div>
            <div>
              <h1 className="font-bold text-2xl text-gray-800">
                PowerGrid AI Dashboard
              </h1>
              <p className="text-sm text-gray-600">Real-time Project Intelligence</p>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <button 
            onClick={handleRefresh}
            disabled={isRefreshing}
            className="p-3 rounded-xl hover:bg-white/50 transition-all duration-200 disabled:opacity-50 group"
            title="Refresh Data"
          >
            <RefreshCw size={20} className={`text-blue-600 ${isRefreshing ? 'animate-spin' : 'group-hover:rotate-180'} transition-transform duration-300`} />
          </button>
          <button className="p-3 rounded-xl hover:bg-white/50 transition-all duration-200 group" title="Export Data">
            <Download size={20} className="text-blue-600 group-hover:scale-110 transition-transform duration-200" />
          </button>
          <button className="relative p-3 rounded-xl hover:bg-white/50 transition-all duration-200 group" title="Notifications">
            <Bell size={20} className="text-blue-600 group-hover:scale-110 transition-transform duration-200" />
            <span className="absolute -top-1 -right-1 bg-gradient-to-r from-red-500 to-pink-500 text-white text-xs px-2 py-1 rounded-full shadow-lg animate-pulse">3</span>
          </button>
          <div className="flex items-center gap-3 bg-white/80 backdrop-blur-sm rounded-2xl px-4 py-2 shadow-lg hover:bg-white transition-all duration-200 cursor-pointer">
            <div className="p-2 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-full">
              <UserCircle size={24} className="text-white" />
            </div>
            <div className="hidden md:block text-left">
              <p className="text-sm font-semibold text-gray-800">POWERGRID Admin</p>
              <p className="text-xs text-gray-600">Senior Project Manager</p>
            </div>
          </div>
        </div>
      </div>

      {/* Enhanced Alert Section */}
      {showAlert && (
        <div className="bg-gradient-to-r from-orange-100 via-red-50 to-orange-100 border-l-6 border-orange-500 text-orange-900 p-6 mx-6 my-4 rounded-2xl flex justify-between items-center shadow-2xl transition-all duration-500 backdrop-blur-sm">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-gradient-to-br from-orange-500 to-red-500 rounded-2xl shadow-lg">
              <AlertTriangle className="text-white" size={24} />
            </div>
            <div>
              <h3 className="text-lg font-bold text-orange-900 mb-2">High Risk Alert: 3 projects require immediate attention</h3>
              <div className="space-y-1 text-sm text-orange-800">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                  <span><strong>Bangalore Underground Cable:</strong> 18% cost overrun</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
                  <span><strong>Delhi Substation Phase II:</strong> Timeline delay risk</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
                  <span><strong>Pune Grid Modernization:</strong> Resource constraints</span>
                </div>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button className="px-4 py-2 bg-gradient-to-r from-orange-600 to-red-600 text-white text-sm font-semibold rounded-xl hover:from-orange-700 hover:to-red-700 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:scale-105">
              Take Action
            </button>
            <button onClick={() => setShowAlert(false)} className="p-2 text-orange-600 hover:text-orange-800 hover:bg-white/50 rounded-xl transition-all duration-200 group" title="Close Alert">
              <div className="relative">
                <Eye size={20} className="group-hover:opacity-0 transition-opacity duration-200" />
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                  <span className="text-lg font-bold">×</span>
                </div>
              </div>
            </button>
          </div>
        </div>
      )}

      {/* Main Content */}
      <div className="grid grid-cols-12 gap-8 p-8 flex-1 overflow-y-auto bg-gradient-to-br from-gray-50 via-blue-50/30 to-indigo-50/20">
        {/* Enhanced Summary Cards */}
        <div className="col-span-12 grid grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {[
          { 
            label: "Active Projects", 
            value: "95", 
              subtitle: "12 completed this month",
              color: "bg-gradient-to-br from-blue-50 to-blue-100", 
              textColor: "text-blue-700",
              icon: <Activity className="text-blue-600" size={24} />,
            change: "+5", 
              trend: "up",
              changeLabel: "vs last month"
          },
          { 
              label: "Cost Accuracy", 
            value: "87.3%", 
              subtitle: "Target: 90%",
              color: "bg-gradient-to-br from-green-50 to-green-100", 
              textColor: "text-green-700",
              icon: <Target className="text-green-600" size={24} />,
              change: "-2.1%", 
              trend: "down",
              changeLabel: "vs target"
          },
          { 
            label: "Timeline Accuracy", 
            value: "82.7%", 
              subtitle: "Target: 85%",
              color: "bg-gradient-to-br from-purple-50 to-purple-100", 
              textColor: "text-purple-700",
              icon: <Clock className="text-purple-600" size={24} />,
              change: "+3.2%", 
              trend: "up",
              changeLabel: "improvement"
            },
            { 
              label: "Budget Efficiency", 
              value: "₹2.4B", 
              subtitle: "Total savings this quarter",
              color: "bg-gradient-to-br from-orange-50 to-orange-100", 
              textColor: "text-orange-700",
              icon: <IndianRupee className="text-orange-600" size={24} />,
              change: "+12%", 
              trend: "up",
              changeLabel: "cost reduction"
          },
          ].map((card, idx) => (
            <div key={idx} className={`${card.color} shadow-xl rounded-2xl p-6 hover:scale-105 hover:shadow-2xl transition-all duration-500 border border-white/50 relative overflow-hidden group`}>
              <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-16 translate-x-16 group-hover:scale-150 transition-transform duration-700"></div>
              <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/5 rounded-full translate-y-12 -translate-x-12 group-hover:scale-125 transition-transform duration-700"></div>
              <div className="relative z-10 flex justify-between items-start">
                <div className="flex-1">
                  <p className="text-sm text-gray-600 font-semibold mb-2">{card.label}</p>
                  <h2 className={`text-4xl font-black ${card.textColor} mb-2`}>{card.value}</h2>
                  <p className="text-xs text-gray-500 mb-3">{card.subtitle}</p>
                  <div className="flex items-center gap-2">
                    {card.trend === "up" && <TrendingUp className="text-green-500" size={18} />}
                    {card.trend === "down" && <TrendingDown className="text-red-500" size={18} />}
                    <span className={`text-sm font-bold ${card.trend === "up" ? "text-green-600" : "text-red-600"}`}>
                      {card.change}
                    </span>
                    <span className="text-xs text-gray-500 font-medium">{card.changeLabel}</span>
                  </div>
                </div>
                <div className="opacity-30 group-hover:opacity-50 transition-opacity duration-300">
                  {card.icon}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Enhanced Cost Analysis Chart */}
        <div className="col-span-8 bg-gradient-to-br from-white to-blue-50/30 shadow-2xl rounded-2xl p-6 border border-blue-100/50 flex flex-col">
          <div className="flex justify-between items-center mb-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl shadow-lg">
                <LineChartIcon className="text-white" size={24} />
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-800">Cost Analysis & Predictions</h3>
                <p className="text-sm text-gray-600">Monthly cost tracking with AI predictions</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button className="px-4 py-2 text-sm bg-gradient-to-r from-blue-500 to-indigo-600 text-white rounded-xl hover:from-blue-600 hover:to-indigo-700 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:scale-105">
                Export Report
              </button>
            </div>
          </div>
          <div className="bg-white/50 backdrop-blur-sm rounded-xl p-1 flex-1">
            <ResponsiveContainer width="100%" height={400}>
              <ComposedChart data={costData} margin={{ top: 0, right: 0, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="budgetGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#e0f2fe" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#e0f2fe" stopOpacity={0.1}/>
                  </linearGradient>
                  <linearGradient id="predictedGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0.1}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" opacity={0.5} />
                <XAxis 
                  dataKey="month" 
                  tick={{ fontSize: 12, fill: '#4b5563', fontWeight: 500 }} 
                  axisLine={{ stroke: '#d1d5db' }}
                  tickLine={{ stroke: '#d1d5db' }}
                  height={40}
                />
                <YAxis 
                  tick={{ fontSize: 12, fill: '#4b5563', fontWeight: 500 }} 
                  label={{ value: 'Cost (₹ Cr)', angle: -90, position: 'insideLeft', style: { textAnchor: 'middle', fill: '#6b7280', fontWeight: 600 } }} 
                  axisLine={{ stroke: '#d1d5db' }}
                  tickLine={{ stroke: '#d1d5db' }}
                  width={60}
                />
                <Tooltip 
                  formatter={(value, name) => [`₹${value} Cr`, name]}
                  labelStyle={{ color: '#1f2937', fontWeight: 600 }}
                  contentStyle={{ 
                    backgroundColor: 'rgba(255, 255, 255, 0.95)', 
                    border: '2px solid #e5e7eb',
                    borderRadius: '12px',
                    boxShadow: '0 10px 25px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
                    backdropFilter: 'blur(10px)'
                  }}
                />
                <Legend 
                  wrapperStyle={{ paddingTop: '2px', fontSize: '13px', fontWeight: 500 }}
                  verticalAlign="top"
                  height={30}
                />
                <Area 
                  type="monotone" 
                  dataKey="budget" 
                  stackId="1" 
                  stroke="#94a3b8" 
                  fill="url(#budgetGradient)" 
                  name="Budget" 
                  strokeWidth={2}
                />
                <Line 
                  type="monotone" 
                  dataKey="predicted" 
                  stroke="#3b82f6" 
                  strokeWidth={4} 
                  name="AI Predicted" 
                  dot={{ fill: '#3b82f6', strokeWidth: 3, r: 6, stroke: '#ffffff' }}
                  activeDot={{ r: 8, stroke: '#3b82f6', strokeWidth: 2, fill: '#ffffff' }}
                />
                <Line 
                  type="monotone" 
                  dataKey="actual" 
                  stroke="#10b981" 
                  strokeWidth={4} 
                  name="Actual Cost" 
                  dot={{ fill: '#10b981', strokeWidth: 3, r: 6, stroke: '#ffffff' }}
                  activeDot={{ r: 8, stroke: '#10b981', strokeWidth: 2, fill: '#ffffff' }}
                />
              </ComposedChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Project Performance Overview */}
        <div className="col-span-4 bg-gradient-to-br from-white to-purple-50/30 shadow-2xl rounded-2xl p-6 border border-purple-100/50">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 bg-gradient-to-br from-purple-500 to-indigo-600 rounded-xl shadow-lg">
              <BarChart3 className="text-white" size={24} />
            </div>
            <div>
              <h3 className="text-xl font-bold text-gray-800">Performance Metrics</h3>
              <p className="text-sm text-gray-600">Real-time KPI tracking</p>
            </div>
          </div>
          <div className="space-y-5">
            {performanceData.map((item, idx) => (
              <div key={idx} className="bg-white/70 backdrop-blur-sm border border-gray-100 rounded-2xl p-5 hover:shadow-lg hover:scale-105 transition-all duration-300 group">
                <div className="flex justify-between items-center mb-3">
                  <span className="text-sm font-semibold text-gray-700">{item.metric}</span>
                  <div className="flex items-center gap-1">
                    {item.trend > 0 ? <TrendingUp className="text-green-500" size={16} /> : <TrendingDown className="text-red-500" size={16} />}
                    <span className={`text-sm font-bold ${item.trend > 0 ? 'text-green-600' : 'text-red-600'}`}>
                      {item.trend > 0 ? '+' : ''}{item.trend}%
                    </span>
                  </div>
                </div>
                <div className="flex justify-between items-center mb-3">
                  <span className="text-3xl font-black text-gray-800">{item.current}%</span>
                  <span className="text-xs text-gray-500 font-medium">Target: {item.target}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
                  <div 
                    className={`h-3 rounded-full transition-all duration-1000 ease-out ${item.current >= item.target ? 'bg-gradient-to-r from-green-400 to-green-600' : 'bg-gradient-to-r from-blue-400 to-blue-600'}`}
                    style={{ width: `${Math.min((item.current / item.target) * 100, 100)}%` }}
                  ></div>
                </div>
                <div className="mt-2 text-xs text-gray-500">
                  {item.current >= item.target ? '✓ Target achieved' : `Need ${(item.target - item.current).toFixed(1)}% more`}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Activities Feed */}
        <div className="col-span-6 bg-gradient-to-br from-white to-green-50/30 shadow-2xl rounded-2xl p-6 border border-green-100/50">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 bg-gradient-to-br from-green-500 to-emerald-600 rounded-xl shadow-lg">
              <Activity className="text-white" size={24} />
            </div>
            <div>
              <h3 className="text-xl font-bold text-gray-800">Recent Activities</h3>
              <p className="text-sm text-gray-600">Live project updates</p>
            </div>
          </div>
          <div className="space-y-4 max-h-80 overflow-y-auto custom-scrollbar">
            {recentActivities.map((activity) => (
              <div key={activity.id} className={`p-4 rounded-2xl border-l-4 ${getStatusColor(activity.status)} hover:shadow-lg hover:scale-105 transition-all duration-300 group bg-white/70 backdrop-blur-sm`}>
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <div className={`w-2 h-2 rounded-full ${activity.status === 'success' ? 'bg-green-500' : activity.status === 'warning' ? 'bg-yellow-500' : 'bg-blue-500'} animate-pulse`}></div>
                      <span className="text-sm font-semibold text-gray-800">{activity.message}</span>
                    </div>
                    <p className="text-xs text-gray-500 ml-4">{activity.time}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className={`px-3 py-1 text-xs rounded-full font-medium ${getStatusColor(activity.status)}`}>
                      {activity.type}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <button className="w-full mt-6 py-3 text-sm text-white bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 font-semibold rounded-xl transition-all duration-200 shadow-lg hover:shadow-xl transform hover:scale-105">
            View All Activities
          </button>
        </div>

        {/* Enhanced Risk Analysis */}
        <div className="col-span-6 bg-gradient-to-br from-white to-red-50/30 shadow-2xl rounded-2xl p-6 border border-red-100/50">
          <div className="flex justify-between items-center mb-6">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-gradient-to-br from-red-500 to-pink-600 rounded-xl shadow-lg">
                <PieChartIcon className="text-white" size={24} />
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-800">Risk Analysis</h3>
                <p className="text-sm text-gray-600">Project risk assessment</p>
              </div>
            </div>
            <button className="px-4 py-2 text-sm bg-gradient-to-r from-red-500 to-pink-600 text-white rounded-xl hover:from-red-600 hover:to-pink-700 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:scale-105">
              View Details
            </button>
          </div>
          <div className="grid grid-cols-2 gap-6">
            <div className="space-y-4">
              <h4 className="font-semibold text-gray-700 text-center">Risk Distribution</h4>
              <div className="bg-white/70 backdrop-blur-sm rounded-xl p-4">
                <ResponsiveContainer width="100%" height={200}>
                  <PieChart>
                    <Pie
                      data={riskData}
                      dataKey="value"
                      nameKey="name"
                      cx="50%"
                      cy="50%"
                      outerRadius={70}
                      innerRadius={20}
                      label={({ percent }) => `${(percent * 100).toFixed(0)}%`}
                      labelLine={false}
                    >
                      {riskData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} stroke="#ffffff" strokeWidth={2} />
                      ))}
                    </Pie>
                    <Tooltip 
                      formatter={(value, name) => [`${value} projects`, name]}
                      contentStyle={{ 
                        backgroundColor: 'rgba(255, 255, 255, 0.95)', 
                        border: '2px solid #e5e7eb',
                        borderRadius: '12px',
                        boxShadow: '0 10px 25px -3px rgba(0, 0, 0, 0.1)'
                      }}
                    />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>
            <div className="space-y-4">
              <h4 className="font-semibold text-gray-700">Risk Breakdown</h4>
              {riskData.map((risk, idx) => (
                <div key={idx} className="flex items-center justify-between p-3 rounded-xl bg-white/70 backdrop-blur-sm border border-gray-100 hover:shadow-md transition-all duration-200">
                  <div className="flex items-center gap-3">
                    <div className={`w-4 h-4 rounded-full shadow-sm`} style={{ backgroundColor: risk.color }}></div>
                    <span className="text-sm font-semibold text-gray-700">{risk.name}</span>
                  </div>
                  <span className="text-sm font-bold text-gray-800 bg-gray-100 px-2 py-1 rounded-lg">{risk.value}%</span>
                </div>
              ))}
              <div className="mt-4 p-4 bg-gradient-to-r from-yellow-50 to-orange-50 border-2 border-yellow-200 rounded-xl">
                <div className="flex items-center gap-2 mb-2">
                  <AlertTriangle className="text-yellow-600" size={18} />
                  <p className="text-sm text-yellow-800 font-bold">Immediate Action Required</p>
                </div>
                <p className="text-xs text-yellow-700 mb-2">3 projects require immediate attention</p>
                <button className="text-xs text-yellow-800 hover:text-yellow-900 font-semibold underline">
                  Schedule risk assessment meeting →
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Top Projects Status */}
        <div className="col-span-12 bg-gradient-to-br from-white to-indigo-50/30 shadow-2xl rounded-2xl p-8 border border-indigo-100/50">
          <div className="flex justify-between items-center mb-8">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl shadow-lg">
                <Target className="text-white" size={24} />
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-800">Top Projects Status</h3>
                <p className="text-sm text-gray-600">Comprehensive project overview</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <button className="px-4 py-2 text-sm bg-gradient-to-r from-gray-500 to-gray-600 text-white rounded-xl hover:from-gray-600 hover:to-gray-700 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:scale-105">
                Filter Projects
              </button>
              <button className="px-4 py-2 text-sm bg-gradient-to-r from-indigo-500 to-purple-600 text-white rounded-xl hover:from-indigo-600 hover:to-purple-700 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:scale-105">
                Export Data
              </button>
            </div>
          </div>
          <div className="bg-white/70 backdrop-blur-sm rounded-xl overflow-hidden shadow-lg">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="bg-gradient-to-r from-gray-50 to-gray-100 border-b-2 border-gray-200">
                    <th className="text-left py-4 px-6 font-bold text-gray-800 text-sm uppercase tracking-wider">Project Name</th>
                    <th className="text-left py-4 px-6 font-bold text-gray-800 text-sm uppercase tracking-wider">Progress</th>
                    <th className="text-left py-4 px-6 font-bold text-gray-800 text-sm uppercase tracking-wider">Budget</th>
                    <th className="text-left py-4 px-6 font-bold text-gray-800 text-sm uppercase tracking-wider">Spent</th>
                    <th className="text-left py-4 px-6 font-bold text-gray-800 text-sm uppercase tracking-wider">Risk Level</th>
                    <th className="text-left py-4 px-6 font-bold text-gray-800 text-sm uppercase tracking-wider">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {topProjects.map((project, idx) => (
                    <tr key={idx} className="hover:bg-gradient-to-r hover:from-blue-50/50 hover:to-indigo-50/50 transition-all duration-200 group">
                      <td className="py-5 px-6">
                        <div>
                          <p className="font-bold text-gray-800 text-sm">{project.name}</p>
                          <p className="text-xs text-gray-500 font-medium">Project ID: PRJ-{String(idx + 1).padStart(3, '0')}</p>
                        </div>
                      </td>
                      <td className="py-5 px-6">
                        <div className="flex items-center gap-3">
                          <div className="w-20 bg-gray-200 rounded-full h-3 overflow-hidden">
                            <div 
                              className="bg-gradient-to-r from-blue-400 to-indigo-500 h-3 rounded-full transition-all duration-1000 ease-out"
                              style={{ width: `${project.progress}%` }}
                            ></div>
                          </div>
                          <span className="text-sm font-bold text-gray-700 min-w-[40px]">{project.progress}%</span>
                        </div>
                      </td>
                      <td className="py-5 px-6">
                        <span className="text-sm font-bold text-gray-700">₹{project.budget} Cr</span>
                      </td>
                      <td className="py-5 px-6">
                        <span className="text-sm font-bold text-gray-700">₹{project.spent} Cr</span>
                        <div className="text-xs text-gray-500">
                          {((project.spent / project.budget) * 100).toFixed(1)}% used
                        </div>
                      </td>
                      <td className="py-5 px-6">
                        <span className={`px-3 py-1.5 text-xs rounded-full font-bold ${getRiskColor(project.risk)}`}>
                          {project.risk}
                        </span>
                      </td>
                      <td className="py-5 px-6">
                        <button className="px-4 py-2 text-sm bg-gradient-to-r from-blue-500 to-indigo-600 text-white rounded-lg hover:from-blue-600 hover:to-indigo-700 transition-all duration-200 shadow-md hover:shadow-lg transform hover:scale-105 font-semibold">
                          View Details
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
