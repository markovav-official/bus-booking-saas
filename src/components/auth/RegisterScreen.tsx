import React, { useState } from 'react';
import { User, Calendar, Phone, Lock, ArrowLeft, CheckCircle, XCircle } from 'lucide-react';
import { Input } from '../common/Input';
import { Button } from '../common/Button';

interface RegisterScreenProps {
  onRegister: (data: {
    fullName: string;
    dateOfBirth: string;
    phone: string;
    password: string;
  }) => void;
  onBack: () => void;
}

export function RegisterScreen({ onRegister, onBack }: RegisterScreenProps) {
  const [fullName, setFullName] = useState('');
  const [dateOfBirth, setDateOfBirth] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');

  const passwordChecks = {
    length: password.length >= 8,
    hasNumber: /\d/.test(password),
    hasLetter: /[a-zA-Z]/.test(password),
    hasSymbol: /[!@#$%^&*(),.?":{}|<>]/.test(password),
  };

  const isPasswordValid = Object.values(passwordChecks).every(Boolean);
  const canSubmit = fullName && dateOfBirth && phone && isPasswordValid;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (canSubmit) {
      onRegister({ fullName, dateOfBirth, phone, password });
    }
  };

  return (
    <div className="min-h-screen bg-white">
      <div className="sticky top-0 bg-white border-b border-gray-200 px-4 py-4 flex items-center gap-3">
        <button
          onClick={onBack}
          className="p-2 hover:bg-gray-100 rounded-full transition-colors"
          aria-label="Go back"
        >
          <ArrowLeft size={24} className="text-gray-700" />
        </button>
        <h1 className="text-gray-900">Create Account</h1>
      </div>

      <form onSubmit={handleSubmit} className="p-6 space-y-6">
        <Input
          label="Full Name"
          type="text"
          value={fullName}
          onChange={setFullName}
          placeholder="John Doe"
          icon={<User size={20} />}
          required
        />

        <Input
          label="Date of Birth"
          type="date"
          value={dateOfBirth}
          onChange={setDateOfBirth}
          icon={<Calendar size={20} />}
          required
        />

        <Input
          label="Phone Number"
          type="tel"
          value={phone}
          onChange={setPhone}
          placeholder="+1 (555) 000-0000"
          icon={<Phone size={20} />}
          required
        />

        <div>
          <Input
            label="Password"
            type="password"
            value={password}
            onChange={setPassword}
            placeholder="Create a strong password"
            icon={<Lock size={20} />}
            required
          />
          
          <div className="mt-3 space-y-2 bg-gray-50 rounded-lg p-4">
            <p className="text-gray-700">Password requirements:</p>
            <PasswordRequirement
              met={passwordChecks.length}
              text="At least 8 characters"
            />
            <PasswordRequirement
              met={passwordChecks.hasNumber}
              text="Contains a number"
            />
            <PasswordRequirement
              met={passwordChecks.hasLetter}
              text="Contains a letter"
            />
            <PasswordRequirement
              met={passwordChecks.hasSymbol}
              text="Contains a special character"
            />
          </div>
        </div>

        <div className="pt-4">
          <Button
            type="submit"
            variant="primary"
            fullWidth
            size="lg"
            disabled={!canSubmit}
          >
            Register
          </Button>
        </div>
      </form>
    </div>
  );
}

function PasswordRequirement({ met, text }: { met: boolean; text: string }) {
  return (
    <div className="flex items-center gap-2">
      {met ? (
        <CheckCircle size={16} className="text-green-600" />
      ) : (
        <XCircle size={16} className="text-gray-300" />
      )}
      <span className={met ? 'text-green-600' : 'text-gray-500'}>{text}</span>
    </div>
  );
}
