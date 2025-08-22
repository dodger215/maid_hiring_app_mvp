import React from 'react';
import { Search, MessageCircle, User } from 'lucide-react';

const ServiceProviderDashboard = ({ setCurrentScreen, jobs, searchQuery, setSearchQuery }) => {
  const filteredJobs = jobs.filter(job => 
    job.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    job.location.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="bg-gray-50 h-screen">
      <div className="bg-white p-6 shadow-sm">
        <h1 className="text-xl font-semibold">Find Jobs</h1>
        <div className="relative mt-4">
          <Search className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
          <input 
            type="text" 
            placeholder="Search jobs..."
            className="w-full pl-10 pr-4 py-3 border rounded-lg"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </div>
      
      <div className="p-6 overflow-y-auto" style={{height: 'calc(100vh - 200px)'}}>
        <div className="space-y-4">
          {filteredJobs.map(job => (
            <div key={job.id} className="bg-white p-4 rounded-lg shadow-sm">
              <div className="flex justify-between items-start mb-2">
                <h3 className="font-semibold text-lg">{job.title}</h3>
                <span className="text-green-600 font-semibold">GH₵{job.budget}</span>
              </div>
              <p className="text-gray-600 text-sm mb-2">{job.location}</p>
              <p className="text-gray-700 text-sm">{job.description}</p>
              <button className="mt-3 bg-blue-600 text-white px-4 py-2 rounded-lg text-sm">
                Apply
              </button>
            </div>
          ))}
        </div>
      </div>
      
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t p-4">
        <div className="flex justify-around">
          <button className="flex flex-col items-center text-blue-600">
            <Search className="w-5 h-5 mb-1" />
            <span className="text-xs">Jobs</span>
          </button>
          <button className="flex flex-col items-center text-gray-400">
            <User className="w-5 h-5 mb-1" />
            <span className="text-xs">Applied</span>
          </button>
          <button 
            onClick={() => setCurrentScreen('enhanced-messages')}
            className="flex flex-col items-center text-gray-400"
          >
            <MessageCircle className="w-5 h-5 mb-1" />
            <span className="text-xs">Messages</span>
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
};

export default ServiceProviderDashboard;