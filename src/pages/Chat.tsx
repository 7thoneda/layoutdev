import React from 'react';
import { MessageCircle, Bot, Video } from 'lucide-react';

const Chat = () => {
  const recentChats = [
    {
      id: '1',
      name: 'Anonymous User',
      lastMessage: 'Hey! Nice talking to you 😊',
      time: '2 mins ago',
      avatar: '👤',
      isOnline: true
    },
    {
      id: '2',
      name: 'Smart Assistant',
      lastMessage: 'How can I help you today?',
      time: '1 hour ago',
      avatar: '🤖',
      isBot: true
    }
  ];

  return (
    <div className="min-h-screen bg-black pb-20 px-4">
      <div className="pt-12 pb-6">
        <h1 className="text-2xl font-bold mb-2">Chats</h1>
        <p className="text-gray-400">Your conversations</p>
      </div>

      {recentChats.length > 0 ? (
        <div className="space-y-3">
          {recentChats.map((chat, index) => (
            <div
              key={chat.id}
              className="glass-effect rounded-2xl p-4 flex items-center gap-3 hover:bg-white/10 transition-colors"
            >
              <div className="relative">
                <div className="w-12 h-12 bg-gradient-to-br from-pink-500 to-orange-500 rounded-full flex items-center justify-center text-xl">
                  {chat.avatar}
                </div>
                {chat.isOnline && (
                  <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 rounded-full border-2 border-black"></div>
                )}
              </div>
              
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <h3 className="font-semibold">{chat.name}</h3>
                  {chat.isBot && <Bot className="text-blue-500" size={16} />}
                </div>
                <p className="text-gray-400 text-sm">{chat.lastMessage}</p>
              </div>
              
              <div className="text-right">
                <p className="text-gray-500 text-xs mb-2">{chat.time}</p>
                <Video className="text-pink-500" size={20} />
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center h-64">
          <MessageCircle className="text-gray-600 mb-4" size={64} />
          <h3 className="text-xl font-semibold mb-2">No chats yet</h3>
          <p className="text-gray-400 text-center">
            Start a video call to begin chatting with new people
          </p>
        </div>
      )}
    </div>
  );
};

export default Chat;