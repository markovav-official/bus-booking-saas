import React from 'react';
import { CheckCircle, Calendar, Home } from 'lucide-react';
import { Button } from '../common/Button';

interface BookingSuccessProps {
  onViewBooking: () => void;
  onGoHome: () => void;
}

export function BookingSuccess({ onViewBooking, onGoHome }: BookingSuccessProps) {
  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-white flex flex-col items-center justify-center p-6">
      <div className="text-center space-y-6 max-w-md">
        <div className="flex justify-center">
          <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center animate-scale-in">
            <CheckCircle size={64} className="text-green-600" />
          </div>
        </div>

        <div className="space-y-2">
          <h1 className="text-gray-900">Booking Confirmed!</h1>
          <p className="text-gray-600">
            Your bus ticket has been successfully booked. You can view your booking details and QR code in the Bookings tab.
          </p>
        </div>

        <div className="bg-white rounded-xl border border-gray-200 p-6 space-y-3">
          <div className="flex items-center justify-center gap-2 text-green-600">
            <CheckCircle size={20} />
            <span>Payment successful</span>
          </div>
          <div className="text-gray-600">
            A confirmation has been sent to your account
          </div>
        </div>

        <div className="space-y-3 pt-4">
          <Button variant="primary" fullWidth size="lg" onClick={onViewBooking}>
            <Calendar size={20} />
            View Booking
          </Button>
          <Button variant="secondary" fullWidth size="lg" onClick={onGoHome}>
            <Home size={20} />
            Go to Home
          </Button>
        </div>
      </div>
    </div>
  );
}
