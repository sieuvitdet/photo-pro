"use client";

import { useState } from 'react';
import { Building2, MapPin, FileText, DollarSign, AlertCircle } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import { ProjectType, CreateProjectDTO } from '@/types';

const PROJECT_TYPES: { value: ProjectType; label: string; description: string }[] = [
  {
    value: 'Interior-Design',
    label: 'Interior Photography',
    description: 'Photograph completed interior spaces and decorations'
  },
  {
    value: 'Construction-Progress',
    label: 'Construction Progress Photography',
    description: 'Document construction process and progress updates'
  },
  {
    value: 'Architecture-Exterior',
    label: 'Architecture Exterior Photography',
    description: 'Photograph building exteriors and overall architecture'
  },
  {
    value: 'Before-After',
    label: 'Before-After Photography',
    description: 'Compare before and after renovation/construction'
  },
  {
    value: 'Detail-Shots',
    label: 'Interior Detail Photography',
    description: 'Close-up shots of furniture and decorative details'
  }
];

export interface CreateProjectFormProps {
  scheduledDateTime: string;
  onSubmit: (data: CreateProjectDTO) => void;
  onBack?: () => void;
}

export function CreateProjectForm({ scheduledDateTime, onSubmit, onBack }: CreateProjectFormProps) {
  const [formData, setFormData] = useState<Partial<CreateProjectDTO>>({
    title: '',
    type: undefined,
    scheduledDate: scheduledDateTime,
    location: '',
    locationAddress: '',
    locationNotes: '',
    description: '',
    budget: 0
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleChange = (field: keyof CreateProjectDTO, value: string | number) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!formData.title || formData.title.trim().length < 5) {
      newErrors.title = 'Project name must be at least 5 characters';
    }

    if (!formData.type) {
      newErrors.type = 'Please select a service type';
    }

    if (!formData.location || formData.location.trim().length < 3) {
      newErrors.location = 'Please enter location name';
    }

    if (!formData.locationAddress || formData.locationAddress.trim().length < 10) {
      newErrors.locationAddress = 'Please enter detailed address (at least 10 characters)';
    }

    if (!formData.description || formData.description.trim().length < 20) {
      newErrors.description = 'Project description must be at least 20 characters';
    }

    if (!formData.budget || formData.budget < 100) {
      newErrors.budget = 'Minimum budget is $100';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (validateForm()) {
      onSubmit(formData as CreateProjectDTO);
    }
  };

  const formatCurrency = (value: number): string => {
    return new Intl.NumberFormat('en-US').format(value);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Project Type */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Building2 className="h-5 w-5" />
            Photography Service Type
          </CardTitle>
          <CardDescription>
            Choose the service type that fits your needs
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="type">Service Type *</Label>
            <Select
              value={formData.type}
              onValueChange={(value) => handleChange('type', value)}
            >
              <SelectTrigger className={errors.type ? 'border-red-500' : ''}>
                <SelectValue placeholder="Select service type" />
              </SelectTrigger>
              <SelectContent>
                {PROJECT_TYPES.map((type) => (
                  <SelectItem key={type.value} value={type.value}>
                    <div className="flex flex-col text-start">
                      <span className="font-medium">{type.label}</span>
                      <span className="text-xs text-gray-500">{type.description}</span>
                    </div>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {errors.type && (
              <p className="text-sm text-red-500 flex items-center gap-1">
                <AlertCircle className="h-4 w-4" />
                {errors.type}
              </p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="title">Project Name *</Label>
            <Input
              id="title"
              placeholder="E.g: Interior Photography - 3BR Apartment Vinhomes"
              value={formData.title}
              onChange={(e) => handleChange('title', e.target.value)}
              className={errors.title ? 'border-red-500' : ''}
            />
            {errors.title && (
              <p className="text-sm text-red-500 flex items-center gap-1">
                <AlertCircle className="h-4 w-4" />
                {errors.title}
              </p>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Location */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <MapPin className="h-5 w-5" />
            Shooting Location
          </CardTitle>
          <CardDescription>
            Detailed information about the photography location
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="location">Location Name *</Label>
            <Input
              id="location"
              placeholder="E.g: Vinhomes Central Park, Masteri Thao Dien..."
              value={formData.location}
              onChange={(e) => handleChange('location', e.target.value)}
              className={errors.location ? 'border-red-500' : ''}
            />
            {errors.location && (
              <p className="text-sm text-red-500 flex items-center gap-1">
                <AlertCircle className="h-4 w-4" />
                {errors.location}
              </p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="locationAddress">Detailed Address *</Label>
            <Input
              id="locationAddress"
              placeholder="E.g: Landmark 81 Tower, 208 Nguyen Huu Canh, Binh Thanh, HCMC"
              value={formData.locationAddress}
              onChange={(e) => handleChange('locationAddress', e.target.value)}
              className={errors.locationAddress ? 'border-red-500' : ''}
            />
            {errors.locationAddress && (
              <p className="text-sm text-red-500 flex items-center gap-1">
                <AlertCircle className="h-4 w-4" />
                {errors.locationAddress}
              </p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="locationNotes">Location Notes (optional)</Label>
            <Textarea
              id="locationNotes"
              placeholder="E.g: Contact building management on ground floor for access card. Door code: 1234#. Parking available at basement B2."
              value={formData.locationNotes}
              onChange={(e) => handleChange('locationNotes', e.target.value)}
              rows={3}
            />
            <p className="text-xs text-gray-500">
              Parking instructions, access, contact, door codes...
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Project Details */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <FileText className="h-5 w-5" />
            Project Details
          </CardTitle>
          <CardDescription>
            Detailed description of the project and photography requirements
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="description">Project Description *</Label>
            <Textarea
              id="description"
              placeholder="E.g: Interior photography for luxury 3-bedroom apartment. Modern, minimalist style. Need to photograph: living room, kitchen, 3 bedrooms, 2 bathrooms, balcony. Special attention to natural light from large windows."
              value={formData.description}
              onChange={(e) => handleChange('description', e.target.value)}
              rows={5}
              className={errors.description ? 'border-red-500' : ''}
            />
            {errors.description && (
              <p className="text-sm text-red-500 flex items-center gap-1">
                <AlertCircle className="h-4 w-4" />
                {errors.description}
              </p>
            )}
            <p className="text-xs text-gray-500">
              Detailed description of spaces to photograph, style, special requirements...
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Budget */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <DollarSign className="h-5 w-5" />
            Expected Budget
          </CardTitle>
          <CardDescription>
            Enter your planned budget for this project
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="budget">Budget (USD) *</Label>
            <Input
              id="budget"
              type="number"
              placeholder="1000"
              value={formData.budget || ''}
              onChange={(e) => handleChange('budget', parseInt(e.target.value) || 0)}
              className={errors.budget ? 'border-red-500' : ''}
            />
            {errors.budget && (
              <p className="text-sm text-red-500 flex items-center gap-1">
                <AlertCircle className="h-4 w-4" />
                {errors.budget}
              </p>
            )}
            {formData.budget && formData.budget > 0 && (
              <p className="text-sm text-gray-600">
                Budget: <span className="font-semibold">${formatCurrency(formData.budget)}</span>
              </p>
            )}
          </div>

          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <p className="text-sm text-blue-900">
              <strong>Note:</strong> This budget is for reference only.
              Final cost will be confirmed after evaluating your specific requirements.
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Action Buttons */}
      <div className="flex justify-between gap-4">
        {onBack && (
          <Button type="button" variant="outline" onClick={onBack}>
            Back
          </Button>
        )}
        <Button type="submit" className="ml-auto">
          Create Project
        </Button>
      </div>
    </form>
  );
}
