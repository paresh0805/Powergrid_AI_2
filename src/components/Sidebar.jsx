import React, { useState } from "react";
import { Home, FilePlus, ShieldAlert, TrendingUp, Layers, Monitor, ChevronLeft, ChevronRight } from "lucide-react";
import { Link, useLocation } from "react-router-dom";

export default function Sidebar() {
  const location = useLocation();
  const [collapsed, setCollapsed] = useState(false);

  const menuItems = [
    { name: "Dashboard", icon: <Home size={20} />, path: "/dashboard" },
    { name: "New Project", icon: <FilePlus size={20} />, path: "/new-project" },
    { name: "Risk Analysis", icon: <ShieldAlert size={20} />, path: "/risk-analysis" },
    { name: "Predictions", icon: <TrendingUp size={20} />, path: "/predictions" },
    { name: "Scenarios", icon: <Layers size={20} />, path: "/scenarios" },
    { name: "Live Monitor", icon: <Monitor size={20} />, path: "/live-monitor" },
  ];

  return (
    <div
      className={`h-screen bg-gradient-to-b from-slate-50 to-white shadow-2xl border-r border-slate-200 flex flex-col transition-all duration-500 ease-in-out relative ${
        collapsed ? "w-16" : "w-72"
      }`}
    >
      {/* Header */}
      <div className="flex items-center gap-3 p-6 border-b border-slate-200 bg-white/80 backdrop-blur-sm">
        {!collapsed && (
          <div className="flex items-center gap-3 animate-in fade-in slide-in-from-top-2 duration-700 flex-1">
            <div className="relative">
              <img src="/assets/logo.png" alt="Logo" className="w-12 h-12 rounded-xl shadow-md hover:shadow-lg transition-shadow duration-300" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-black text-2xl bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 bg-clip-text text-transparent tracking-wide drop-shadow-sm">
                  POWERGRID
                </span>
                <span className="font-bold text-lg bg-gradient-to-r from-emerald-500 to-teal-600 bg-clip-text text-transparent">
                  AI
                </span>
              </div>
              <p className="text-xs text-slate-500 font-medium tracking-wide">Smart Grid Analytics</p>
            </div>
          </div>
        )}
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="p-2.5 rounded-xl hover:bg-slate-100 transition-all duration-300 hover:scale-110 group relative focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 flex items-center justify-center flex-shrink-0"
          title={collapsed ? "Expand sidebar" : "Collapse sidebar"}
        >
          {collapsed ? (
            <ChevronRight size={20} className="text-slate-600 group-hover:text-blue-600 transition-colors duration-300" />
          ) : (
            <ChevronLeft size={20} className="text-slate-600 group-hover:text-blue-600 transition-colors duration-300" />
          )}
        </button>
      </div>

      {/* Menu Items */}
      <div className={`flex-1 space-y-1 overflow-y-auto ${collapsed ? "p-3" : "p-4"}`}>
        {menuItems.map((item, index) => {
          const isActive = location.pathname === item.path;
          return (
            <Link
              key={item.path}
              to={item.path}
              className={`group flex items-center w-full text-left rounded-2xl transition-all duration-300 hover:scale-[1.02] relative overflow-hidden focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 animate-in fade-in slide-in-from-left-4
                ${collapsed ? "justify-center px-3 py-4" : "gap-4 px-5 py-4"}
                ${isActive 
                  ? "bg-gradient-to-r from-blue-500 via-blue-600 to-indigo-600 text-white shadow-xl shadow-blue-500/30 border border-blue-300/40 backdrop-blur-sm" 
                  : "text-slate-600 hover:bg-gradient-to-r hover:from-slate-50 hover:via-blue-50/50 hover:to-indigo-50/30 hover:text-blue-700 hover:shadow-lg hover:shadow-blue-500/10 hover:border hover:border-blue-200/40 hover:backdrop-blur-sm"
                }
              `}
              style={{ animationDelay: `${index * 80}ms` }}
            >
              {/* Active indicator with glow */}
              {isActive && (
                <div className="absolute inset-0 bg-gradient-to-r from-white/10 to-transparent rounded-2xl"></div>
              )}
              
              {/* Icon with enhanced styling */}
              <span className={`flex-shrink-0 transition-all duration-300 group-hover:scale-110 relative ${
                isActive ? "text-white drop-shadow-sm" : "text-slate-500 group-hover:text-blue-600"
              } ${collapsed ? "mx-auto" : ""}`}>
                {React.cloneElement(item.icon, { size: collapsed ? 24 : 22 })}
                {isActive && (
                  <div className="absolute inset-0 bg-white/20 rounded-full blur-sm -z-10"></div>
                )}
              </span>
              
              {/* Text with better typography */}
              {!collapsed && (
                <div className="flex-1 flex flex-col">
                  <span className={`font-semibold text-sm transition-all duration-300 ${
                    isActive ? "text-white" : "text-slate-700 group-hover:text-blue-700"
                  }`}>
                    {item.name}
                  </span>
                  <span className={`text-xs transition-all duration-300 ${
                    isActive ? "text-blue-100" : "text-slate-400 group-hover:text-blue-500"
                  }`}>
                    {item.name === "Dashboard" && "Overview"}
                    {item.name === "New Project" && "Create"}
                    {item.name === "Risk Analysis" && "Assessment"}
                    {item.name === "Predictions" && "Forecasting"}
                    {item.name === "Scenarios" && "Modeling"}
                    {item.name === "Live Monitor" && "Real-time"}
                  </span>
                </div>
              )}

              {/* Enhanced hover shimmer effect */}
              <div className={`absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent transform -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ${
                isActive ? "opacity-40" : "opacity-0 group-hover:opacity-100"
              }`}></div>
              
              {/* Subtle border glow for active state */}
              {isActive && (
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-blue-400/20 to-indigo-400/20 blur-sm -z-10"></div>
              )}
            </Link>
          );
        })}
      </div>

      {/* Footer */}
      {!collapsed && (
        <div className="p-6 border-t border-slate-200 bg-gradient-to-r from-slate-50 to-blue-50/50 animate-in fade-in slide-in-from-bottom-4 duration-500">
          <div className="text-center">
            <div className="text-sm font-semibold text-slate-600 mb-1">v1.0.0</div>
            <div className="text-xs text-slate-500">
              System Online
            </div>
            <div className="text-xs text-slate-400 mt-2">© 2025 POWERGRID</div>
          </div>
        </div>
      )}
      
      {/* Collapsed state indicator */}
      {collapsed && (
        <div className="p-4 border-t border-slate-200">
          <div className="flex justify-center">
            <div className="text-xs text-slate-400">Online</div>
          </div>
        </div>
      )}
    </div>
  );
}
