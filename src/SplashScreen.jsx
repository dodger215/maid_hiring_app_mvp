import React from 'react';

const SplashScreen = ({ setCurrentScreen }) => (
  <div className="bg-gradient-to-br from-blue-600 to-blue-700 text-white p-8 h-screen flex flex-col justify-center items-center">
    <div className="text-6xl mb-6">🏡</div>
    <h1 className="text-3xl font-bold mb-2">ServiceConnect</h1>
    <p className="text-lg text-center mb-12 opacity-90">Find trusted home service professionals</p>
    <button 
      onClick={() => setCurrentScreen('welcome')}
      className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold text-lg w-full max-w-sm"
    >
      Get Started
    </button>
  </div>
);

export default SplashScreen;