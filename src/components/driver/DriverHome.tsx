import React from 'react';
import { List, QrCode, ArrowLeft, MapPin, Calendar, Clock, Bus } from 'lucide-react';
import { Button } from '../common/Button';

interface DriverHomeProps {
  driverName?: string;
  assignedTrip?: {
    route: { from: string; to: string };
    date: string;
    time: string;
    busId: string;
  };
  onPassengerList: () => void;
  onQRScanner: () => void;
  onSwitchBack: () => void;
}

export function DriverHome({
  driverName = 'Alex Johnson',
  assignedTrip = {
    route: { from: 'New York, NY', to: 'Boston, MA' },
    date: '2025-11-20',
    time: '08:00 AM',
    busId: 'BUS-4521',
  },
  onPassengerList,
  onQRScanner,
  onSwitchBack,
}: DriverHomeProps) {
  const formattedDate = new Date(assignedTrip.date).toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });

  return (
    <div className="min-h-screen bg-gray-900">
      <div className="bg-gradient-to-b from-orange-600 to-orange-700 px-6 pt-12 pb-8">
        <button
          onClick={onSwitchBack}
          className="flex items-center gap-2 text-white mb-6 hover:text-orange-100 transition-colors"
        >
          <ArrowLeft size={20} />
          <span>Switch to Passenger Mode</span>
        </button>
        
        <div className="text-center">
          <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
            <Bus size={40} className="text-orange-600" />
          </div>
          <h1 className="text-white mb-2">Driver Mode</h1>
          <p className="text-orange-100">Welcome, {driverName}</p>
        </div>
      </div>

      <div className="p-6 space-y-6">
        <div className="bg-white rounded-2xl p-6 space-y-4 shadow-xl border-2 border-orange-500">
          <h2 className="text-gray-900 flex items-center gap-2">
            <Bus size={20} className="text-orange-600" />
            Assigned Trip
          </h2>
          
          <div className="space-y-3">
            <div className="flex items-start gap-3">
              <div className="p-2 bg-orange-50 rounded-lg">
                <MapPin size={20} className="text-orange-600" />
              </div>
              <div className="flex-1">
                <div className="text-gray-600 mb-1">Route</div>
                <div className="text-gray-900">
                  {assignedTrip.route.from} → {assignedTrip.route.to}
                </div>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="p-2 bg-orange-50 rounded-lg">
                <Calendar size={20} className="text-orange-600" />
              </div>
              <div className="flex-1">
                <div className="text-gray-600 mb-1">Date</div>
                <div className="text-gray-900">{formattedDate}</div>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="p-2 bg-orange-50 rounded-lg">
                <Clock size={20} className="text-orange-600" />
              </div>
              <div className="flex-1">
                <div className="text-gray-600 mb-1">Departure Time</div>
                <div className="text-gray-900">{assignedTrip.time}</div>
              </div>
            </div>

            <div className="pt-3 border-t border-gray-200">
              <div className="flex items-center justify-between">
                <span className="text-gray-600">Bus ID</span>
                <span className="text-gray-900">{assignedTrip.busId}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-3">
          <Button
            variant="primary"
            fullWidth
            size="lg"
            onClick={onPassengerList}
          >
            <List size={24} />
            Passenger List
          </Button>

          <Button
            variant="secondary"
            fullWidth
            size="lg"
            onClick={onQRScanner}
          >
            <QrCode size={24} />
            Scan QR Code
          </Button>
        </div>
      </div>
    </div>
  );
}
