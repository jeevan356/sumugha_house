import React, { useState } from 'react';
import { MessageCircle, X, Send } from 'lucide-react';

// Predefined responses for the chatbot
const getBotResponse = (userMessage: string): string => {
  const message = userMessage.toLowerCase();
  
  if (message.includes('rent') || message.includes('price') || message.includes('cost')) {
    return "For rental pricing and availability details, please contact Mr. Balaji Srinivasan directly through our contact section. He'll provide you with current rates and terms.";
  }
  
  if (message.includes('bedroom') || message.includes('room')) {
    return "SUMUGHA HOUSE features 3 spacious bedrooms: a ground floor master bedroom, two first-floor bedrooms, and a beautiful mezzanine floor bedroom. Each room is elegantly designed with modern amenities.";
  }
  
  if (message.includes('bathroom') || message.includes('bath')) {
    return "The property has 2 well-appointed bathrooms with modern fixtures and elegant finishes, designed for comfort and convenience.";
  }
  
  if (message.includes('kitchen')) {
    return "The kitchen is a chef's dream with modern appliances, ample counter space, and beautiful cabinetry. It's perfect for both everyday cooking and entertaining guests.";
  }
  
  if (message.includes('location') || message.includes('address') || message.includes('where')) {
    return "SUMUGHA HOUSE is located at House No. 1619, Ramakrishna Nagar, Mysore, Karnataka. It's in a prestigious and well-connected area of the city.";
  }
  
  if (message.includes('amenities') || message.includes('features')) {
    return "The property features modern amenities including spacious rooms, elegant interiors, a beautiful pooja room, well-designed living spaces, and is located in a prime area with excellent connectivity.";
  }
  
  if (message.includes('available') || message.includes('availability')) {
    return "For current availability status, please contact Mr. Balaji Srinivasan directly. He manages the property and can provide you with the most up-to-date information.";
  }
  
  if (message.includes('contact') || message.includes('phone') || message.includes('email')) {
    return "You can contact the property manager Mr. Balaji Srinivasan at +91 98765 43210 or use our contact form to send him a pre-formatted email inquiry.";
  }
  
  if (message.includes('tour') || message.includes('visit') || message.includes('viewing')) {
    return "To schedule a private tour of SUMUGHA HOUSE, please contact Mr. Balaji Srinivasan through our contact section. He'll be happy to arrange a convenient viewing time for you.";
  }
  
  if (message.includes('hello') || message.includes('hi') || message.includes('hey')) {
    return "Hello! Welcome to SUMUGHA HOUSE. I'm here to help you learn about this beautiful property. What would you like to know about the house?";
  }
  
  if (message.includes('thank')) {
    return "You're very welcome! If you have any other questions about SUMUGHA HOUSE, feel free to ask. I'm here to help!";
  }
  
  // Default response
  return "That's a great question! For detailed information about SUMUGHA HOUSE, I recommend contacting Mr. Balaji Srinivasan directly through our contact section. He can provide you with comprehensive details about the property.";
};

const Chatbot: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      id: 1,
      text: "✨ Welcome to SUMUGHA HOUSE! ✨ I can answer questions about this magnificent property, its features, and availability. How can I help you today?",
      isBot: true
    }
  ]);
  const [inputMessage, setInputMessage] = useState('');

  const toggleChat = () => {
    setIsOpen(!isOpen);
  };

  const sendMessage = () => {
    if (!inputMessage.trim()) return;

    const newMessage = {
      id: messages.length + 1,
      text: inputMessage,
      isBot: false
    };

    setMessages([...messages, newMessage]);
    setInputMessage('');

    // Generate bot response
    setTimeout(() => {
      const botResponse = {
        id: messages.length + 2,
        text: getBotResponse(inputMessage),
        isBot: true
      };
      setMessages(prev => [...prev, botResponse]);
    }, 800);
  };

  return (
    <>
      {/* Chat Button */}
      <button
        onClick={toggleChat}
        className={`fixed bottom-6 right-6 z-50 w-16 h-16 rounded-full shadow-2xl transition-all duration-300 transform hover:scale-110 ${
          isOpen 
            ? 'bg-gradient-to-r from-gray-600 to-gray-700 hover:from-gray-700 hover:to-gray-800' 
            : 'bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 animate-pulse'
        } text-white flex items-center justify-center`}
      >
        {isOpen ? <X size={28} /> : <MessageCircle size={28} />}
      </button>

      {/* Chat Window */}
      {isOpen && (
        <div className="fixed bottom-24 right-6 z-50 w-96 h-[500px] bg-white rounded-2xl shadow-2xl border border-purple-200 overflow-hidden">
          {/* Header */}
          <div className="bg-gradient-to-r from-purple-600 to-blue-600 text-white p-5">
            <h3 className="font-bold text-lg">🏡 SUMUGHA HOUSE Assistant</h3>
            <p className="text-sm text-purple-100">Ask me anything about this beautiful property!</p>
          </div>

          {/* Messages */}
          <div className="flex-1 p-4 h-80 overflow-y-auto space-y-4">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${message.isBot ? 'justify-start' : 'justify-end'}`}
              >
                <div
                  className={`max-w-sm p-4 rounded-2xl text-sm leading-relaxed ${
                    message.isBot
                      ? 'bg-gradient-to-r from-purple-50 to-blue-50 text-gray-800 border border-purple-100'
                      : 'bg-gradient-to-r from-purple-600 to-blue-600 text-white shadow-lg'
                  }`}
                >
                  {message.text}
                </div>
              </div>
            ))}
          </div>

          {/* Input */}
          <div className="p-4 border-t border-purple-100 bg-gradient-to-r from-purple-50 to-blue-50">
            <div className="flex space-x-3">
              <input
                type="text"
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
                placeholder="Ask about SUMUGHA HOUSE..."
                className="flex-1 p-3 border border-purple-200 rounded-xl focus:outline-none focus:border-purple-500 text-sm bg-white"
              />
              <button
                onClick={sendMessage}
                className="bg-gradient-to-r from-purple-600 to-blue-600 text-white p-3 rounded-xl hover:from-purple-700 hover:to-blue-700 transition-all duration-200 transform hover:scale-105"
              >
                <Send size={18} />
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Chatbot;
