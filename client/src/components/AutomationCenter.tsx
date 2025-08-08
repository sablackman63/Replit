import React from 'react';
import { useQuery, useMutation } from '@tanstack/react-query';
import { queryClient } from '@/lib/queryClient';
import { apiRequest } from '@/lib/queryClient';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Bot, Pause, Play, Plus } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface AutomationJob {
  id: string;
  name: string;
  type: string;
  status: string;
  schedule?: string;
  lastRun?: string;
  nextRun?: string;
  isActive: boolean;
}

const AutomationCenter = () => {
  const { toast } = useToast();

  const { data: automationJobs = [] } = useQuery<AutomationJob[]>({
    queryKey: ['/api/automation/jobs'],
    refetchInterval: 5000,
  });

  const toggleJobMutation = useMutation({
    mutationFn: async (jobId: string) => {
      const response = await apiRequest('POST', `/api/automation/jobs/${jobId}/toggle`);
      return response.json();
    },
    onSuccess: (data, jobId) => {
      queryClient.invalidateQueries({ queryKey: ['/api/automation/jobs'] });
      toast({
        title: "Job Updated",
        description: `Automation job has been ${data.isActive ? 'enabled' : 'disabled'}.`,
      });
    },
    onError: () => {
      toast({
        title: "Update Failed",
        description: "Failed to update automation job.",
        variant: "destructive",
      });
    }
  });

  const triggerAutomationMutation = useMutation({
    mutationFn: async (type: string) => {
      const response = await apiRequest('POST', `/api/automation/trigger/${type}`);
      return response.json();
    },
    onSuccess: (data) => {
      toast({
        title: "Automation Triggered",
        description: data.message,
      });
    },
    onError: () => {
      toast({
        title: "Trigger Failed",
        description: "Failed to trigger automation.",
        variant: "destructive",
      });
    }
  });

  const activeJobs = automationJobs.filter(job => job.isActive && job.status === 'running');
  const scheduledJobs = automationJobs.filter(job => job.schedule);

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center space-x-2 text-base">
          <Bot className="w-5 h-5 text-teal-500" />
          <span>Automation Center</span>
        </CardTitle>
      </CardHeader>
      
      <CardContent className="space-y-4">
        {/* Active Automations */}
        <div>
          <h4 className="text-sm font-medium text-gray-700 mb-3">Active Processes</h4>
          <div className="space-y-2">
            {activeJobs.map((job) => (
              <div key={job.id} className="flex items-center justify-between p-2 bg-green-50 rounded-lg">
                <div className="flex items-center">
                  <div className="w-2 h-2 bg-green-400 rounded-full automation-pulse mr-2"></div>
                  <span className="text-sm text-gray-700">
                    {job.name.replace(/\b\w/g, l => l.toUpperCase())}
                  </span>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => toggleJobMutation.mutate(job.id)}
                  disabled={toggleJobMutation.isPending}
                >
                  <Pause className="w-3 h-3 text-gray-400 hover:text-gray-600" />
                </Button>
              </div>
            ))}
          </div>
        </div>

        {/* Schedule Management */}
        <div className="border-t border-gray-200 pt-4">
          <h4 className="text-sm font-medium text-gray-700 mb-3">Scheduled Jobs</h4>
          <div className="space-y-2">
            {scheduledJobs.slice(0, 3).map((job) => (
              <div key={job.id} className="text-xs text-gray-600">
                <div className="flex justify-between">
                  <span>{job.name}</span>
                  <span>
                    {job.nextRun ? new Date(job.nextRun).toLocaleTimeString([], {
                      hour: '2-digit',
                      minute: '2-digit'
                    }) : 'Not scheduled'}
                  </span>
                </div>
              </div>
            ))}
          </div>
          <Button 
            variant="outline" 
            size="sm" 
            className="w-full mt-3 text-xs"
          >
            <Plus className="w-3 h-3 mr-1" />
            Add Schedule
          </Button>
        </div>

        {/* Manual Triggers */}
        <div className="border-t border-gray-200 pt-4">
          <h4 className="text-sm font-medium text-gray-700 mb-3">Manual Triggers</h4>
          <div className="grid grid-cols-2 gap-2">
            <Button
              variant="outline"
              size="sm"
              className="text-xs"
              onClick={() => triggerAutomationMutation.mutate('budget_calc')}
              disabled={triggerAutomationMutation.isPending}
            >
              Budget Calc
            </Button>
            <Button
              variant="outline"
              size="sm"
              className="text-xs"
              onClick={() => triggerAutomationMutation.mutate('compliance_check')}
              disabled={triggerAutomationMutation.isPending}
            >
              Compliance
            </Button>
            <Button
              variant="outline"
              size="sm"
              className="text-xs"
              onClick={() => triggerAutomationMutation.mutate('data_sync')}
              disabled={triggerAutomationMutation.isPending}
            >
              Data Sync
            </Button>
            <Button
              variant="outline"
              size="sm"
              className="text-xs"
              onClick={() => triggerAutomationMutation.mutate('backup')}
              disabled={triggerAutomationMutation.isPending}
            >
              Backup
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default AutomationCenter;
