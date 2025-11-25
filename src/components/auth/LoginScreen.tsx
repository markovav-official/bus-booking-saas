import React, { useState } from 'react';
import { Phone, Lock, Shield } from 'lucide-react';
import { Input } from '../common/Input';
import { Button } from '../common/Button';

interface LoginScreenProps {
  onLogin: (phone: string, password: string) => void;
  onRegister: () => void;
}

export function LoginScreen({ onLogin, onRegister }: LoginScreenProps) {
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onLogin(phone, password);
  };

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-blue-600 to-blue-700 p-6">
      <div className="flex-1 flex flex-col justify-center max-w-md mx-auto w-full">
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg">
            <svg viewBox="0 0 24 24" className="w-10 h-10 text-blue-600" fill="currentColor">
              <path d="M17,4H3A2,2 0 0,0 1,6V17H3A3,3 0 0,0 6,20A3,3 0 0,0 9,17H15A3,3 0 0,0 18,20A3,3 0 0,0 21,17H23V12L20,8H17V4M3,6H15V15H13.5A3,3 0 0,0 10.5,13A3,3 0 0,0 7.5,15H3V6M6,15.5A1.5,1.5 0 0,1 7.5,17A1.5,1.5 0 0,1 6,18.5A1.5,1.5 0 0,1 4.5,17A1.5,1.5 0 0,1 6,15.5M17,9.5H19.5L21.5,12H17V9.5M18,15.5A1.5,1.5 0 0,1 19.5,17A1.5,1.5 0 0,1 18,18.5A1.5,1.5 0 0,1 16.5,17A1.5,1.5 0 0,1 18,15.5Z" />
            </svg>
          </div>
          <h1 className="text-white mb-2">BusBook</h1>
          <p className="text-blue-100">Book your journey with ease</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="bg-white rounded-2xl p-6 shadow-xl space-y-4">
            <Input
              label="Phone Number"
              type="tel"
              value={phone}
              onChange={setPhone}
              placeholder="+1 (555) 000-0000"
              icon={<Phone size={20} />}
              required
            />

            <Input
              label="Password"
              type="password"
              value={password}
              onChange={setPassword}
              placeholder="Enter your password"
              icon={<Lock size={20} />}
              required
            />

            <button
              type="button"
              className="text-blue-600 hover:text-blue-700 transition-colors"
            >
              Forgot Password?
            </button>
          </div>

          <button type="submit" variant="primary" fullWidth size="lg"
          className="w-full bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl p-4 flex items-center gap-3 transition-all active:scale-[0.98] justify-center text-white hover:bg-white/20">
            Login
          </button>

          <Button type="button" variant="secondary" fullWidth size="lg" onClick={onRegister}>
            Create Account
          </Button>
        </form>
      </div>

      <div className="flex items-center justify-center gap-2 text-blue-100 mt-8">
        <Shield size={16} />
        <span>Secure connection</span>
      </div>
    </div>
  );
}
