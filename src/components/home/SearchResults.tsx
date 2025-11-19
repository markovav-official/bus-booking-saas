import React from 'react';
import { ArrowLeft, Clock, DollarSign, Users, MapPin } from 'lucide-react';
import { Button } from '../common/Button';

interface SearchResultsProps {
  searchParams: { from: string; to: string; date: string };
  onSelectBus: (bus: BusResult) => void;
  onBack: () => void;
}

interface BusResult {
  id: string;
  company: string;
  departureTime: string;
  arrivalTime: string;
  price: number;
  availableSeats: number;
}

const MOCK_RESULTS: BusResult[] = [
  {
    id: '1',
    company: 'Greyhound Express',
    departureTime: '08:00 AM',
    arrivalTime: '12:30 PM',
    price: 45,
    availableSeats: 12,
  },
  {
    id: '2',
    company: 'Megabus',
    departureTime: '10:30 AM',
    arrivalTime: '03:00 PM',
    price: 38,
    availableSeats: 8,
  },
  {
    id: '3',
    company: 'FlixBus',
    departureTime: '01:00 PM',
    arrivalTime: '05:30 PM',
    price: 42,
    availableSeats: 20,
  },
  {
    id: '4',
    company: 'BoltBus',
    departureTime: '03:30 PM',
    arrivalTime: '08:00 PM',
    price: 50,
    availableSeats: 5,
  },
  {
    id: '5',
    company: 'Greyhound Express',
    departureTime: '06:00 PM',
    arrivalTime: '10:30 PM',
    price: 45,
    availableSeats: 15,
  },
];

export function SearchResults({ searchParams, onSelectBus, onBack }: SearchResultsProps) {
  const formattedDate = new Date(searchParams.date).toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
  });

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <div className="sticky top-0 bg-white border-b border-gray-200 px-4 py-4 z-10">
        <div className="flex items-center gap-3 mb-3">
          <button
            onClick={onBack}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
            aria-label="Go back"
          >
            <ArrowLeft size={24} className="text-gray-700" />
          </button>
          <h1 className="text-gray-900">Available Buses</h1>
        </div>
        <div className="flex items-center gap-2 text-gray-600">
          <MapPin size={16} />
          <span>{searchParams.from.split(',')[0]}</span>
          <span>→</span>
          <span>{searchParams.to.split(',')[0]}</span>
          <span>•</span>
          <span>{formattedDate}</span>
        </div>
      </div>

      <div className="p-4 space-y-3">
        <div className="text-gray-600">
          {MOCK_RESULTS.length} buses found
        </div>
        
        {MOCK_RESULTS.map((bus) => (
          <BusCard key={bus.id} bus={bus} onSelect={() => onSelectBus(bus)} />
        ))}
      </div>
    </div>
  );
}

function BusCard({ bus, onSelect }: { bus: BusResult; onSelect: () => void }) {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow">
      <div className="p-4 space-y-3">
        <div className="flex items-start justify-between">
          <div>
            <h3 className="text-gray-900">{bus.company}</h3>
            <div className="flex items-center gap-2 text-gray-600 mt-1">
              <Clock size={16} />
              <span>{bus.departureTime} → {bus.arrivalTime}</span>
            </div>
          </div>
          <div className="text-right">
            <div className="flex items-center gap-1 text-blue-600">
              <DollarSign size={20} />
              <span>{bus.price}</span>
            </div>
            <div className="text-gray-500">per seat</div>
          </div>
        </div>

        <div className="h-16 bg-gray-100 rounded-lg relative overflow-hidden">
          <div className="absolute inset-0 flex items-center justify-center">
            <MapPin size={24} className="text-gray-400" />
          </div>
          <div className="absolute top-2 left-2 bg-white px-2 py-1 rounded text-gray-600">
            Route Preview
          </div>
        </div>

        <div className="flex items-center justify-between pt-2 border-t border-gray-100">
          <div className="flex items-center gap-2 text-gray-600">
            <Users size={16} />
            <span>{bus.availableSeats} seats available</span>
          </div>
          <Button variant="primary" size="sm" onClick={onSelect}>
            Select Seats
          </Button>
        </div>
      </div>
    </div>
  );
}
