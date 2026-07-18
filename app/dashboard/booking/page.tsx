'use client';

import React, { useState } from 'react';
import PageShell from '@/components/layout/PageShell';
import Button from '@/components/ui/Button';
import Card from '@/components/ui/Card';
import Select from '@/components/ui/Select';

export default function BookingPage() {
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [selectedService, setSelectedService] = useState('');
  const [isBooked, setIsBooked] = useState(false);

  const services = [
    { value: 'consultation', label: 'Free Consultation' },
    { value: 'personal-training', label: 'Personal Training Session' },
    { value: 'group-class', label: 'Group Class' },
    { value: 'recovery', label: 'Recovery Session' },
  ];

  const timeSlots = [
    '6:00 AM', '7:00 AM', '8:00 AM', '9:00 AM', '10:00 AM',
    '11:00 AM', '12:00 PM', '1:00 PM', '2:00 PM', '3:00 PM',
    '4:00 PM', '5:00 PM', '6:00 PM', '7:00 PM', '8:00 PM',
  ];

  const generateDates = () => {
    const dates = [];
    const today = new Date();
    for (let i = 0; i < 14; i++) {
      const date = new Date(today);
      date.setDate(today.getDate() + i);
      dates.push({
        value: date.toISOString().split('T')[0],
        label: date.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' }),
        day: date.getDate(),
        weekday: date.toLocaleDateString('en-US', { weekday: 'short' }),
      });
    }
    return dates;
  };

  const dates = generateDates();

  const handleBook = () => {
    if (!selectedDate || !selectedTime || !selectedService) return;
    setIsBooked(true);
  };

  const handleReset = () => {
    setIsBooked(false);
    setSelectedDate(null);
    setSelectedTime(null);
    setSelectedService('');
  };

  if (isBooked) {
    return (
      <PageShell>
        <section className="py-24 bg-bg-primary">
          <div className="max-w-container-2xl mx-auto px-6 text-center">
            <div className="w-20 h-20 bg-success rounded-full flex items-center justify-center mx-auto mb-6">
              <svg className="w-10 h-10 text-bg-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h1 className="font-display font-bold text-4xl md:text-5xl text-text-primary mb-6">
              Booking Confirmed
            </h1>
            <Card className="max-w-md mx-auto p-6 text-left">
              <div className="space-y-3">
                <div>
                  <p className="text-sm text-text-muted">Service</p>
                  <p className="text-text-primary font-medium">
                    {services.find(s => s.value === selectedService)?.label}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-text-muted">Date</p>
                  <p className="text-text-primary font-medium">
                    {dates.find(d => d.value === selectedDate)?.label}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-text-muted">Time</p>
                  <p className="text-text-primary font-medium">{selectedTime}</p>
                </div>
              </div>
            </Card>
            <Button variant="outline" size="lg" className="mt-8" onClick={handleReset}>
              Book Another
            </Button>
          </div>
        </section>
      </PageShell>
    );
  }

  return (
    <PageShell>
      <section className="py-24 bg-bg-primary">
        <div className="max-w-container-2xl mx-auto px-6">
          <h1 className="font-display font-bold text-4xl md:text-5xl text-text-primary mb-6">
            Book a Session
          </h1>
          <p className="font-body text-lg text-text-secondary max-w-2xl mb-8">
            Schedule your consultation, training session, or class. Choose your preferred time below.
          </p>

          <div className="space-y-8">
            {/* Service Selection */}
            <div>
              <h2 className="font-display font-semibold text-xl text-text-primary mb-4">
                Select Service
              </h2>
              <Select
                options={[{ value: '', label: 'Choose a service' }, ...services]}
                value={selectedService}
                onChange={(e) => setSelectedService(e.target.value)}
              />
            </div>

            {/* Date Selection */}
            <div>
              <h2 className="font-display font-semibold text-xl text-text-primary mb-4">
                Select Date
              </h2>
              <div className="grid grid-cols-4 sm:grid-cols-7 gap-2">
                {dates.map((date) => (
                  <button
                    key={date.value}
                    onClick={() => setSelectedDate(date.value)}
                    className={`p-4 rounded-lg border transition-all ${
                      selectedDate === date.value
                        ? 'bg-accent border-accent text-bg-primary'
                        : 'bg-bg-tertiary border-border text-text-primary hover:border-accent'
                    }`}
                  >
                    <div className="text-xs mb-1">{date.weekday}</div>
                    <div className="font-display font-semibold text-lg">{date.day}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Time Selection */}
            <div>
              <h2 className="font-display font-semibold text-xl text-text-primary mb-4">
                Select Time
              </h2>
              <div className="grid grid-cols-3 sm:grid-cols-5 gap-2">
                {timeSlots.map((time) => (
                  <button
                    key={time}
                    onClick={() => setSelectedTime(time)}
                    className={`py-3 px-4 rounded-lg border transition-all ${
                      selectedTime === time
                        ? 'bg-accent border-accent text-bg-primary'
                        : 'bg-bg-tertiary border-border text-text-primary hover:border-accent'
                    }`}
                  >
                    {time}
                  </button>
                ))}
              </div>
            </div>

            {/* Book Button */}
            <Button
              variant="primary"
              size="lg"
              className="w-full"
              onClick={handleBook}
              disabled={!selectedDate || !selectedTime || !selectedService}
            >
              Book Session
            </Button>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
