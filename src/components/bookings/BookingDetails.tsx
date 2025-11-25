import React, { useState } from 'react';
import { ArrowLeft, QrCode, Download, AlertTriangle, MapPin, Calendar, Clock, User, Armchair, DollarSign } from 'lucide-react';
import { Button } from '../common/Button';
import { Modal } from '../common/Modal';

interface Booking {
  id: string;
  route: { from: string; to: string };
  date: string;
  time: string;
  passengerName: string;
  seatNumber: number;
  price: number;
  status: 'upcoming' | 'completed' | 'cancelled';
  busCompany: string;
}

interface BookingDetailsProps {
  booking: Booking;
  onShowQR: () => void;
  onCancel: (bookingId: string) => void;
  onBack: () => void;
}

export function BookingDetails({ booking, onShowQR, onCancel, onBack }: BookingDetailsProps) {
  const [showCancelModal, setShowCancelModal] = useState(false);

  const formattedDate = new Date(booking.date).toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });

  const statusColors = {
    upcoming: 'bg-blue-100 text-blue-700 border-blue-200',
    completed: 'bg-green-100 text-green-700 border-green-200',
    cancelled: 'bg-red-100 text-red-700 border-red-200',
  };

  const handleCancelConfirm = () => {
    setShowCancelModal(false);
    onCancel(booking.id);
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <div className="sticky top-0 bg-white border-b border-gray-200 px-4 py-4 z-10">
        <div className="flex items-center gap-3">
          <button
            onClick={onBack}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
            aria-label="Go back"
          >
            <ArrowLeft size={24} className="text-gray-700" />
          </button>
          <h1 className="text-gray-900">Booking Details</h1>
        </div>
      </div>

      <div className="p-4 space-y-4">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-4">
            <span className="text-gray-600">Booking ID</span>
            <span className="text-gray-900">{booking.id}</span>
          </div>
          <div className={`px-4 py-2 rounded-lg border text-center ${statusColors[booking.status]}`}>
            Status: {booking.status.charAt(0).toUpperCase() + booking.status.slice(1)}
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 space-y-4">
          <h2 className="text-gray-900 pb-3 border-b border-gray-200">Trip Information</h2>
          
          <DetailRow icon={<MapPin size={20} />} label="Route">
            <div className="text-left">
              <div>{booking.route.from}</div>
              <div className="text-gray-500">to</div>
              <div>{booking.route.to}</div>
            </div>
          </DetailRow>

          <DetailRow icon={<Calendar size={20} />} label="Date">
            {formattedDate}
          </DetailRow>

          <DetailRow icon={<Clock size={20} />} label="Departure Time">
            {booking.time}
          </DetailRow>

          <DetailRow icon={<User size={20} />} label="Passenger">
            {booking.passengerName}
          </DetailRow>

          <DetailRow icon={<Armchair size={20} />} label="Seat Number">
            {booking.seatNumber}
          </DetailRow>

          <div className="pt-3 border-t border-gray-200">
            <div className="text-gray-600 mb-2">Bus Company</div>
            <div className="text-gray-900">{booking.busCompany}</div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h2 className="text-gray-900 pb-3 border-b border-gray-200 mb-4">Payment</h2>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-gray-600">
              <DollarSign size={20} />
              <span>Total Amount</span>
            </div>
            <span className="text-gray-900">${booking.price}</span>
          </div>
        </div>

        {booking.status === 'upcoming' && (
          <div className="space-y-3">
            <Button variant="primary" fullWidth size="lg" onClick={onShowQR}>
              <QrCode size={20} />
              Show QR Code
            </Button>
            <Button variant="secondary" fullWidth size="lg">
              <Download size={20} />
              Download Ticket
            </Button>
            <Button variant="danger" fullWidth size="lg" onClick={() => setShowCancelModal(true)}>
              <AlertTriangle size={20} />
              Cancel Booking
            </Button>
          </div>
        )}

        {booking.status === 'completed' && (
          <Button variant="secondary" fullWidth size="lg">
            <Download size={20} />
            Download Ticket
          </Button>
        )}

        {booking.status === 'cancelled' && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-4 text-red-700 text-center">
            This booking has been cancelled
          </div>
        )}
      </div>

      <Modal
        isOpen={showCancelModal}
        onClose={() => setShowCancelModal(false)}
        title="Cancel Booking"
        hideClose
      >
        <div className="space-y-4">
          <div className="flex items-start gap-3 bg-yellow-50 border border-yellow-200 rounded-lg p-4">
            <AlertTriangle size={20} className="text-yellow-600 mt-0.5" />
            <div className="flex-1 text-yellow-800">
              <p className="mb-2">Are you sure you want to cancel this booking?</p>
              <p>You will receive a refund of ${(booking.price * 0.9).toFixed(2)} (10% cancellation fee applies).</p>
            </div>
          </div>

          <div className="flex gap-3">
            <Button variant="danger" fullWidth onClick={handleCancelConfirm}>
              Cancel Booking
            </Button>
            <Button variant="secondary" fullWidth onClick={() => setShowCancelModal(false)}>
              Keep Booking
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}

function DetailRow({
  icon,
  label,
  children,
}: {
  icon: React.ReactNode;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex items-start gap-3">
      <div className="p-2 bg-blue-50 rounded-lg text-blue-600">
        {icon}
      </div>
      <div className="flex-1">
        <div className="text-gray-600 mb-1">{label}</div>
        <div className="text-gray-900">{children}</div>
      </div>
    </div>
  );
}
