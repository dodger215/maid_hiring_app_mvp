import React from 'react';

const ServiceSelectionScreen = ({ setCurrentScreen, serviceCategories }) => (
  <div className="p-6 h-screen bg-gray-50">
    <h2 className="text-xl font-semibold mb-4">Select Your Services</h2>
    <div className="space-y-4">
      {Object.entries(serviceCategories).map(([categoryKey, category]) => (
        <div key={categoryKey} className="bg-white p-4 rounded-lg">
          <h3 className="font-semibold">{category.name}</h3>
          {category.services.map(service => (
            <button 
              key={service.id}
              onClick={() => setCurrentScreen('signup')}
              className="block w-full text-left p-2 hover:bg-gray-100"
            >
              {service.icon} {service.name}
            </button>
          ))}
        </div>
      ))}
    </div>
  </div>
);

export default ServiceSelectionScreen;