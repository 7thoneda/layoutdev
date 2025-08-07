import React, { useState } from 'react';
import { ArrowLeft, MapPin, Zap, Heart, X } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { useNavigate } from 'react-router-dom';

const Profile = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  // Sample data matching the image
  const profileData = {
    name: user?.name || "Shafa Asadel",
    age: 20,
    distance: "2 km away",
    commonInterests: 4,
    bio: "Music enthusiast, always on the lookout for new tunes and ready to share playlists. Let's discover new sounds and enjoy the rhythm of life! ❤️",
    aboutMe: [
      { icon: "👩", label: "Woman", color: "bg-purple-100 text-purple-600" },
      { icon: "🎵", label: "Muslims", color: "bg-yellow-100 text-yellow-600" },
      { icon: "♉", label: "Taurus", color: "bg-purple-100 text-purple-600" },
      { icon: "🚫", label: "Never", color: "bg-gray-100 text-gray-600" },
      { icon: "🍺", label: "Sometimes", color: "bg-yellow-100 text-yellow-600" }
    ],
    interests: [
      { label: "Pop Punk", color: "bg-pink-500" },
      { label: "Coffee", color: "bg-pink-500" },
      { label: "Boxing", color: "bg-red-500" },
      { label: "Fifa Mobile", color: "bg-gray-800" },
      { label: "Real Madrid", color: "bg-blue-500" }
    ],
    image: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=400&h=600&fit=crop"
  };

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Status Bar */}
      <div className="flex justify-between items-center px-6 py-3 bg-white">
        <span className="font-semibold">9:41</span>
        <div className="flex items-center gap-1">
          <div className="flex gap-1">
            <div className="w-1 h-3 bg-black rounded-full"></div>
            <div className="w-1 h-3 bg-black rounded-full"></div>
            <div className="w-1 h-3 bg-black rounded-full"></div>
            <div className="w-1 h-3 bg-gray-300 rounded-full"></div>
          </div>
          <div className="ml-2">📶</div>
          <div className="ml-1">🔋</div>
        </div>
      </div>

      {/* Main Profile Card */}
      <div className="px-4 pt-4">
        <div className="relative bg-white rounded-3xl overflow-hidden shadow-lg">
          {/* Profile Image */}
          <div className="relative h-96">
            <img
              src={profileData.image}
              alt="Profile"
              className="w-full h-full object-cover"
            />
            
            {/* Gradient Overlay */}
            <div className="absolute inset-0 profile-card"></div>
            
            {/* Back Button */}
            <button
              onClick={() => navigate(-1)}
              className="absolute top-4 left-4 w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center"
            >
              <ArrowLeft className="text-white" size={20} />
            </button>

            {/* Profile Info Overlay */}
            <div className="absolute bottom-4 left-4 right-4">
              <h1 className="text-white text-2xl font-bold mb-2">
                {profileData.name}, {profileData.age}
              </h1>
              
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-1 text-white/90 text-sm">
                  <MapPin size={14} className="text-red-400" />
                  <span>{profileData.distance}</span>
                </div>
                <div className="flex items-center gap-1 text-white/90 text-sm">
                  <Zap size={14} className="text-yellow-400" />
                  <span>{profileData.commonInterests} Common Interest</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bio Section */}
      <div className="px-4 mt-4">
        <div className="bg-white rounded-2xl p-4 shadow-sm">
          <h2 className="text-lg font-semibold text-gray-800 mb-3">Bio</h2>
          <p className="text-gray-600 text-sm leading-relaxed">
            {profileData.bio}
          </p>
        </div>
      </div>

      {/* About Me Section */}
      <div className="px-4 mt-4">
        <div className="bg-white rounded-2xl p-4 shadow-sm">
          <h2 className="text-lg font-semibold text-gray-800 mb-3">About Me</h2>
          <div className="grid grid-cols-2 gap-3">
            {profileData.aboutMe.map((item, index) => (
              <div
                key={index}
                className={`${item.color} px-3 py-2 rounded-xl flex items-center gap-2`}
              >
                <span className="text-lg">{item.icon}</span>
                <span className="text-sm font-medium">{item.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Interests Section */}
      <div className="px-4 mt-4 pb-24">
        <div className="bg-white rounded-2xl p-4 shadow-sm">
          <h2 className="text-lg font-semibold text-gray-800 mb-3">Interest</h2>
          <div className="flex flex-wrap gap-2">
            {profileData.interests.map((interest, index) => (
              <div
                key={index}
                className={`${interest.color} text-white px-4 py-2 rounded-full flex items-center gap-2`}
              >
                <span className="text-sm font-medium">{interest.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Action Buttons */}
      <div className="fixed bottom-8 left-1/2 transform -translate-x-1/2 flex items-center gap-4">
        <button className="w-14 h-14 bg-white rounded-full shadow-lg flex items-center justify-center">
          <X className="text-gray-400" size={24} />
        </button>
        <button className="w-16 h-16 bg-pink-500 rounded-full shadow-lg flex items-center justify-center">
          <Heart className="text-white fill-current" size={28} />
        </button>
      </div>
    </div>
  );
};

export default Profile;