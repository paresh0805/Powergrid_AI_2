import React, { useState } from "react";
import { 
  MapPin, 
  Layers, 
  IndianRupee, 
  Calendar, 
  Users, 
  AlertTriangle, 
  Shield, 
  Zap, 
  Building, 
  Clock,
  FileText,
  Target,
  TrendingUp,
  CheckCircle,
  Info,
  ChevronDown,
  ChevronUp
} from "lucide-react";

function NewProject() {
  const [formData, setFormData] = useState({
    projectName: "",
    projectType: "",
    location: "",
    terrain: "",
    estimatedCost: "",
    duration: "",
    teamSize: "",
    keyMaterials: [],
    vendors: "",
    extremeWeather: false,
    environmentalFactors: "",
    regulatoryApprovals: "",
    // New comprehensive fields
    voltageLevel: "",
    capacity: "",
    projectPhase: "",
    budgetAllocation: {
      materials: "",
      labor: "",
      equipment: "",
      permits: "",
      contingency: ""
    },
    riskFactors: [],
    complianceRequirements: [],
    stakeholders: "",
    timeline: {
      planning: "",
      procurement: "",
      construction: "",
      testing: "",
      commissioning: ""
    },
    technicalSpecs: {
      conductorType: "",
      towerType: "",
      substationCapacity: "",
      protectionScheme: ""
    },
    sustainabilityGoals: [],
    qualityStandards: "",
    safetyRequirements: ""
  });

  const [errors, setErrors] = useState({});
  const [expandedSections, setExpandedSections] = useState({
    basic: true,
    budget: false,
    technical: false,
    risk: false
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    
    if (type === "checkbox") {
      if (name === "keyMaterials" || name === "riskFactors" || name === "complianceRequirements" || name === "sustainabilityGoals") {
        setFormData((prev) => ({
          ...prev,
          [name]: checked
            ? [...prev[name], value]
            : prev[name].filter((item) => item !== value)
        }));
      } else {
        setFormData((prev) => ({ ...prev, [name]: checked }));
      }
    } else if (name.includes('.')) {
      const [parent, child] = name.split('.');
      setFormData((prev) => ({
        ...prev,
        [parent]: {
          ...prev[parent],
          [child]: value
        }
      }));
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.projectName) newErrors.projectName = "Project name is required";
    if (!formData.projectType) newErrors.projectType = "Project type is required";
    if (!formData.location) newErrors.location = "Location is required";
    if (!formData.terrain) newErrors.terrain = "Terrain type is required";
    if (!formData.teamSize) newErrors.teamSize = "Team size is required";
    if (!formData.duration) newErrors.duration = "Duration is required";
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      console.log("Project Data:", formData);
      alert("Project details submitted successfully! AI analysis will begin shortly.");
    }
  };

  const toggleSection = (section) => {
    setExpandedSections(prev => ({
      ...prev,
      [section]: !prev[section]
    }));
  };


  return (
    <div className="h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50 overflow-y-auto">
      <div className="max-w-6xl mx-auto p-6 pb-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">🚀 New Project Setup</h1>
          <p className="text-lg text-gray-600">
            Create a comprehensive project profile for AI-powered analysis and predictions
          </p>
        </div>

        {/* Form Container */}
        <div className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
          <div className="p-8">
            <form onSubmit={handleSubmit} className="space-y-8">
              
              {/* Basic Information Section */}
              <div className="border border-gray-200 rounded-xl p-6">
                <button
                  type="button"
                  onClick={() => toggleSection('basic')}
                  className="w-full flex items-center justify-between text-left mb-6"
                >
                  <div className="flex items-center gap-3">
                    <FileText size={24} className="text-blue-600" />
                    <h2 className="text-xl font-semibold text-gray-800">Basic Information</h2>
                  </div>
                  {expandedSections.basic ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                </button>
                
                {expandedSections.basic && (
                  <div className="space-y-6">
          {/* Project Name & Type */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Project Name *
                        </label>
              <input
                type="text"
                name="projectName"
                value={formData.projectName}
                onChange={handleChange}
                          placeholder="e.g., Mumbai-Pune 400kV Transmission Line"
                          className={`w-full border rounded-lg p-3 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all ${
                            errors.projectName ? 'border-red-500' : 'border-gray-300'
                          }`}
                        />
                        {errors.projectName && <p className="text-red-500 text-xs mt-1">{errors.projectName}</p>}
            </div>
            <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Project Type *
                        </label>
              <select
                name="projectType"
                value={formData.projectType}
                onChange={handleChange}
                          className={`w-full border rounded-lg p-3 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all ${
                            errors.projectType ? 'border-red-500' : 'border-gray-300'
                          }`}
              >
                <option value="">Select project type</option>
                          <option value="Transmission">Transmission Line</option>
                <option value="Substation">Substation</option>
                          <option value="Distribution">Distribution Network</option>
                          <option value="Renewable">Renewable Integration</option>
                          <option value="Smart Grid">Smart Grid</option>
              </select>
                        {errors.projectType && <p className="text-red-500 text-xs mt-1">{errors.projectType}</p>}
            </div>
          </div>

          {/* Location & Terrain */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
                        <label className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-2">
                          <MapPin size={16} className="text-blue-600" />
                          Location/State *
              </label>
              <select
                name="location"
                value={formData.location}
                onChange={handleChange}
                          className={`w-full border rounded-lg p-3 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all ${
                            errors.location ? 'border-red-500' : 'border-gray-300'
                          }`}
              >
                <option value="">Select location</option>
                <option value="Maharashtra">Maharashtra</option>
                <option value="Gujarat">Gujarat</option>
                <option value="Karnataka">Karnataka</option>
                          <option value="Tamil Nadu">Tamil Nadu</option>
                          <option value="Rajasthan">Rajasthan</option>
                          <option value="Uttar Pradesh">Uttar Pradesh</option>
              </select>
                        {errors.location && <p className="text-red-500 text-xs mt-1">{errors.location}</p>}
            </div>
            <div>
                        <label className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-2">
                          <Layers size={16} className="text-green-600" />
                          Terrain Type *
              </label>
              <select
                name="terrain"
                value={formData.terrain}
                onChange={handleChange}
                          className={`w-full border rounded-lg p-3 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all ${
                            errors.terrain ? 'border-red-500' : 'border-gray-300'
                          }`}
              >
                <option value="">Select terrain</option>
                <option value="Plain">Plain</option>
                <option value="Hilly">Hilly</option>
                <option value="Forest">Forest</option>
                          <option value="Desert">Desert</option>
                          <option value="Coastal">Coastal</option>
                          <option value="Urban">Urban</option>
                        </select>
                        {errors.terrain && <p className="text-red-500 text-xs mt-1">{errors.terrain}</p>}
                      </div>
                    </div>

                    {/* Project Phase & Voltage Level */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-2">
                          <Target size={16} className="text-purple-600" />
                          Project Phase
                        </label>
                        <select
                          name="projectPhase"
                          value={formData.projectPhase}
                          onChange={handleChange}
                          className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                        >
                          <option value="">Select phase</option>
                          <option value="Planning">Planning</option>
                          <option value="Design">Design</option>
                          <option value="Procurement">Procurement</option>
                          <option value="Construction">Construction</option>
                          <option value="Testing">Testing</option>
                          <option value="Commissioning">Commissioning</option>
                        </select>
                      </div>
                      <div>
                        <label className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-2">
                          <Zap size={16} className="text-yellow-600" />
                          Voltage Level
                        </label>
                        <select
                          name="voltageLevel"
                          value={formData.voltageLevel}
                          onChange={handleChange}
                          className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                        >
                          <option value="">Select voltage level</option>
                          <option value="11kV">11kV</option>
                          <option value="33kV">33kV</option>
                          <option value="132kV">132kV</option>
                          <option value="220kV">220kV</option>
                          <option value="400kV">400kV</option>
                          <option value="765kV">765kV</option>
              </select>
            </div>
          </div>

                    {/* Capacity */}
            <div>
                      <label className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-2">
                        <Building size={16} className="text-indigo-600" />
                        Project Capacity (MW)
              </label>
              <input
                type="number"
                        name="capacity"
                        value={formData.capacity}
                        onChange={handleChange}
                        placeholder="e.g., 500"
                        className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                      />
                    </div>
                  </div>
                )}
              </div>

              {/* Budget & Timeline Section */}
              <div className="border border-gray-200 rounded-xl p-6">
                <button
                  type="button"
                  onClick={() => toggleSection('budget')}
                  className="w-full flex items-center justify-between text-left mb-6"
                >
                  <div className="flex items-center gap-3">
                    <TrendingUp size={24} className="text-green-600" />
                    <h2 className="text-xl font-semibold text-gray-800">Budget & Timeline</h2>
                  </div>
                  {expandedSections.budget ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                </button>
                
                {expandedSections.budget && (
                  <div className="space-y-6">
                    {/* Budget Allocation */}
                    <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-6 rounded-xl">
                      <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
                        <IndianRupee size={20} className="text-green-600" />
                        Budget Allocation (Crores)
                      </h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">Materials</label>
                          <input
                            type="number"
                            name="budgetAllocation.materials"
                            value={formData.budgetAllocation.materials}
                            onChange={handleChange}
                            placeholder="e.g., 150"
                            className="w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">Labor</label>
                          <input
                            type="number"
                            name="budgetAllocation.labor"
                            value={formData.budgetAllocation.labor}
                            onChange={handleChange}
                            placeholder="e.g., 80"
                            className="w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">Equipment</label>
                          <input
                            type="number"
                            name="budgetAllocation.equipment"
                            value={formData.budgetAllocation.equipment}
                            onChange={handleChange}
                            placeholder="e.g., 60"
                            className="w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">Permits</label>
                          <input
                            type="number"
                            name="budgetAllocation.permits"
                            value={formData.budgetAllocation.permits}
                            onChange={handleChange}
                            placeholder="e.g., 20"
                            className="w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">Contingency</label>
                          <input
                            type="number"
                            name="budgetAllocation.contingency"
                            value={formData.budgetAllocation.contingency}
                            onChange={handleChange}
                            placeholder="e.g., 40"
                            className="w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          />
                        </div>
                      </div>
                    </div>

                    {/* Timeline */}
                    <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-6 rounded-xl">
                      <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
                        <Clock size={20} className="text-green-600" />
                        Project Timeline (Months)
                      </h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">Planning</label>
                          <input
                            type="number"
                            name="timeline.planning"
                            value={formData.timeline.planning}
                            onChange={handleChange}
                            placeholder="e.g., 3"
                            className="w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">Procurement</label>
                          <input
                            type="number"
                            name="timeline.procurement"
                            value={formData.timeline.procurement}
                            onChange={handleChange}
                            placeholder="e.g., 4"
                            className="w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">Construction</label>
                          <input
                            type="number"
                            name="timeline.construction"
                            value={formData.timeline.construction}
                onChange={handleChange}
                            placeholder="e.g., 8"
                            className="w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">Testing</label>
              <input
                type="number"
                            name="timeline.testing"
                            value={formData.timeline.testing}
                onChange={handleChange}
                            placeholder="e.g., 2"
                            className="w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">Commissioning</label>
                          <input
                            type="number"
                            name="timeline.commissioning"
                            value={formData.timeline.commissioning}
                            onChange={handleChange}
                            placeholder="e.g., 1"
                            className="w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          />
                        </div>
                      </div>
                    </div>

                    {/* Team Size & Duration */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-2">
                          <Users size={16} className="text-blue-600" />
                          Team Size *
              </label>
              <input
                type="number"
                name="teamSize"
                value={formData.teamSize}
                onChange={handleChange}
                placeholder="e.g., 50"
                          className={`w-full border rounded-lg p-3 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all ${
                            errors.teamSize ? 'border-red-500' : 'border-gray-300'
                          }`}
                        />
                        {errors.teamSize && <p className="text-red-500 text-xs mt-1">{errors.teamSize}</p>}
                      </div>
                      <div>
                        <label className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-2">
                          <Calendar size={16} className="text-purple-600" />
                          Total Duration (Months) *
                        </label>
                        <input
                          type="number"
                          name="duration"
                          value={formData.duration}
                          onChange={handleChange}
                          placeholder="e.g., 18"
                          className={`w-full border rounded-lg p-3 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all ${
                            errors.duration ? 'border-red-500' : 'border-gray-300'
                          }`}
                        />
                        {errors.duration && <p className="text-red-500 text-xs mt-1">{errors.duration}</p>}
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Technical Details Section */}
              <div className="border border-gray-200 rounded-xl p-6">
                <button
                  type="button"
                  onClick={() => toggleSection('technical')}
                  className="w-full flex items-center justify-between text-left mb-6"
                >
                  <div className="flex items-center gap-3">
                    <Zap size={24} className="text-purple-600" />
                    <h2 className="text-xl font-semibold text-gray-800">Technical Details</h2>
                  </div>
                  {expandedSections.technical ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                </button>
                
                {expandedSections.technical && (
                  <div className="space-y-6">
                    {/* Technical Specifications */}
                    <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-6 rounded-xl">
                      <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
                        <Zap size={20} className="text-purple-600" />
                        Technical Specifications
                      </h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">Conductor Type</label>
                          <select
                            name="technicalSpecs.conductorType"
                            value={formData.technicalSpecs.conductorType}
                            onChange={handleChange}
                            className="w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          >
                            <option value="">Select conductor type</option>
                            <option value="ACSR">ACSR (Aluminum Conductor Steel Reinforced)</option>
                            <option value="AAAC">AAAC (All Aluminum Alloy Conductor)</option>
                            <option value="ACAR">ACAR (Aluminum Conductor Alloy Reinforced)</option>
                            <option value="HTLS">HTLS (High Temperature Low Sag)</option>
                          </select>
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">Tower Type</label>
                          <select
                            name="technicalSpecs.towerType"
                            value={formData.technicalSpecs.towerType}
                            onChange={handleChange}
                            className="w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          >
                            <option value="">Select tower type</option>
                            <option value="Lattice">Lattice Tower</option>
                            <option value="Monopole">Monopole Tower</option>
                            <option value="Tubular">Tubular Tower</option>
                            <option value="Guyed">Guyed Tower</option>
                          </select>
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">Substation Capacity (MVA)</label>
                          <input
                            type="number"
                            name="technicalSpecs.substationCapacity"
                            value={formData.technicalSpecs.substationCapacity}
                            onChange={handleChange}
                            placeholder="e.g., 315"
                            className="w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">Protection Scheme</label>
                          <select
                            name="technicalSpecs.protectionScheme"
                            value={formData.technicalSpecs.protectionScheme}
                            onChange={handleChange}
                            className="w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          >
                            <option value="">Select protection scheme</option>
                            <option value="Distance">Distance Protection</option>
                            <option value="Differential">Differential Protection</option>
                            <option value="Overcurrent">Overcurrent Protection</option>
                            <option value="Pilot">Pilot Wire Protection</option>
                          </select>
                        </div>
            </div>
          </div>

          {/* Materials */}
          <div>
                      <label className="block text-sm font-medium text-gray-700 mb-3">Key Materials Required</label>
                      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
              {[
                          "Steel Structures",
                "Concrete",
                          "Aluminum Conductors",
                          "Copper Cables",
                "Fiber Optic Cables",
                          "Power Transformers",
                "Insulators",
                          "Switchgear",
                          "Protection Relays",
                          "SCADA Systems",
                          "Earthing Materials",
                          "Lightning Arresters"
              ].map((mat) => (
                <label
                  key={mat}
                            className={`flex items-center gap-2 p-3 rounded-lg border-2 cursor-pointer transition-all hover:bg-blue-50 ${
                              formData.keyMaterials.includes(mat)
                                ? 'border-blue-500 bg-blue-50'
                                : 'border-gray-200 hover:border-gray-300'
                            }`}
                >
                  <input
                    type="checkbox"
                    name="keyMaterials"
                    value={mat}
                    checked={formData.keyMaterials.includes(mat)}
                    onChange={handleChange}
                              className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                  />
                            <span className="text-sm font-medium">{mat}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Vendors */}
          <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Key Vendors/Suppliers</label>
                      <textarea
              name="vendors"
              value={formData.vendors}
              onChange={handleChange}
                        placeholder="List key vendors and suppliers for materials and equipment..."
                        rows={3}
                        className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
            />
          </div>

                    {/* Stakeholders */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Key Stakeholders</label>
                      <textarea
                        name="stakeholders"
                        value={formData.stakeholders}
                        onChange={handleChange}
                        placeholder="List key stakeholders including government agencies, local communities, contractors..."
                        rows={3}
                        className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                      />
                    </div>
                  </div>
                )}
              </div>

              {/* Risk & Compliance Section */}
              <div className="border border-gray-200 rounded-xl p-6">
                <button
                  type="button"
                  onClick={() => toggleSection('risk')}
                  className="w-full flex items-center justify-between text-left mb-6"
                >
                  <div className="flex items-center gap-3">
                    <Shield size={24} className="text-red-600" />
                    <h2 className="text-xl font-semibold text-gray-800">Risk & Compliance</h2>
                  </div>
                  {expandedSections.risk ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                </button>
                
                {expandedSections.risk && (
                  <div className="space-y-6">
                    {/* Risk Factors */}
                    <div className="bg-gradient-to-r from-red-50 to-orange-50 p-6 rounded-xl">
                      <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
                        <AlertTriangle size={20} className="text-red-600" />
                        Risk Factors
                      </h3>
                      <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                        {[
                          "Weather Delays",
                          "Land Acquisition Issues",
                          "Regulatory Delays",
                          "Supply Chain Disruptions",
                          "Environmental Clearance",
                          "Technical Challenges",
                          "Cost Overruns",
                          "Labor Shortages",
                          "Equipment Failures",
                          "Political Instability",
                          "Natural Disasters",
                          "Currency Fluctuations"
                        ].map((risk) => (
                          <label
                            key={risk}
                            className={`flex items-center gap-2 p-3 rounded-lg border-2 cursor-pointer transition-all hover:bg-red-50 ${
                              formData.riskFactors.includes(risk)
                                ? 'border-red-500 bg-red-50'
                                : 'border-gray-200 hover:border-gray-300'
                            }`}
                          >
                            <input
                              type="checkbox"
                              name="riskFactors"
                              value={risk}
                              checked={formData.riskFactors.includes(risk)}
                              onChange={handleChange}
                              className="w-4 h-4 text-red-600 border-gray-300 rounded focus:ring-red-500"
                            />
                            <span className="text-sm font-medium">{risk}</span>
                          </label>
                        ))}
                      </div>
                    </div>

                    {/* Compliance Requirements */}
                    <div className="bg-gradient-to-r from-green-50 to-teal-50 p-6 rounded-xl">
                      <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
                        <Shield size={20} className="text-green-600" />
                        Compliance Requirements
                      </h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        {[
                          "Environmental Clearance",
                          "Forest Clearance",
                          "Land Acquisition Approval",
                          "Wildlife Clearance",
                          "Coastal Regulation Zone",
                          "Air Quality Clearance",
                          "Water Body Clearance",
                          "Archaeological Survey",
                          "Safety Standards Compliance",
                          "Quality Assurance Standards",
                          "Grid Code Compliance",
                          "Tariff Approval"
                        ].map((req) => (
                          <label
                            key={req}
                            className={`flex items-center gap-2 p-3 rounded-lg border-2 cursor-pointer transition-all hover:bg-green-50 ${
                              formData.complianceRequirements.includes(req)
                                ? 'border-green-500 bg-green-50'
                                : 'border-gray-200 hover:border-gray-300'
                            }`}
                          >
            <input
              type="checkbox"
                              name="complianceRequirements"
                              value={req}
                              checked={formData.complianceRequirements.includes(req)}
              onChange={handleChange}
                              className="w-4 h-4 text-green-600 border-gray-300 rounded focus:ring-green-500"
            />
                            <span className="text-sm font-medium">{req}</span>
                          </label>
                        ))}
                      </div>
          </div>

          {/* Environmental Factors */}
          <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Environmental Factors</label>
                      <textarea
              name="environmentalFactors"
              value={formData.environmentalFactors}
              onChange={handleChange}
                        placeholder="Describe environmental considerations like protected areas, wildlife corridors, flood zones, etc."
                        rows={3}
                        className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
            />
          </div>

                    {/* Sustainability Goals */}
          <div>
                      <label className="block text-sm font-medium text-gray-700 mb-3">Sustainability Goals</label>
                      <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                        {[
                          "Carbon Neutral",
                          "Renewable Integration",
                          "Energy Efficiency",
                          "Waste Reduction",
                          "Biodiversity Conservation",
                          "Community Development",
                          "Green Building Standards",
                          "Water Conservation"
                        ].map((goal) => (
                          <label
                            key={goal}
                            className={`flex items-center gap-2 p-3 rounded-lg border-2 cursor-pointer transition-all hover:bg-green-50 ${
                              formData.sustainabilityGoals.includes(goal)
                                ? 'border-green-500 bg-green-50'
                                : 'border-gray-200 hover:border-gray-300'
                            }`}
                          >
                            <input
                              type="checkbox"
                              name="sustainabilityGoals"
                              value={goal}
                              checked={formData.sustainabilityGoals.includes(goal)}
                              onChange={handleChange}
                              className="w-4 h-4 text-green-600 border-gray-300 rounded focus:ring-green-500"
                            />
                            <span className="text-sm font-medium">{goal}</span>
            </label>
                        ))}
                      </div>
                    </div>

                    {/* Quality Standards & Safety */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Quality Standards</label>
                        <select
                          name="qualityStandards"
                          value={formData.qualityStandards}
                          onChange={handleChange}
                          className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        >
                          <option value="">Select quality standard</option>
                          <option value="ISO 9001">ISO 9001</option>
                          <option value="ISO 14001">ISO 14001</option>
                          <option value="OHSAS 18001">OHSAS 18001</option>
                          <option value="IEC 61850">IEC 61850</option>
                          <option value="IEEE Standards">IEEE Standards</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Safety Requirements</label>
                        <select
                          name="safetyRequirements"
                          value={formData.safetyRequirements}
                          onChange={handleChange}
                          className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        >
                          <option value="">Select safety standard</option>
                          <option value="OSHA">OSHA Standards</option>
                          <option value="NFPA 70E">NFPA 70E</option>
                          <option value="IEC 60364">IEC 60364</option>
                          <option value="Local Safety Codes">Local Safety Codes</option>
                        </select>
                      </div>
                    </div>

                    {/* Extreme Weather Checkbox */}
                    <div className="flex items-center gap-3 p-4 bg-yellow-50 rounded-lg border border-yellow-200">
            <input
                        type="checkbox"
                        name="extremeWeather"
                        checked={formData.extremeWeather}
              onChange={handleChange}
                        className="w-5 h-5 text-yellow-600 border-gray-300 rounded focus:ring-yellow-500"
                      />
                      <div>
                        <span className="font-medium text-gray-800">Project affected by monsoon/extreme weather</span>
                        <p className="text-sm text-gray-600">Check if project timeline may be impacted by seasonal weather conditions</p>
                      </div>
                    </div>
                  </div>
                )}
          </div>

              {/* Submit Button */}
              <div className="flex justify-center pt-6">
          <button
            type="submit"
                  className="px-12 py-4 bg-gradient-to-r from-green-600 to-blue-600 text-white rounded-lg font-medium hover:from-green-700 hover:to-blue-700 transition-all flex items-center gap-3 text-lg"
          >
                  <Zap size={20} />
            Generate AI Prediction
          </button>
              </div>
        </form>
          </div>
        </div>

        {/* Info Panel */}
        <div className="mt-6 bg-blue-50 border border-blue-200 rounded-xl p-4">
          <div className="flex items-start gap-3">
            <Info size={20} className="text-blue-600 mt-0.5 flex-shrink-0" />
            <div>
              <h4 className="font-medium text-blue-900 mb-1">AI-Powered Analysis</h4>
              <p className="text-sm text-blue-700">
                Our AI will analyze your project details to provide accurate cost estimates, timeline predictions, 
                risk assessments, and optimization recommendations based on historical data and industry best practices.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default NewProject;
