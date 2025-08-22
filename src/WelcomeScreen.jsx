import React from 'react';

const WelcomeScreen = ({ setCurrentScreen, setUserType }) => (
  <div className="p-6 h-screen bg-gray-50">
    <div className="text-center pt-16 pb-12">
      <div className="text-5xl mb-4">👋</div>
      <h2 className="text-2xl font-bold mb-4">Welcome to ServiceConnect</h2>
      <p className="text-gray-600 mb-12">Choose how you'd like to use our platform</p>
    </div>
    
    <div className="space-y-4">
      <button 
        onClick={() => {setUserType('employer'); setCurrentScreen('signup');}}
        className="w-full bg-white border-2 border-blue-200 hover:border-blue-400 p-6 rounded-lg shadow-sm"
      >
        <div className="text-3xl mb-2">🏡</div>
        <h3 className="font-semibold text-lg">I need home services</h3>
        <p className="text-gray-600 text-sm">Post jobs and hire service providers</p>
      </button>
      
      <button 
        onClick={() => {setUserType('service_provider'); setCurrentScreen('service-selection');}}
        className="w-full bg-white border-2 border-green-200 hover:border-green-400 p-6 rounded-lg shadow-sm"
      >
        <div className="text-3xl mb-2">✨</div>
        <h3 className="font-semibold text-lg">I provide home services</h3>
        <p className="text-gray-600 text-sm">Find service jobs near you</p>
      </button>
    </div>
    
    <div className="text-center mt-8">
      <button 
        onClick={() => setCurrentScreen('login')}
        className="text-blue-600 font-medium"
      >
        Already have an account? Sign in
      </button>
    </div>
  </div>
);

export default WelcomeScreen;