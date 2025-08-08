import React, { useState, useRef } from 'react';
import { 
  User, 
  Lock, 
  Upload, 
  FileText, 
  BarChart3, 
  DollarSign, 
  Shield, 
  Link2, 
  Database, 
  Settings, 
  Download,
  Plus,
  Search,
  Filter,
  Calendar,
  AlertCircle,
  CheckCircle,
  Clock,
  TrendingUp,
  FileSpreadsheet,
  FileImage,
  File
} from 'lucide-react';

const iFUISIONApp = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentTab, setCurrentTab] = useState('budget');
  const [loginData, setLoginData] = useState({ username: '', password: '' });
  const [isDemoMode, setIsDemoMode] = useState(false);
  const [projects, setProjects] = useState([
    { id: 1, name: 'Enterprise Security Upgrade', budget: 2500000, status: 'In Progress', compliance: 85 },
    { id: 2, name: 'Cloud Migration Initiative', budget: 4200000, status: 'Planning', compliance: 92 },
    { id: 3, name: 'Data Analytics Platform', budget: 1800000, status: 'Completed', compliance: 98 }
  ]);
  const fileInputRef = useRef(null);

  const handleLogin = () => {
    if (loginData.username === 'ADMIN123' && loginData.password === '12345&') {
      setIsLoggedIn(true);
      setIsDemoMode(true);
    }
  };

  const handleFileUpload = (event) => {
    const files = Array.from(event.target.files);
    console.log('Uploaded files:', files.map(f => f.name));
    alert(`Successfully uploaded ${files.length} file(s): ${files.map(f => f.name).join(', ')}`);
  };

  const tabs = [
    { id: 'budget', name: 'Budget Preparation', icon: DollarSign, desc: 'PPBE OMB A-11, TBM Frameworks' },
    { id: 'investments', name: 'IT Investments', icon: TrendingUp, desc: 'BY26 IT Collect' },
    { id: 'acquisitions', name: 'Acquisitions Tracker', icon: FileText, desc: 'FAR Regulations' },
    { id: 'projects', name: 'Project Tracker', icon: BarChart3, desc: 'OMB A-130, BY26 IT Collect' },
    { id: 'systems', name: 'Systems Information', icon: Shield, desc: 'FISMA Compliance' },
    { id: 'integration', name: 'Data Integration', icon: Database, desc: 'JIRA, SharePoint, Teams, ServiceNow' },
    { id: 'reports', name: 'Collection Reports', icon: FileSpreadsheet, desc: 'Integrated Data Reports' },
    { id: 'compliance', name: 'Compliance', icon: CheckCircle, desc: 'Budget & IT Investment Compliance' }
  ];

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-teal-50 to-green-50 flex items-center justify-center p-4">
        <div className="w-full max-w-6xl bg-white rounded-3xl shadow-2xl overflow-hidden">
          <div className="flex min-h-[600px]">
            {/* Left Side - Login Form */}
            <div className="flex-1 p-12 flex flex-col justify-center">
              <div className="max-w-md mx-auto w-full">
                <div className="mb-8">
                  <div className="flex items-center mb-6">
                    <div className="w-12 h-12 bg-gradient-to-r from-teal-500 to-blue-600 rounded-xl flex items-center justify-center mr-4">
                      <Database className="w-7 h-7 text-white" />
                    </div>
                    <h1 className="text-3xl font-bold text-gray-800">iFUISION</h1>
                  </div>
                  <p className="text-gray-600 text-lg">Integrated Federal Unified Information System</p>
                </div>

                <div className="mb-8">
                  <div className="flex border-b">
                    <button className="pb-3 px-1 border-b-2 border-teal-500 text-teal-600 font-semibold">
                      Login
                    </button>
                    <button className="pb-3 px-1 ml-8 text-gray-400">
                      Sign up
                    </button>
                  </div>
                </div>

                <div className="space-y-6">
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                      type="text"
                      placeholder="Enter username or email"
                      className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                      value={loginData.username}
                      onChange={(e) => setLoginData({...loginData, username: e.target.value})}
                    />
                  </div>

                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                      type="password"
                      placeholder="Password"
                      className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                      value={loginData.password}
                      onChange={(e) => setLoginData({...loginData, password: e.target.value})}
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <button className="text-teal-600 hover:text-teal-700 font-medium">
                      Forgot your password?
                    </button>
                  </div>

                  <button
                    onClick={handleLogin}
                    className="w-full bg-gradient-to-r from-teal-500 to-blue-600 text-white py-3 rounded-lg font-semibold hover:from-teal-600 hover:to-blue-700 transition-all duration-200"
                  >
                    Login
                  </button>

                  <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
                    <p className="text-sm text-blue-800 font-semibold mb-2">Demo Mode Credentials:</p>
                    <p className="text-sm text-blue-700">Username: <code className="bg-blue-100 px-2 py-1 rounded">ADMIN123</code></p>
                    <p className="text-sm text-blue-700">Password: <code className="bg-blue-100 px-2 py-1 rounded">12345&</code></p>
                  </div>

                  <div className="text-center">
                    <button className="bg-gray-100 text-gray-700 px-6 py-2 rounded-lg font-medium hover:bg-gray-200 transition-colors">
                      🏛️ PIV Login
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Side - Illustration */}
            <div className="flex-1 bg-gradient-to-br from-teal-400 via-teal-500 to-blue-600 p-12 flex items-center justify-center">
              <div className="text-center text-white">
                <div className="relative mb-8">
                  <div className="w-64 h-48 bg-white/20 rounded-2xl backdrop-blur-sm p-8 mx-auto">
                    <div className="w-full h-24 bg-white/30 rounded-lg mb-4"></div>
                    <div className="space-y-2">
                      <div className="h-3 bg-white/40 rounded"></div>
                      <div className="h-3 bg-white/30 rounded w-3/4"></div>
                      <div className="h-3 bg-white/20 rounded w-1/2"></div>
                    </div>
                  </div>
                  <div className="absolute -bottom-4 -right-4 w-16 h-20 bg-white/20 rounded-lg"></div>
                </div>
                <h2 className="text-2xl font-bold mb-4">Federal IT Investment Management</h2>
                <p className="text-teal-100 text-lg">Streamline compliance, track investments, and manage acquisitions</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const renderTabContent = () => {
    switch(currentTab) {
      case 'budget':
        return (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-semibold text-gray-700">PPBE Process</h3>
                  <div className="w-3 h-3 bg-green-400 rounded-full"></div>
                </div>
                <p className="text-2xl font-bold text-gray-900 mb-2">$47.2M</p>
                <p className="text-sm text-gray-500">FY25 Allocation</p>
              </div>
              <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-semibold text-gray-700">OMB A-11 Compliance</h3>
                  <div className="w-3 h-3 bg-yellow-400 rounded-full"></div>
                </div>
                <p className="text-2xl font-bold text-gray-900 mb-2">92%</p>
                <p className="text-sm text-gray-500">Compliance Rate</p>
              </div>
              <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-semibold text-gray-700">TBM Framework</h3>
                  <div className="w-3 h-3 bg-blue-400 rounded-full"></div>
                </div>
                <p className="text-2xl font-bold text-gray-900 mb-2">15</p>
                <p className="text-sm text-gray-500">Active Towers</p>
              </div>
            </div>
            
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h3 className="text-lg font-semibold mb-4">Budget Allocation Overview</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Operations & Maintenance</span>
                  <div className="flex items-center space-x-3">
                    <div className="w-32 bg-gray-200 rounded-full h-2">
                      <div className="bg-blue-500 h-2 rounded-full" style={{width: '65%'}}></div>
                    </div>
                    <span className="text-sm font-medium">$30.7M</span>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Development & Modernization</span>
                  <div className="flex items-center space-x-3">
                    <div className="w-32 bg-gray-200 rounded-full h-2">
                      <div className="bg-green-500 h-2 rounded-full" style={{width: '25%'}}></div>
                    </div>
                    <span className="text-sm font-medium">$11.8M</span>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Security & Compliance</span>
                  <div className="flex items-center space-x-3">
                    <div className="w-32 bg-gray-200 rounded-full h-2">
                      <div className="bg-red-500 h-2 rounded-full" style={{width: '10%'}}></div>
                    </div>
                    <span className="text-sm font-medium">$4.7M</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );

      case 'investments':
        return (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-xl font-semibold">IT Investment Portfolio (BY26)</h2>
              <button className="bg-teal-600 text-white px-4 py-2 rounded-lg flex items-center space-x-2">
                <Plus className="w-4 h-4" />
                <span>New Investment</span>
              </button>
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {projects.map((project) => (
                <div key={project.id} className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                  <div className="flex justify-between items-start mb-4">
                    <h3 className="font-semibold text-gray-900">{project.name}</h3>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      project.status === 'Completed' ? 'bg-green-100 text-green-800' :
                      project.status === 'In Progress' ? 'bg-blue-100 text-blue-800' :
                      'bg-yellow-100 text-yellow-800'
                    }`}>
                      {project.status}
                    </span>
                  </div>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Budget:</span>
                      <span className="font-medium">${(project.budget / 1000000).toFixed(1)}M</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Compliance Score:</span>
                      <span className="font-medium">{project.compliance}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-teal-500 h-2 rounded-full" 
                        style={{width: `${project.compliance}%`}}
                      ></div>
                    </div>
                    <button className="w-full mt-4 text-teal-600 border border-teal-600 py-2 rounded-lg hover:bg-teal-50 flex items-center justify-center space-x-2">
                      <Link2 className="w-4 h-4" />
                      <span>Link Projects</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );

      case 'acquisitions':
        return (
          <div className="space-y-6">
            <h2 className="text-xl font-semibold">Acquisitions Tracker (FAR Compliance)</h2>
            <div className="bg-white rounded-xl shadow-sm border border-gray-200">
              <div className="p-6 border-b border-gray-200">
                <div className="flex space-x-4">
                  <button className="flex items-center space-x-2 px-4 py-2 bg-gray-100 rounded-lg">
                    <Search className="w-4 h-4" />
                    <span>Search</span>
                  </button>
                  <button className="flex items-center space-x-2 px-4 py-2 bg-gray-100 rounded-lg">
                    <Filter className="w-4 h-4" />
                    <span>Filter</span>
                  </button>
                  <button className="flex items-center space-x-2 px-4 py-2 bg-teal-600 text-white rounded-lg">
                    <Plus className="w-4 h-4" />
                    <span>New Acquisition</span>
                  </button>
                </div>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Contract ID</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Vendor</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Value</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">FAR Compliance</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    <tr>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">CON-2024-001</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">TechCorp Solutions</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">$2.4M</td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                          Compliant
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">Active</td>
                    </tr>
                    <tr>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">CON-2024-002</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">SecureIT Inc</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">$1.8M</td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800">
                          Under Review
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">Pending</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        );

      case 'projects':
        return (
          <div className="space-y-6">
            <h2 className="text-xl font-semibold">Project Tracker (OMB A-130 Compliance)</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                    <BarChart3 className="w-4 h-4 text-blue-600" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-gray-900">24</p>
                    <p className="text-sm text-gray-500">Active Projects</p>
                  </div>
                </div>
              </div>
              <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center">
                    <CheckCircle className="w-4 h-4 text-green-600" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-gray-900">18</p>
                    <p className="text-sm text-gray-500">On Track</p>
                  </div>
                </div>
              </div>
              <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-yellow-100 rounded-lg flex items-center justify-center">
                    <Clock className="w-4 h-4 text-yellow-600" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-gray-900">4</p>
                    <p className="text-sm text-gray-500">At Risk</p>
                  </div>
                </div>
              </div>
              <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-red-100 rounded-lg flex items-center justify-center">
                    <AlertCircle className="w-4 h-4 text-red-600" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-gray-900">2</p>
                    <p className="text-sm text-gray-500">Critical</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h3 className="text-lg font-semibold mb-4">Project Compliance Dashboard</h3>
              <div className="space-y-4">
                {projects.map((project) => (
                  <div key={project.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                    <div className="flex-1">
                      <h4 className="font-medium text-gray-900">{project.name}</h4>
                      <p className="text-sm text-gray-500">Budget: ${(project.budget / 1000000).toFixed(1)}M</p>
                    </div>
                    <div className="flex items-center space-x-4">
                      <div className="text-right">
                        <p className="text-sm font-medium text-gray-900">{project.compliance}%</p>
                        <p className="text-xs text-gray-500">A-130 Compliance</p>
                      </div>
                      <div className="w-16 bg-gray-200 rounded-full h-2">
                        <div 
                          className="bg-teal-500 h-2 rounded-full" 
                          style={{width: `${project.compliance}%`}}
                        ></div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        );

      case 'systems':
        return (
          <div className="space-y-6">
            <h2 className="text-xl font-semibold">Systems Information (FISMA Compliance)</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
                <div className="flex items-center justify-between mb-4">
                  <Shield className="w-8 h-8 text-blue-500" />
                  <span className="text-xs font-medium text-green-600 bg-green-100 px-2 py-1 rounded-full">ACTIVE</span>
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">Security Controls</h3>
                <p className="text-2xl font-bold text-gray-900 mb-1">847</p>
                <p className="text-sm text-gray-500">Implemented Controls</p>
              </div>
              <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
                <div className="flex items-center justify-between mb-4">
                  <AlertCircle className="w-8 h-8 text-yellow-500" />
                  <span className="text-xs font-medium text-yellow-600 bg-yellow-100 px-2 py-1 rounded-full">REVIEW</span>
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">Risk Assessments</h3>
                <p className="text-2xl font-bold text-gray-900 mb-1">23</p>
                <p className="text-sm text-gray-500">Pending Reviews</p>
              </div>
              <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
                <div className="flex items-center justify-between mb-4">
                  <CheckCircle className="w-8 h-8 text-green-500" />
                  <span className="text-xs font-medium text-green-600 bg-green-100 px-2 py-1 rounded-full">COMPLIANT</span>
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">ATO Status</h3>
                <p className="text-2xl font-bold text-gray-900 mb-1">94%</p>
                <p className="text-sm text-gray-500">Systems Authorized</p>
              </div>
            </div>
          </div>
        );

      case 'integration':
        return (
          <div className="space-y-6">
            <h2 className="text-xl font-semibold">Data Integration Hub</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { name: 'JIRA', status: 'Connected', icon: '🔗', color: 'green' },
                { name: 'SharePoint', status: 'Connected', icon: '📊', color: 'green' },
                { name: 'MS Teams', status: 'Syncing', icon: '💬', color: 'yellow' },
                { name: 'ServiceNow', status: 'Error', icon: '🔧', color: 'red' }
              ].map((service) => (
                <div key={service.name} className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
                  <div className="flex items-center justify-between mb-4">
                    <div className="text-2xl">{service.icon}</div>
                    <div className={`w-3 h-3 rounded-full ${
                      service.color === 'green' ? 'bg-green-400' :
                      service.color === 'yellow' ? 'bg-yellow-400' : 'bg-red-400'
                    }`}></div>
                  </div>
                  <h3 className="font-semibold text-gray-900 mb-2">{service.name}</h3>
                  <p className={`text-sm ${
                    service.color === 'green' ? 'text-green-600' :
                    service.color === 'yellow' ? 'text-yellow-600' : 'text-red-600'
                  }`}>{service.status}</p>
                  <button className="w-full mt-4 text-teal-600 border border-teal-600 py-2 rounded-lg hover:bg-teal-50 text-sm">
                    Configure
                  </button>
                </div>
              ))}
            </div>
          </div>
        );

      default:
        return (
          <div className="text-center py-12">
            <div className="text-gray-400 mb-4">
              <FileText className="w-16 h-16 mx-auto" />
            </div>
            <h3 className="text-lg font-semibold text-gray-700 mb-2">Content Coming Soon</h3>
            <p className="text-gray-500">This section is under development</p>
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
      {/* Header */}
      <header className="bg-gradient-to-r from-gray-800 to-gray-900 text-white shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center space-x-4">
              <div className="w-10 h-10 bg-gradient-to-r from-teal-500 to-blue-600 rounded-xl flex items-center justify-center">
                <Database className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold">iFUISION</h1>
                <p className="text-sm text-gray-300">Integrated Federal Unified Information System</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              {isDemoMode && (
                <span className="bg-yellow-500 text-yellow-900 px-3 py-1 rounded-full text-sm font-medium">
                  DEMO MODE
                </span>
              )}
              <button className="bg-gray-700 text-white px-4 py-2 rounded-lg hover:bg-gray-600 transition-colors">
                Settings
              </button>
              <button 
                onClick={() => setIsLoggedIn(false)}
                className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition-colors"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Navigation Tabs */}
      <nav className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex space-x-8 overflow-x-auto">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setCurrentTab(tab.id)}
                className={`flex items-center space-x-2 py-4 px-2 border-b-2 font-medium text-sm whitespace-nowrap ${
                  currentTab === tab.id
                    ? 'border-teal-500 text-teal-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                <tab.icon className="w-4 h-4" />
                <div className="text-left">
                  <div>{tab.name}</div>
                  <div className="text-xs text-gray-400">{tab.desc}</div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Import Data Section */}
        <div className="mb-8 bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h2 className="text-lg font-semibold mb-4 flex items-center space-x-2">
            <Upload className="w-5 h-5" />
            <span>Import Data</span>
          </h2>
          <div className="flex flex-wrap gap-4">
            <input
              type="file"
              ref={fileInputRef}
              multiple
              accept=".csv,.pdf,.xlsx,.xls,.docx,.doc,.mpp"
              onChange={handleFileUpload}
              className="hidden"
            />
            {[
              { type: 'CSV', icon: FileSpreadsheet, ext: '.csv' },
              { type: 'PDF', icon: FileText, ext: '.pdf' },
              { type: 'Excel', icon: FileSpreadsheet, ext: '.xlsx,.xls' },
              { type: 'Word', icon: File, ext: '.docx,.doc' },
              { type: 'MS Project', icon: BarChart3, ext: '.mpp' }
            ].map((fileType) => (
              <button
                key={fileType.type}
                onClick={() => fileInputRef.current?.click()}
                className="flex items-center space-x-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
              >
                <fileType.icon className="w-4 h-4 text-gray-500" />
                <span className="text-sm font-medium">{fileType.type}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Tab Content */}
        {renderTabContent()}
      </main>
    </div>
  );
};

export default iFUISIONApp;