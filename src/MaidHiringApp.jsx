import React, { useState } from 'react';
import SplashScreen from './SplashScreen';
import WelcomeScreen from './WelcomeScreen';
import ServiceSelectionScreen from './ServiceSelectionScreen';
import SignupScreen from './SignupScreen';
import LoginScreen from './LoginScreen';
import EmployerDashboard from './EmployerDashboard';
import ServiceProviderDashboard from './ServiceProviderDashboard';
import EnhancedMessagesScreen from './EnhancedMessagesScreen';
import ReviewsScreen from './ReviewsScreen';
import EnhancedProfileScreen from './EnhancedProfileScreen';

const MaidHiringApp = () => {
  const [currentScreen, setCurrentScreen] = useState('splash');
  const [userType, setUserType] = useState('');
  const [searchQuery, setSearchQuery] = useState('');

  // Data that needs to be shared across components
  const [selectedJob, setSelectedJob] = useState(null);
  const [applicationMessage, setApplicationMessage] = useState('');
  const [selectedApplication, setSelectedApplication] = useState(null);
  const [selectedServiceCategory, setSelectedServiceCategory] = useState('all');
  const [newMessage, setNewMessage] = useState('');
  const [reviewRating, setReviewRating] = useState(0);
  const [reviewText, setReviewText] = useState('');

  // Service categories organized by main categories
  const jobs = [
    {
      id: 1,
      title: "Weekly House Cleaning",
      description: "Need reliable cleaner for 2-bedroom apartment. Basic cleaning tasks including bathrooms, kitchen, living areas.",
      location: "Accra, East Legon",
      budget: 540,
      schedule: "Mondays, 2-3 hours",
      employer: "Sarah Johnson",
      employer_id: 1,
      rating: 4.8,
      created_at: "2 hours ago",
      status: "open",
      service_category: "cleaning"
    },
    {
      id: 2,
      title: "Elderly Care Assistant",
      description: "Looking for compassionate caregiver for my 78-year-old mother. Light assistance with daily activities, medication reminders, companionship.",
      location: "Kumasi, Asokwa",
      budget: 960,
      schedule: "Weekdays, 4 hours",
      employer: "Mike Chen",
      employer_id: 2,
      rating: 4.9,
      created_at: "4 hours ago",
      status: "open",
      service_category: "elderly_care"
    },
    {
      id: 3,
      title: "Garden Maintenance",
      description: "Need help maintaining large backyard garden. Weeding, watering, pruning, and general garden care. Experience with plants preferred.",
      location: "Tema, Community 25",
      budget: 720,
      schedule: "Weekends, 3 hours",
      employer: "Lisa Williams",
      employer_id: 3,
      rating: 4.7,
      created_at: "6 hours ago",
      status: "open",
      service_category: "gardening"
    },
    {
      id: 4,
      title: "Baby Sitting Services",
      description: "Looking for reliable babysitter for 2 children (ages 3 and 6). Evening care, light meals, bedtime routine.",
      location: "Takoradi, Market Circle",
      budget: 600,
      schedule: "Friday evenings, 4 hours",
      employer: "Jennifer Davis",
      employer_id: 4,
      rating: 4.6,
      created_at: "8 hours ago",
      status: "open",
      service_category: "babysitting"
    },
    {
      id: 5,
      title: "Laundry & Ironing Service",
      description: "Need help with weekly laundry, washing, drying, folding, and ironing. Family of 4, regular weekly service.",
      location: "Cape Coast, University Area",
      budget: 420,
      schedule: "Wednesdays, 2 hours",
      employer: "Robert Wilson",
      employer_id: 5,
      rating: 4.5,
      created_at: "1 day ago",
      status: "open",
      service_category: "laundry"
    }
  ];

  const applications = [
    {
      id: 1,
      job_id: 1,
      job_title: "Weekly House Cleaning",
      maid_name: "Maria Rodriguez",
      maid_id: 101,
      experience: "5 years experience",
      rate: "GH₵180/hour",
      rating: 4.9,
      message: "Hi! I have 5 years of residential cleaning experience. I'm very reliable and have excellent references. I'm available on Mondays and would love to discuss this position with you.",
      status: "pending",
      created_at: "1 hour ago",
      service_category: "cleaning"
    },
    {
      id: 2,
      job_id: 2,
      job_title: "Elderly Care Assistant",
      maid_name: "Nancy Thompson",
      maid_id: 102,
      experience: "8 years experience",
      rate: "GH₵216/hour",
      rating: 4.8,
      message: "Hello! I'm a certified nursing assistant with 8 years of elderly care experience. I'm patient, caring, and experienced with medication management.",
      status: "pending",
      created_at: "2 hours ago",
      service_category: "elderly_care"
    },
    {
      id: 3,
      job_id: 4,
      job_title: "Baby Sitting Services",
      maid_name: "Emma Johnson",
      maid_id: 103,
      experience: "3 years experience",
      rate: "GH₵144/hour",
      rating: 4.7,
      message: "Hi! I love working with children and have 3 years of babysitting experience. I'm CPR certified and great with bedtime routines.",
      status: "pending",
      created_at: "3 hours ago",
      service_category: "babysitting"
    }
  ];

  const myApplications = [
    {
      id: 1,
      job_id: 1,
      job_title: "Weekly House Cleaning",
      employer_name: "Sarah Johnson",
      budget: 540,
      location: "Accra, East Legon",
      status: "pending",
      applied_date: "2 hours ago",
      message: "Hi! I have 5 years of residential cleaning experience...",
      service_category: "cleaning"
    },
    {
      id: 2,
      job_id: 3,
      job_title: "Garden Maintenance",
      employer_name: "Lisa Williams",
      budget: 720,
      location: "Tema, Community 25",
      status: "accepted",
      applied_date: "1 day ago",
      message: "I would love to help with your garden care...",
      service_category: "gardening"
    },
    {
      id: 3,
      job_id: 4,
      job_title: "Baby Sitting Services",
      employer_name: "Jennifer Davis",
      budget: 600,
      location: "Takoradi, Market Circle",
      status: "rejected",
      applied_date: "3 days ago",
      message: "I have experience with children and am CPR certified...",
      service_category: "babysitting"
    }
  ];

  const conversations = [
    {
      id: 1,
      other_user: "Maria Rodriguez",
      other_user_type: "service_provider",
      other_user_avatar: "👩‍🦱",
      last_message: "Yes, Saturday works perfectly! What time would be convenient for you?",
      last_message_time: "3:45 PM",
      unread_count: 1,
      job_title: "Weekly House Cleaning",
      service_category: "cleaning",
      online: true
    },
    {
      id: 2,
      other_user: "Nancy Thompson",
      other_user_type: "service_provider",
      other_user_avatar: "👩‍⚕",
      last_message: "I have experience with elderly care and medication management. When can we meet?",
      last_message_time: "Yesterday",
      unread_count: 0,
      job_title: "Elderly Care Assistant",
      service_category: "elderly_care",
      online: false
    },
    {
      id: 3,
      other_user: "Sarah Johnson",
      other_user_type: "employer",
      other_user_avatar: "👩‍💼",
      last_message: "Great! I'll see you on Tuesday then. Thank you!",
      last_message_time: "2 days ago",
      unread_count: 0,
      job_title: "Garden Maintenance",
      service_category: "gardening",
      online: true
    },
    {
      id: 4,
      other_user: "Emma Johnson",
      other_user_type: "service_provider", 
      other_user_avatar: "👩‍🏫",
      last_message: "The children were wonderful! Same time next week?",
      last_message_time: "3 days ago",
      unread_count: 2,
      job_title: "Baby Sitting Services",
      service_category: "babysitting",
      online: false
    }
  ];

  const messageHistory = [
    { id: 1, sender_id: 101, sender_name: 'Maria', text: 'Hi! Thank you for considering my application. When would be a good time to discuss the position?', timestamp: '2:30 PM', is_mine: false },
    { id: 2, sender_id: 1, sender_name: 'You', text: 'Hello Maria! I reviewed your application and I\'m interested. Are you available this Saturday for a brief meeting?', timestamp: '3:15 PM', is_mine: true },
    { id: 3, sender_id: 101, sender_name: 'Maria', text: 'Yes, Saturday works perfectly! What time would be convenient for you?', timestamp: '3:45 PM', is_mine: false },
    { id: 4, sender_id: 1, sender_name: 'You', text: 'How about 10 AM? We can meet at a coffee shop near my place.', timestamp: '4:00 PM', is_mine: true },
    { id: 5, sender_id: 101, sender_name: 'Maria', text: 'Perfect! Could you send me the address? Also, should I bring any documents?', timestamp: '4:05 PM', is_mine: false },
    { id: 6, sender_id: 1, sender_name: 'You', text: 'Sure! The address is 123 East Legon Road. Just bring your ID and any references you have.', timestamp: '4:10 PM', is_mine: true }
  ];

  const userProfile = {
    name: userType === 'employer' ? "Sarah Johnson" : "Maria Rodriguez",
    email: userType === 'employer' ? "sarah.j@email.com" : "maria.r@email.com",
    phone: userType === 'employer' ? "+233 24 123 4567" : "+233 54 987 6543",
    location: userType === 'employer' ? "Accra, East Legon" : "Greater Accra Region",
    rating: userType === 'employer' ? 4.8 : 4.9,
    reviewCount: userType === 'employer' ? 12 : 28,
    joinDate: "January 2024",
    avatar: userType === 'employer' ? "👩‍💼" : "👩‍🦱",
    bio: userType === 'employer' ? "Busy professional looking for reliable home services" : "Experienced service provider with excellent customer reviews",
    homeDetails: "2-bedroom apartment, pet-friendly",
    experience: "5 years",
    hourlyRate: "GH₵180-240",
    serviceAreas: "East Legon, Airport, Cantonments, Labone",
    services: userType === 'service_provider' ? ["House Cleaning", "Laundry Services"] : [],
    completedJobs: userType === 'service_provider' ? 45 : 8,
    responseTime: userType === 'service_provider' ? "Usually responds within 1 hour" : "Usually responds within 2 hours"
  };

  // Reviews data
  const userReviews = {
    received: [
      {
        id: 1,
        reviewer_name: "Sarah Johnson",
        reviewer_type: "employer",
        rating: 5,
        comment: "Maria did an excellent job cleaning my apartment. Very thorough and professional. Highly recommend!",
        job_title: "Weekly House Cleaning",
        date: "2 days ago",
        service_category: "cleaning"
      },
      {
        id: 2,
        reviewer_name: "Mike Chen",
        reviewer_type: "employer", 
        rating: 4,
        comment: "Good work on the garden maintenance. Plants look much healthier now. Will book again.",
        job_title: "Garden Maintenance",
        date: "1 week ago",
        service_category: "gardening"
      },
      {
        id: 3,
        reviewer_name: "Lisa Williams",
        reviewer_type: "employer",
        rating: 5,
        comment: "Amazing babysitter! Kids loved her and she was very responsible. Thank you!",
        job_title: "Baby Sitting Services",
        date: "2 weeks ago", 
        service_category: "babysitting"
      }
    ],
    given: [
      {
        id: 1,
        reviewee_name: "Sarah Johnson",
        reviewee_type: "employer",
        rating: 5,
        comment: "Very clear instructions and friendly employer. House was well organized and easy to clean.",
        job_title: "Weekly House Cleaning",
        date: "2 days ago",
        service_category: "cleaning"
      },
      {
        id: 2,
        reviewee_name: "Jennifer Davis",
        reviewee_type: "employer",
        rating: 4,
        comment: "Nice family, children were well-behaved. Clear expectations and good communication.",
        job_title: "Baby Sitting Services", 
        date: "1 month ago",
        service_category: "babysitting"
      }
    ]
  };
  // Screen Router
  const renderScreen = () => {
    switch(currentScreen) {
      case 'splash': 
        return <SplashScreen setCurrentScreen={setCurrentScreen} />;
      case 'welcome': 
        return <WelcomeScreen setCurrentScreen={setCurrentScreen} setUserType={setUserType} />;
      case 'service-selection': 
        return <ServiceSelectionScreen setCurrentScreen={setCurrentScreen} serviceCategories={serviceCategories} />;
      case 'signup': 
        return <SignupScreen setCurrentScreen={setCurrentScreen} userType={userType} />;
      case 'login': 
        return <LoginScreen setCurrentScreen={setCurrentScreen} setUserType={setUserType} />;
      case 'employer-dashboard': 
        return <EmployerDashboard setCurrentScreen={setCurrentScreen} applications={applications} />;
      case 'service-provider-dashboard': 
        return <ServiceProviderDashboard 
          setCurrentScreen={setCurrentScreen} 
          jobs={jobs} 
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
        />;
      case 'enhanced-messages': 
        return <EnhancedMessagesScreen 
          setCurrentScreen={setCurrentScreen} 
          conversations={conversations}
          allServices={allServices}
          userType={userType}
          userProfile={userProfile}
        />;
      case 'reviews': 
        return <ReviewsScreen 
          setCurrentScreen={setCurrentScreen} 
          userReviews={userReviews}
          userProfile={userProfile}
          allServices={allServices}
          userType={userType}
        />;
      case 'enhanced-profile': 
        return <EnhancedProfileScreen 
          setCurrentScreen={setCurrentScreen} 
          userProfile={userProfile}
          userType={userType}
          allServices={allServices}
        />;
      default: 
        return <SplashScreen setCurrentScreen={setCurrentScreen} />;
    }
  };

  return (
    <div className="max-w-sm mx-auto bg-gray-100 shadow-2xl overflow-hidden p-0 w-100">
      <div className="bg-black text-white text-center py-0 text-xs">
        📱 ServiceConnect MVP - Home Services Platform
      </div>
      {renderScreen()}
    </div>
  );
};

export default MaidHiringApp;