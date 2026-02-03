import Icons from './Icons';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-brand">
            <h3 className="footer-logo">All-In-One Solution</h3>
            <p className="footer-tagline">Professional business solutions for every need</p>
          </div>
          
          <div className="footer-links">
            <div className="footer-section">
              <h4>Services</h4>
              <ul>
                <li><a href="#services">Event Management</a></li>
                <li><a href="#services">Graphic Design</a></li>
                <li><a href="#services">Web Development</a></li>
                <li><a href="#services">Construction</a></li>
              </ul>
            </div>
            
            <div className="footer-section">
              <h4>Company</h4>
              <ul>
                <li><a href="#about">About Us</a></li>
                <li><a href="#founders">Our Team</a></li>
                <li><a href="#contact">Contact</a></li>
                <li><a href="#careers">Careers</a></li>
              </ul>
            </div>
            
            <div className="footer-section">
              <h4>Connect</h4>
              <ul>
                <li><a href="mailto:info@allinonesolution.com">Email Us</a></li>
                <li><a href="tel:+1234567890">Call Us</a></li>
                <li><a href="#social">Social Media</a></li>
                <li><a href="#newsletter">Newsletter</a></li>
              </ul>
            </div>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p>&copy; 2024 All-In-One Solution. All rights reserved.</p>
          <div className="footer-legal">
            <a href="#privacy">Privacy Policy</a>
            <a href="#terms">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

