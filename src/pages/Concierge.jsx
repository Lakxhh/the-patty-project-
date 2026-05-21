import React, { useState, useEffect } from 'react';

const Concierge = () => {
  const [step, setStep] = useState(1);
  const [service, setService] = useState('');
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    notes: ''
  });
  const [bookingRef, setBookingRef] = useState('');

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [step]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleServiceSelect = (val) => {
    setService(val);
    setStep(2);
  };

  const handleDateTimeSelect = (date, time) => {
    setSelectedDate(date);
    setSelectedTime(time);
    setStep(3);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.firstName || !formData.lastName || !formData.email) {
      alert("Please complete the required details (Name and Email).");
      return;
    }
    // Generate mock booking reference
    const ref = `PT-${Math.floor(1000 + Math.random() * 9000)}-${service.substring(0,2).toUpperCase()}`;
    setBookingRef(ref);
    setStep(5);
  };

  // Mock Calendar Dates (Next 5 weekdays)
  const mockDates = [
    { label: 'Mon, May 25', value: '2026-05-25' },
    { label: 'Tue, May 26', value: '2026-05-26' },
    { label: 'Wed, May 27', value: '2026-05-27' },
    { label: 'Thu, May 28', value: '2026-05-28' },
    { label: 'Fri, May 29', value: '2026-05-29' }
  ];

  // Mock Time Slots
  const mockTimes = ['10:00 AM EST', '1:00 PM EST', '3:30 PM EST', '5:00 PM EST'];

  const progressPercentage = (step / 4) * 100;

  return (
    <div style={{ paddingTop: '80px', background: 'var(--color-black)', minHeight: '100vh' }}>
      <div className="container section-padding" style={{ maxWidth: '800px', margin: '0 auto' }}>
        
        {/* Title */}
        <div style={{ textAlign: 'center', marginBottom: '40px' }}>
          <div style={{ fontSize: '0.65rem', letterSpacing: '0.4em', textTransform: 'uppercase', color: 'var(--color-gold)', marginBottom: '16px' }}>
            Private Services
          </div>
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 300, marginBottom: '20px', letterSpacing: '0.1em' }}>
            The Concierge
          </h1>
          <p style={{ color: 'var(--color-light-gray)', fontSize: '0.9rem', lineHeight: 1.8, fontWeight: 300, maxWidth: '600px', margin: '0 auto' }}>
            Connect with our private studio to arrange a private viewing, request custom tailoring, or speak with our client advisors.
          </p>
        </div>

        {/* Step Progress Bar (Rolex style) */}
        {step < 5 && (
          <div className="progress-container" style={{ marginBottom: '50px' }}>
            <div className="progress-bar" style={{ width: `${progressPercentage}%` }}></div>
            <div className="progress-steps-labels">
              <span className={step >= 1 ? 'active' : ''}>Service</span>
              <span className={step >= 2 ? 'active' : ''}>Schedule</span>
              <span className={step >= 3 ? 'active' : ''}>Details</span>
              <span className={step >= 4 ? 'active' : ''}>Review</span>
            </div>
          </div>
        )}

        {/* Step 1: Service Selection */}
        {step === 1 && (
          <div className="reveal visible">
            <h2 className="concierge-step-title">Select Inquiry & Service Type</h2>
            <div className="service-grid">
              
              <div className="service-card" onClick={() => handleServiceSelect('Bespoke Commission')}>
                <div className="service-card__icon-wrap">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M12 21a9 9 0 100-18 9 9 0 000 18z" strokeLinecap="round" strokeLinejoin="round"/>
                    <path d="M9.09 9a3 3 0 015.83 1c0 2-3 3-3 3" strokeLinecap="round" strokeLinejoin="round"/>
                    <path d="M12 17h.01" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
                <h3 className="service-card__title">Bespoke Commission</h3>
                <p className="service-card__desc">Request custom sizing, personalized embroidery, or unique architectural cuts created directly by our master weaver.</p>
              </div>

              <div className="service-card" onClick={() => handleServiceSelect('Private Studio Viewing')}>
                <div className="service-card__icon-wrap">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" strokeLinecap="round" strokeLinejoin="round"/>
                    <circle cx="12" cy="10" r="3" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
                <h3 className="service-card__title">Private Studio Viewing</h3>
                <p className="service-card__desc">Schedule a private, one-on-one editorial fitting session in our New York City or Los Angeles showroom studios.</p>
              </div>

              <div className="service-card" onClick={() => handleServiceSelect('Direct Advising')}>
                <div className="service-card__icon-wrap">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M3 18v-6a9 9 0 0118 0v6M21 19a2 2 0 01-2 2h-1a2 2 0 01-2-2v-3a2 2 0 012-2h3M3 19a2 2 0 002 2h1a2 2 0 002-2v-3a2 2 0 00-2-2H3" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
                <h3 className="service-card__title">Direct Client Advising</h3>
                <p className="service-card__desc">Schedule a digital consultation regarding silk weights, dimensions, colors, and global shipping policies.</p>
              </div>

            </div>
          </div>
        )}

        {/* Step 2: Date & Time Picker */}
        {step === 2 && (
          <div className="reveal visible">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
              <h2 className="concierge-step-title" style={{ margin: 0 }}>Schedule Appointment</h2>
              <button className="text-btn" onClick={() => setStep(1)}>Back</button>
            </div>
            
            <div className="schedule-layout">
              {/* Date grid */}
              <div className="schedule-col">
                <span className="schedule-label">Available Dates</span>
                <div className="date-list">
                  {mockDates.map(d => (
                    <button 
                      key={d.value}
                      onClick={() => setSelectedDate(d.value)}
                      className={`schedule-date-btn ${selectedDate === d.value ? 'selected' : ''}`}
                    >
                      {d.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Time grid */}
              <div className="schedule-col">
                <span className="schedule-label">Available Slots</span>
                {selectedDate ? (
                  <div className="time-list">
                    {mockTimes.map(t => (
                      <button 
                        key={t}
                        onClick={() => handleDateTimeSelect(selectedDate, t)}
                        className="schedule-time-btn"
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                ) : (
                  <div className="schedule-helper">Please select a date first.</div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Step 3: Client Details */}
        {step === 3 && (
          <div className="reveal visible">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
              <h2 className="concierge-step-title" style={{ margin: 0 }}>Client Profile</h2>
              <button className="text-btn" onClick={() => setStep(2)}>Back</button>
            </div>

            <form onSubmit={(e) => { e.preventDefault(); setStep(4); }} className="concierge-form">
              <div className="form-grid">
                <div className="form-group">
                  <input 
                    type="text" 
                    name="firstName" 
                    id="firstName"
                    required
                    value={formData.firstName}
                    onChange={handleInputChange}
                    placeholder=" "
                    className="floating-input" 
                  />
                  <label htmlFor="firstName" className="floating-label">First Name *</label>
                </div>
                <div className="form-group">
                  <input 
                    type="text" 
                    name="lastName" 
                    id="lastName"
                    required
                    value={formData.lastName}
                    onChange={handleInputChange}
                    placeholder=" "
                    className="floating-input" 
                  />
                  <label htmlFor="lastName" className="floating-label">Last Name *</label>
                </div>
              </div>

              <div className="form-group">
                <input 
                  type="email" 
                  name="email" 
                  id="email"
                  required
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder=" "
                  className="floating-input" 
                />
                <label htmlFor="email" className="floating-label">Email Address *</label>
              </div>

              <div className="form-group">
                <input 
                  type="tel" 
                  name="phone" 
                  id="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  placeholder=" "
                  className="floating-input" 
                />
                <label htmlFor="phone" className="floating-label">Contact Number (Optional)</label>
              </div>

              <div className="form-group">
                <textarea 
                  name="notes" 
                  id="notes"
                  rows="4"
                  value={formData.notes}
                  onChange={handleInputChange}
                  placeholder=" "
                  className="floating-input"
                  style={{ resize: 'vertical' }}
                ></textarea>
                <label htmlFor="notes" className="floating-label">Special requests, tailoring measurements, or product interests...</label>
              </div>

              <button type="submit" className="submit-form-btn">
                Continue to Review
              </button>
            </form>
          </div>
        )}

        {/* Step 4: Summary & Confirm */}
        {step === 4 && (
          <div className="reveal visible">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
              <h2 className="concierge-step-title" style={{ margin: 0 }}>Review Details</h2>
              <button className="text-btn" onClick={() => setStep(3)}>Back</button>
            </div>

            <div className="summary-card">
              <h3 className="summary-card__title">Appointment Summary</h3>
              <div className="summary-row">
                <span className="summary-label">Service requested:</span>
                <span className="summary-value">{service}</span>
              </div>
              <div className="summary-row">
                <span className="summary-label">Schedule date:</span>
                <span className="summary-value">{selectedDate}</span>
              </div>
              <div className="summary-row">
                <span className="summary-label">Time slot:</span>
                <span className="summary-value">{selectedTime}</span>
              </div>
              <div className="summary-row">
                <span className="summary-label">Client Name:</span>
                <span className="summary-value">{formData.firstName} {formData.lastName}</span>
              </div>
              <div className="summary-row">
                <span className="summary-label">Contact Email:</span>
                <span className="summary-value">{formData.email}</span>
              </div>
              {formData.phone && (
                <div className="summary-row">
                  <span className="summary-label">Contact Phone:</span>
                  <span className="summary-value">{formData.phone}</span>
                </div>
              )}
              {formData.notes && (
                <div className="summary-row" style={{ flexDirection: 'column', alignItems: 'flex-start', gap: '8px' }}>
                  <span className="summary-label">Advising notes:</span>
                  <span className="summary-value" style={{ fontStyle: 'italic', color: 'var(--color-light-gray)' }}>"{formData.notes}"</span>
                </div>
              )}

              <button onClick={handleSubmit} className="submit-form-btn" style={{ marginTop: '20px' }}>
                Confirm consultation booking
              </button>
            </div>
          </div>
        )}

        {/* Step 5: Success Screen (Bespoke Letter invitation) */}
        {step === 5 && (
          <div className="reveal visible confirmation-letter">
            <div className="confirmation-letter__seal">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
                <path d="M12 21a9 9 0 100-18 9 9 0 000 18z" />
                <path d="M8 12h8" />
                <path d="M12 8v8" />
              </svg>
            </div>
            
            <h2 className="confirmation-letter__title">Booking Confirmed</h2>
            <div className="confirmation-letter__divider"></div>
            
            <p className="confirmation-letter__body">
              Dear {formData.firstName} {formData.lastName},
            </p>
            <p className="confirmation-letter__body">
              We are pleased to confirm your appointment for a <strong>{service}</strong>. Your consultation has been scheduled with our senior patternmaker and atelier advisor on <strong>{selectedDate}</strong> at <strong>{selectedTime}</strong>.
            </p>
            <p className="confirmation-letter__body">
              A private digital invite and showroom entry code have been transmitted to <strong>{formData.email}</strong>. Please retain your studio booking reference below for entry or rescheduling requests.
            </p>
            
            <div className="confirmation-letter__ref-box">
              <span className="ref-label">Atelier Booking Reference</span>
              <span className="ref-value">{bookingRef}</span>
            </div>

            <p className="confirmation-letter__body" style={{ fontStyle: 'italic', marginTop: '40px', color: 'var(--color-gold)' }}>
              Sincerely, <br />
              The Pattu Atelier Director
            </p>

            <button 
              onClick={() => {
                setStep(1);
                setService('');
                setSelectedDate('');
                setSelectedTime('');
                setFormData({ firstName: '', lastName: '', email: '', phone: '', notes: '' });
              }}
              className="btn-outline" 
              style={{ marginTop: '40px' }}
            >
              Book Another Service
            </button>
          </div>
        )}

      </div>
    </div>
  );
};

export default Concierge;
