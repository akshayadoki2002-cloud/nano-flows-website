import { useState } from 'react';
import { X, Send, Bot } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

const AIChat = () => {
  const { theme } = useTheme();
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Array<{ text: string; isUser: boolean }>>([
    {
      text: "Hello! I'm your AI assistant. How can I help you explore Nano Flows today?",
      isUser: false,
    },
  ]);
  const [inputValue, setInputValue] = useState('');

  const handleSend = () => {
    if (!inputValue.trim()) return;

    setMessages((prev) => [...prev, { text: inputValue, isUser: true }]);

    setTimeout(() => {
      const responses = [
        "Thanks for reaching out! Our team specializes in AI-powered solutions. Would you like to know more about our services?",
        "That's a great question! Nano Flows offers comprehensive digital transformation services. Let me help you with that.",
        "I'd be happy to assist you with that. Our platform provides real-time analytics and seamless integration capabilities.",
        "Excellent! We have solutions for various industries. Would you like to schedule a demo with our team?",
      ];

      setMessages((prev) => [
        ...prev,
        { text: responses[Math.floor(Math.random() * responses.length)], isUser: false },
      ]);
    }, 1000);

    setInputValue('');
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') handleSend();
  };

  return (
    <>
      {/* Floating Chat Button */}
      <button
        onClick={() => setIsOpen(true)}
        className={`fixed bottom-8 right-8 w-16 h-16 rounded-full flex items-center justify-center z-50 transition-all duration-300 hover:scale-110 animate-pulse-slow ${
          theme === 'dark'
            ? 'bg-electric-blue text-black glow-blue'
            : 'bg-accent-red text-white glow-red'
        } ${isOpen ? 'hidden' : 'flex'}`}
        aria-label="Open chat"
      >
        <Bot size={34} strokeWidth={1.5} />
      </button>

      {/* Chat Window */}
      {isOpen && (
        <div
          className={`fixed bottom-8 left-1/2 -translate-x-1/2 md:left-auto md:right-8 w-[90%] max-w-md h-[600px] rounded-2xl shadow-2xl z-50 flex flex-col overflow-hidden transition-all duration-300 ${
            theme === 'dark'
              ? 'bg-dark-card border-2 border-electric-blue glow-blue'
              : 'bg-white border-2 border-accent-red glow-red'
          }`}
        >
          {/* Header */}
          <div
            className={`flex items-center justify-between p-4 border-b ${
              theme === 'dark'
                ? 'bg-electric-blue/10 border-electric-blue/20'
                : 'bg-accent-red/10 border-accent-red/20'
            }`}
          >
            <div className="flex items-center space-x-3">
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center ${
                  theme === 'dark' ? 'bg-electric-blue text-black' : 'bg-accent-red text-white'
                }`}
              >
                <Bot size={24} />
              </div>
              <div>
                <h3
                  className={`font-orbitron font-bold ${
                    theme === 'dark' ? 'text-white' : 'text-black'
                  }`}
                >
                  Nano AI Assistant
                </h3>
                <p
                  className={`text-xs font-exo ${
                    theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
                  }`}
                >
                  <span
                    className={`inline-block w-2 h-2 rounded-full mr-1 ${
                      theme === 'dark' ? 'bg-electric-green' : 'bg-green-500'
                    }`}
                  />
                  Online
                </p>
              </div>
            </div>

            <button
              onClick={() => setIsOpen(false)}
              className={`p-2 rounded-lg transition-all duration-300 hover:scale-110 ${
                theme === 'dark'
                  ? 'text-gray-400 hover:text-white hover:bg-dark-lighter'
                  : 'text-gray-600 hover:text-black hover:bg-gray-100'
              }`}
              aria-label="Close chat"
            >
              <X size={20} />
            </button>
          </div>

          {/* Messages */}
          <div
            className={`flex-1 overflow-y-auto p-4 space-y-4 ${
              theme === 'dark' ? 'bg-dark-bg' : 'bg-gray-50'
            }`}
          >
            {messages.map((message, index) => (
              <div
                key={index}
                className={`flex ${message.isUser ? 'justify-end' : 'justify-start'} animate-float`}
              >
                <div
                  className={`max-w-[80%] rounded-2xl px-4 py-3 font-exo ${
                    message.isUser
                      ? theme === 'dark'
                        ? 'bg-electric-blue text-black'
                        : 'bg-accent-red text-white'
                      : theme === 'dark'
                      ? 'bg-dark-card text-white border border-electric-blue/20'
                      : 'bg-white text-black border border-gray-200 shadow-md'
                  }`}
                >
                  {message.text}
                </div>
              </div>
            ))}
          </div>

          {/* Input + Quick Buttons */}
          <div
            className={`p-4 border-t ${
              theme === 'dark'
                ? 'bg-dark-card border-electric-blue/20'
                : 'bg-white border-gray-200'
            }`}
          >
            <div className="flex space-x-2">
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Type your message..."
                className={`flex-1 px-4 py-3 rounded-lg font-exo focus:outline-none transition-all duration-300 ${
                  theme === 'dark'
                    ? 'bg-dark-lighter text-white border border-electric-blue/20 focus:border-electric-blue placeholder-gray-500'
                    : 'bg-gray-50 text-black border border-gray-300 focus:border-accent-red placeholder-gray-400'
                }`}
              />
              <button
                onClick={handleSend}
                className={`px-4 py-3 rounded-lg transition-all duration-300 hover:scale-110 ${
                  theme === 'dark'
                    ? 'bg-electric-green text-black hover:glow-green'
                    : 'bg-accent-red text-white hover:glow-red'
                }`}
                aria-label="Send message"
              >
                <Send size={20} />
              </button>
            </div>

            <div className="mt-3 flex flex-wrap gap-2">
              {['Services', 'Pricing', 'Demo', 'Contact'].map((quick) => (
                <button
                  key={quick}
                  onClick={() => setInputValue(`Tell me about ${quick.toLowerCase()}`)}
                  className={`text-xs px-3 py-1.5 rounded-full font-exo transition-all duration-300 hover:scale-105 ${
                    theme === 'dark'
                      ? 'bg-dark-lighter text-electric-blue border border-electric-blue/30 hover:bg-electric-blue hover:text-black'
                      : 'bg-gray-100 text-accent-red border border-accent-red/30 hover:bg-accent-red hover:text-white'
                  }`}
                >
                  {quick}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default AIChat;
