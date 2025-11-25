import React, { useState } from 'react';
import {MapPin, Calendar as CalendarIcon, Search, ArrowRight, Edit, Check} from 'lucide-react';
import { Button } from '../common/Button';
import { Modal } from '../common/Modal';

interface SearchScreenProps {
  onSearch: (params: { from: string; to: string; date: string }) => void;
}

const CITIES = [
  'New York, NY',
  'Los Angeles, CA',
  'Chicago, IL',
  'Houston, TX',
  'Phoenix, AZ',
  'Philadelphia, PA',
  'San Antonio, TX',
  'San Diego, CA',
  'Dallas, TX',
  'San Jose, CA',
  'Austin, TX',
  'Jacksonville, FL',
  'Fort Worth, TX',
  'Columbus, OH',
  'San Francisco, CA',
  'Charlotte, NC',
  'Indianapolis, IN',
  'Seattle, WA',
  'Denver, CO',
  'Boston, MA',
];

export function SearchScreen({ onSearch }: SearchScreenProps) {
  const [from, setFrom] = useState('');
  const [to, setTo] = useState('');
  const [date, setDate] = useState('');
  const [showFromModal, setShowFromModal] = useState(false);
  const [showToModal, setShowToModal] = useState(false);
  const [showDateModal, setShowDateModal] = useState(false);
  const [fromSearch, setFromSearch] = useState('');
  const [toSearch, setToSearch] = useState('');

  const bothCitiesSelected = from && to;
  const canSearch = from && to && date;

  const filteredFromCities = CITIES.filter(city =>
    city.toLowerCase().includes(fromSearch.toLowerCase()) && city !== to
  );

  const filteredToCities = CITIES.filter(city =>
    city.toLowerCase().includes(toSearch.toLowerCase()) && city !== from
  );

  const handleSearch = () => {
    if (canSearch) {
      onSearch({ from, to, date });
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-600 to-blue-700 pb-20">
      <div className="px-6 pt-12 pb-8">
        <h1 className="text-white mb-2">Find Your Bus</h1>
        <p className="text-blue-100">Search for available routes</p>
      </div>

      <div className="px-6 space-y-4">
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
          <button
            onClick={() => setShowFromModal(true)}
            className="w-full px-6 py-4 text-left flex items-center gap-4 hover:bg-gray-50 transition-colors border-b border-gray-200"
          >
            <div className="p-2 bg-blue-50 rounded-full">
              <MapPin size={20} className="text-blue-600" />
            </div>
            <div className="flex-1">
              <div className="text-gray-500">From</div>
              <div className="text-gray-900">
                {from || 'Select departure city'}
              </div>
            </div>
          </button>

          <button
            onClick={() => setShowToModal(true)}
            className="w-full px-6 py-4 text-left flex items-center gap-4 hover:bg-gray-50 transition-colors border-b border-gray-200"
          >
            <div className="p-2 bg-green-50 rounded-full">
              <MapPin size={20} className="text-green-600" />
            </div>
            <div className="flex-1">
              <div className="text-gray-500">To</div>
              <div className="text-gray-900">
                {to || 'Select destination city'}
              </div>
            </div>
          </button>

          <button
            onClick={() => bothCitiesSelected && setShowDateModal(true)}
            disabled={!bothCitiesSelected}
            className={`w-full px-6 py-4 text-left flex items-center gap-4 transition-colors ${
              bothCitiesSelected ? 'hover:bg-gray-50' : 'opacity-50 cursor-not-allowed'
            }`}
          >
            <div className="p-2 bg-purple-50 rounded-full">
              <CalendarIcon size={20} className="text-purple-600" />
            </div>
            <div className="flex-1">
              <div className="text-gray-500">Date</div>
              <div className="text-gray-900">
                {date ? new Date(date).toLocaleDateString('en-US', {
                  weekday: 'long',
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                }) : 'Select travel date'}
              </div>
            </div>
          </button>
        </div>

        <button
          variant="primary"
          fullWidth
          size="lg"
          onClick={handleSearch}
          disabled={!canSearch}
          className={`w-full bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl p-4 flex items-center gap-3 transition-all active:scale-[0.98] justify-center text-white ${
            bothCitiesSelected && canSearch ? 'hover:bg-white/20' : 'opacity-50 cursor-not-allowed'
          }`}
        >
          <Search size={20} />
          Search Buses
        </button>
      </div>

      <div className="px-6 mt-8">
        <h2 className="text-white mb-4">Popular Routes</h2>
        <div className="space-y-3">
          <RouteCard
            from="New York, NY"
            to="Boston, MA"
            onClick={() => {
              setFrom('New York, NY');
              setTo('Boston, MA');
            }}
          />
          <RouteCard
            from="Los Angeles, CA"
            to="San Francisco, CA"
            onClick={() => {
              setFrom('Los Angeles, CA');
              setTo('San Francisco, CA');
            }}
          />
        </div>
      </div>

      <Modal
        isOpen={showFromModal}
        onClose={() => setShowFromModal(false)}
        title="Departure City"
      >
        <input
          type="text"
          placeholder="Search cities..."
          value={fromSearch}
          onChange={(e) => setFromSearch(e.target.value)}
          className="w-full px-4 py-3 border border-gray-300 rounded-lg mb-4 focus:outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/20"
        />
        <div className="space-y-2 max-h-96 overflow-y-auto">
          {filteredFromCities.map((city) => (
            <button
              key={city}
              onClick={() => {
                setFrom(city);
                setFromSearch('');
                setShowFromModal(false);
              }}
              className="w-full px-4 py-3 text-left hover:bg-blue-50 rounded-lg transition-colors"
            >
              {city}
            </button>
          ))}
        </div>
      </Modal>

      <Modal
        isOpen={showToModal}
        onClose={() => setShowToModal(false)}
        title="Destination City"
      >
        <input
          type="text"
          placeholder="Search cities..."
          value={toSearch}
          onChange={(e) => setToSearch(e.target.value)}
          className="w-full px-4 py-3 border border-gray-300 rounded-lg mb-4 focus:outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/20"
        />
        <div className="space-y-2 max-h-96 overflow-y-auto">
          {filteredToCities.map((city) => (
            <button
              key={city}
              onClick={() => {
                setTo(city);
                setToSearch('');
                setShowToModal(false);
              }}
              className="w-full px-4 py-3 text-left hover:bg-blue-50 rounded-lg transition-colors"
            >
              {city}
            </button>
          ))}
        </div>
      </Modal>

      <Modal
        isOpen={showDateModal}
        onClose={() => setShowDateModal(false)}
        title="Travel Date"
      >
        <input
          type="date"
          value={date}
          onChange={(e) => {
            setDate(e.target.value);
          }}
          min={new Date().toISOString().split('T')[0]}
          className="w-full px-4 py-3 mb-3 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/20"
        />
        <Button variant="primary" fullWidth disabled={!date} onClick={() => setShowDateModal(false)}>
          <Check size={20} />
          Confirm
        </Button>
      </Modal>
    </div>
  );
}

function RouteCard({ from, to, onClick }: { from: string; to: string; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className="w-full bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl p-4 flex items-center gap-3 hover:bg-white/20 transition-all active:scale-[0.98]"
    >
      <div className="flex-1 flex items-center gap-2 text-white">
        <span>{from.split(',')[0]}</span>
        <ArrowRight size={16} className="text-blue-200" />
        <span>{to.split(',')[0]}</span>
      </div>
      <ArrowRight size={20} className="text-white/60" />
    </button>
  );
}
