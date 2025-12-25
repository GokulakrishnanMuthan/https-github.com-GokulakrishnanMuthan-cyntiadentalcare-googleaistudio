
import React from 'react';

const reviews = [
  {
    name: 'Rajesh Kumar',
    location: 'Saravanampatti, CBE',
    text: 'The best dental experience I have ever had. The root canal was absolutely painless. Dr. Cyntia explains everything so clearly.',
    rating: 5
  },
  {
    name: 'Priya Dharshini',
    location: 'RS Puram, CBE',
    text: 'I was worried about my 5-year-old’s first visit, but the staff were so friendly. My son was actually smiling throughout the cleaning!',
    rating: 5
  },
  {
    name: 'Ananth Vaidyanathan',
    location: 'Peelamedu, CBE',
    text: 'Super hygienic clinic. They follow very strict safety protocols. Got my braces done here and the results are fantastic.',
    rating: 5
  }
];

const Testimonials: React.FC = () => {
  return (
    <section id="testimonials" className="py-20 bg-light">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-3xl lg:text-4xl font-bold text-dark">What Our Patients Say</h2>
          <p className="text-gray-500">Trusted by hundreds of families across Coimbatore.</p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {reviews.map((r, i) => (
            <div key={i} className="bg-white p-8 rounded-[2rem] shadow-sm relative border border-gray-100">
              <div className="absolute -top-4 -left-4 w-10 h-10 bg-secondary rounded-full flex items-center justify-center shadow-lg">
                <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24"><path d="M14.017 21L14.017 18C14.017 16.8954 14.9124 16 16.017 16H19.017C19.5693 16 20.017 15.5523 20.017 15V9C20.017 8.44772 19.5693 8 19.017 8H16.017C14.9124 8 14.017 7.10457 14.017 6V5C14.017 3.34315 15.3602 2 17.017 2H18.017C18.5693 2 19.017 2.44772 19.017 3V4C19.017 4.55228 18.5693 5 18.017 5H17.017C16.4647 5 16.017 5.44772 16.017 6V7C16.017 7.55228 16.4647 8 17.017 8H19.017C20.6739 8 22.017 9.34315 22.017 11V15C22.017 18.3137 19.3307 21 16.017 21H14.017ZM2.017 21L2.017 18C2.017 16.8954 2.91243 16 4.017 16H7.017C7.56928 16 8.017 15.5523 8.017 15V9C8.017 8.44772 7.56928 8 7.017 8H4.017C2.91243 8 2.017 7.10457 2.017 6V5C2.017 3.34315 3.36015 2 5.017 2H6.017C6.56928 2 7.017 2.44772 7.017 3V4C7.017 4.55228 6.56928 5 6.017 5H5.017C4.46472 5 4.017 5.44772 4.017 6V7C4.017 7.55228 4.46472 8 5.017 8H7.017C8.67386 8 10.017 9.34315 10.017 11V15C10.017 18.3137 7.33071 21 4.017 21H2.017Z" /></svg>
              </div>
              <div className="flex mb-4">
                {[1, 2, 3, 4, 5].map(star => (
                  <svg key={star} className="w-5 h-5 text-accent fill-current" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
                ))}
              </div>
              <p className="text-gray-600 mb-6 italic leading-relaxed">"{r.text}"</p>
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center font-bold text-primary">
                  {r.name.charAt(0)}
                </div>
                <div>
                  <h4 className="font-bold text-dark text-sm">{r.name}</h4>
                  <p className="text-xs text-gray-400">{r.location}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
