
import React, { useState, useEffect } from 'react';
import Hero from './components/Hero';
import Shayari from './components/Shayari';
import Surprise from './components/Surprise';
import GiftBox from './components/GiftBox';
import MessageInput from './components/MessageInput';
import FriendshipMeter from './components/FriendshipMeter';
import Countdown from './components/Countdown';
import MusicPlayer from './components/MusicPlayer';
import Footer from './components/Footer';
import FloatingElements from './components/FloatingElements';

const App: React.FC = () => {
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    const handleEsc = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setShowModal(false);
      }
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, []);

  return (
    <div className="relative min-h-screen selection:bg-pink-300 selection:text-white overflow-hidden pb-10">
      <MusicPlayer />
      <FloatingElements />

      <main className="container mx-auto px-4 py-8 relative z-20 space-y-24 md:space-y-32">
        <Hero />
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <Countdown />
          <FriendshipMeter />
        </div>

        <Shayari />
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <GiftBox />
          <MessageInput />
        </div>

        <Surprise onOpen={() => setShowModal(true)} />
      </main>

      <Footer />

      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm animate-in fade-in duration-300">
          <div 
            className="bg-white rounded-3xl p-8 max-w-sm w-full shadow-2xl relative text-center border-4 border-[#35a2ff] transform animate-in zoom-in-95 duration-300"
            onClick={(e) => e.stopPropagation()}
          >
            <button 
              onClick={() => setShowModal(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 text-2xl"
            >
              &times;
            </button>
            <div className="text-6xl mb-4">🌹</div>
            <h2 className="font-cartoon text-3xl text-[#e91e63] mb-4">Happy Rose Day ❤️</h2>
            <p className="text-xl text-gray-700 leading-relaxed font-semibold">
              Tum meri life ki sabse pyari dost ho. 
              <br />
              <span className="text-sm italic mt-2 block text-[#35a2ff]">- Nobita</span>
            </p>
            <button 
              onClick={() => setShowModal(false)}
              className="mt-6 px-8 py-2 bg-[#35a2ff] text-white rounded-full font-bold hover:bg-[#2884d4] transition-colors shadow-lg"
            >
              Close
            </button>
            <div className="absolute -top-10 -left-10 text-4xl animate-bounce">🎈</div>
            <div className="absolute -bottom-10 -right-10 text-4xl animate-bounce" style={{ animationDelay: '0.5s' }}>🎁</div>
          </div>
          <div className="absolute inset-0 -z-10" onClick={() => setShowModal(false)} />
        </div>
      )}
    </div>
  );
};

export default App;
