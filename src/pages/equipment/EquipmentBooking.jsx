import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import { FiTruck, FiStar, FiMapPin, FiClock, FiCheckCircle } from 'react-icons/fi';
import { GiFarmTractor } from 'react-icons/gi';
import { useTranslation } from 'react-i18next';

// Fix for default leaflet icons in React
import L from 'leaflet';
import icon from 'leaflet/dist/images/marker-icon.png';
import iconShadow from 'leaflet/dist/images/marker-shadow.png';

let DefaultIcon = L.icon({
  iconUrl: icon,
  shadowUrl: iconShadow,
  iconSize: [25, 41],
  iconAnchor: [12, 41]
});
L.Marker.prototype.options.icon = DefaultIcon;

const mockProviders = [
  { id: 1, name: 'Murugan K.', type: 'Tractor', model: 'Mahindra 575 DI', rating: 4.8, trips: 142, distance: '2.5 km', eta: '10 mins', price: '₹400/hr', lat: 11.1300, lng: 78.6600 },
  { id: 2, name: 'Karthik S.', type: 'Harvester', model: 'John Deere W70', rating: 4.9, trips: 89, distance: '5.2 km', eta: '25 mins', price: '₹1200/hr', lat: 11.1250, lng: 78.6500 },
  { id: 3, name: 'Selvam V.', type: 'Tractor', model: 'Swaraj 744 FE', rating: 4.5, trips: 310, distance: '1.1 km', eta: '5 mins', price: '₹380/hr', lat: 11.1200, lng: 78.6550 },
  { id: 4, name: 'TN Agri Drones', type: 'Drone', model: 'DJI Agras T20', rating: 5.0, trips: 45, distance: '8.0 km', eta: '40 mins', price: '₹1500/acre', lat: 11.1400, lng: 78.6700 },
];

const EquipmentBooking = () => {
  const { t } = useTranslation();
  const [selectedType, setSelectedType] = useState('All');
  const [bookingState, setBookingState] = useState(null); // null, 'confirming', 'booked'
  const [selectedProvider, setSelectedProvider] = useState(null);

  const filterTypes = ['All', 'Tractor', 'Harvester', 'Drone'];

  const filteredProviders = selectedType === 'All' 
    ? mockProviders 
    : mockProviders.filter(p => p.type === selectedType);

  const handleBook = (provider) => {
    setSelectedProvider(provider);
    setBookingState('confirming');
    
    // Simulate API call for booking
    setTimeout(() => {
      setBookingState('booked');
    }, 2000);
  };

  const resetBooking = () => {
    setBookingState(null);
    setSelectedProvider(null);
  };

  return (
    <div className="flex flex-col lg:flex-row h-[calc(100vh-6rem)] md:h-[calc(100vh-5rem)] bg-gray-50 dark:bg-gray-900 rounded-3xl overflow-hidden shadow-sm border border-gray-200 dark:border-gray-800">
      
      {/* Left Panel - Booking Interface */}
      <div className="w-full lg:w-1/3 bg-white dark:bg-gray-800 flex flex-col z-10 shadow-xl overflow-y-auto">
        <div className="p-6 border-b border-gray-100 dark:border-gray-700">
          <h2 className="text-2xl font-bold text-gray-800 dark:text-white flex items-center gap-2">
            <GiFarmTractor className="text-green-500" /> {t('bookEquipment')}
          </h2>
          <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">{t('findBookSub')}</p>
          
          <div className="flex gap-2 mt-4 overflow-x-auto pb-2 scrollbar-hide">
            {filterTypes.map(type => (
              <button 
                key={type}
                onClick={() => setSelectedType(type)}
                className={`px-4 py-2 rounded-full text-sm font-semibold whitespace-nowrap transition-colors ${
                  selectedType === type 
                    ? 'bg-green-600 text-white' 
                    : 'bg-gray-100 text-gray-600 dark:bg-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
                }`}
              >
                {type}
              </button>
            ))}
          </div>
        </div>

        <div className="flex-1 p-4 space-y-4">
          <AnimatePresence mode="wait">
            {!bookingState && (
              <motion.div 
                key="list"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0, x: -50 }}
                className="space-y-4"
              >
                {filteredProviders.map(provider => (
                  <div key={provider.id} className="bg-gray-50 dark:bg-gray-900/50 p-4 rounded-2xl border border-gray-100 dark:border-gray-700 hover:border-green-500 transition-colors cursor-pointer" onClick={() => setSelectedProvider(provider)}>
                    <div className="flex justify-between items-start">
                      <div className="flex items-center gap-3">
                        <div className="bg-green-100 dark:bg-green-900/40 p-3 rounded-full text-green-600 dark:text-green-400">
                          {provider.type === 'Tractor' ? <GiFarmTractor size={24}/> : <FiTruck size={24}/>}
                        </div>
                        <div>
                          <h4 className="font-bold text-gray-900 dark:text-white">{provider.type} - {provider.model}</h4>
                          <p className="text-sm text-gray-500 dark:text-gray-400">{provider.name}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-gray-900 dark:text-white">{provider.price}</p>
                      </div>
                    </div>
                    
                    <div className="flex items-center justify-between mt-4 text-sm text-gray-600 dark:text-gray-400">
                      <div className="flex items-center gap-1">
                        <FiStar className="text-yellow-500 fill-current" /> {provider.rating} ({provider.trips} trips)
                      </div>
                      <div className="flex items-center gap-1">
                        <FiMapPin /> {provider.distance}
                      </div>
                      <div className="flex items-center gap-1">
                        <FiClock /> {provider.eta}
                      </div>
                    </div>
                    
                    <button 
                      onClick={(e) => { e.stopPropagation(); handleBook(provider); }}
                      className="w-full mt-4 bg-green-600 hover:bg-green-700 text-white font-bold py-2 rounded-xl transition-colors"
                    >
                      {t('bookNow')}
                    </button>
                  </div>
                ))}
              </motion.div>
            )}

            {bookingState === 'confirming' && selectedProvider && (
              <motion.div 
                key="confirming"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-center justify-center h-full space-y-4 py-12"
              >
                <div className="w-16 h-16 border-4 border-green-200 border-t-green-600 rounded-full animate-spin"></div>
                <h3 className="text-xl font-bold text-gray-800 dark:text-white">{t('connectingWith')} {selectedProvider.name}...</h3>
                <p className="text-gray-500">{t('waitConfirm')}</p>
              </motion.div>
            )}

            {bookingState === 'booked' && selectedProvider && (
              <motion.div 
                key="booked"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex flex-col items-center text-center h-full space-y-4 py-12"
              >
                <FiCheckCircle className="text-6xl text-green-500" />
                <h3 className="text-2xl font-bold text-gray-800 dark:text-white">{t('bookingConfirmed')}</h3>
                <p className="text-gray-500 dark:text-gray-400">
                  {selectedProvider.name} {t('isOnTheWay')}
                </p>
                <div className="bg-gray-100 dark:bg-gray-700 p-4 rounded-2xl w-full mt-4">
                  <p className="text-sm text-gray-500 dark:text-gray-400">{t('estimatedArrival')}</p>
                  <p className="text-3xl font-black text-gray-900 dark:text-white my-2">{selectedProvider.eta}</p>
                  <p className="text-sm font-semibold text-gray-700 dark:text-gray-300">{selectedProvider.model}</p>
                </div>
                <button 
                  onClick={resetBooking}
                  className="mt-6 w-full bg-gray-200 hover:bg-gray-300 dark:bg-gray-700 dark:hover:bg-gray-600 text-gray-800 dark:text-white font-bold py-3 rounded-xl transition-colors"
                >
                  {t('done')}
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Right Panel - Map */}
      <div className="w-full lg:w-2/3 h-[50vh] lg:h-full relative z-0">
        <MapContainer center={[11.1271, 78.6569]} zoom={9} style={{ height: '100%', width: '100%' }}>
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          {filteredProviders.map(provider => (
            <Marker key={provider.id} position={[provider.lat, provider.lng]}>
              <Popup>
                <strong>{provider.name}</strong><br/>
                {provider.type} - {provider.price}<br/>
                ETA: {provider.eta}
              </Popup>
            </Marker>
          ))}
        </MapContainer>
      </div>

    </div>
  );
};

export default EquipmentBooking;
