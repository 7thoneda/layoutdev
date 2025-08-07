import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Camera, MapPin, Heart } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';

const Onboarding = () => {
  const navigate = useNavigate();
  const { updateProfile } = useAuth();
  const [currentStep, setCurrentStep] = useState(0);
  const [formData, setFormData] = useState({
    photos: [] as string[],
    bio: '',
    interests: [] as string[],
    aboutMe: {
      gender: '',
      religion: '',
      zodiac: '',
      drinking: '',
      smoking: ''
    }
  });

  const availableInterests = [
    'Pop Punk', 'Coffee', 'Boxing', 'Fifa Mobile', 'Real Madrid',
    'Music', 'Travel', 'Photography', 'Movies', 'Books',
    'Fitness', 'Cooking', 'Dancing', 'Art', 'Gaming'
  ];

  const steps = [
    {
      title: "Add Your Photos",
      subtitle: "Show your best self with up to 6 photos",
      component: PhotoStep
    },
    {
      title: "Tell Us About You",
      subtitle: "Share what makes you unique",
      component: AboutStep
    },
    {
      title: "Write Your Bio",
      subtitle: "Let others know what you're looking for",
      component: BioStep
    },
    {
      title: "Choose Your Interests",
      subtitle: "Pick things you love to find better matches",
      component: InterestsStep
    }
  ];

  function PhotoStep() {
    return (
      <div className="space-y-4">
        <div className="grid grid-cols-3 gap-3">
          {[...Array(6)].map((_, index) => (
            <div
              key={index}
              className="aspect-square bg-gray-200 rounded-2xl flex items-center justify-center border-2 border-dashed border-gray-300"
            >
              {formData.photos[index] ? (
                <img
                  src={formData.photos[index]}
                  alt={`Photo ${index + 1}`}
                  className="w-full h-full object-cover rounded-2xl"
                />
              ) : (
                <Camera className="text-gray-400" size={24} />
              )}
            </div>
          ))}
        </div>
        <button
          onClick={() => {
            // Simulate adding a photo
            const samplePhotos = [
              'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=400',
              'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400'
            ];
            setFormData(prev => ({
              ...prev,
              photos: [...prev.photos, samplePhotos[prev.photos.length]].slice(0, 6)
            }));
          }}
          className="w-full bg-pink-500 text-white py-3 rounded-2xl font-semibold"
        >
          Add Photo
        </button>
      </div>
    );
  }

  function AboutStep() {
    const options = {
      gender: [
        { icon: "👩", label: "Woman" },
        { icon: "👨", label: "Man" },
        { icon: "🏳️‍⚧️", label: "Non-binary" }
      ],
      religion: [
        { icon: "🕌", label: "Muslim" },
        { icon: "✝️", label: "Christian" },
        { icon: "🕉️", label: "Hindu" },
        { icon: "☸️", label: "Buddhist" },
        { icon: "✡️", label: "Jewish" },
        { icon: "🤷", label: "Other" }
      ],
      zodiac: [
        { icon: "♈", label: "Aries" },
        { icon: "♉", label: "Taurus" },
        { icon: "♊", label: "Gemini" },
        { icon: "♋", label: "Cancer" },
        { icon: "♌", label: "Leo" },
        { icon: "♍", label: "Virgo" }
      ],
      drinking: [
        { icon: "🚫", label: "Never" },
        { icon: "🍺", label: "Sometimes" },
        { icon: "🍷", label: "Often" }
      ],
      smoking: [
        { icon: "🚫", label: "Never" },
        { icon: "🚬", label: "Sometimes" },
        { icon: "💨", label: "Often" }
      ]
    };

    return (
      <div className="space-y-6">
        {Object.entries(options).map(([key, values]) => (
          <div key={key}>
            <h3 className="text-lg font-semibold mb-3 capitalize">{key}</h3>
            <div className="grid grid-cols-2 gap-2">
              {values.map((option) => (
                <button
                  key={option.label}
                  onClick={() => setFormData(prev => ({
                    ...prev,
                    aboutMe: { ...prev.aboutMe, [key]: option.label }
                  }))}
                  className={`p-3 rounded-xl border-2 flex items-center gap-2 ${
                    formData.aboutMe[key as keyof typeof formData.aboutMe] === option.label
                      ? 'border-pink-500 bg-pink-50'
                      : 'border-gray-200 bg-white'
                  }`}
                >
                  <span className="text-lg">{option.icon}</span>
                  <span className="text-sm font-medium">{option.label}</span>
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>
    );
  }

  function BioStep() {
    return (
      <div className="space-y-4">
        <textarea
          value={formData.bio}
          onChange={(e) => setFormData(prev => ({ ...prev, bio: e.target.value.slice(0, 500) }))}
          placeholder="Tell others about yourself, your interests, and what you're looking for..."
          className="w-full h-40 p-4 border-2 border-gray-200 rounded-2xl resize-none focus:border-pink-500 focus:outline-none"
          rows={6}
        />
        <div className="text-right text-sm text-gray-500">
          {formData.bio.length}/500 characters
        </div>
      </div>
    );
  }

  function InterestsStep() {
    const toggleInterest = (interest: string) => {
      setFormData(prev => ({
        ...prev,
        interests: prev.interests.includes(interest)
          ? prev.interests.filter(i => i !== interest)
          : [...prev.interests, interest].slice(0, 10)
      }));
    };

    return (
      <div className="space-y-4">
        <p className="text-gray-600 text-sm">Select up to 10 interests</p>
        <div className="flex flex-wrap gap-2">
          {availableInterests.map((interest) => (
            <button
              key={interest}
              onClick={() => toggleInterest(interest)}
              className={`px-4 py-2 rounded-full border-2 text-sm font-medium ${
                formData.interests.includes(interest)
                  ? 'border-pink-500 bg-pink-500 text-white'
                  : 'border-gray-200 bg-white text-gray-700'
              }`}
            >
              {interest}
            </button>
          ))}
        </div>
        <p className="text-sm text-gray-500">
          Selected: {formData.interests.length}/10
        </p>
      </div>
    );
  }

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      // Complete onboarding
      updateProfile({
        photos: formData.photos,
        bio: formData.bio,
        interests: formData.interests
      });
      navigate('/');
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const CurrentStepComponent = steps[currentStep].component;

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

      {/* Progress Bar */}
      <div className="px-6 py-4 bg-white">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm text-gray-500">Step {currentStep + 1} of {steps.length}</span>
          <span className="text-sm text-gray-500">{Math.round(((currentStep + 1) / steps.length) * 100)}%</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div
            className="bg-pink-500 h-2 rounded-full transition-all duration-300"
            style={{ width: `${((currentStep + 1) / steps.length) * 100}%` }}
          ></div>
        </div>
      </div>

      {/* Content */}
      <div className="px-6 py-6">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-gray-800 mb-2">
            {steps[currentStep].title}
          </h1>
          <p className="text-gray-600">
            {steps[currentStep].subtitle}
          </p>
        </div>

        <CurrentStepComponent />
      </div>

      {/* Bottom Navigation */}
      <div className="fixed bottom-0 left-0 right-0 bg-white p-6 border-t border-gray-200">
        <div className="flex gap-3">
          {currentStep > 0 && (
            <button
              onClick={handleBack}
              className="flex-1 bg-gray-200 text-gray-700 py-3 rounded-2xl font-semibold"
            >
              Back
            </button>
          )}
          <button
            onClick={handleNext}
            className="flex-1 bg-pink-500 text-white py-3 rounded-2xl font-semibold flex items-center justify-center gap-2"
          >
            {currentStep === steps.length - 1 ? 'Complete' : 'Next'}
            <ArrowRight size={20} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default Onboarding;