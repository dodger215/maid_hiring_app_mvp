import React from 'react';

const LoginScreen = ({ setCurrentScreen, setUserType }) => (
  <div className="p-6 h-screen bg-white">
    <h2 className="text-xl font-semibold mb-4">Sign In</h2>
    <div className="space-y-4">
      <input type="email" placeholder="Email" className="w-full p-3 border rounded-lg" />
      <input type="password" placeholder="Password" className="w-full p-3 border rounded-lg" />
      <button 
        onClick={() => {
          setUserType('service_provider');
          setCurrentScreen('service-provider-dashboard');
        }}
        className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold"
      >
        Sign In
      </button>
    </div>
  </div>
);

export default LoginScreen;