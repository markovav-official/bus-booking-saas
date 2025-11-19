import React, { useState } from 'react';
import { X, Flashlight, CheckCircle, AlertCircle, User, Armchair, Hash } from 'lucide-react';
import { Button } from '../common/Button';

interface QRScannerProps {
  onScan: (bookingId: string) => void;
  onClose: () => void;
}

interface ScanResult {
  valid: boolean;
  passengerName?: string;
  seatNumber?: number;
  bookingId?: string;
  alreadyCheckedIn?: boolean;
  checkInTime?: string;
}

export function QRScanner({ onScan, onClose }: QRScannerProps) {
  const [flashOn, setFlashOn] = useState(false);
  const [scanResult, setScanResult] = useState<ScanResult | null>(null);

  // Simulate QR scan
  const handleMockScan = () => {
    // Mock scan result - in real app this would come from camera
    const mockResult: ScanResult = {
      valid: true,
      passengerName: 'Sarah Johnson',
      seatNumber: 5,
      bookingId: 'BK1234568',
      alreadyCheckedIn: false,
    };
    setScanResult(mockResult);
  };

  const handleConfirmCheckIn = () => {
    if (scanResult && scanResult.bookingId) {
      onScan(scanResult.bookingId);
      setScanResult(null);
    }
  };

  const handleScanNext = () => {
    setScanResult(null);
  };

  return (
    <div className="fixed inset-0 bg-gray-900 z-50 flex flex-col">
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <div className="px-4 py-4 flex items-center justify-between bg-gray-900/95 backdrop-blur-sm">
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-800 rounded-full transition-colors"
            aria-label="Close"
          >
            <X size={24} className="text-white" />
          </button>
          <h1 className="text-white">QR Scanner</h1>
          <button
            onClick={() => setFlashOn(!flashOn)}
            className={`p-2 rounded-full transition-colors ${
              flashOn ? 'bg-yellow-600' : 'hover:bg-gray-800'
            }`}
            aria-label="Toggle flashlight"
          >
            <Flashlight size={24} className="text-white" />
          </button>
        </div>

        {/* Scanner View */}
        <div className="flex-1 relative bg-black">
          {/* Mock camera view */}
          <div className="absolute inset-0 bg-gradient-to-b from-gray-800 to-gray-900 opacity-50" />
          
          {/* Scanning frame */}
          <div className="absolute inset-0 flex items-center justify-center p-8">
            <div className="relative w-full max-w-sm aspect-square">
              {/* Corner markers */}
              <div className="absolute top-0 left-0 w-16 h-16 border-t-4 border-l-4 border-orange-500 rounded-tl-2xl" />
              <div className="absolute top-0 right-0 w-16 h-16 border-t-4 border-r-4 border-orange-500 rounded-tr-2xl" />
              <div className="absolute bottom-0 left-0 w-16 h-16 border-b-4 border-l-4 border-orange-500 rounded-bl-2xl" />
              <div className="absolute bottom-0 right-0 w-16 h-16 border-b-4 border-r-4 border-orange-500 rounded-br-2xl" />
              
              {/* Scanning line animation */}
              <div className="absolute inset-0 overflow-hidden">
                <div className="h-1 bg-gradient-to-r from-transparent via-orange-500 to-transparent animate-scan" />
              </div>
            </div>
          </div>

          {/* Instructions */}
          <div className="absolute bottom-32 left-0 right-0 text-center px-6">
            <p className="text-white bg-black/50 backdrop-blur-sm px-4 py-2 rounded-full inline-block">
              Align QR code within the frame
            </p>
          </div>

          {/* Mock Scan Button (for demo) */}
          {!scanResult && (
            <div className="absolute bottom-16 left-0 right-0 px-6">
              <Button
                variant="primary"
                fullWidth
                size="lg"
                onClick={handleMockScan}
              >
                Simulate Scan (Demo)
              </Button>
            </div>
          )}
        </div>

        {/* Scan Result Overlay */}
        {scanResult && (
          <div className="absolute inset-0 bg-black/80 backdrop-blur-sm flex items-end sm:items-center justify-center p-6">
            <div className="bg-gray-800 rounded-2xl w-full max-w-md border-2 border-gray-700 overflow-hidden">
              {/* Status Header */}
              <div
                className={`px-6 py-4 ${
                  scanResult.valid && !scanResult.alreadyCheckedIn
                    ? 'bg-green-900/50'
                    : scanResult.alreadyCheckedIn
                    ? 'bg-yellow-900/50'
                    : 'bg-red-900/50'
                }`}
              >
                <div className="flex items-center gap-3">
                  {scanResult.valid && !scanResult.alreadyCheckedIn ? (
                    <CheckCircle size={32} className="text-green-400" />
                  ) : scanResult.alreadyCheckedIn ? (
                    <AlertCircle size={32} className="text-yellow-400" />
                  ) : (
                    <AlertCircle size={32} className="text-red-400" />
                  )}
                  <div>
                    <h2
                      className={`${
                        scanResult.valid && !scanResult.alreadyCheckedIn
                          ? 'text-green-400'
                          : scanResult.alreadyCheckedIn
                          ? 'text-yellow-400'
                          : 'text-red-400'
                      }`}
                    >
                      {scanResult.valid && !scanResult.alreadyCheckedIn
                        ? 'Valid Ticket'
                        : scanResult.alreadyCheckedIn
                        ? 'Already Checked In'
                        : 'Invalid Ticket'}
                    </h2>
                    {scanResult.alreadyCheckedIn && scanResult.checkInTime && (
                      <p className="text-gray-400">
                        at {scanResult.checkInTime}
                      </p>
                    )}
                  </div>
                </div>
              </div>

              {/* Passenger Details */}
              {scanResult.valid && (
                <div className="p-6 space-y-4">
                  <div className="flex items-start gap-3">
                    <div className="p-2 bg-gray-900 rounded-lg">
                      <User size={20} className="text-orange-400" />
                    </div>
                    <div className="flex-1">
                      <div className="text-gray-400 mb-1">Passenger</div>
                      <div className="text-white">{scanResult.passengerName}</div>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="p-2 bg-gray-900 rounded-lg">
                      <Armchair size={20} className="text-orange-400" />
                    </div>
                    <div className="flex-1">
                      <div className="text-gray-400 mb-1">Seat</div>
                      <div className="text-white">{scanResult.seatNumber}</div>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="p-2 bg-gray-900 rounded-lg">
                      <Hash size={20} className="text-orange-400" />
                    </div>
                    <div className="flex-1">
                      <div className="text-gray-400 mb-1">Booking ID</div>
                      <div className="text-white">{scanResult.bookingId}</div>
                    </div>
                  </div>
                </div>
              )}

              {/* Actions */}
              <div className="p-6 pt-0 space-y-3">
                {scanResult.valid && !scanResult.alreadyCheckedIn && (
                  <Button
                    variant="primary"
                    fullWidth
                    size="lg"
                    onClick={handleConfirmCheckIn}
                  >
                    <CheckCircle size={20} />
                    Confirm Check-In
                  </Button>
                )}
                <Button
                  variant="secondary"
                  fullWidth
                  size="lg"
                  onClick={handleScanNext}
                >
                  Scan Next
                </Button>
                <Button
                  variant="ghost"
                  fullWidth
                  onClick={onClose}
                >
                  Close Scanner
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
