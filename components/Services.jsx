import { useState } from 'react';
import { services } from '../data/services';
import OptimizedServiceCard from './OptimizedServiceCard';
import BookingModal from './BookingModal';
import Icons from './Icons';

export default function Services() {
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [selectedService, setSelectedService] = useState('');

  const handleBookService = (serviceName) => {
    setSelectedService(serviceName);
    setIsBookingOpen(true);
  };

  const closeBookingModal = () => {
    setIsBookingOpen(false);
    setSelectedService('');
  };

  const renderIcon = (iconName) => {
    const IconComponent = Icons[iconName];
    return IconComponent ? <IconComponent /> : null;
  };

  return (
    <section id="services" className="container section">
      <div className="section-header">
        <h2>Our Services</h2>
        <p className="muted">Professional solutions for every business need</p>
      </div>

      <div className="services-grid">
        {services.map((s, i) => (
          <OptimizedServiceCard 
            key={i} 
            {...s} 
            onBook={handleBookService}
            renderIcon={renderIcon}
          />
        ))}
      </div>

      <BookingModal 
        isOpen={isBookingOpen}
        onClose={closeBookingModal}
        selectedService={selectedService}
      />
    </section>
  );
}

