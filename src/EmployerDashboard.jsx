import React from 'react';
import { User, MessageCircle, Star } from 'lucide-react';

const EmployerDashboard = ({ setCurrentScreen, applications }) => (
  <div className="bg-gray-50 h-screen">
    <div className="bg-white p-6 shadow-sm">
      <h1 className="text-xl font-semibold">Dashboard</h1>
      <p className="text-gray-600 text-sm">Manage your home service needs</p>
    </div>
    
    <div className="p-6">
      <button className="w-full bg-blue-600 text-white p-4 rounded-lg mb-6">
        Post New Job
      </button>
      
      <div className="bg-white p-4 rounded-lg shadow-sm">
        <h3 className="font-semibold mb-3">Recent Applications</h3>
        {applications?.slice(0, 2).map(app => (
          <div key={app.id} className="border-b py-3 last:border-b-0">
            <h4 className="font-semibold">{app.maid_name}</h4>
            <p className="text-sm text-gray-600">{app.job_title}</p>
            <p className="text-sm">{app.rate}</p>
          </div>
        ))}
      </div>
    </div>
    
    <div className="fixed bottom-0 left-0 right-0 bg-white border-t p-4">
      <div className="flex justify-around">
        <button className="flex flex-col items-center text-blue-600">
          <User className="w-5 h-5 mb-1" />
          <span className="text-xs">Dashboard</span>
        </button>
        <button 
          onClick={() => setCurrentScreen('enhanced-messages')}
          className="flex flex-col items-center text-gray-400"
        >
          <MessageCircle className="w-5 h-5 mb-1" />
          <span className="text-xs">Messages</span>
        </button>
        <button 
          onClick={() => setCurrentScreen('reviews')}
          className="flex flex-col items-center text-gray-400"
        >
          <Star className="w-5 h-5 mb-1" />
          <span className="text-xs">Reviews</span>
        </button>
        <button 
          onClick={() => setCurrentScreen('enhanced-profile')}
          className="flex flex-col items-center text-gray-400"
        >
          <User className="w-5 h-5 mb-1" />
          <span className="text-xs">Profile</span>
        </button>
      </div>
    </div>
  </div>
);

export default EmployerDashboard;