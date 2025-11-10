import { useState, FormEvent, ChangeEvent } from 'react';
import { Mail, Phone, MapPin, Clock, Send, CheckCircle2 } from 'lucide-react';
import emailjs from 'emailjs-com';

const Contact = () => {
  // ✅ Form state
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });

  // ✅ UI state
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  // ✅ Handle input change
  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // ✅ Handle form submit
  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);

    const templateParams = {
      name: formData.name,        // ✅ Must match EmailJS template variables
      email: formData.email,
      phone: formData.phone,
      message: formData.message,
    };

    try {
      const result = await emailjs.send(
        'service_ud9em4g',      // 🔧 Replace with your Service ID
        'template_t2x42sh',     // 🔧 Replace with your Template ID
        templateParams,
        '_OQ3mPBYcfHXvlwB6'     // 🔧 Replace with your Public Key
      );

      if (result.text === 'OK') {
        setSubmitSuccess(true);
        setFormData({ name: '', email: '', phone: '', message: '' });
        setTimeout(() => setSubmitSuccess(false), 5000);
      } else {
        alert('Error sending message. Please try again.');
      }
    } catch (error) {
      console.error('EmailJS Error:', error);
      alert('Something went wrong. Please try again.');
    }

    setIsSubmitting(false);
  };

  return (
    <div className="min-h-screen pt-28">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-amber-50 via-white to-amber-50 text-center">
        <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">Get in Touch</h1>
        <p className="text-xl text-gray-600">Ready to start your project? Contact us today.</p>
      </section>

      {/* Contact Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-5 gap-12">
          {/* Contact Info */}
          <div className="lg:col-span-2 space-y-8">
            <h2 className="text-3xl font-bold text-gray-900">Contact Information</h2>
            <p className="text-gray-600">
              We’d love to hear from you! Our team is ready to answer all your questions.
            </p>

            <div className="space-y-6">
              <div className="flex items-start space-x-4 p-4 bg-amber-50 rounded-xl">
                <Mail className="w-6 h-6 text-white bg-amber-700 p-1 rounded-md" />
                <div>
                  <h3 className="font-semibold text-gray-900">Email</h3>
                  <a href="mailto:akashsuthar311@gmail.com" className="text-amber-700">
                    akashsuthar311@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex items-start space-x-4 p-4 bg-amber-50 rounded-xl">
                <Phone className="w-6 h-6 text-white bg-amber-700 p-1 rounded-md" />
                <div>
                  <h3 className="font-semibold text-gray-900">Phone</h3>
                  <a href="tel:+917621976674" className="text-amber-700">
                    +91 76219 76674
                  </a>
                </div>
              </div>

              <div className="flex items-start space-x-4 p-4 bg-amber-50 rounded-xl">
                <MapPin className="w-6 h-6 text-white bg-amber-700 p-1 rounded-md" />
                <div>
                  <h3 className="font-semibold text-gray-900">Location</h3>
                  <p>Narol, Ahmedabad - 382405</p>
                </div>
              </div>

              <div className="flex items-start space-x-4 p-4 bg-amber-50 rounded-xl">
                <Clock className="w-6 h-6 text-white bg-amber-700 p-1 rounded-md" />
                <div>
                  <h3 className="font-semibold text-gray-900">Business Hours</h3>
                  <p>
                    Mon - Sat: 9 AM - 7 PM <br /> Sun: Closed
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-3 bg-gradient-to-br from-gray-50 to-white p-8 md:p-12 rounded-2xl border border-gray-200 shadow-xl">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Send us a Message</h2>

            {submitSuccess && (
              <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-xl flex items-center space-x-3">
                <CheckCircle2 className="w-6 h-6 text-green-600" />
                <p className="text-green-800">
                  ✅ Your message has been received! Krishna Furniture Interior will get back to you shortly.
                </p>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              <input
                type="text"
                name="name"
                placeholder="Your Name *"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-600 focus:border-transparent transition-all duration-300"
              />

              <input
                type="email"
                name="email"
                placeholder="Your Email *"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-600 focus:border-transparent transition-all duration-300"
              />

              <input
                type="tel"
                name="phone"
                placeholder="Phone Number"
                value={formData.phone}
                onChange={handleChange}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-600 focus:border-transparent transition-all duration-300"
              />

              <textarea
                name="message"
                placeholder="Your Message *"
                value={formData.message}
                onChange={handleChange}
                required
                rows={6}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-600 focus:border-transparent transition-all duration-300 resize-none"
              ></textarea>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-gradient-to-r from-amber-600 to-amber-700 text-white px-8 py-4 rounded-xl text-lg font-bold hover:shadow-xl transform hover:scale-105 transition-all duration-300 flex items-center justify-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    <span>Sending...</span>
                  </>
                ) : (
                  <>
                    <Send className="w-5 h-5" />
                    <span>Send Message</span>
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
