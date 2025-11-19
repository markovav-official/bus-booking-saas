import React, { useState } from 'react';
import { Calendar, MapPin, Clock, Armchair } from 'lucide-react';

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

interface BookingsScreenProps {
  bookings: Booking[];
  onSelectBooking: (booking: Booking) => void;
}

export function BookingsScreen({ bookings, onSelectBooking }: BookingsScreenProps) {
  const [activeFilter, setActiveFilter] = useState<'upcoming' | 'completed' | 'cancelled'>('upcoming');

  const filteredBookings = bookings.filter(b => b.status === activeFilter);

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <div className="sticky top-0 bg-white border-b border-gray-200 px-4 py-4 z-10">
        <h1 className="text-gray-900 mb-4">My Bookings</h1>
        
        <div className="flex gap-2">
          <FilterTab
            label="Upcoming"
            active={activeFilter === 'upcoming'}
            onClick={() => setActiveFilter('upcoming')}
            count={bookings.filter(b => b.status === 'upcoming').length}
          />
          <FilterTab
            label="Completed"
            active={activeFilter === 'completed'}
            onClick={() => setActiveFilter('completed')}
            count={bookings.filter(b => b.status === 'completed').length}
          />
          <FilterTab
            label="Cancelled"
            active={activeFilter === 'cancelled'}
            onClick={() => setActiveFilter('cancelled')}
            count={bookings.filter(b => b.status === 'cancelled').length}
          />
        </div>
      </div>

      <div className="p-4">
        {filteredBookings.length === 0 ? (
          <div className="bg-white rounded-xl border border-gray-200 p-8 text-center">
            <Calendar size={48} className="text-gray-300 mx-auto mb-3" />
            <p className="text-gray-500">No {activeFilter} bookings</p>
          </div>
        ) : (
          <div className="space-y-3">
            {filteredBookings.map(booking => (
              <BookingCard
                key={booking.id}
                booking={booking}
                onClick={() => onSelectBooking(booking)}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function FilterTab({
  label,
  active,
  onClick,
  count,
}: {
  label: string;
  active: boolean;
  onClick: () => void;
  count: number;
}) {
  return (
    <button
      onClick={onClick}
      className={`
        flex-1 px-4 py-2 rounded-lg transition-all
        ${active
          ? 'bg-blue-600 text-white shadow-sm'
          : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
        }
      `}
    >
      {label} {count > 0 && `(${count})`}
    </button>
  );
}

function BookingCard({ booking, onClick }: { booking: Booking; onClick: () => void }) {
  const statusColors = {
    upcoming: 'bg-blue-100 text-blue-700 border-blue-200',
    completed: 'bg-green-100 text-green-700 border-green-200',
    cancelled: 'bg-red-100 text-red-700 border-red-200',
  };

  const formattedDate = new Date(booking.date).toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });

  return (
    <button
      onClick={onClick}
      className="w-full bg-white rounded-xl shadow-sm border border-gray-200 p-4 hover:shadow-md transition-all active:scale-[0.99]"
    >
      <div className="flex items-start justify-between mb-3">
        <div className="flex-1 text-left">
          <div className="flex items-center gap-2 text-gray-900 mb-1">
            <MapPin size={16} className="text-gray-400" />
            <span>{booking.route.from.split(',')[0]}</span>
            <span className="text-gray-400">→</span>
            <span>{booking.route.to.split(',')[0]}</span>
          </div>
          <div className="text-gray-600">{booking.busCompany}</div>
        </div>
        <div className={`px-3 py-1 rounded-full border ${statusColors[booking.status]}`}>
          {booking.status.charAt(0).toUpperCase() + booking.status.slice(1)}
        </div>
      </div>

      <div className="flex items-center gap-4 text-gray-600">
        <div className="flex items-center gap-2">
          <Calendar size={16} />
          <span>{formattedDate}</span>
        </div>
        <div className="flex items-center gap-2">
          <Clock size={16} />
          <span>{booking.time}</span>
        </div>
        <div className="flex items-center gap-2">
          <Armchair size={16} />
          <span>Seat {booking.seatNumber}</span>
        </div>
      </div>

      <div className="mt-3 pt-3 border-t border-gray-200 flex items-center justify-between">
        <span className="text-gray-600">Total Paid</span>
        <span className="text-gray-900">${booking.price}</span>
      </div>
    </button>
  );
}
