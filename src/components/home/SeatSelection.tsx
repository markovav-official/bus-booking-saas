import React from 'react';
import {ArrowLeft, CircleDot} from 'lucide-react';
import {Button} from '../common/Button';

interface SeatSelectionProps {
  bus: {
    id: string;
    company: string;
    departureTime: string;
    arrivalTime: string;
    price: number;
  };
  searchParams: { from: string; to: string; date: string };
  selectedSeats: number[];
  onSeatsChange: (seats: number[]) => void;
  onConfirm: () => void;
  onBack: () => void;
}

const TOTAL_SEATS = 40;
const SEATS_PER_ROW = 4;
const TAKEN_SEATS = [3, 7, 12, 15, 18, 23, 27, 31, 35]; // Mock taken seats

export function SeatSelection({
                                bus,
                                searchParams,
                                selectedSeats,
                                onSeatsChange,
                                onConfirm,
                                onBack,
                              }: SeatSelectionProps) {
  const toggleSeat = (seatNumber: number) => {
    if (TAKEN_SEATS.includes(seatNumber)) return;

    if (selectedSeats.includes(seatNumber)) {
      onSeatsChange(selectedSeats.filter(s => s !== seatNumber));
    } else {
      onSeatsChange([...selectedSeats, seatNumber]);
    }
  };

  const totalPrice = selectedSeats.length * bus.price;

  const formattedDate = new Date(searchParams.date).toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
  });

  const rows = Math.ceil(TOTAL_SEATS / SEATS_PER_ROW);

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <div className="sticky top-0 bg-white border-b border-gray-200 px-4 py-4 z-10">
        <div className="flex items-center gap-3">
          <button
            onClick={onBack}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
            aria-label="Go back"
          >
            <ArrowLeft size={24} className="text-gray-700"/>
          </button>
          <div className="flex-1">
            <h1 className="text-gray-900">Select Seats</h1>
            <div className="text-gray-600">
              {searchParams.from.split(',')[0]} → {searchParams.to.split(',')[0]}
            </div>
          </div>
        </div>
      </div>

      <div className="p-4 space-y-6">
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-gray-900">{bus.company}</span>
            <span className="text-gray-600">{formattedDate}</span>
          </div>
          <div className="text-gray-600">
            {bus.departureTime} → {bus.arrivalTime}
          </div>
        </div>

        <div className="bg-white rounded-xl p-6">
          <div className="flex items-center justify-center mb-6">
            <div className="flex items-center gap-2 text-gray-600">
              <CircleDot size={24} className="text-gray-700"/>
              <span>Driver</span>
            </div>
          </div>

          <div className="space-y-3">
            {Array.from({length: rows}).map((_, rowIndex) => (
              <div key={rowIndex} className="flex gap-3 justify-center">
                {Array.from({length: SEATS_PER_ROW}).map((_, colIndex) => {
                  const seatNumber = rowIndex * SEATS_PER_ROW + colIndex + 1;
                  if (seatNumber > TOTAL_SEATS) return null;

                  const isTaken = TAKEN_SEATS.includes(seatNumber);
                  const isSelected = selectedSeats.includes(seatNumber);

                  let seatStyle = 'bg-green-100 border-green-300 text-green-700 hover:bg-green-200';
                  if (isTaken) {
                    seatStyle = 'bg-gray-200 border-gray-300 text-gray-400 cursor-not-allowed';
                  } else if (isSelected) {
                    seatStyle = 'bg-blue-600 border-blue-700 text-white';
                  }

                  // Add aisle gap after 2nd seat
                  const marginClass = colIndex === 1 ? 'mr-6' : '';

                  return (
                    <button
                      key={seatNumber}
                      onClick={() => toggleSeat(seatNumber)}
                      disabled={isTaken}
                      className={`
                        w-14 h-14 rounded-lg border-2 transition-all
                        flex items-center justify-center
                        ${seatStyle} ${marginClass}
                        ${!isTaken ? 'active:scale-95' : ''}
                      `}
                    >
                      {seatNumber}
                    </button>
                  );
                })}
              </div>
            ))}
          </div>

          <div className="flex items-center justify-center gap-6 mt-8 pt-6 border-t border-gray-200">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 rounded bg-green-100 border-2 border-green-300"/>
              <span className="text-gray-600">Available</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 rounded bg-blue-600 border-2 border-blue-700"/>
              <span className="text-gray-600">Selected</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 rounded bg-gray-200 border-2 border-gray-300"/>
              <span className="text-gray-600">Taken</span>
            </div>
          </div>
        </div>
      </div>

      {selectedSeats.length > 0 && (
        <>
          <div style={{ height: '140px' }}/>
          <div className="fixed bottom-20 left-0 right-0 bg-white border-t border-gray-200 p-4">
            <div className="mx-auto max-w-md">
              <div className="flex items-center justify-between mb-3">
                <div>
                  <div className="text-gray-600">
                    {selectedSeats.length} seat{selectedSeats.length > 1 ? 's' : ''} selected
                  </div>
                  <div className="text-gray-900">
                    Seat{selectedSeats.length > 1 ? 's' : ''}: {selectedSeats.sort((a, b) => a - b).join(', ')}
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-gray-600">Total</div>
                  <div className="text-gray-900">${totalPrice}</div>
                </div>
              </div>
              <Button variant="primary" fullWidth size="lg" onClick={onConfirm}>
                Confirm Seat{selectedSeats.length > 1 ? 's' : ''}
              </Button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}