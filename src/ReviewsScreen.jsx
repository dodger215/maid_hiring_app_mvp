import React from 'react';
import { Star, MessageCircle, User, Search } from 'lucide-react';

const ReviewsScreen = ({ setCurrentScreen, userReviews, userProfile, allServices, userType }) => (
  <div className="bg-gray-50 h-screen">
    <div className="bg-white p-6 shadow-sm">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-xl font-semibold">Reviews</h1>
          <p className="text-gray-600 text-sm">Your rating and feedback</p>
        </div>
        <button 
          onClick={() => setCurrentScreen('write-review')}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm"
        >
          Write Review
        </button>
      </div>
      
      <div className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg p-4 mt-4 text-white">
        <div className="flex items-center justify-between">
          <div>
            <div className="flex items-center">
              <span className="text-2xl font-bold">{userProfile.rating}</span>
              <div className="flex ml-2">
                {[1,2,3,4,5].map(star => (
                  <Star key={star} className="w-4 h-4 text-yellow-300 fill-current" />
                ))}
              </div>
            </div>
            <p className="text-sm opacity-90">{userProfile.reviewCount} reviews</p>
          </div>
          <div className="text-right">
            <p className="text-lg font-semibold">{userProfile.completedJobs}</p>
            <p className="text-sm opacity-90">Jobs completed</p>
          </div>
        </div>
      </div>
      
      <div className="flex space-x-2 mt-4">
        <button className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm">Received</button>
        <button className="bg-gray-200 text-gray-700 px-4 py-2 rounded-lg text-sm">Given</button>
      </div>
    </div>
    
    <div className="p-4 overflow-y-auto" style={{height: 'calc(100vh - 240px)'}}>
      <div className="space-y-4">
        {userReviews.received.map(review => (
          <div key={review.id} className="bg-white p-4 rounded-lg shadow-sm">
            <div className="flex justify-between items-start mb-3">
              <div className="flex items-center">
                <div className="w-10 h-10 bg-gray-300 rounded-full mr-3 flex items-center justify-center">
                  {review.reviewer_name.charAt(0)}
                </div>
                <div>
                  <h4 className="font-semibold">{review.reviewer_name}</h4>
                  <p className="text-xs text-gray-500">{review.date}</p>
                </div>
              </div>
              <div className="flex items-center">
                <span className="text-lg mr-2">{allServices.find(s => s.id === review.service_category)?.icon}</span>
                <div className="flex">
                  {[1,2,3,4,5].map(star => (
                    <Star key={star} className={`w-4 h-4 ${star <= review.rating ? 'text-yellow-400 fill-current' : 'text-gray-300'}`} />
                  ))}
                </div>
              </div>
            </div>
            <p className="text-sm text-gray-600 mb-2">{review.job_title}</p>
            <p className="text-gray-700">{review.comment}</p>
          </div>
        ))}
      </div>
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
        <button 
          onClick={() => setCurrentScreen('enhanced-messages')}
          className="flex flex-col items-center text-gray-400"
        >
          <MessageCircle className="w-5 h-5 mb-1" />
          <span className="text-xs">Messages</span>
        </button>
        <button className="flex flex-col items-center text-blue-600">
          <Star className="w-5 h-5 mb-1" />
          <span className="text-xs">Reviews</span>
        </button>
      </div>
    </div>
  </div>
);

export default ReviewsScreen;