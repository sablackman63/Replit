import React, { useRef } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Upload, FileSpreadsheet, FileText, File, CheckCircle } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import LogViewer from './LogViewer';

interface FileProcessingJob {
  id: string;
  fileName: string;
  fileType: string;
  status: string;
  progress: number;
  createdAt: string;
  completedAt?: string;
}

const FileProcessor = () => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();

  const { data: processingJobs = [] } = useQuery<FileProcessingJob[]>({
    queryKey: ['/api/files/processing'],
    refetchInterval: 2000, // Refresh every 2 seconds for real-time updates
  });

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(event.target.files || []);
    if (files.length === 0) return;

    const formData = new FormData();
    files.forEach(file => {
      formData.append('files', file);
    });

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
    })
    .catch(error => {
      toast({
        title: "Upload Failed",
        description: "Failed to upload files. Please try again.",
        variant: "destructive",
      });
    });

    // Reset the input
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const getFileIcon = (fileType: string) => {
    switch (fileType.toLowerCase()) {
      case 'xlsx':
      case 'xls':
      case 'csv':
        return <FileSpreadsheet className="w-5 h-5 text-green-500" />;
      case 'pdf':
        return <FileText className="w-5 h-5 text-red-500" />;
      case 'docx':
      case 'doc':
        return <File className="w-5 h-5 text-blue-500" />;
      default:
        return <File className="w-5 h-5 text-gray-500" />;
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'completed':
        return <Badge className="bg-green-100 text-green-800">Completed</Badge>;
      case 'processing':
        return <Badge className="bg-blue-100 text-blue-800">Processing</Badge>;
      case 'failed':
        return <Badge className="bg-red-100 text-red-800">Failed</Badge>;
      case 'queued':
        return <Badge className="bg-yellow-100 text-yellow-800">Queued</Badge>;
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex justify-between items-center">
          <CardTitle className="flex items-center space-x-2">
            <Upload className="w-5 h-5 text-purple-500" />
            <span>Automated File Processing & Document Parser</span>
          </CardTitle>
          <Button 
            className="bg-purple-600 hover:bg-purple-700"
            onClick={() => fileInputRef.current?.click()}
          >
            <Upload className="w-4 h-4 mr-2" />
            Upload Files
          </Button>
          <input
            type="file"
            ref={fileInputRef}
            multiple
            accept=".csv,.pdf,.xlsx,.xls,.docx,.doc,.mpp"
            onChange={handleFileUpload}
            className="hidden"
          />
        </div>
      </CardHeader>
      
      <CardContent>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* File Processing Queue */}
          <div>
            <h3 className="font-semibold text-gray-800 mb-4">Processing Queue</h3>
            <div className="space-y-3 max-h-64 overflow-y-auto">
              {processingJobs.length === 0 ? (
                <div className="text-center py-8 text-gray-500">
                  <Upload className="w-12 h-12 mx-auto mb-2 text-gray-300" />
                  <p>No files in processing queue</p>
                  <p className="text-sm">Upload files to get started</p>
                </div>
              ) : (
                processingJobs.map((job) => (
                  <div key={job.id} className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
                    <div className="flex items-center space-x-3">
                      {getFileIcon(job.fileType)}
                      <div>
                        <p className="text-sm font-medium text-gray-900">{job.fileName}</p>
                        <p className="text-xs text-gray-500">
                          {job.fileType.toUpperCase()} • {new Date(job.createdAt).toLocaleTimeString()}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      {job.status === 'processing' ? (
                        <div className="flex items-center space-x-2">
                          <Progress value={job.progress} className="w-16" />
                          <span className="text-xs text-blue-600">{job.progress}%</span>
                        </div>
                      ) : job.status === 'completed' ? (
                        <CheckCircle className="w-5 h-5 text-green-500" />
                      ) : (
                        getStatusBadge(job.status)
                      )}
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Processing Log Viewer */}
          <div>
            <h3 className="font-semibold text-gray-800 mb-4">Processing Log</h3>
            <LogViewer />
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default FileProcessor;
