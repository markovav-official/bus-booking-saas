import React from 'react';
import { X, MapPin, Calendar, Clock, User, Armchair } from 'lucide-react';

interface Booking {
  id: string;
  route: { from: string; to: string };
  date: string;
  time: string;
  passengerName: string;
  seatNumber: number;
  busCompany: string;
}

interface QRTicketProps {
  booking: Booking;
  onClose: () => void;
}

export function QRTicket({ booking, onClose }: QRTicketProps) {
  const formattedDate = new Date(booking.date).toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
  });

  return (
    <div className="fixed inset-0 bg-gray-900 z-50 flex flex-col overflow-y-auto">
      <div className="flex-1 flex flex-col items-center justify-start p-6 min-h-screen">
        <button
          onClick={onClose}
          className="sticky top-4 self-end p-3 bg-white/10 hover:bg-white/20 rounded-full transition-colors mb-4"
          aria-label="Close"
        >
          <X size={24} className="text-white" />
        </button>

        <div className="w-full max-w-md space-y-6 pb-8">
          <div className="text-center">
            <h1 className="text-white mb-2">Your Ticket</h1>
            <p className="text-gray-300">Show this QR code when boarding</p>
          </div>

          <div className="bg-white rounded-2xl p-6 space-y-6">
            <div className="aspect-square bg-white rounded-xl border-4 border-gray-200 flex items-center justify-center p-4">
              <svg viewBox="0 0 200 200" className="w-full h-full">
                {/* QR Code pattern - simplified representation */}
                <rect x="0" y="0" width="200" height="200" fill="white" />
                
                {/* Corner markers */}
                <rect x="10" y="10" width="50" height="50" fill="black" />
                <rect x="20" y="20" width="30" height="30" fill="white" />
                <rect x="140" y="10" width="50" height="50" fill="black" />
                <rect x="150" y="20" width="30" height="30" fill="white" />
                <rect x="10" y="140" width="50" height="50" fill="black" />
                <rect x="20" y="150" width="30" height="30" fill="white" />
                
                {/* Data pattern */}
                {Array.from({ length: 20 }).map((_, i) =>
                  Array.from({ length: 20 }).map((_, j) => {
                    if ((i + j) % 3 === 0 && i > 7 && j > 7 && i < 18 && j < 18) {
                      return (
                        <rect
                          key={`${i}-${j}`}
                          x={10 + i * 9}
                          y={10 + j * 9}
                          width="8"
                          height="8"
                          fill="black"
                        />
                      );
                    }
                    return null;
                  })
                )}
              </svg>
            </div>

            <div className="text-center space-y-2 border-t border-gray-200 pt-4">
              <div className="text-gray-900">{booking.busCompany}</div>
              <div className="text-gray-600">{booking.id}</div>
            </div>
          </div>

          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 space-y-4">
            <TicketInfo icon={<MapPin size={18} />} label="Route">
              <div className="text-left">
                <div>{booking.route.from.split(',')[0]}</div>
                <div className="text-gray-400">to</div>
                <div>{booking.route.to.split(',')[0]}</div>
              </div>
            </TicketInfo>

            <TicketInfo icon={<Calendar size={18} />} label="Date">
              {formattedDate}
            </TicketInfo>

            <TicketInfo icon={<Clock size={18} />} label="Time">
              {booking.time}
            </TicketInfo>

            <TicketInfo icon={<User size={18} />} label="Passenger">
              {booking.passengerName}
            </TicketInfo>

            <TicketInfo icon={<Armchair size={18} />} label="Seat">
              {booking.seatNumber}
            </TicketInfo>
          </div>

          <p className="text-center text-gray-400">
            Swipe down or tap × to close
          </p>
        </div>
      </div>
    </div>
  );
}

function TicketInfo({
  icon,
  label,
  children,
}: {
  icon: React.ReactNode;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex items-start gap-3 text-white">
      <div className="p-1.5 bg-white/10 rounded-lg">
        {icon}
      </div>
      <div className="flex-1">
        <div className="text-gray-300">{label}</div>
        <div>{children}</div>
      </div>
    </div>
  );
}