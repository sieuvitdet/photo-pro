"use client";

import { useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { ArrowLeft, Calendar, MapPin, Clock, DollarSign, Camera, CheckCircle2, AlertCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { getPendingProjects } from '@/data/mock/projects';
import { toast } from 'sonner';

export default function AvailableProjectDetailPage() {
  const params = useParams();
  const router = useRouter();
  const projectId = params.id as string;
  
  const [isAccepting, setIsAccepting] = useState(false);
  const project = getPendingProjects().find(p => p.id === projectId);

  const handleAcceptProject = async () => {
    setIsAccepting(true);

    // Simulate API call
    setTimeout(() => {
      toast.success('Project accepted successfully!', {
        description: 'The project has been added to your assignments.'
      });

      // Navigate to assignments
      setTimeout(() => {
        router.push('/photographer/assignments');
      }, 1500);
    }, 1000);
  };

  if (!project) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-6">
        <div className="text-center">
          <AlertCircle className="h-12 w-12 text-gray-400 mx-auto mb-4" />
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Project not found</h1>
          <p className="text-gray-600 mb-6">This project does not exist or has already been accepted by another photographer.</p>
          <Button variant="outline" onClick={() => router.push('/photographer/available-projects')}>
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to list
          </Button>
        </div>
      </div>
    );
  }

  const getTypeLabel = (type: string) => {
    const labels: Record<string, string> = {
      'Interior-Design': 'Interior Design',
      'Construction-Progress': 'Construction Progress',
      'Architecture-Exterior': 'Architecture Exterior',
      'Before-After': 'Before-After',
      'Detail-Shots': 'Interior Details'
    };
    return labels[type] || type;
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-8 max-w-7xl">
        {/* Back Button */}
        <Button 
          variant="ghost" 
          className="mb-6"
          onClick={() => router.push('/photographer/available-projects')}
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to list
        </Button>

        {/* Project Header */}
        <Card className="mb-6">
          <CardHeader>
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <Badge variant="secondary">{getTypeLabel(project.type)}</Badge>
                  <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
                    <DollarSign className="h-3 w-3 mr-1" />
                    ${project.budget?.toLocaleString('en-US')}
                  </Badge>
                </div>
                <CardTitle className="text-2xl mb-2">{project.title}</CardTitle>
                <p className="text-gray-600">{project.description}</p>
              </div>
            </div>
          </CardHeader>
        </Card>

        {/* Project Details */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          {/* Schedule & Location */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Time & Location</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-start gap-3">
                <Calendar className="h-5 w-5 text-blue-600 mt-0.5" />
                <div>
                  <p className="font-medium text-gray-900">Shoot Date</p>
                  <p className="text-sm text-gray-600">{formatDate(project.scheduledDate)}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Clock className="h-5 w-5 text-blue-600 mt-0.5" />
                <div>
                  <p className="font-medium text-gray-900">Expected Time</p>
                  <p className="text-sm text-gray-600">8:00 AM - 5:00 PM (adjustable)</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-blue-600 mt-0.5" />
                <div>
                  <p className="font-medium text-gray-900">Location</p>
                  <p className="text-sm text-gray-600">{project.location}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Client Info */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Client Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <p className="text-sm text-gray-600 mb-1">Client Name</p>
                <p className="font-medium text-gray-900">{project.clientName}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600 mb-1">Phone Number</p>
                <p className="text-sm text-gray-900">Will be displayed after accepting project</p>
              </div>
              <div>
                <p className="text-sm text-gray-600 mb-1">Contact</p>
                <p className="text-sm text-gray-900">Will be displayed after accepting project</p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Requirements */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <Camera className="h-5 w-5" />
              Detailed Requirements
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div>
                <p className="font-medium text-gray-900 mb-2">Number of photos needed</p>
                <p className="text-gray-600">Minimum: 50 photos (or as agreed)</p>
              </div>
              
              <div>
                <p className="font-medium text-gray-900 mb-2">Technical Requirements</p>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• RAW files with highest resolution</li>
                  <li>• Shoot wide angle and detail shots</li>
                  <li>• Ensure natural and balanced lighting</li>
                  <li>• Shoot according to room/area list from client</li>
                </ul>
              </div>

              <div>
                <p className="font-medium text-gray-900 mb-2">Detailed Description</p>
                <p className="text-sm text-gray-600">{project.description}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Important Notes */}
        <Card className="mb-6 border-blue-200 bg-blue-50">
          <CardHeader>
            <CardTitle className="text-lg text-blue-900 flex items-center gap-2">
              <CheckCircle2 className="h-5 w-5" />
              Important Notes
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="text-sm text-blue-800 space-y-2">
              <li className="flex items-start gap-2">
                <span className="text-blue-600 mt-0.5">•</span>
                <span>Confirm time with client at least 1 day before the shoot</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-600 mt-0.5">•</span>
                <span>Prepare all equipment: camera, wide lens, flash, tripod</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-600 mt-0.5">•</span>
                <span>Upload all RAW files within 24 hours after shooting</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-600 mt-0.5">•</span>
                <span>Payment will be processed after client confirms files</span>
              </li>
            </ul>
          </CardContent>
        </Card>

        {/* Action Buttons */}
        <div className="flex items-center justify-between gap-4 sticky bottom-0 bg-white border-t border-gray-200 p-4 rounded-lg shadow-lg">
          <div>
            <p className="text-sm text-gray-600">Expected Earnings</p>
            <p className="text-2xl font-bold text-gray-900">
              ${project.budget?.toLocaleString('en-US')}
            </p>
          </div>
          <div className="flex gap-3">
            <Button 
              variant="outline" 
              onClick={() => router.push('/photographer/available-projects')}
            >
              View Other Projects
            </Button>
            <Button 
              onClick={handleAcceptProject}
              disabled={isAccepting}
              className="min-w-[140px]"
            >
              {isAccepting ? (
                <>
                  <span className="animate-spin mr-2">⏳</span>
                  Processing...
                </>
              ) : (
                <>
                  <CheckCircle2 className="h-4 w-4 mr-2" />
                  Accept Project
                </>
              )}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
