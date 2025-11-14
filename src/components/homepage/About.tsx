'use client';

export default function About() {
  const features = [
    { id: 'f1', icon: '🏗️', title: 'Professional Architecture Photography', description: 'Exterior, interior, construction photography' },
    { id: 'f2', icon: '📋', title: 'Smart Project Management', description: 'Assign photographers, editors, track progress' },
    { id: 'f3', icon: '⚡', title: 'Optimized Workflow', description: 'From scheduling to final product delivery' },
    { id: 'f4', icon: '💎', title: 'Premium Quality', description: 'Professional team, modern equipment' },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">About PhotoPro</h2>
          <p className="text-lg text-gray-600">Professional architecture photography project management platform</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((f) => (
            <div key={f.id} className="text-center p-8 border border-gray-200 hover:border-gray-300 transition-colors bg-white">
              <div className="text-3xl mb-4">{f.icon}</div>
              <h3 className="text-lg font-medium text-gray-900 mb-3">{f.title}</h3>
              <p className="text-gray-600 text-sm leading-relaxed">{f.description}</p>
            </div>
          ))}
        </div>

        <div className="mt-16 bg-gray-900 p-12 text-white">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-light mb-2">200+</div>
              <div className="text-gray-400 text-sm">Architecture Projects</div>
            </div>
            <div>
              <div className="text-4xl font-light mb-2">500+</div>
              <div className="text-gray-400 text-sm">Buildings Photographed</div>
            </div>
            <div>
              <div className="text-4xl font-light mb-2">50+</div>
              <div className="text-gray-400 text-sm">Photographers</div>
            </div>
            <div>
              <div className="text-4xl font-light mb-2">5+</div>
              <div className="text-gray-400 text-sm">Years of Experience</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}


