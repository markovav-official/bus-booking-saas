import React from 'react';
import { ArrowLeft, User, Armchair, Hash, CheckCircle, Clock, MapPin, Calendar as CalendarIcon } from 'lucide-react';
import { Button } from '../common/Button';
import { PassengerManifest } from '../../App';

interface PassengerCheckUpProps {
  passenger: PassengerManifest;
  trip?: {
    route: { from: string; to: string };
    date: string;
    time: string;
  };
  onCheckIn: () => void;
  onBack: () => void;
}

export function PassengerCheckUp({
  passenger,
  trip = {
    route: { from: 'New York, NY', to: 'Boston, MA' },
    date: '2025-11-20',
    time: '08:00 AM',
  },
  onCheckIn,
  onBack,
}: PassengerCheckUpProps) {
  return (
    <div className="min-h-screen bg-gray-900">
      <div className="sticky top-0 bg-gray-900 border-b border-gray-700 px-4 py-4 z-10">
        <div className="flex items-center gap-3">
          <button
            onClick={onBack}
            className="p-2 hover:bg-gray-800 rounded-full transition-colors"
            aria-label="Go back"
          >
            <ArrowLeft size={24} className="text-white" />
          </button>
          <h1 className="text-white">Passenger Check-Up</h1>
        </div>
      </div>

      <div className="p-6 space-y-6">
        <div
          className={`
          rounded-2xl p-6 space-y-4 border-2
          ${
            passenger.checkedIn
              ? 'bg-green-900/30 border-green-600'
              : 'bg-gray-800 border-gray-700'
          }
        `}
        >
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <div
                className={`
                w-16 h-16 rounded-full flex items-center justify-center
                ${passenger.checkedIn ? 'bg-green-600' : 'bg-orange-600'}
              `}
              >
                <span className="text-white">
                  {passenger.passengerName.split(' ').map((n) => n[0]).join('')}
                </span>
              </div>
              <div>
                <h2 className="text-white">{passenger.passengerName}</h2>
                {passenger.checkedIn && (
                  <div className="flex items-center gap-2 text-green-400 mt-1">
                    <CheckCircle size={16} />
                    <span>Checked In</span>
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="space-y-3">
            <InfoRow
              icon={<Armchair size={20} className="text-orange-400" />}
              label="Seat Number"
              value={passenger.seatNumber.toString()}
            />
            <InfoRow
              icon={<Hash size={20} className="text-orange-400" />}
              label="Booking ID"
              value={passenger.bookingId}
            />
            {passenger.checkedIn && passenger.checkInTime && (
              <InfoRow
                icon={<Clock size={20} className="text-green-400" />}
                label="Check-In Time"
                value={passenger.checkInTime}
              />
            )}
          </div>
        </div>

        <div className="bg-gray-800 rounded-2xl p-6 space-y-4 border border-gray-700">
          <h3 className="text-white flex items-center gap-2">
            Trip Details
          </h3>
          
          <div className="space-y-3">
            <InfoRow
              icon={<MapPin size={20} className="text-orange-400" />}
              label="Route"
              value={`${trip.route.from} → ${trip.route.to}`}
            />
            <InfoRow
              icon={<CalendarIcon size={20} className="text-orange-400" />}
              label="Date"
              value={new Date(trip.date).toLocaleDateString('en-US', {
                weekday: 'long',
                month: 'long',
                day: 'numeric',
              })}
            />
            <InfoRow
              icon={<Clock size={20} className="text-orange-400" />}
              label="Departure"
              value={trip.time}
            />
          </div>
        </div>

        <div className="space-y-3">
          {passenger.checkedIn ? (
            <div className="bg-green-900/30 border-2 border-green-600 rounded-xl p-4 text-center">
              <CheckCircle size={48} className="text-green-400 mx-auto mb-2" />
              <p className="text-green-400">
                This passenger has already checked in
              </p>
              {passenger.checkInTime && (
                <p className="text-gray-400 mt-1">at {passenger.checkInTime}</p>
              )}
            </div>
          ) : (
            <Button variant="primary" fullWidth size="lg" onClick={onCheckIn}>
              <CheckCircle size={24} />
              Check-In Passenger
            </Button>
          )}

          <Button variant="secondary" fullWidth size="lg" onClick={onBack}>
            Back to Passenger List
          </Button>
        </div>
      </div>
    </div>
  );
}

function InfoRow({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-start gap-3">
      <div className="p-2 bg-gray-900 rounded-lg">{icon}</div>
      <div className="flex-1">
        <div className="text-gray-400 mb-1">{label}</div>
        <div className="text-white">{value}</div>
      </div>
    </div>
  );
}
