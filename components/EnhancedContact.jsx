import { useState } from 'react';

export default function EnhancedContact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    subject: '',
    message: '',
    service: '',
    budget: '',
    timeline: ''
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const validateField = (name, value) => {
    const newErrors = { ...errors };
    
    switch (name) {
      case 'name':
        if (!value.trim()) {
          newErrors.name = 'Name is required';
        } else if (value.trim().length < 2) {
          newErrors.name = 'Name must be at least 2 characters';
        } else {
          delete newErrors.name;
        }
        break;
        
      case 'email':
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!value.trim()) {
          newErrors.email = 'Email is required';
        } else if (!emailRegex.test(value)) {
          newErrors.email = 'Please enter a valid email address';
        } else {
          delete newErrors.email;
        }
        break;
        
      case 'phone':
        const phoneRegex = /^[\+]?[1-9][\d]{0,15}$/;
        if (value && !phoneRegex.test(value.replace(/\s/g, ''))) {
          newErrors.phone = 'Please enter a valid phone number';
        } else {
          delete newErrors.phone;
        }
        break;
        
      case 'message':
        if (!value.trim()) {
          newErrors.message = 'Message is required';
        } else if (value.trim().length < 10) {
          newErrors.message = 'Message must be at least 10 characters';
        } else {
          delete newErrors.message;
        }
        break;
        
      default:
        delete newErrors[name];
    }
    
    setErrors(newErrors);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    validateField(name, value);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Final validation
    Object.keys(formData).forEach(key => {
      validateField(key, formData[key]);
    });
    
    if (Object.keys(errors).length > 0) {
      return;
    }

    setIsSubmitting(true);

    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 2000));

    setIsSubmitting(false);
    setSubmitted(true);

    // Reset form after 3 seconds
    setTimeout(() => {
      setSubmitted(false);
      setFormData({
        name: '',
        email: '',
        phone: '',
        company: '',
        subject: '',
        message: '',
        service: '',
        budget: '',
        timeline: ''
      });
    }, 3000);
  };

  const getFieldError = (fieldName) => {
    return errors[fieldName] ? (
      <span className="field-error">{errors[fieldName]}</span>
    ) : null;
  };

  const isFieldValid = (fieldName) => {
    return !errors[fieldName] && formData[fieldName] && formData[fieldName].trim() !== '';
  };

  return (
    <section id="contact" className="container section">
      <div className="section-header">
        <h2>Get In Touch</h2>
        <p className="muted">Ready to transform your business? Let's discuss your project</p>
      </div>

      <div className="contact-container">
        <div className="contact-info">
          <h3>Let's Start a Conversation</h3>
          <p>Whether you have a specific project in mind or just want to explore possibilities, we're here to help.</p>
          
          <div className="contact-details">
            <div className="contact-item">
              <div className="contact-icon">📧</div>
              <div>
                <h4>Email</h4>
                <p>hello@allinonesolution.com</p>
              </div>
            </div>
            
            <div className="contact-item">
              <div className="contact-icon">📞</div>
              <div>
                <h4>Phone</h4>
                <p>+1 (555) 123-4567</p>
              </div>
            </div>
            
            <div className="contact-item">
              <div className="contact-icon">📍</div>
              <div>
                <h4>Office</h4>
                <p>123 Business Ave, Suite 100<br />New York, NY 10001</p>
              </div>
            </div>
            
            <div className="contact-item">
              <div className="contact-icon">⏰</div>
              <div>
                <h4>Response Time</h4>
                <p>We respond within 24 hours</p>
              </div>
            </div>
          </div>
        </div>

        <div className="contact-form-container">
          {submitted ? (
            <div className="contact-success">
              <div className="success-icon">🎉</div>
              <h3>Message Sent Successfully!</h3>
              <p>Thank you for reaching out. We'll get back to you within 24 hours.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="enhanced-contact-form">
              <div className="form-row">
                <div className={`form-group ${isFieldValid('name') ? 'valid' : ''} ${errors.name ? 'error' : ''}`}>
                  <label htmlFor="name">
                    Full Name *
                    {isFieldValid('name') && <span className="field-valid">✓</span>}
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="Enter your full name"
                    required
                  />
                  {getFieldError('name')}
                </div>
                
                <div className={`form-group ${isFieldValid('email') ? 'valid' : ''} ${errors.email ? 'error' : ''}`}>
                  <label htmlFor="email">
                    Email Address *
                    {isFieldValid('email') && <span className="field-valid">✓</span>}
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="your@email.com"
                    required
                  />
                  {getFieldError('email')}
                </div>
              </div>

              <div className="form-row">
                <div className={`form-group ${isFieldValid('phone') ? 'valid' : ''}`}>
                  <label htmlFor="phone">
                    Phone Number
                    {isFieldValid('phone') && <span className="field-valid">✓</span>}
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    placeholder="+1 (555) 123-4567"
                  />
                  {getFieldError('phone')}
                </div>
                
                <div className={`form-group ${isFieldValid('company') ? 'valid' : ''}`}>
                  <label htmlFor="company">
                    Company Name
                    {isFieldValid('company') && <span className="field-valid">✓</span>}
                  </label>
                  <input
                    type="text"
                    id="company"
                    name="company"
                    value={formData.company}
                    onChange={handleInputChange}
                    placeholder="Your company name"
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="service">Service of Interest</label>
                  <select
                    id="service"
                    name="service"
                    value={formData.service}
                    onChange={handleInputChange}
                  >
                    <option value="">Select a service</option>
                    <option value="event">Event Management</option>
                    <option value="design">Graphic Design</option>
                    <option value="web">Web Development</option>
                    <option value="construction">Construction</option>
                    <option value="consulting">Business Consulting</option>
                    <option value="marketing">Digital Marketing</option>
                    <option value="mobile">Mobile App Development</option>
                    <option value="automation">Process Automation</option>
                    <option value="data">Data Analytics</option>
                    <option value="ai">AI Solutions</option>
                    <option value="cloud">Cloud Migration</option>
                  </select>
                </div>
                
                <div className="form-group">
                  <label htmlFor="budget">Budget Range</label>
                  <select
                    id="budget"
                    name="budget"
                    value={formData.budget}
                    onChange={handleInputChange}
                  >
                    <option value="">Select budget range</option>
                    <option value="under-5k">Under $5,000</option>
                    <option value="5k-15k">$5,000 - $15,000</option>
                    <option value="15k-50k">$15,000 - $50,000</option>
                    <option value="50k-plus">$50,000+</option>
                    <option value="discuss">Let's Discuss</option>
                  </select>
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="subject">Subject</label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleInputChange}
                  placeholder="Brief description of your inquiry"
                />
              </div>

              <div className={`form-group ${isFieldValid('message') ? 'valid' : ''} ${errors.message ? 'error' : ''}`}>
                <label htmlFor="message">
                  Message *
                  {isFieldValid('message') && <span className="field-valid">✓</span>}
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  rows="5"
                  placeholder="Tell us about your project, goals, and how we can help..."
                  required
                />
                {getFieldError('message')}
              </div>

              <div className="form-actions">
                <button
                  type="submit"
                  disabled={isSubmitting || Object.keys(errors).length > 0}
                  className="btn-primary"
                >
                  {isSubmitting ? 'Sending...' : 'Send Message'}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

