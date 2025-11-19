import React, { useState } from 'react';
import { ArrowLeft, Search, CheckCircle, Clock, Armchair } from 'lucide-react';
import { PassengerManifest } from '../../App';

interface PassengerListProps {
  passengers: PassengerManifest[];
  onSelectPassenger: (passenger: PassengerManifest) => void;
  onBack: () => void;
}

// Mock passenger data
const MOCK_PASSENGERS: PassengerManifest[] = [
  {
    passengerId: '1',
    passengerName: 'John Smith',
    seatNumber: 12,
    bookingId: 'BK1234567',
    checkedIn: true,
    checkInTime: '07:45 AM',
  },
  {
    passengerId: '2',
    passengerName: 'Sarah Johnson',
    seatNumber: 5,
    bookingId: 'BK1234568',
    checkedIn: false,
  },
  {
    passengerId: '3',
    passengerName: 'Michael Davis',
    seatNumber: 18,
    bookingId: 'BK1234569',
    checkedIn: true,
    checkInTime: '07:50 AM',
  },
  {
    passengerId: '4',
    passengerName: 'Emily Brown',
    seatNumber: 22,
    bookingId: 'BK1234570',
    checkedIn: false,
  },
  {
    passengerId: '5',
    passengerName: 'David Wilson',
    seatNumber: 8,
    bookingId: 'BK1234571',
    checkedIn: false,
  },
  {
    passengerId: '6',
    passengerName: 'Jessica Martinez',
    seatNumber: 15,
    bookingId: 'BK1234572',
    checkedIn: true,
    checkInTime: '07:55 AM',
  },
];

export function PassengerList({
  passengers = MOCK_PASSENGERS,
  onSelectPassenger,
  onBack,
}: PassengerListProps) {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredPassengers = passengers.filter(
    (p) =>
      p.passengerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.seatNumber.toString().includes(searchQuery)
  );

  const checkedInCount = passengers.filter((p) => p.checkedIn).length;
  const totalPassengers = passengers.length;

  return (
    <div className="min-h-screen bg-gray-900">
      <div className="sticky top-0 bg-gray-900 border-b border-gray-700 px-4 py-4 z-10">
        <div className="flex items-center gap-3 mb-4">
          <button
            onClick={onBack}
            className="p-2 hover:bg-gray-800 rounded-full transition-colors"
            aria-label="Go back"
          >
            <ArrowLeft size={24} className="text-white" />
          </button>
          <h1 className="text-white">Passenger Manifest</h1>
        </div>

        <div className="bg-orange-500/20 border border-orange-500 rounded-lg p-4 mb-4">
          <div className="flex items-center justify-between text-white">
            <span>Checked In</span>
            <span className="text-orange-400">
              {checkedInCount} / {totalPassengers}
            </span>
          </div>
        </div>

        <div className="relative">
          <Search size={20} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Search by name or seat..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-orange-500 focus:ring-4 focus:ring-orange-500/20"
          />
        </div>
      </div>

      <div className="p-4 space-y-3 pb-20">
        {filteredPassengers.length === 0 ? (
          <div className="bg-gray-800 rounded-xl p-8 text-center">
            <p className="text-gray-400">No passengers found</p>
          </div>
        ) : (
          filteredPassengers.map((passenger) => (
            <PassengerCard
              key={passenger.passengerId}
              passenger={passenger}
              onClick={() => onSelectPassenger(passenger)}
            />
          ))
        )}
      </div>
    </div>
  );
}

function PassengerCard({
  passenger,
  onClick,
}: {
  passenger: PassengerManifest;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className={`
        w-full rounded-xl p-4 transition-all active:scale-[0.99]
        ${
          passenger.checkedIn
            ? 'bg-green-900/30 border-2 border-green-600'
            : 'bg-gray-800 border-2 border-gray-700 hover:border-orange-500'
        }
      `}
    >
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-3">
          <div
            className={`
            w-10 h-10 rounded-full flex items-center justify-center
            ${passenger.checkedIn ? 'bg-green-600' : 'bg-gray-700'}
          `}
          >
            <span className="text-white">
              {passenger.passengerName.split(' ').map((n) => n[0]).join('')}
            </span>
          </div>
          <div className="text-left">
            <div className="text-white">{passenger.passengerName}</div>
            <div className="text-gray-400">Booking: {passenger.bookingId}</div>
          </div>
        </div>
        
        {passenger.checkedIn ? (
          <CheckCircle size={24} className="text-green-400" />
        ) : (
          <Clock size={24} className="text-gray-500" />
        )}
      </div>

      <div className="flex items-center justify-between pt-3 border-t border-gray-700">
        <div className="flex items-center gap-2 text-gray-400">
          <Armchair size={16} />
          <span>Seat {passenger.seatNumber}</span>
        </div>
        {passenger.checkedIn && passenger.checkInTime && (
          <div className="text-green-400">
            Checked in at {passenger.checkInTime}
          </div>
        )}
      </div>
    </button>
  );
}
