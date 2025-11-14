'use client';

import { Button } from '@/components/ui/button';
import { toast } from 'sonner';

const steps = [
  { step: 1, title: 'Create Project', description: 'Client creates architecture photography project' },
  { step: 2, title: 'Assign Photographer', description: 'Admin assigns suitable photographer' },
  { step: 3, title: 'Photography & Upload', description: 'Photographer shoots and uploads RAW photos' },
  { step: 4, title: 'Editing & Review', description: 'Editor edits, client reviews and approves' },
  { step: 5, title: 'Deliver Product', description: 'Deliver final files to client' },
];

export default function Workflow() {
  return (
    <section id='workflow' className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Project Management Workflow</h2>
          <p className="text-lg text-gray-600">From scheduling to final product delivery</p>
        </div>
        <div className="relative">
          <div className="grid grid-cols-1 md:grid-cols-5 gap-8">
            {steps.map((s) => (
              <div key={s.step} className="text-center">
                <div className="flex justify-center mb-6">
                  <div className="w-12 h-12 bg-gray-900 text-white flex items-center justify-center font-medium text-lg">
                    {s.step}
                  </div>
                </div>
                <h3 className="text-lg font-medium text-gray-900 mb-3">{s.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{s.description}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="mt-16 text-center bg-gray-50 p-12">
          <h3 className="text-2xl font-medium text-gray-900 mb-4">Ready to Create a Project?</h3>
          <p className="text-gray-600 mb-8">Create an architecture photography project today.</p>
          <Button className="bg-gray-900 text-white hover:bg-gray-800 rounded-none px-8 py-3" onClick={() => toast.info('Please login to continue')}>
            Create New Project
          </Button>
        </div>
      </div>
    </section>
  );
}


