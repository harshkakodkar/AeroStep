
import './App.css';


import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Features from './components/Features';
import ContactForm from './components/Contact';
import Footer from './components/Footer';

function App() {
  /**
   * Handle form submission from contact form
   * @param {Object} data - Form data object
   */
  const handleContactSubmit = (data) => {
    console.log('Contact form submitted:', data);
    // In a real application, you would send this data to your backend
    alert('Thank you for your message! We will get back to you soon.');
  };

  return (
    <div className="min-h-screen bg-gray-900">
      <Navbar />
      <Hero />
      <Features />
      
      {/* Contact Section */}
      <section id="contact" className="py-20 bg-gradient-to-b from-gray-800 to-gray-900">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <div className="inline-flex items-center space-x-2 mb-4">
                <div className="h-6 w-1 bg-gradient-to-b from-cyan-400 to-purple-500 rounded-full"></div>
                <span className="text-cyan-400 font-semibold text-sm uppercase tracking-wider">
                  Contact
                </span>
              </div>
              
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
                Ready to Step Into Tomorrow?
              </h2>
              
              <p className="text-xl text-gray-300 max-w-2xl mx-auto">
                Get in touch with our team for custom orders, wholesale inquiries, or any questions about our technology.
              </p>
            </div>
            
            <ContactForm onSubmit={handleContactSubmit} />
          </div>
        </div>
      </section>
      
      <Footer />
    </div>
  );
}

export default App;