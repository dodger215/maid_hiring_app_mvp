import React from 'react';
import { Search, MessageCircle, User } from 'lucide-react';

const EnhancedMessagesScreen = ({ setCurrentScreen, conversations, allServices, userType, userProfile }) => (
  <div className="bg-gray-50 h-screen">
    <div className="bg-white p-6 shadow-sm">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-xl font-semibold">Messages</h1>
          <p className="text-gray-600 text-sm">{conversations.filter(c => c.unread_count > 0).length} unread conversations</p>
        </div>
        <div className="flex space-x-2">
          <button className="p-2 text-gray-600">
            <Search className="w-5 h-5" />
          </button>
          <div className={`w-10 h-10 ${userType === 'employer' ? 'bg-blue-600' : 'bg-green-600'} rounded-full flex items-center justify-center text-white text-lg`}>
            {userProfile.avatar}
          </div>
        </div>
      </div>
      
      <div className="flex space-x-2 mt-4">
        <button className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm">All</button>
        <button className="bg-gray-200 text-gray-700 px-4 py-2 rounded-lg text-sm">Unread</button>
        <button className="bg-gray-200 text-gray-700 px-4 py-2 rounded-lg text-sm">Active Jobs</button>
      </div>
    </div>
    
    <div className="p-4 overflow-y-auto" style={{height: 'calc(100vh - 180px)'}}>
      {conversations.length > 0 ? (
        <div className="space-y-2">
          {conversations.map(conv => (
            <div 
              key={conv.id} 
              onClick={() => setCurrentScreen('messages')}
              className="bg-white p-4 rounded-lg shadow-sm cursor-pointer hover:shadow-md transition-shadow"
            >
              <div className="flex items-center">
                <div className="relative">
                  <div className="w-12 h-12 bg-gray-300 rounded-full mr-3 flex items-center justify-center text-lg">
                    {conv.other_user_avatar}
                  </div>
                  {conv.online && (
                    <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 rounded-full border-2 border-white"></div>
                  )}
                </div>
                <div className="flex-1">
                  <div className="flex justify-between items-start mb-1">
                    <h3 className="font-semibold">{conv.other_user}</h3>
                    <div className="flex items-center">
                      <span className="text-xs text-gray-500 mr-2">{conv.last_message_time}</span>
                      {conv.unread_count > 0 && (
                        <div className="w-5 h-5 bg-blue-600 rounded-full flex items-center justify-center">
                          <span className="text-xs text-white">{conv.unread_count}</span>
                        </div>
                      )}
                    </div>
                  </div>
                  <div className="flex items-center mb-1">
                    <span className="text-lg mr-2">{allServices.find(service => service.id === conv.service_category)?.icon}</span>
                    <p className="text-sm text-gray-600">{conv.job_title}</p>
                  </div>
                  <p className="text-sm text-gray-700 truncate">{conv.last_message}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-12">
          <div className="text-4xl mb-4">💬</div>
          <p className="text-gray-600">No messages yet</p>
          <p className="text-sm text-gray-500 mt-2">
            {userType === 'employer' ? 'Messages from applicants will appear here' : 'Messages from clients will appear here'}
          </p>
        </div>
      )}
    </div>
    
    <div className="fixed bottom-0 left-0 right-0 bg-white border-t p-4">
      <div className="flex justify-around">
        <button 
          onClick={() => setCurrentScreen(userType === 'employer' ? 'employer-dashboard' : 'service-provider-dashboard')}
          className="flex flex-col items-center text-gray-400"
        >
          {userType === 'employer' ? <User className="w-5 h-5 mb-1" /> : <Search className="w-5 h-5 mb-1" />}
          <span className="text-xs">{userType === 'employer' ? 'Dashboard' : 'Jobs'}</span>
        </button>
        {userType === 'service_provider' && (
          <button 
            onClick={() => setCurrentScreen('applied-jobs')}
            className="flex flex-col items-center text-gray-400"
          >
            <User className="w-5 h-5 mb-1" />
            <span className="text-xs">Applied</span>
          </button>
        )}
        <button className="flex flex-col items-center text-blue-600">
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

export default EnhancedMessagesScreen;