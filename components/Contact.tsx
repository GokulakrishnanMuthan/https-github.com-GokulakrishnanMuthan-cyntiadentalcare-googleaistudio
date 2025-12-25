import React, { useState } from 'react';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    service: 'General Checkup',
    message: ''
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (formData.name.trim().length < 3) newErrors.name = 'Name must be at least 3 characters.';
    if (!/^[0-9]{10}$/.test(formData.phone)) newErrors.phone = 'Enter a valid 10-digit phone number.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) newErrors.email = 'Enter a valid email address.';
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      setSubmitted(true);
      // In a real app, send data to an API here
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    // Clear error on input
    if (errors[name]) {
      setErrors(prev => {
        const updated = { ...prev };
        delete updated[name];
        return updated;
      });
    }
  };

  if (submitted) {
    return (
      <section id="contact" className="py-20 bg-white">
        <div className="container mx-auto px-4 text-center">
          <div className="bg-green-50 p-12 rounded-[3rem] border border-green-200">
            <h2 className="text-3xl font-bold text-green-800 mb-4">Request Received!</h2>
            <p className="text-green-700">Thank you, {formData.name}. Our team will contact you at {formData.phone} shortly.</p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="contact" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="bg-light rounded-[3rem] overflow-hidden shadow-2xl border border-gray-100">
          <div className="grid lg:grid-cols-2">
            <div className="p-8 lg:p-16 space-y-12">
              <div className="space-y-4">
                <h2 className="text-3xl lg:text-4xl font-bold text-dark">Get in Touch</h2>
                <p className="text-gray-500">Book your appointment or ask any questions. We are here to help!</p>
              </div>
              
              <div className="space-y-8">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-white rounded-2xl shadow-sm flex items-center justify-center flex-shrink-0 text-primary">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                  </div>
                  <div>
                    <h4 className="font-bold text-dark">Our Location</h4>
                    <p className="text-gray-500 text-sm">9-B, Behind Kattu Vinayagar Temple, Om Ganesh Nagar, Vadavalli, Coimbatore - 641041</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-white rounded-2xl shadow-sm flex items-center justify-center flex-shrink-0 text-secondary">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
                  </div>
                  <div>
                    <h4 className="font-bold text-dark">Contact Number</h4>
                    <p className="text-gray-500 text-sm">+91 98765 43210</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-white rounded-2xl shadow-sm flex items-center justify-center flex-shrink-0 text-accent">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                  </div>
                  <div>
                    <h4 className="font-bold text-dark">Working Hours</h4>
                    <p className="text-gray-500 text-sm">Mon - Sat: 9:30 AM - 8:30 PM<br/>Sunday: 10:00 AM - 2:00 PM</p>
                  </div>
                </div>
              </div>

              <div className="w-full h-48 bg-gray-200 rounded-3xl overflow-hidden relative">
                <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3916.6848858!2d76.90632!3d11.02445!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTHCsDAxJzI4LjAiTiA3NsKwNTQnMjIuOCJF!5e0!3m2!1sen!2sin!4v1234567890" className="w-full h-full border-0" loading="lazy" title="Clinic Location"></iframe>
              </div>
            </div>

            <div className="bg-white p-8 lg:p-16">
              <form className="space-y-6" onSubmit={handleSubmit}>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-700">Full Name</label>
                  <input 
                    type="text" 
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="e.g. Rahul Sharma" 
                    className={`w-full px-6 py-4 bg-light border ${errors.name ? 'border-red-500' : 'border-gray-100'} rounded-2xl focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all text-gray-900`} 
                  />
                  {errors.name && <p className="text-red-500 text-xs font-bold">{errors.name}</p>}
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-700">Phone Number</label>
                  <input 
                    type="tel" 
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="10-digit mobile number" 
                    className={`w-full px-6 py-4 bg-light border ${errors.phone ? 'border-red-500' : 'border-gray-100'} rounded-2xl focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all text-gray-900`} 
                  />
                  {errors.phone && <p className="text-red-500 text-xs font-bold">{errors.phone}</p>}
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-700">Email Address</label>
                  <input 
                    type="email" 
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="yourname@email.com" 
                    className={`w-full px-6 py-4 bg-light border ${errors.email ? 'border-red-500' : 'border-gray-100'} rounded-2xl focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all text-gray-900`} 
                  />
                  {errors.email && <p className="text-red-500 text-xs font-bold">{errors.email}</p>}
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-700">Service Required</label>
                  <select 
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                    className="w-full px-6 py-4 bg-light border border-gray-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all text-gray-900"
                  >
                    <option>General Checkup</option>
                    <option>Root Canal</option>
                    <option>Braces / Aligners</option>
                    <option>Teeth Whitening</option>
                    <option>Kids Dentistry</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-700">Your Message (Optional)</label>
                  <textarea 
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows={3} 
                    placeholder="How can we help you?" 
                    className="w-full px-6 py-4 bg-light border border-gray-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all text-gray-900"
                  ></textarea>
                </div>
                <button type="submit" className="w-full py-5 bg-primary text-white font-bold rounded-2xl shadow-xl shadow-blue-100 hover:bg-blue-700 transition-all transform hover:-translate-y-1">
                  Book Your Consultation
                </button>
                <p className="text-center text-xs text-gray-400">We respect your privacy. Your data is safe with us.</p>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;