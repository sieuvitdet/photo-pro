'use client';

import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';

const services = [
  { 
    id: 's1', 
    name: 'Interior Photography', 
    price: '$100/day', 
    description: 'Photograph completed interiors with natural and artificial lighting', 
    image: '/images/hero-pld3.jpg', 
    features: ['360° full space photography', 'Retouch 50+ photos', 'RAW + Final files delivery'] 
  },
  { 
    id: 's2', 
    name: 'Construction Progress Photography', 
    price: '$75/day', 
    description: 'Document each construction phase for progress reporting', 
    image: '/images/hero-pld4.jpg', 
    features: ['Periodic photography by progress', 'Visual reports', 'Long-term storage'] 
  },
  { 
    id: 's3', 
    name: 'Architecture Exterior Photography', 
    price: '$80/day', 
    description: 'Photograph building facades and overall structure', 
    image: '/images/hero-pld1.jpg', 
    features: ['Multiple angle shots', 'Professional post-processing', 'High resolution files'] 
  },
  { 
    id: 's4', 
    name: 'Before & After Photography', 
    price: '$60/day', 
    description: 'Compare before and after construction, renovation', 
    image: '/images/hero-pld3.jpg', 
    features: ['Same angle shots', 'Comparison photo montage', 'Marketing materials'] 
  },
];

export default function Services() {
  return (
    <section id='service' className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Architecture Photography Services</h2>
          <p className="text-lg text-gray-600">Professional – High Quality – Competitive Pricing</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {services.map((service) => (
            <div key={service.id} className="bg-white border border-gray-200 overflow-hidden hover:border-gray-300 transition-colors">
              <div className="relative h-64 overflow-hidden">
                <Image src={service.image} alt={service.name} className="w-full h-full object-cover" width={800} height={480} />
                <div className="absolute top-4 right-4 bg-white text-gray-900 font-medium px-4 py-2 text-sm">
                  {service.price}
                </div>
              </div>
              <div className="p-8">
                <h3 className="text-xl font-medium text-gray-900 mb-3">{service.name}</h3>
                <p className="text-gray-600 mb-6 text-sm leading-relaxed">{service.description}</p>
                <ul className="space-y-3 mb-8">
                  {service.features.map((f, idx) => (
                    <li key={idx} className="flex items-center text-gray-600 text-sm">
                      <span className="w-1 h-1 bg-gray-400 rounded-full mr-3" />
                      {f}
                    </li>
                  ))}
                </ul>
                <Button className="w-full bg-gray-900 text-white hover:bg-gray-800 rounded-none" onClick={() => toast.info('Please login to schedule')}>
                  Schedule Session
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}


