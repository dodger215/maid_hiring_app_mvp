import React from 'react';

const SignupScreen = ({ setCurrentScreen, userType }) => (
  <div className="p-6 h-screen bg-white">
    <h2 className="text-xl font-semibold mb-4">Create Account</h2>
    <div className="space-y-4">
      <input type="text" placeholder="Full Name" className="w-full p-3 border rounded-lg" />
      <input type="email" placeholder="Email" className="w-full p-3 border rounded-lg" />
      <input type="tel" placeholder="Phone" className="w-full p-3 border rounded-lg" />
      <input type="password" placeholder="Password" className="w-full p-3 border rounded-lg" />
      <button 
        onClick={() => setCurrentScreen(userType === 'employer' ? 'employer-dashboard' : 'service-provider-dashboard')}
        className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold"
      >
        Create Account
      </button>
    </div>
  </div>
);

export default SignupScreen;