import React, { useState, useRef } from 'react';
import { useQuery, useMutation } from '@tanstack/react-query';
import { queryClient } from '@/lib/queryClient';
import { apiRequest } from '@/lib/queryClient';
import { 
  User, 
  Lock, 
  Upload, 
  FileText, 
  BarChart3, 
  DollarSign, 
  Shield, 
  Database, 
  Settings,
  Plus,
  Search,
  Filter,
  Calendar,
  AlertCircle,
  CheckCircle,
  Clock,
  TrendingUp,
  FileSpreadsheet,
  File,
  Cog,
  Bot,
  Play,
  Pause,
  Heart,
  Download,
  ArchiveRestore,
  Bell,
  ArrowDown
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useToast } from '@/hooks/use-toast';
import AutomationCenter from '@/components/AutomationCenter';
import FileProcessor from '@/components/FileProcessor';
import LogViewer from '@/components/LogViewer';
import WorkflowApprovals from '@/components/WorkflowApprovals';
import SystemHealth from '@/components/SystemHealth';

interface User {
  id: string;
  username: string;
  fullName?: string;
  email?: string;
  role: string;
}

interface Project {
  id: string;
  name: string;
  budget: number;
  status: string;
  compliance: number;
  description?: string;
  lastUpdated: string;
  automationEnabled: boolean;
}

interface BudgetAllocation {
  id: string;
  category: string;
  percentage: number;
  amount: number;
  fiscalYear: string;
  isAutomated: boolean;
}

const Dashboard = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentTab, setCurrentTab] = useState('budget');
  const [loginData, setLoginData] = useState({ username: '', password: '' });
  const [user, setUser] = useState<User | null>(null);
  const [isDemoMode, setIsDemoMode] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();

  // Login mutation
  const loginMutation = useMutation({
    mutationFn: async (credentials: { username: string; password: string }) => {
      const response = await apiRequest('POST', '/api/auth/login', credentials);
      return response.json();
    },
    onSuccess: (data) => {
      setUser(data.user);
      setIsLoggedIn(true);
      setIsDemoMode(data.isDemoMode);
      toast({
        title: "Login Successful",
        description: `Welcome back, ${data.user.fullName || data.user.username}!`,
      });
    },
    onError: () => {
      toast({
        title: "Login Failed",
        description: "Invalid credentials. Please try again.",
        variant: "destructive",
      });
    }
  });

  // Fetch projects
  const { data: projects = [] } = useQuery<Project[]>({
    queryKey: ['/api/projects'],
    enabled: isLoggedIn,
  });

  // Fetch budget allocations
  const { data: budgetAllocations = [] } = useQuery<BudgetAllocation[]>({
    queryKey: ['/api/budget/allocations'],
    enabled: isLoggedIn,
  });

  // Fetch automation jobs
  const { data: automationJobs = [] } = useQuery({
    queryKey: ['/api/automation/jobs/active'],
    enabled: isLoggedIn,
    refetchInterval: 5000, // Refresh every 5 seconds
  });

  // Fetch system health
  const { data: systemHealth } = useQuery({
    queryKey: ['/api/system/health'],
    enabled: isLoggedIn,
    refetchInterval: 10000, // Refresh every 10 seconds
  });

  const handleLogin = () => {
    loginMutation.mutate(loginData);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setUser(null);
    setIsDemoMode(false);
    setLoginData({ username: '', password: '' });
    queryClient.clear();
  };

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(event.target.files || []);
    if (files.length === 0) return;

    const formData = new FormData();
    files.forEach(file => {
      formData.append('files', file);
    });

    // Upload files via API
    fetch('/api/files/upload', {
      method: 'POST',
      body: formData,
    })
    .then(response => response.json())
    .then(data => {
      toast({
        title: "Files Uploaded",
        description: data.message,
      });
      queryClient.invalidateQueries({ queryKey: ['/api/files/processing'] });
    })
    .catch(error => {
      toast({
        title: "Upload Failed",
        description: "Failed to upload files. Please try again.",
        variant: "destructive",
      });
    });
  };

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
                    <Input
                      type="text"
                      placeholder="Enter username or email"
                      className="pl-12 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                      value={loginData.username}
                      onChange={(e) => setLoginData({...loginData, username: e.target.value})}
                    />
                  </div>

                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <Input
                      type="password"
                      placeholder="Password"
                      className="pl-12 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                      value={loginData.password}
                      onChange={(e) => setLoginData({...loginData, password: e.target.value})}
                      onKeyPress={(e) => e.key === 'Enter' && handleLogin()}
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <button className="text-teal-600 hover:text-teal-700 font-medium">
                      Forgot your password?
                    </button>
                  </div>

                  <Button
                    onClick={handleLogin}
                    disabled={loginMutation.isPending}
                    className="w-full bg-gradient-to-r from-teal-500 to-blue-600 text-white py-3 rounded-lg font-semibold hover:from-teal-600 hover:to-blue-700 transition-all duration-200"
                  >
                    {loginMutation.isPending ? 'Logging in...' : 'Login'}
                  </Button>

                  <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
                    <p className="text-sm text-blue-800 font-semibold mb-2">Demo Mode Credentials:</p>
                    <p className="text-sm text-blue-700">Username: <code className="bg-blue-100 px-2 py-1 rounded">ADMIN123</code></p>
                    <p className="text-sm text-blue-700">Password: <code className="bg-blue-100 px-2 py-1 rounded">12345&</code></p>
                  </div>

                  <div className="text-center">
                    <Button variant="outline" className="bg-gray-100 text-gray-700 px-6 py-2 rounded-lg font-medium hover:bg-gray-200">
                      🏛️ PIV Login
                    </Button>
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

  const totalBudget = budgetAllocations.reduce((sum, allocation) => sum + allocation.amount, 0);
  const activeAutomations = (automationJobs as any[])?.filter((job: any) => job.status === 'running')?.length || 0;
  const pendingAutomations = (automationJobs as any[])?.filter((job: any) => job.status === 'scheduled')?.length || 0;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-teal-50 to-green-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <div className="w-10 h-10 bg-gradient-to-r from-teal-500 to-blue-600 rounded-lg flex items-center justify-center mr-3">
                <Database className="w-6 h-6 text-white" />
              </div>
              <h1 className="text-2xl font-bold text-gray-900">iFUISION</h1>
              <Badge className="ml-3 bg-green-100 text-green-800 hover:bg-green-100">
                <Bot className="w-3 h-3 mr-1" />
                Automated
              </Badge>
            </div>
            
            {/* Real-time Automation Status */}
            <div className="flex items-center space-x-6">
              <div className="flex items-center space-x-4">
                <div className="flex items-center">
                  <div className="w-2 h-2 bg-green-400 rounded-full automation-pulse mr-2"></div>
                  <span className="text-sm text-gray-600">{activeAutomations} Active Automations</span>
                </div>
                <div className="flex items-center">
                  <div className="w-2 h-2 bg-yellow-400 rounded-full mr-2"></div>
                  <span className="text-sm text-gray-600">{pendingAutomations} Pending</span>
                </div>
              </div>
              
              {/* User Profile */}
              <div className="flex items-center space-x-3">
                {isDemoMode && (
                  <Badge variant="outline" className="bg-yellow-500 text-yellow-900">
                    DEMO MODE
                  </Badge>
                )}
                <div className="text-right">
                  <p className="text-sm font-medium text-gray-900">{user?.fullName || user?.username}</p>
                  <p className="text-xs text-gray-500">IT Investment Manager</p>
                </div>
                <div className="w-8 h-8 bg-teal-500 rounded-full flex items-center justify-center">
                  <span className="text-white text-sm font-semibold">
                    {(user?.fullName || user?.username || '').charAt(0).toUpperCase()}
                  </span>
                </div>
                <Button 
                  onClick={handleLogout}
                  variant="outline"
                  size="sm"
                  className="text-red-600 border-red-600 hover:bg-red-50"
                >
                  Logout
                </Button>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Navigation Tabs */}
        <Tabs value={currentTab} onValueChange={setCurrentTab} className="mb-8">
          <TabsList className="grid w-full grid-cols-6">
            <TabsTrigger value="budget" className="flex items-center space-x-2">
              <DollarSign className="w-4 h-4" />
              <span>Automated Budget</span>
            </TabsTrigger>
            <TabsTrigger value="investments" className="flex items-center space-x-2">
              <TrendingUp className="w-4 h-4" />
              <span>Smart Investments</span>
            </TabsTrigger>
            <TabsTrigger value="acquisitions" className="flex items-center space-x-2">
              <FileText className="w-4 h-4" />
              <span>Auto Acquisitions</span>
            </TabsTrigger>
            <TabsTrigger value="projects" className="flex items-center space-x-2">
              <BarChart3 className="w-4 h-4" />
              <span>Project Tracker</span>
            </TabsTrigger>
            <TabsTrigger value="compliance" className="flex items-center space-x-2">
              <Shield className="w-4 h-4" />
              <span>Compliance Monitor</span>
            </TabsTrigger>
            <TabsTrigger value="automation" className="flex items-center space-x-2">
              <Cog className="w-4 h-4" />
              <span>Automation Center</span>
            </TabsTrigger>
          </TabsList>

          {/* Main Dashboard Content */}
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 mt-8">
            {/* Main Content Area */}
            <div className="lg:col-span-3 space-y-8">
              {/* Automation Overview Cards */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Card className="status-indicator">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="font-semibold text-gray-700">Auto Budget Allocation</h3>
                      <div className="flex items-center">
                        <div className="w-3 h-3 bg-green-400 rounded-full mr-2"></div>
                        <Bot className="w-4 h-4 text-teal-500" />
                      </div>
                    </div>
                    <p className="text-3xl font-bold text-gray-900 mb-2">
                      ${(totalBudget / 1000000).toFixed(1)}M
                    </p>
                    <p className="text-sm text-gray-500 mb-3">FY25 Processed</p>
                    <div className="flex items-center text-sm text-green-600">
                      <CheckCircle className="w-4 h-4 mr-1" />
                      <span>Last run: 2 min ago</span>
                    </div>
                  </CardContent>
                </Card>

                <Card className="status-indicator">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="font-semibold text-gray-700">Compliance Scoring</h3>
                      <div className="flex items-center">
                        <div className="w-3 h-3 bg-yellow-400 rounded-full mr-2"></div>
                        <BarChart3 className="w-4 h-4 text-yellow-500" />
                      </div>
                    </div>
                    <p className="text-3xl font-bold text-gray-900 mb-2">
                      {projects.length > 0 ? Math.round(projects.reduce((sum, p) => sum + p.compliance, 0) / projects.length) : 0}%
                    </p>
                    <p className="text-sm text-gray-500 mb-3">FISMA Compliance</p>
                    <div className="flex items-center text-sm text-yellow-600">
                      <Clock className="w-4 h-4 mr-1" />
                      <span>Running validation...</span>
                    </div>
                  </CardContent>
                </Card>

                <Card className="status-indicator">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="font-semibold text-gray-700">Data Integration</h3>
                      <div className="flex items-center">
                        <div className="w-3 h-3 bg-blue-400 rounded-full mr-2"></div>
                        <Database className="w-4 h-4 text-blue-500" />
                      </div>
                    </div>
                    <p className="text-3xl font-bold text-gray-900 mb-2">{activeAutomations}</p>
                    <p className="text-sm text-gray-500 mb-3">Active Sync Jobs</p>
                    <div className="flex items-center text-sm text-blue-600">
                      <Database className="w-4 h-4 mr-1" />
                      <span>JIRA, SharePoint, Teams</span>
                    </div>
                  </CardContent>
                </Card>
              </div>

              <TabsContent value="budget">
                {/* Automated Budget Allocation Dashboard */}
                <Card>
                  <CardHeader>
                    <div className="flex justify-between items-center">
                      <CardTitle className="flex items-center space-x-2">
                        <DollarSign className="w-5 h-5 text-teal-500" />
                        <span>Automated Budget Allocation Engine</span>
                      </CardTitle>
                      <div className="flex items-center space-x-3">
                        <span className="text-sm text-gray-500">Next run in 4h 32m</span>
                        <Button className="bg-teal-600 hover:bg-teal-700">
                          <Play className="w-4 h-4 mr-2" />
                          Manual Run
                        </Button>
                      </div>
                    </div>
                  </CardHeader>
                  
                  <CardContent>
                    {/* Allocation Rules Engine */}
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
                      <div className="space-y-4">
                        <h3 className="font-semibold text-gray-800 mb-3">PPBE & OMB A-11 Rules Engine</h3>
                        <div className="space-y-3">
                          {budgetAllocations.map((allocation) => (
                            <div key={allocation.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                              <span className="text-sm text-gray-700">
                                {allocation.category} ({allocation.percentage}%)
                              </span>
                              <div className="flex items-center">
                                <div className="w-20 bg-gray-200 rounded-full h-2 mr-3">
                                  <div 
                                    className="bg-blue-500 h-2 rounded-full" 
                                    style={{width: `${allocation.percentage}%`}}
                                  ></div>
                                </div>
                                <span className="text-sm font-medium text-gray-900">
                                  ${(allocation.amount / 1000000).toFixed(1)}M
                                </span>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="space-y-4">
                        <h3 className="font-semibold text-gray-800 mb-3">TBM Framework Mapping</h3>
                        <div className="space-y-3">
                          <div className="p-3 border border-gray-200 rounded-lg">
                            <div className="flex justify-between items-center mb-2">
                              <span className="text-sm font-medium text-gray-700">Infrastructure Services</span>
                              <Badge className="bg-green-100 text-green-800">Active</Badge>
                            </div>
                            <div className="text-xs text-gray-500">8 towers mapped • $18.4M allocated</div>
                          </div>
                          <div className="p-3 border border-gray-200 rounded-lg">
                            <div className="flex justify-between items-center mb-2">
                              <span className="text-sm font-medium text-gray-700">Application Services</span>
                              <Badge className="bg-green-100 text-green-800">Active</Badge>
                            </div>
                            <div className="text-xs text-gray-500">5 towers mapped • $22.1M allocated</div>
                          </div>
                          <div className="p-3 border border-gray-200 rounded-lg">
                            <div className="flex justify-between items-center mb-2">
                              <span className="text-sm font-medium text-gray-700">Security Services</span>
                              <Badge className="bg-yellow-100 text-yellow-800">Pending</Badge>
                            </div>
                            <div className="text-xs text-gray-500">2 towers mapped • $6.7M allocated</div>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Automated Project Status Updates */}
                    <div className="border-t border-gray-200 pt-6">
                      <h3 className="font-semibold text-gray-800 mb-4 flex items-center space-x-2">
                        <Database className="w-5 h-5 text-blue-500" />
                        <span>Real-time Project Status Updates</span>
                      </h3>
                      <div className="space-y-3">
                        {projects.map((project) => (
                          <div key={project.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg border border-gray-200">
                            <div className="flex items-center space-x-4">
                              <div className={`w-3 h-3 rounded-full ${
                                project.status === 'Completed' ? 'bg-green-400' :
                                project.status === 'In Progress' ? 'bg-blue-400' :
                                'bg-yellow-400'
                              }`}></div>
                              <div>
                                <h4 className="font-medium text-gray-900">{project.name}</h4>
                                <p className="text-sm text-gray-500">
                                  Last updated: {new Date(project.lastUpdated).toLocaleString()} via API
                                </p>
                              </div>
                            </div>
                            <div className="flex items-center space-x-6">
                              <div className="text-right">
                                <p className="text-sm font-medium text-gray-900">
                                  ${(project.budget / 1000000).toFixed(1)}M
                                </p>
                                <p className="text-xs text-gray-500">{project.compliance}% compliance</p>
                              </div>
                              <Badge className={
                                project.status === 'Completed' ? 'bg-green-100 text-green-800' :
                                project.status === 'In Progress' ? 'bg-blue-100 text-blue-800' :
                                'bg-yellow-100 text-yellow-800'
                              }>
                                {project.status}
                              </Badge>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="investments">
                <Card>
                  <CardHeader>
                    <div className="flex justify-between items-center">
                      <CardTitle>IT Investment Portfolio (BY26)</CardTitle>
                      <Button className="bg-teal-600 hover:bg-teal-700">
                        <Plus className="w-4 h-4 mr-2" />
                        New Investment
                      </Button>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                      {projects.map((project) => (
                        <Card key={project.id}>
                          <CardContent className="p-6">
                            <div className="flex justify-between items-start mb-4">
                              <h3 className="font-semibold text-gray-900">{project.name}</h3>
                              <Badge className={
                                project.status === 'Completed' ? 'bg-green-100 text-green-800' :
                                project.status === 'In Progress' ? 'bg-blue-100 text-blue-800' :
                                'bg-yellow-100 text-yellow-800'
                              }>
                                {project.status}
                              </Badge>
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
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="automation">
                {/* Automated File Processing Center */}
                <FileProcessor />
              </TabsContent>

              {/* Other tab contents would go here */}
              <TabsContent value="acquisitions">
                <Card>
                  <CardHeader>
                    <CardTitle>Acquisitions Tracker (FAR Compliance)</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-center py-12">
                      <FileText className="w-16 h-16 mx-auto text-gray-400 mb-4" />
                      <h3 className="text-lg font-semibold text-gray-700 mb-2">Acquisitions Content</h3>
                      <p className="text-gray-500">This section is under development</p>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="projects">
                <Card>
                  <CardHeader>
                    <CardTitle>Project Tracker (OMB A-130 Compliance)</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-center py-12">
                      <BarChart3 className="w-16 h-16 mx-auto text-gray-400 mb-4" />
                      <h3 className="text-lg font-semibold text-gray-700 mb-2">Project Tracker Content</h3>
                      <p className="text-gray-500">This section is under development</p>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="compliance">
                <Card>
                  <CardHeader>
                    <CardTitle>Compliance Monitor (FISMA)</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-center py-12">
                      <Shield className="w-16 h-16 mx-auto text-gray-400 mb-4" />
                      <h3 className="text-lg font-semibold text-gray-700 mb-2">Compliance Monitor Content</h3>
                      <p className="text-gray-500">This section is under development</p>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </div>

            {/* Right Sidebar - Automation Controls */}
            <div className="lg:col-span-1 space-y-6">
              <AutomationCenter />
              <WorkflowApprovals />
              <SystemHealth />
              
              {/* Quick Actions */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-base">Quick Actions</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                  <Button variant="ghost" className="w-full justify-start">
                    <Download className="w-4 h-4 mr-2 text-blue-500" />
                    Export Reports
                  </Button>
                  <Button variant="ghost" className="w-full justify-start">
                    <ArchiveRestore className="w-4 h-4 mr-2 text-green-500" />
                    Manual ArchiveRestore
                  </Button>
                  <Button variant="ghost" className="w-full justify-start">
                    <Bell className="w-4 h-4 mr-2 text-yellow-500" />
                    Test Notifications
                  </Button>
                  <Button variant="ghost" className="w-full justify-start">
                    <Settings className="w-4 h-4 mr-2 text-gray-500" />
                    Settings
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </Tabs>
      </div>
    </div>
  );
};

export default Dashboard;
