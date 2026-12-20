import React from 'react';

export default function Reviews() {
  const reviews = [
    {
      name: 'Sarah Johnson',
      role: 'Product Designer',
      company: 'Tech Startup',
      image: 'https://i.pravatar.cc/150?img=1',
      text: 'DigiTools has completely transformed how our team works. The intuitive interface and powerful features have saved us countless hours.',
      rating: 5
    },
    {
      name: 'Michael Chen',
      role: 'Marketing Director',
      company: 'Digital Agency',
      image: 'https://i.pravatar.cc/150?img=2',
      text: 'The best investment we made for our workflow. Customer support is exceptional and the platform keeps improving.',
      rating: 5
    },
    {
      name: 'Emma Williams',
      role: 'Freelance Creator',
      company: 'Self-employed',
      image: 'https://i.pravatar.cc/150?img=3',
      text: 'As a freelancer, DigiTools has helped me manage multiple projects effortlessly. Highly recommended!',
      rating: 5
    },
    {
      name: 'David Martinez',
      role: 'CEO',
      company: 'Creative Studio',
      image: 'https://i.pravatar.cc/150?img=4',
      text: 'Outstanding platform. It streamlined our entire workflow and reduced project turnaround time by 40%.',
      rating: 5
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16 max-w-2xl mx-auto">
          <div className="text-xs font-black uppercase tracking-widest text-indigo-600 mb-4">
            What users are saying
          </div>
          <h2 className="text-4xl md:text-5xl font-black text-gray-900 mb-6 tracking-tight">
            Loved by Professionals Worldwide
          </h2>
          <p className="text-gray-600 text-lg leading-relaxed">
            Join thousands of satisfied users who have transformed their workflow with DigiTools.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {reviews.map((review, idx) => (
            <div
              key={idx}
              className="bg-gray-50 rounded-2xl p-8 hover:shadow-lg transition-all duration-200"
            >
              <div className="flex gap-1 mb-4">
                {[...Array(review.rating)].map((_, i) => (
                  <svg key={i} className="w-5 h-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <p className="text-gray-700 mb-6 leading-relaxed">
                "{review.text}"
              </p>
              <div className="flex items-center gap-4">
                <img
                  src={review.image}
                  alt={review.name}
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div>
                  <p className="font-black text-gray-900">{review.name}</p>
                  <p className="text-sm text-gray-600">{review.role} at {review.company}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
