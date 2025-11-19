import React from 'react';
import { ArrowLeft, MapPin, Calendar, User, Armchair, DollarSign, Wallet } from 'lucide-react';
import { Button } from '../common/Button';

interface BookingSummaryProps {
  bus: {
    company: string;
    departureTime: string;
    arrivalTime: string;
    price: number;
  };
  searchParams: { from: string; to: string; date: string };
  selectedSeats: number[];
  user: { fullName: string; balance: number };
  onConfirm: () => void;
  onCancel: () => void;
}

export function BookingSummary({
  bus,
  searchParams,
  selectedSeats,
  user,
  onConfirm,
  onCancel,
}: BookingSummaryProps) {
  const totalPrice = selectedSeats.length * bus.price;
  const hasEnoughBalance = user.balance >= totalPrice;

  const formattedDate = new Date(searchParams.date).toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <div className="sticky top-0 bg-white border-b border-gray-200 px-4 py-4 z-10">
        <div className="flex items-center gap-3">
          <button
            onClick={onCancel}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
            aria-label="Go back"
          >
            <ArrowLeft size={24} className="text-gray-700" />
          </button>
          <h1 className="text-gray-900">Booking Summary</h1>
        </div>
      </div>

      <div className="p-4 space-y-4">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 space-y-4">
          <h2 className="text-gray-900 pb-3 border-b border-gray-200">Trip Details</h2>
          
          <div className="space-y-3">
            <InfoRow icon={<MapPin size={20} />} label="Route">
              <div className="text-left">
                <div>{searchParams.from}</div>
                <div className="text-gray-500">to</div>
                <div>{searchParams.to}</div>
              </div>
            </InfoRow>

            <InfoRow icon={<Calendar size={20} />} label="Date & Time">
              <div className="text-left">
                <div>{formattedDate}</div>
                <div className="text-gray-600">
                  {bus.departureTime} → {bus.arrivalTime}
                </div>
              </div>
            </InfoRow>

            <InfoRow icon={<User size={20} />} label="Passenger">
              {user.fullName}
            </InfoRow>

            <InfoRow icon={<Armchair size={20} />} label="Seat Number">
              {selectedSeats.sort((a, b) => a - b).join(', ')}
            </InfoRow>

            <div className="pt-3 border-t border-gray-200">
              <div className="text-gray-600 mb-2">Bus Company</div>
              <div className="text-gray-900">{bus.company}</div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 space-y-4">
          <h2 className="text-gray-900 pb-3 border-b border-gray-200">Payment Summary</h2>
          
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-gray-600">Price per seat</span>
              <span className="text-gray-900">${bus.price}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-gray-600">Number of seats</span>
              <span className="text-gray-900">{selectedSeats.length}</span>
            </div>
            <div className="pt-3 border-t border-gray-200 flex items-center justify-between">
              <span className="text-gray-900">Total Amount</span>
              <div className="flex items-center gap-1 text-blue-600">
                <DollarSign size={24} />
                <span>{totalPrice}</span>
              </div>
            </div>
          </div>

          <div className={`
            flex items-center justify-between p-4 rounded-lg border-2
            ${hasEnoughBalance ? 'bg-green-50 border-green-200' : 'bg-red-50 border-red-200'}
          `}>
            <div className="flex items-center gap-2">
              <Wallet size={20} className={hasEnoughBalance ? 'text-green-600' : 'text-red-600'} />
              <span className={hasEnoughBalance ? 'text-green-900' : 'text-red-900'}>
                Your Balance
              </span>
            </div>
            <span className={hasEnoughBalance ? 'text-green-900' : 'text-red-900'}>
              ${user.balance.toFixed(2)}
            </span>
          </div>

          {!hasEnoughBalance && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-4 text-red-700">
              Insufficient balance. Please add funds to your account.
            </div>
          )}
        </div>
      </div>

      <div style={{ height: '80px' }}/>
      <div className="fixed bottom-20 left-0 right-0 bg-white border-t border-gray-200 p-4">
        <div className="mx-auto max-w-md flex gap-3">
          <Button variant="secondary" onClick={onCancel} fullWidth>
            Cancel
          </Button>
          <Button
            variant="primary"
            onClick={onConfirm}
            fullWidth
            disabled={!hasEnoughBalance}
          >
            Confirm Booking
          </Button>
        </div>
      </div>
    </div>
  );
}

function InfoRow({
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