import { useState } from 'react';
import Icons from './Icons';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    message: ''
  });
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
      setFormData({
        name: '',
        email: '',
        phone: '',
        service: '',
        message: ''
      });
    }, 1500);
  };

  if (submitted) {
    return (
      <section id="contact" className="container section">
        <div className="section-header">
          <h2>Get In Touch</h2>
          <p className="muted">We're here to help bring your vision to life</p>
        </div>
        
        <div className="contact-success">
          <div className="success-icon">
            <Icons.Check />
          </div>
          <h3>Thank You!</h3>
          <p>We've received your message and will get back to you within 24 hours.</p>
          <button 
            className="btn-secondary" 
            onClick={() => setSubmitted(false)}
          >
            Send Another Message
          </button>
        </div>
      </section>
    );
  }

  return (
    <section id="contact" className="container section">
      <div className="section-header">
        <h2>Get In Touch</h2>
        <p className="muted">We're here to help bring your vision to life</p>
      </div>
      
      <div className="contact-content">
        <div className="contact-info">
          <div className="contact-block">
            <h3>Let's Discuss Your Project</h3>
            <p>
              Ready to transform your ideas into reality? Whether you need event planning, 
              web development, graphic design, or construction services, we're here to help.
            </p>
          </div>
          
          <div className="contact-details">
            <div className="contact-item">
              <div className="contact-icon">
                <Icons.Mail />
              </div>
              <div>
                <h4>Email</h4>
                <p>info@allinonesolution.com</p>
              </div>
            </div>
            
            <div className="contact-item">
              <div className="contact-icon">
                <Icons.Phone />
              </div>
              <div>
                <h4>Phone</h4>
                <p>+1 (555) 123-4567</p>
              </div>
            </div>
            
            <div className="contact-item">
              <div className="contact-icon">
                <Icons.MapPin />
              </div>
              <div>
                <h4>Location</h4>
                <p>New York, NY</p>
              </div>
            </div>
            
            <div className="contact-item">
              <div className="contact-icon">
                <Icons.Clock />
              </div>
              <div>
                <h4>Business Hours</h4>
                <p>Mon - Fri: 9:00 AM - 6:00 PM</p>
              </div>
            </div>
          </div>
        </div>
        
        <form className="contact-form" onSubmit={handleSubmit}>
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="name">Full Name *</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                required
                placeholder="Your full name"
              />
            </div>
            
            <div className="form-group">
              <label htmlFor="email">Email Address *</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                required
                placeholder="your.email@example.com"
              />
            </div>
          </div>
          
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="phone">Phone Number</label>
              <input
                type="tel"
                id="phone"
                name="phone"
                value={formData.phone}
                onChange={handleInputChange}
                placeholder="+1 (555) 123-4567"
              />
            </div>
            
            <div className="form-group">
              <label htmlFor="service">Service Interested In</label>
              <select
                id="service"
                name="service"
                value={formData.service}
                onChange={handleInputChange}
              >
                <option value="">Select a service</option>
                <option value="event-management">Event Management</option>
                <option value="graphic-design">Graphic Design</option>
                <option value="web-development">Web Development</option>
                <option value="construction">Construction</option>
                <option value="multiple">Multiple Services</option>
                <option value="consultation">Consultation</option>
              </select>
            </div>
          </div>
          
          <div className="form-group">
            <label htmlFor="message">Message *</label>
            <textarea
              id="message"
              name="message"
              value={formData.message}
              onChange={handleInputChange}
              required
              rows="5"
              placeholder="Tell us about your project..."
            />
          </div>
          
          <button 
            type="submit" 
            className="btn-primary"
            disabled={isSubmitting}
          >
            {isSubmitting ? 'Sending...' : 'Send Message'}
          </button>
        </form>
      </div>
    </section>
  );
}

