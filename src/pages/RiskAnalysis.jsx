import React, { useState, useEffect } from "react";

// Enhanced Top Cards with more details and better visual indicators
const topCards = [
  { 
    title: "Overall Risk Score", 
    value: 6.8, 
    label: "Medium Risk", 
    change: "+1.2", 
    trend: "up", 
    description: "Risk score compared to last quarter", 
    progress: 68,
    icon: "warning",
    color: "orange",
    bgGradient: "from-orange-50 to-orange-100"
  },
  { 
    title: "High Risk Projects", 
    value: 23, 
    label: "Require immediate attention", 
    change: "-3", 
    trend: "down", 
    description: "Change in high-risk projects since last month", 
    progress: 23,
    icon: "alert",
    color: "red",
    bgGradient: "from-red-50 to-red-100"
  },
  { 
    title: "Risk Trend", 
    value: "+12%", 
    label: "vs last quarter", 
    change: "+2%", 
    trend: "up", 
    description: "Overall risk trend across projects", 
    progress: 12,
    icon: "trend",
    color: "green",
    bgGradient: "from-green-50 to-green-100"
  },
];

// Bottom section data
const bottomData = {
  "Risk Factors": [
    {
      title: "Financial Risks",
      risks: [
        { name: "Material Price Volatility", value: 75, level: "High" },
        { name: "Labour Cost Variation", value: 60, level: "Medium" },
        { name: "Budget Overrun History", value: 40, level: "Low" },
        { name: "Demand-Supply Scenario Impact", value: 55, level: "Medium" },
      ],
    },
    {
      title: "Environmental Risks",
      risks: [
        { name: "Monsoon Delays", value: 85, level: "High" },
        { name: "Flood/Seismic Zones", value: 50, level: "Medium" },
        { name: "Extreme Weather Events", value: 60, level: "Medium" },
        { name: "Terrain Challenges", value: 35, level: "Low" },
      ],
    },
    {
      title: "Operational Risks",
      risks: [
        { name: "Skilled Manpower Shortage", value: 70, level: "High" },
        { name: "Equipment Availability", value: 55, level: "Medium" },
        { name: "Vendor Performance", value: 50, level: "Medium" },
        { name: "Resource Allocation Issues", value: 35, level: "Low" },
      ],
    },
    {
      title: "Regulatory Risks",
      risks: [
        { name: "Permit Delays", value: 65, level: "Medium" },
        { name: "Environmental Clearance", value: 55, level: "Medium" },
        { name: "Policy Changes", value: 80, level: "High" },
        { name: "Land Acquisition Issues", value: 45, level: "Medium" },
      ],
    },
  ],
  "Geographic Risk Map": [
    {
      title: "Northern India",
      risks: [
        { name: "Monsoon Floods", value: 70, level: "High" },
        { name: "Seismic Zones", value: 50, level: "Medium" },
        { name: "Labour Availability", value: 55, level: "Medium" },
        { name: "Equipment Shortage", value: 40, level: "Low" },
      ],
    },
    {
      title: "Southern India",
      risks: [
        { name: "Heavy Rainfall", value: 65, level: "Medium" },
        { name: "Material Transport Delay", value: 60, level: "Medium" },
        { name: "Vendor Performance", value: 50, level: "Medium" },
        { name: "Regulatory Clearance", value: 45, level: "Medium" },
      ],
    },
    {
      title: "Eastern India",
      risks: [
        { name: "Flood Risk", value: 75, level: "High" },
        { name: "Labour Shortage", value: 55, level: "Medium" },
        { name: "Budget Overruns", value: 50, level: "Medium" },
        { name: "Equipment Availability", value: 40, level: "Low" },
      ],
    },
    {
      title: "Western India",
      risks: [
        { name: "Material Price Volatility", value: 70, level: "High" },
        { name: "Extreme Heat Events", value: 55, level: "Medium" },
        { name: "Vendor Delays", value: 50, level: "Medium" },
        { name: "Land Acquisition Issues", value: 45, level: "Medium" },
      ],
    },
  ],
  "Scenario Analysis": [
    {
      title: "Best Case",
      risks: [
        { name: "Financial Risk", value: 25, level: "Low" },
        { name: "Environmental Risk", value: 20, level: "Low" },
        { name: "Operational Risk", value: 30, level: "Low" },
        { name: "Regulatory Risk", value: 15, level: "Low" },
      ],
    },
    {
      title: "Most Likely Case",
      risks: [
        { name: "Financial Risk", value: 55, level: "Medium" },
        { name: "Environmental Risk", value: 50, level: "Medium" },
        { name: "Operational Risk", value: 60, level: "Medium" },
        { name: "Regulatory Risk", value: 45, level: "Medium" },
      ],
    },
    {
      title: "Worst Case",
      risks: [
        { name: "Financial Risk", value: 85, level: "High" },
        { name: "Environmental Risk", value: 80, level: "High" },
        { name: "Operational Risk", value: 90, level: "High" },
        { name: "Regulatory Risk", value: 75, level: "High" },
      ],
    },
    {
      title: "Extreme Case",
      risks: [
        { name: "Financial Risk", value: 95, level: "High" },
        { name: "Environmental Risk", value: 90, level: "High" },
        { name: "Operational Risk", value: 95, level: "High" },
        { name: "Regulatory Risk", value: 85, level: "High" },
      ],
    },
  ],
};

export default function RiskAnalysis() {
  const [activeTab, setActiveTab] = useState("Risk Factors");
  const [animatedValues, setAnimatedValues] = useState({});
  const [forecastTime, setForecastTime] = useState(6);
  const [riskThreshold, setRiskThreshold] = useState(60);

  const levelColors = {
    High: "bg-gradient-to-r from-red-500 to-red-600",
    Medium: "bg-gradient-to-r from-orange-500 to-orange-600",
    Low: "bg-gradient-to-r from-green-500 to-green-600",
  };

  const levelTextColors = {
    High: "text-red-600",
    Medium: "text-orange-600", 
    Low: "text-green-600",
  };

  const levelBgColors = {
    High: "bg-red-50 border-red-200",
    Medium: "bg-orange-50 border-orange-200",
    Low: "bg-green-50 border-green-200",
  };

  const trendColors = {
    up: "text-green-600",
    down: "text-red-600",
  };

  const trendBgColors = {
    up: "bg-green-100",
    down: "bg-red-100",
  };

  useEffect(() => {
    // Animate progress bars for bottom section
    const newValues = {};
    bottomData[activeTab].forEach((card) => {
      card.risks.forEach((risk) => {
        newValues[risk.name] = 0;
      });
    });
    setAnimatedValues(newValues);

    const interval = setInterval(() => {
      setAnimatedValues((prev) => {
        const updated = { ...prev };
        let done = true;
        bottomData[activeTab].forEach((card) => {
          card.risks.forEach((risk) => {
            if (updated[risk.name] < risk.value) {
              updated[risk.name] += 2;
              if (updated[risk.name] > risk.value) updated[risk.name] = risk.value;
              done = false;
            }
          });
        });
        if (done) clearInterval(interval);
        return updated;
      });
    }, 20);

    return () => clearInterval(interval);
  }, [activeTab]);

  // Enhanced Icon components with better designs
  const IconComponent = ({ type, className = "w-6 h-6" }) => {
    switch (type) {
      case "warning":
        return (
          <svg className={className} fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 2L1 21h22L12 2zm0 3.99L19.53 19H4.47L12 5.99zM11 16h2v2h-2v-2zm0-6h2v4h-2v-4z"/>
          </svg>
        );
      case "alert":
        return (
          <svg className={className} fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
          </svg>
        );
      case "trend":
        return (
          <svg className={className} fill="currentColor" viewBox="0 0 24 24">
            <path d="M16 6l2.29 2.29-4.88 4.88-4-4L2 16.59 3.41 18l6-6 4 4 6.3-6.29L22 12V6z"/>
          </svg>
        );
      case "chart":
        return (
          <svg className={className} fill="currentColor" viewBox="0 0 24 24">
            <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zM9 17H7v-7h2v7zm4 0h-2V7h2v10zm4 0h-2v-4h2v4z"/>
          </svg>
        );
      case "download":
        return (
          <svg className={className} fill="currentColor" viewBox="0 0 24 24">
            <path d="M19 9h-4V3H9v6H5l7 7 7-7zM5 18v2h14v-2H5z"/>
          </svg>
        );
      case "shield":
        return (
          <svg className={className} fill="currentColor" viewBox="0 0 24 24">
            <path d="M12,1L3,5V11C3,16.55 6.84,21.74 12,23C17.16,21.74 21,16.55 21,11V5L12,1M12,7C13.4,7 14.8,8.6 14.8,10V11H16V16H8V11H9.2V10C9.2,8.6 10.6,7 12,7M12,8.2C11.2,8.2 10.4,8.7 10.4,10V11H13.6V10C13.6,8.7 12.8,8.2 12,8.2Z"/>
          </svg>
        );
      case "analytics":
        return (
          <svg className={className} fill="currentColor" viewBox="0 0 24 24">
            <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zM9 17H7v-5h2v5zm4 0h-2V7h2v10zm4 0h-2v-3h2v3z"/>
          </svg>
        );
      case "settings":
        return (
          <svg className={className} fill="currentColor" viewBox="0 0 24 24">
            <path d="M19.14,12.94c0.04-0.3,0.06-0.61,0.06-0.94c0-0.32-0.02-0.64-0.07-0.94l2.03-1.58c0.18-0.14,0.23-0.41,0.12-0.61 l-1.92-3.32c-0.12-0.22-0.37-0.29-0.59-0.22l-2.39,0.96c-0.5-0.38-1.03-0.7-1.62-0.94L14.4,2.81c-0.04-0.24-0.24-0.41-0.48-0.41 h-3.84c-0.24,0-0.43,0.17-0.47,0.41L9.25,5.35C8.66,5.59,8.12,5.92,7.63,6.29L5.24,5.33c-0.22-0.08-0.47,0-0.59,0.22L2.74,8.87 C2.62,9.08,2.66,9.34,2.86,9.48l2.03,1.58C4.84,11.36,4.82,11.69,4.82,12s0.02,0.64,0.07,0.94l-2.03,1.58 c-0.18,0.14-0.23,0.41-0.12,0.61l1.92,3.32c0.12,0.22,0.37,0.29,0.59,0.22l2.39-0.96c0.5,0.38,1.03,0.7,1.62,0.94l0.36,2.54 c0.05,0.24,0.24,0.41,0.48,0.41h3.84c0.24,0,0.44-0.17,0.47-0.41l0.36-2.54c0.59-0.24,1.13-0.56,1.62-0.94l2.39,0.96 c0.22,0.08,0.47,0,0.59-0.22l1.92-3.32c0.12-0.22,0.07-0.47-0.12-0.61L19.14,12.94z M12,15.6c-1.98,0-3.6-1.62-3.6-3.6 s1.62-3.6,3.6-3.6s3.6,1.62,3.6,3.6S13.98,15.6,12,15.6z"/>
          </svg>
        );
      case "globe":
        return (
          <svg className={className} fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.94-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z"/>
          </svg>
        );
      case "target":
        return (
          <svg className={className} fill="currentColor" viewBox="0 0 24 24">
            <path d="M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M12,4A8,8 0 0,1 20,12A8,8 0 0,1 12,20A8,8 0 0,1 4,12A8,8 0 0,1 12,4M12,6A6,6 0 0,0 6,12A6,6 0 0,0 12,18A6,6 0 0,0 18,12A6,6 0 0,0 12,6M12,8A4,4 0 0,1 16,12A4,4 0 0,1 12,16A4,4 0 0,1 8,12A4,4 0 0,1 12,8Z"/>
          </svg>
        );
      default:
        return null;
    }
  };

  return (
    <div className="h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 flex flex-col relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23000000' fill-opacity='0.1'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}></div>
      </div>
      
      {/* Header Section */}
      <div className="bg-white/80 backdrop-blur-sm shadow-lg border-b border-gray-200 flex-shrink-0 relative z-10">
        <div className="px-6 py-6">
          <div className="flex items-center space-x-4">
            <div className="w-12 h-12 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-xl flex items-center justify-center shadow-lg">
              <IconComponent type="analytics" className="w-7 h-7 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-1">Risk Analysis Dashboard</h1>
              <p className="text-gray-600 text-lg">Comprehensive risk assessment and monitoring for power grid projects</p>
            </div>
          </div>
        </div>
      </div>

      {/* Scrollable Content */}
      <div className="flex-1 overflow-y-auto">
        <div className="p-6">
        {/* Enhanced Top Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8 relative z-10">
          {topCards.map((card, index) => (
            <div
              key={card.title}
              className={`group relative overflow-hidden rounded-2xl p-6 transition-all duration-500 transform hover:-translate-y-2 hover:scale-105 ${
                card.color === 'orange' 
                  ? 'bg-gradient-to-br from-orange-50 via-orange-100 to-amber-50 border border-orange-200 shadow-orange-200/50' 
                  : card.color === 'red'
                  ? 'bg-gradient-to-br from-red-50 via-red-100 to-pink-50 border border-red-200 shadow-red-200/50'
                  : 'bg-gradient-to-br from-green-50 via-green-100 to-emerald-50 border border-green-200 shadow-green-200/50'
              } shadow-xl hover:shadow-2xl`}
              style={{ animationDelay: `${index * 150}ms` }}
            >
              {/* Animated Background Elements */}
              <div className="absolute inset-0 overflow-hidden">
                <div className={`absolute -top-16 -right-16 w-32 h-32 rounded-full opacity-10 group-hover:opacity-20 transition-opacity duration-500 ${
                  card.color === 'orange' ? 'bg-orange-400' : card.color === 'red' ? 'bg-red-400' : 'bg-green-400'
                }`}></div>
                <div className={`absolute -bottom-12 -left-12 w-24 h-24 rounded-full opacity-5 group-hover:opacity-10 transition-opacity duration-500 ${
                  card.color === 'orange' ? 'bg-orange-500' : card.color === 'red' ? 'bg-red-500' : 'bg-green-500'
                }`}></div>
              </div>

              {/* Header Section */}
              <div className="relative z-10 mb-4">
                <div className="flex items-center justify-between mb-3">
                  <div className={`w-12 h-12 rounded-xl shadow-lg flex items-center justify-center group-hover:scale-110 transition-transform duration-300 ${
                    card.color === 'orange' 
                      ? 'bg-gradient-to-br from-orange-500 to-orange-600' 
                      : card.color === 'red'
                      ? 'bg-gradient-to-br from-red-500 to-red-600'
                      : 'bg-gradient-to-br from-green-500 to-green-600'
                  }`}>
                    <IconComponent type={card.icon} className="w-6 h-6 text-white" />
                  </div>
                  
                  <div className={`px-3 py-1.5 rounded-full text-xs font-bold shadow-lg ${
                    card.trend === 'up' 
                      ? 'bg-green-100 text-green-700 border border-green-200' 
                      : 'bg-red-100 text-red-700 border border-red-200'
                  }`}>
                    {card.trend === "up" ? "↗" : "↘"} {card.change}
                  </div>
                </div>
                
                <div>
                  <h3 className="text-gray-800 text-base font-bold mb-1">{card.title}</h3>
                  <p className="text-gray-600 text-xs leading-relaxed">{card.description}</p>
                </div>
              </div>

              {/* Value Section */}
              <div className="relative z-10 mb-4">
                <div className="flex items-end space-x-2">
                  <span className={`text-3xl font-black ${
                    card.color === 'orange' ? 'text-orange-600' : card.color === 'red' ? 'text-red-600' : 'text-green-600'
                  }`}>
                    {card.value}
                  </span>
                  <div className="pb-1">
                    <span className={`inline-block px-2 py-1 rounded-full text-xs font-semibold ${
                      card.color === 'orange' 
                        ? 'bg-orange-100 text-orange-700' 
                        : card.color === 'red'
                        ? 'bg-red-100 text-red-700'
                        : 'bg-green-100 text-green-700'
                    }`}>
                      {card.label}
                    </span>
                  </div>
                </div>
              </div>

              {/* Progress Section */}
              <div className="relative z-10">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-gray-700 font-semibold text-xs">Progress</span>
                  <span className={`text-sm font-bold ${
                    card.color === 'orange' ? 'text-orange-600' : card.color === 'red' ? 'text-red-600' : 'text-green-600'
                  }`}>
                    {card.progress}%
                  </span>
                </div>
                
                <div className="relative">
                  <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden shadow-inner">
                    <div
                      className={`h-2 rounded-full transition-all duration-1000 ease-out relative ${
                        card.color === 'orange' 
                          ? 'bg-gradient-to-r from-orange-400 to-orange-500' 
                          : card.color === 'red'
                          ? 'bg-gradient-to-r from-red-400 to-red-500'
                          : 'bg-gradient-to-r from-green-400 to-green-500'
                      }`}
                      style={{ width: `${card.progress}%` }}
                    >
                      <div className="absolute inset-0 bg-white/30 rounded-full"></div>
                    </div>
                  </div>
                  
                  {/* Progress indicator dots */}
                  <div className="absolute top-1/2 transform -translate-y-1/2 right-0 w-1.5 h-1.5 bg-white rounded-full shadow-lg"></div>
                </div>
              </div>

              {/* Hover Effect Overlay */}
              <div className="absolute inset-0 bg-gradient-to-br from-white/0 to-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl"></div>
          </div>
        ))}
      </div>

        {/* Enhanced Tabs */}
        <div className="mb-8 relative z-10">
          <div className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-xl border border-gray-200/50 p-2">
            <div className="flex flex-wrap gap-2">
              {Object.keys(bottomData).map((tab, index) => (
            <button
              key={tab}
                  className={`px-6 py-4 rounded-xl font-semibold text-sm transition-all duration-300 transform relative overflow-hidden ${
                activeTab === tab
                      ? "bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg scale-105"
                      : "text-gray-600 hover:bg-gray-100/80 hover:text-gray-900 hover:scale-105"
              }`}
              onClick={() => setActiveTab(tab)}
                  style={{ animationDelay: `${index * 50}ms` }}
                >
                  {activeTab === tab && (
                    <div className="absolute inset-0 bg-white/10 rounded-xl"></div>
                  )}
                  <span className="relative z-10 flex items-center space-x-2">
                    {tab === "Risk Factors" && <IconComponent type="shield" className="w-4 h-4" />}
                    {tab === "Geographic Risk Map" && <IconComponent type="globe" className="w-4 h-4" />}
                    {tab === "Scenario Analysis" && <IconComponent type="target" className="w-4 h-4" />}
                    <span>{tab}</span>
                  </span>
            </button>
          ))}
            </div>
        </div>
      </div>

        {/* Enhanced Bottom Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative z-10">
          {bottomData[activeTab].map((card, cardIndex) => (
          <div
            key={card.title}
              className="bg-white/90 backdrop-blur-sm shadow-xl rounded-2xl p-6 hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 hover:scale-105 border border-gray-200/50 relative overflow-hidden"
              style={{ animationDelay: `${cardIndex * 100}ms` }}
            >
              {/* Card Background Pattern */}
              <div className="absolute top-0 right-0 w-24 h-24 opacity-5">
                <div className="w-full h-full bg-gradient-to-br from-indigo-500 to-purple-500 rounded-full transform translate-x-6 -translate-y-6"></div>
              </div>
              
              <div className="flex items-center justify-between mb-6 relative z-10">
                <h3 className="text-gray-800 font-bold text-lg">{card.title}</h3>
                <div className="w-4 h-4 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full shadow-sm"></div>
              </div>
              
              <div className="space-y-4 relative z-10">
                {card.risks.map((risk, riskIndex) => (
                  <div 
                    key={risk.name} 
                    className={`p-4 rounded-xl border-2 ${levelBgColors[risk.level]} transition-all duration-300 hover:shadow-lg hover:scale-105 relative overflow-hidden`}
                    style={{ animationDelay: `${(cardIndex * 100) + (riskIndex * 50)}ms` }}
                  >
                    {/* Risk item background pattern */}
                    <div className="absolute top-0 right-0 w-16 h-16 opacity-5">
                      <div className="w-full h-full bg-gradient-to-br from-gray-400 to-gray-600 rounded-full transform translate-x-4 -translate-y-4"></div>
                    </div>
                    
                    <div className="flex justify-between items-center mb-3 relative z-10">
                      <span className="text-sm font-semibold text-gray-700">{risk.name}</span>
                      <span className={`px-3 py-1.5 rounded-full text-xs font-bold ${levelTextColors[risk.level]} ${levelBgColors[risk.level]} shadow-sm`}>
                    {risk.level}
                  </span>
                </div>
                    
                    <div className="space-y-3 relative z-10">
                      <div className="flex justify-between text-xs text-gray-600 font-medium">
                        <span>Risk Level</span>
                        <span className="font-bold">{animatedValues[risk.name] ? Math.round(animatedValues[risk.name]) : 0}%</span>
                      </div>
                      <div className="w-full bg-gray-200/60 h-4 rounded-full overflow-hidden shadow-inner relative">
                        <div
                          className={`${levelColors[risk.level]} h-4 rounded-full transition-all duration-700 ease-out relative`}
                    style={{ width: `${animatedValues[risk.name] || 0}%` }}
                        >
                          <div className="absolute inset-0 bg-white/20 rounded-full"></div>
                        </div>
                </div>
                </div>
              </div>
            ))}
              </div>
          </div>
        ))}
      </div>

        {/* Enhanced Scenario Analysis Panel */}
      {activeTab === "Scenario Analysis" && (
          <div className="bg-white/90 backdrop-blur-sm shadow-2xl rounded-2xl p-8 mt-8 border border-gray-200/50 relative overflow-hidden">
            {/* Background Pattern */}
            <div className="absolute top-0 right-0 w-40 h-40 opacity-5">
              <div className="w-full h-full bg-gradient-to-br from-purple-500 to-indigo-500 rounded-full transform translate-x-12 -translate-y-12"></div>
            </div>
            
            <div className="flex items-center space-x-4 mb-8 relative z-10">
              <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-indigo-600 rounded-2xl flex items-center justify-center shadow-lg">
                <IconComponent type="chart" className="w-7 h-7 text-white" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-gray-800">Risk Scenario Modeling</h3>
                <p className="text-gray-600 text-lg">Adjust parameters to see potential impact across India projects</p>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Controls Section */}
              <div className="space-y-6">
          {/* Forecast Timeframe */}
                <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-6 rounded-xl border border-blue-200 relative">
                  <label className="text-gray-700 font-semibold text-sm mb-4 flex items-center space-x-2">
                    <span>📅</span>
                    <span>Forecast Timeframe</span>
                  </label>
                  <div className="space-y-4">
                    {/* Visual Slider Track */}
                    <div className="relative">
                      <div className="w-full h-3 bg-gray-200 rounded-full shadow-inner">
                        <div 
                          className="h-3 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full transition-all duration-300"
                          style={{ width: `${((forecastTime - 1) / 11) * 100}%` }}
                        ></div>
                      </div>
                      {/* Slider Handle */}
                      <div 
                        className="absolute top-1/2 transform -translate-y-1/2 w-6 h-6 bg-white rounded-full shadow-lg border-2 border-blue-500 cursor-pointer hover:scale-110 transition-transform"
                        style={{ left: `calc(${((forecastTime - 1) / 11) * 100}% - 12px)` }}
                      ></div>
                    </div>
                    
                    {/* Slider Input (hidden but functional) */}
            <input
              type="range"
              min="1"
              max="12"
              value={forecastTime}
              onChange={(e) => setForecastTime(Number(e.target.value))}
                      className="w-full h-3 opacity-0 absolute cursor-pointer appearance-none"
                    />
                    
                    {/* Labels */}
                    <div className="flex justify-between text-xs text-gray-500 font-medium">
                      <span>1 month</span>
                      <span className="font-bold text-blue-600 text-lg">{forecastTime} months</span>
                      <span>12 months</span>
                    </div>
                  </div>
          </div>

          {/* Risk Threshold */}
                <div className="bg-gradient-to-r from-orange-50 to-red-50 p-6 rounded-xl border border-orange-200 relative">
                  <label className="text-gray-700 font-semibold text-sm mb-4 flex items-center space-x-2">
                    <span>🎯</span>
                    <span>Risk Threshold</span>
                  </label>
                  <div className="space-y-4">
                    {/* Visual Slider Track */}
                    <div className="relative">
                      <div className="w-full h-3 bg-gray-200 rounded-full shadow-inner">
                        <div 
                          className="h-3 bg-gradient-to-r from-orange-500 to-red-500 rounded-full transition-all duration-300"
                          style={{ width: `${riskThreshold}%` }}
                        ></div>
                      </div>
                      {/* Slider Handle */}
                      <div 
                        className="absolute top-1/2 transform -translate-y-1/2 w-6 h-6 bg-white rounded-full shadow-lg border-2 border-orange-500 cursor-pointer hover:scale-110 transition-transform"
                        style={{ left: `calc(${riskThreshold}% - 12px)` }}
                      ></div>
                    </div>
                    
                    {/* Slider Input (hidden but functional) */}
            <input
              type="range"
              min="0"
              max="100"
              value={riskThreshold}
              onChange={(e) => setRiskThreshold(Number(e.target.value))}
                      className="w-full h-3 opacity-0 absolute cursor-pointer appearance-none"
                    />
                    
                    {/* Labels */}
                    <div className="flex justify-between text-xs text-gray-500 font-medium">
                      <span>0%</span>
                      <span className="font-bold text-orange-600 text-lg">{riskThreshold}%</span>
                      <span>100%</span>
                    </div>
                  </div>
                </div>
          </div>

              {/* Results Section */}
              <div className="space-y-6">
          {/* Scenario Impact */}
                <div className="bg-gradient-to-r from-red-50 to-pink-50 p-6 rounded-xl border border-red-200">
                  <h4 className="text-gray-800 font-semibold mb-3">Scenario Impact</h4>
                  <p className="text-gray-700 text-sm">
                    With current parameters,{" "}
                    <span className="font-bold text-red-600 text-lg">18 projects</span> are likely to
            exceed the risk threshold in the next {forecastTime} months.
                  </p>
          </div>

                {/* Metrics Grid */}
                <div className="grid grid-cols-1 gap-4">
                  <div className="bg-gradient-to-r from-red-50 to-orange-50 p-4 rounded-xl border border-red-200">
                    <p className="text-gray-600 text-sm">Projected Cost Impact</p>
                    <p className="text-red-600 font-bold text-2xl">+12.5%</p>
                  </div>
                  <div className="bg-gradient-to-r from-yellow-50 to-orange-50 p-4 rounded-xl border border-yellow-200">
                    <p className="text-gray-600 text-sm">Timeline Impact</p>
                    <p className="text-orange-600 font-bold text-2xl">+8.2%</p>
                  </div>
                  <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-4 rounded-xl border border-green-200">
                    <p className="text-gray-600 text-sm">Confidence Level</p>
                    <p className="text-green-600 font-bold text-2xl">87%</p>
                  </div>
                </div>
            </div>
            </div>

            {/* Action Button */}
            <div className="mt-8 pt-6 border-t border-gray-200/50 relative z-10">
              <button className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-4 px-6 rounded-xl font-semibold text-lg hover:from-blue-700 hover:to-indigo-700 transition-all duration-300 transform hover:scale-105 shadow-xl hover:shadow-2xl flex items-center justify-center space-x-3 relative overflow-hidden group">
                <div className="absolute inset-0 bg-white/10 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></div>
                <IconComponent type="download" className="w-6 h-6 relative z-10" />
                <span className="relative z-10">Generate Detailed Risk Report</span>
              </button>
            </div>
          </div>
        )}
        </div>
      </div>
    </div>
  );
}
