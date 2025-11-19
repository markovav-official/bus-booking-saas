import React, { useState } from 'react';
import { LoginScreen } from './components/auth/LoginScreen';
import { RegisterScreen } from './components/auth/RegisterScreen';
import { SearchScreen } from './components/home/SearchScreen';
import { SearchResults } from './components/home/SearchResults';
import { SeatSelection } from './components/home/SeatSelection';
import { BookingSummary } from './components/home/BookingSummary';
import { BookingSuccess } from './components/home/BookingSuccess';
import { BookingsScreen } from './components/bookings/BookingsScreen';
import { BookingDetails } from './components/bookings/BookingDetails';
import { QRTicket } from './components/bookings/QRTicket';
import { ProfileScreen } from './components/profile/ProfileScreen';
import { DriverHome } from './components/driver/DriverHome';
import { PassengerList } from './components/driver/PassengerList';
import { PassengerCheckUp } from './components/driver/PassengerCheckUp';
import { QRScanner } from './components/driver/QRScanner';
import { BottomTabBar } from './components/common/BottomTabBar';
import { Toast } from './components/common/Toast';

export type Screen = 
  | 'login'
  | 'register'
  | 'home'
  | 'search-results'
  | 'seat-selection'
  | 'booking-summary'
  | 'booking-success'
  | 'bookings'
  | 'booking-details'
  | 'qr-ticket'
  | 'profile'
  | 'driver-home'
  | 'passenger-list'
  | 'passenger-checkup'
  | 'qr-scanner';

export interface User {
  id: string;
  fullName: string;
  phone: string;
  dateOfBirth: string;
  balance: number;
  isDriver?: boolean;
}

export interface SearchParams {
  from: string;
  to: string;
  date: string;
}

export interface BusResult {
  id: string;
  company: string;
  departureTime: string;
  arrivalTime: string;
  price: number;
  availableSeats: number;
}

export interface Booking {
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

export interface PassengerManifest {
  passengerId: string;
  passengerName: string;
  seatNumber: number;
  bookingId: string;
  checkedIn: boolean;
  checkInTime?: string;
}

export interface DriverTrip {
  id: string;
  route: { from: string; to: string };
  date: string;
  departureTime: string;
  arrivalTime: string;
  busId: string;
  busCompany: string;
}

interface AppState {
  currentScreen: Screen;
  activeTab: 'home' | 'bookings' | 'profile';
  user: User | null;
  searchParams: SearchParams | null;
  selectedBus: BusResult | null;
  selectedSeats: number[];
  bookings: Booking[];
  selectedBooking: Booking | null;
  toast: { message: string; type: 'success' | 'error' } | null;
  isDriverMode: boolean;
  driverTrip: DriverTrip | null;
  passengerManifest: PassengerManifest[];
  selectedPassenger: PassengerManifest | null;
}

export default function App() {
  const [state, setState] = useState<AppState>({
    currentScreen: 'login',
    activeTab: 'home',
    user: null,
    searchParams: null,
    selectedBus: null,
    selectedSeats: [],
    bookings: [],
    selectedBooking: null,
    toast: null,
    isDriverMode: false,
    driverTrip: null,
    passengerManifest: [],
    selectedPassenger: null,
  });

  const navigate = (screen: Screen, tab?: 'home' | 'bookings' | 'profile') => {
    setState(prev => ({
      ...prev,
      currentScreen: screen,
      activeTab: tab || prev.activeTab,
    }));
  };

  const setUser = (user: User) => {
    setState(prev => ({ ...prev, user }));
  };

  const setSearchParams = (params: SearchParams) => {
    setState(prev => ({ ...prev, searchParams: params }));
  };

  const setSelectedBus = (bus: BusResult) => {
    setState(prev => ({ ...prev, selectedBus: bus }));
  };

  const setSelectedSeats = (seats: number[]) => {
    setState(prev => ({ ...prev, selectedSeats: seats }));
  };

  const addBooking = (booking: Booking) => {
    setState(prev => ({
      ...prev,
      bookings: [booking, ...prev.bookings],
    }));
  };

  const setSelectedBooking = (booking: Booking | null) => {
    setState(prev => ({ ...prev, selectedBooking: booking }));
  };

  const cancelBooking = (bookingId: string) => {
    setState(prev => ({
      ...prev,
      bookings: prev.bookings.map(b =>
        b.id === bookingId ? { ...b, status: 'cancelled' as const } : b
      ),
    }));
  };

  const showToast = (message: string, type: 'success' | 'error' = 'success') => {
    setState(prev => ({ ...prev, toast: { message, type } }));
    setTimeout(() => {
      setState(prev => ({ ...prev, toast: null }));
    }, 3000);
  };

  const logout = () => {
    setState({
      currentScreen: 'login',
      activeTab: 'home',
      user: null,
      searchParams: null,
      selectedBus: null,
      selectedSeats: [],
      bookings: [],
      selectedBooking: null,
      toast: null,
      isDriverMode: false,
      driverTrip: null,
      passengerManifest: [],
      selectedPassenger: null,
    });
  };

  const isAuthenticated = state.user !== null;
  const showBottomNav = isAuthenticated && !['qr-ticket', 'driver-home', 'passenger-list', 'passenger-checkup', 'qr-scanner'].includes(state.currentScreen);

  return (
    <div className="min-h-screen bg-gray-50 pb-safe">
      <div className="mx-auto max-w-md bg-white min-h-screen relative">
        {state.currentScreen === 'login' && (
          <LoginScreen
            onLogin={(phone, password) => {
              // Mock login
              setUser({
                id: '1',
                fullName: 'Alex Johnson',
                phone,
                dateOfBirth: '1990-05-15',
                balance: 1250.00,
              });
              navigate('home', 'home');
              showToast('Welcome back!');
            }}
            onRegister={() => navigate('register')}
          />
        )}

        {state.currentScreen === 'register' && (
          <RegisterScreen
            onRegister={(data) => {
              setUser({
                id: '1',
                fullName: data.fullName,
                phone: data.phone,
                dateOfBirth: data.dateOfBirth,
                balance: 1000.00,
              });
              navigate('home', 'home');
              showToast('Account created successfully!');
            }}
            onBack={() => navigate('login')}
          />
        )}

        {state.currentScreen === 'home' && (
          <SearchScreen
            onSearch={(params) => {
              setSearchParams(params);
              navigate('search-results');
            }}
          />
        )}

        {state.currentScreen === 'search-results' && state.searchParams && (
          <SearchResults
            searchParams={state.searchParams}
            onSelectBus={(bus) => {
              setSelectedBus(bus);
              navigate('seat-selection');
            }}
            onBack={() => navigate('home')}
          />
        )}

        {state.currentScreen === 'seat-selection' && state.selectedBus && state.searchParams && (
          <SeatSelection
            bus={state.selectedBus}
            searchParams={state.searchParams}
            selectedSeats={state.selectedSeats}
            onSeatsChange={setSelectedSeats}
            onConfirm={() => navigate('booking-summary')}
            onBack={() => navigate('search-results')}
          />
        )}

        {state.currentScreen === 'booking-summary' && state.selectedBus && state.searchParams && state.user && (
          <BookingSummary
            bus={state.selectedBus}
            searchParams={state.searchParams}
            selectedSeats={state.selectedSeats}
            user={state.user}
            onConfirm={() => {
              const booking: Booking = {
                id: `BK${Date.now()}`,
                route: {
                  from: state.searchParams!.from,
                  to: state.searchParams!.to,
                },
                date: state.searchParams!.date,
                time: state.selectedBus!.departureTime,
                passengerName: state.user!.fullName,
                seatNumber: state.selectedSeats[0],
                price: state.selectedBus!.price * state.selectedSeats.length,
                status: 'upcoming',
                busCompany: state.selectedBus!.company,
              };
              addBooking(booking);
              navigate('booking-success');
            }}
            onCancel={() => navigate('seat-selection')}
          />
        )}

        {state.currentScreen === 'booking-success' && (
          <BookingSuccess
            onViewBooking={() => navigate('bookings', 'bookings')}
            onGoHome={() => {
              setSearchParams(null);
              setSelectedBus(null);
              setSelectedSeats([]);
              navigate('home', 'home');
            }}
          />
        )}

        {state.currentScreen === 'bookings' && (
          <BookingsScreen
            bookings={state.bookings}
            onSelectBooking={(booking) => {
              setSelectedBooking(booking);
              navigate('booking-details');
            }}
          />
        )}

        {state.currentScreen === 'booking-details' && state.selectedBooking && (
          <BookingDetails
            booking={state.selectedBooking}
            onShowQR={() => navigate('qr-ticket')}
            onCancel={(bookingId) => {
              cancelBooking(bookingId);
              showToast('Booking cancelled successfully');
              navigate('bookings', 'bookings');
            }}
            onBack={() => navigate('bookings')}
          />
        )}

        {state.currentScreen === 'qr-ticket' && state.selectedBooking && (
          <QRTicket
            booking={state.selectedBooking}
            onClose={() => navigate('booking-details')}
          />
        )}

        {state.currentScreen === 'profile' && state.user && (
          <ProfileScreen
            user={state.user}
            onLogout={logout}
            onSwitchToDriver={() => {
              // Initialize driver mode with mock data
              const mockTrip: DriverTrip = {
                id: 'TR123',
                route: { from: 'New York, NY', to: 'Boston, MA' },
                date: '2025-11-20',
                departureTime: '08:00 AM',
                arrivalTime: '12:30 PM',
                busId: 'BUS-4521',
                busCompany: 'Greyhound Express',
              };
              
              const mockManifest: PassengerManifest[] = [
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
              ];

              setState(prev => ({
                ...prev,
                isDriverMode: true,
                driverTrip: mockTrip,
                passengerManifest: mockManifest,
              }));
              navigate('driver-home');
            }}
          />
        )}

        {state.currentScreen === 'driver-home' && state.user && state.driverTrip && (
          <DriverHome
            driverName={state.user.fullName}
            assignedTrip={{
              route: state.driverTrip.route,
              date: state.driverTrip.date,
              time: state.driverTrip.departureTime,
              busId: state.driverTrip.busId,
            }}
            onPassengerList={() => navigate('passenger-list')}
            onQRScanner={() => navigate('qr-scanner')}
            onSwitchBack={() => {
              setState(prev => ({
                ...prev,
                isDriverMode: false,
                driverTrip: null,
                passengerManifest: [],
                selectedPassenger: null,
              }));
              navigate('profile', 'profile');
              showToast('Switched back to passenger mode');
            }}
          />
        )}

        {state.currentScreen === 'passenger-list' && state.driverTrip && (
          <PassengerList
            passengers={state.passengerManifest}
            onSelectPassenger={(passenger) => {
              setState(prev => ({ ...prev, selectedPassenger: passenger }));
              navigate('passenger-checkup');
            }}
            onBack={() => navigate('driver-home')}
          />
        )}

        {state.currentScreen === 'passenger-checkup' && state.selectedPassenger && state.driverTrip && (
          <PassengerCheckUp
            passenger={state.selectedPassenger}
            trip={{
              route: state.driverTrip.route,
              date: state.driverTrip.date,
              time: state.driverTrip.departureTime,
            }}
            onCheckIn={() => {
              const updatedManifest = state.passengerManifest.map(p =>
                p.passengerId === state.selectedPassenger!.passengerId
                  ? {
                      ...p,
                      checkedIn: true,
                      checkInTime: new Date().toLocaleTimeString('en-US', {
                        hour: '2-digit',
                        minute: '2-digit',
                      }),
                    }
                  : p
              );
              setState(prev => ({ ...prev, passengerManifest: updatedManifest }));
              showToast('Passenger checked in successfully');
              navigate('passenger-list');
            }}
            onBack={() => navigate('passenger-list')}
          />
        )}

        {state.currentScreen === 'qr-scanner' && (
          <QRScanner
            onScan={(bookingId) => {
              const passenger = state.passengerManifest.find(p => p.bookingId === bookingId);
              if (passenger) {
                setState(prev => ({ ...prev, selectedPassenger: passenger }));
                navigate('passenger-checkup');
              } else {
                showToast('Invalid QR code', 'error');
              }
            }}
            onClose={() => navigate('driver-home')}
          />
        )}

        {showBottomNav && (
          <BottomTabBar
            activeTab={state.activeTab}
            onTabChange={(tab) => {
              if (tab === 'home') navigate('home', 'home');
              else if (tab === 'bookings') navigate('bookings', 'bookings');
              else if (tab === 'profile') navigate('profile', 'profile');
            }}
          />
        )}

        {state.toast && (
          <Toast message={state.toast.message} type={state.toast.type} />
        )}
      </div>
    </div>
  );
}