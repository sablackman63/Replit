import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Heart, Database, Wifi, HardDrive, AlertTriangle, CheckCircle } from 'lucide-react';

interface SystemHealth {
  api: string;
  database: string;
  integrations: string;
  storage: string;
  automations: {
    active: number;
    total: number;
  };
  timestamp: string;
}

const SystemHealth = () => {
  const { data: health } = useQuery<SystemHealth>({
    queryKey: ['/api/system/health'],
    refetchInterval: 10000, // Refresh every 10 seconds
  });

  const getStatusIcon = (status: string) => {
    switch (status.toLowerCase()) {
      case 'online':
      case 'healthy':
        return <div className="w-2 h-2 bg-green-400 rounded-full"></div>;
      case 'issues':
      case 'degraded':
        return <div className="w-2 h-2 bg-yellow-400 rounded-full"></div>;
      case 'offline':
      case 'critical':
        return <div className="w-2 h-2 bg-red-400 rounded-full"></div>;
      default:
        return <div className="w-2 h-2 bg-gray-400 rounded-full"></div>;
    }
  };

  const getStatusText = (status: string) => {
    switch (status.toLowerCase()) {
      case 'online':
      case 'healthy':
        return 'text-green-600';
      case 'issues':
      case 'degraded':
        return 'text-yellow-600';
      case 'offline':
      case 'critical':
        return 'text-red-600';
      default:
        return 'text-gray-600';
    }
  };

  const getComponentIcon = (component: string) => {
    switch (component.toLowerCase()) {
      case 'api':
        return <Wifi className="w-4 h-4 text-gray-500" />;
      case 'database':
        return <Database className="w-4 h-4 text-gray-500" />;
      case 'integrations':
        return <CheckCircle className="w-4 h-4 text-gray-500" />;
      case 'storage':
        return <HardDrive className="w-4 h-4 text-gray-500" />;
      default:
        return <AlertTriangle className="w-4 h-4 text-gray-500" />;
    }
  };

  const formatStatusValue = (component: string, status: string) => {
    if (component === 'storage' && status.includes('%')) {
      return status;
    }
    return status.charAt(0).toUpperCase() + status.slice(1);
  };

  if (!health) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2 text-base">
            <Heart className="w-5 h-5 text-red-500" />
            <span>System Health</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-center py-6">
            <div className="animate-pulse">
              <Heart className="w-8 h-8 mx-auto mb-2 text-gray-300" />
              <p className="text-sm text-gray-500">Loading health status...</p>
            </div>
          </div>
        </CardContent>
      </Card>
    );
  }

  const healthComponents = [
    { name: 'API Status', key: 'api', status: health.api },
    { name: 'Database', key: 'database', status: health.database },
    { name: 'Integrations', key: 'integrations', status: health.integrations },
    { name: 'Storage', key: 'storage', status: health.storage },
  ];

  const overallHealthy = healthComponents.every(c => 
    c.status.toLowerCase() === 'online' || 
    c.status.toLowerCase() === 'healthy' ||
    c.status.includes('85% Used')
  );

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center justify-between text-base">
          <div className="flex items-center space-x-2">
            <Heart className="w-5 h-5 text-red-500" />
            <span>System Health</span>
          </div>
          <Badge className={`${overallHealthy ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'} text-xs`}>
            {overallHealthy ? 'Healthy' : 'Issues'}
          </Badge>
        </CardTitle>
      </CardHeader>
      
      <CardContent className="space-y-3">
        {healthComponents.map((component) => (
          <div key={component.key} className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              {getComponentIcon(component.key)}
              <span className="text-sm text-gray-600">{component.name}</span>
            </div>
            <div className="flex items-center space-x-2">
              {getStatusIcon(component.status)}
              <span className={`text-xs font-medium ${getStatusText(component.status)}`}>
                {formatStatusValue(component.key, component.status)}
              </span>
            </div>
          </div>
        ))}

        {/* Automation Status */}
        <div className="border-t border-gray-200 pt-3 mt-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <CheckCircle className="w-4 h-4 text-gray-500" />
              <span className="text-sm text-gray-600">Automations</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-blue-400 rounded-full"></div>
              <span className="text-xs font-medium text-blue-600">
                {health.automations.active}/{health.automations.total} Active
              </span>
            </div>
          </div>
        </div>

        {/* Last Updated */}
        <div className="text-center pt-2 border-t border-gray-200">
          <p className="text-xs text-gray-400">
            Last updated: {new Date(health.timestamp).toLocaleTimeString()}
          </p>
        </div>
      </CardContent>
    </Card>
  );
};

export default SystemHealth;
