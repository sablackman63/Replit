import React from 'react';
import { useQuery, useMutation } from '@tanstack/react-query';
import { queryClient } from '@/lib/queryClient';
import { apiRequest } from '@/lib/queryClient';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { FileText, DollarSign, Building, Check, X } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface WorkflowApproval {
  id: string;
  type: string;
  title: string;
  description?: string;
  amount?: number;
  status: string;
  requesterId: string;
  approverId?: string;
  metadata?: any;
  createdAt: string;
  approvedAt?: string;
}

const WorkflowApprovals = () => {
  const { toast } = useToast();

  const { data: pendingApprovals = [] } = useQuery<WorkflowApproval[]>({
    queryKey: ['/api/workflow/approvals/pending'],
    refetchInterval: 10000, // Refresh every 10 seconds
  });

  const approveMutation = useMutation({
    mutationFn: async (approvalId: string) => {
      const response = await apiRequest('POST', `/api/workflow/approvals/${approvalId}/approve`, {
        approverId: 'admin-1' // In real app, would use current user ID
      });
      return response.json();
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ['/api/workflow/approvals'] });
      toast({
        title: "Approval Successful",
        description: `${data.type} has been approved: ${data.title}`,
      });
    },
    onError: () => {
      toast({
        title: "Approval Failed",
        description: "Failed to approve workflow. Please try again.",
        variant: "destructive",
      });
    }
  });

  const rejectMutation = useMutation({
    mutationFn: async ({ approvalId, reason }: { approvalId: string; reason?: string }) => {
      const response = await apiRequest('POST', `/api/workflow/approvals/${approvalId}/reject`, {
        approverId: 'admin-1', // In real app, would use current user ID
        reason: reason || 'No reason provided'
      });
      return response.json();
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ['/api/workflow/approvals'] });
      toast({
        title: "Workflow Rejected",
        description: `${data.type} has been rejected: ${data.title}`,
        variant: "destructive",
      });
    },
    onError: () => {
      toast({
        title: "Rejection Failed",
        description: "Failed to reject workflow. Please try again.",
        variant: "destructive",
      });
    }
  });

  const getApprovalIcon = (type: string) => {
    switch (type) {
      case 'budget_amendment':
        return <DollarSign className="w-4 h-4 text-orange-500" />;
      case 'it_investment':
        return <Building className="w-4 h-4 text-blue-500" />;
      case 'acquisition':
        return <FileText className="w-4 h-4 text-purple-500" />;
      default:
        return <FileText className="w-4 h-4 text-gray-500" />;
    }
  };

  const getStatusColor = (type: string) => {
    switch (type) {
      case 'budget_amendment':
        return 'border-orange-200 bg-orange-50';
      case 'it_investment':
        return 'border-blue-200 bg-blue-50';
      case 'acquisition':
        return 'border-purple-200 bg-purple-50';
      default:
        return 'border-gray-200 bg-gray-50';
    }
  };

  const formatAmount = (amount?: number) => {
    if (!amount) return '';
    return `$${(amount / 1000000).toFixed(1)}M`;
  };

  const formatApprovalType = (type: string) => {
    return type.split('_').map(word => 
      word.charAt(0).toUpperCase() + word.slice(1)
    ).join(' ');
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center space-x-2 text-base">
          <FileText className="w-5 h-5 text-purple-500" />
          <span>Workflow Approvals</span>
        </CardTitle>
      </CardHeader>
      
      <CardContent className="space-y-3">
        {pendingApprovals.length === 0 ? (
          <div className="text-center py-6 text-gray-500">
            <Check className="w-8 h-8 mx-auto mb-2 text-gray-300" />
            <p className="text-sm">No pending approvals</p>
            <p className="text-xs">All workflows are up to date</p>
          </div>
        ) : (
          pendingApprovals.map((approval) => (
            <div 
              key={approval.id} 
              className={`p-3 border rounded-lg ${getStatusColor(approval.type)} transition-all duration-200 hover:shadow-md`}
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center space-x-2">
                  {getApprovalIcon(approval.type)}
                  <span className="text-sm font-medium text-gray-800">
                    {formatApprovalType(approval.type)}
                  </span>
                </div>
                <Badge className="bg-yellow-100 text-yellow-800 text-xs">
                  Pending
                </Badge>
              </div>
              
              <div className="mb-3">
                <p className="text-sm text-gray-700 font-medium mb-1">
                  {approval.title}
                </p>
                {approval.description && (
                  <p className="text-xs text-gray-600 mb-2">
                    {approval.description}
                    {approval.amount && (
                      <span className="font-semibold ml-2">
                        ({formatAmount(approval.amount)})
                      </span>
                    )}
                  </p>
                )}
                <p className="text-xs text-gray-500">
                  Submitted: {new Date(approval.createdAt).toLocaleDateString()}
                </p>
              </div>
              
              <div className="flex space-x-2">
                <Button
                  size="sm"
                  className="px-3 py-1 bg-green-600 text-white text-xs rounded hover:bg-green-700 flex-1"
                  onClick={() => approveMutation.mutate(approval.id)}
                  disabled={approveMutation.isPending || rejectMutation.isPending}
                >
                  <Check className="w-3 h-3 mr-1" />
                  Approve
                </Button>
                <Button
                  size="sm"
                  variant="destructive"
                  className="px-3 py-1 text-xs rounded flex-1"
                  onClick={() => rejectMutation.mutate({ approvalId: approval.id })}
                  disabled={approveMutation.isPending || rejectMutation.isPending}
                >
                  <X className="w-3 h-3 mr-1" />
                  Reject
                </Button>
              </div>
            </div>
          ))
        )}
      </CardContent>
    </Card>
  );
};

export default WorkflowApprovals;
