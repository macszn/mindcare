
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Send, Loader2, User, Bot } from 'lucide-react';
import toast from 'react-hot-toast';

// Mock AI response function - in a real app, this would call an API
const mockAiResponse = async (message: string): Promise<string> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      // Simple response logic - would be replaced with actual AI
      if (message.toLowerCase().includes('hello') || message.toLowerCase().includes('hi')) {
        resolve("Hello there! How are you feeling today?");
      } else if (message.toLowerCase().includes('sad') || message.toLowerCase().includes('depressed')) {
        resolve("I'm sorry to hear you're feeling down. Would you like to talk about what's troubling you?");
      } else if (message.toLowerCase().includes('happy') || message.toLowerCase().includes('good')) {
        resolve("I'm glad to hear you're feeling well! What's been going right for you lately?");
      } else if (message.toLowerCase().includes('anxious') || message.toLowerCase().includes('worried')) {
        resolve("Anxiety can be challenging. What specific concerns are on your mind right now?");
      } else {
        resolve("Thank you for sharing. Can you tell me more about how that makes you feel?");
      }
    }, 1000); // Simulate API delay
  });
};

type Message = {
  id: number;
  content: string;
  sender: 'user' | 'ai';
  timestamp: Date;
};

const ChatPage = () => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      content: "Hi there! I'm Mindful, your AI mental health companion. How are you feeling today?",
      sender: 'ai',
      timestamp: new Date(),
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSendMessage = async () => {
    if (!inputValue.trim()) return;
    
    // Add user message
    const userMessage: Message = {
      id: messages.length + 1,
      content: inputValue,
      sender: 'user',
      timestamp: new Date(),
    };
    
    setMessages(prevMessages => [...prevMessages, userMessage]);
    setInputValue('');
    setIsLoading(true);
    
    try {
      // Get AI response
      const aiResponse = await mockAiResponse(inputValue);
      
      // Add AI message
      const aiMessage: Message = {
        id: messages.length + 2,
        content: aiResponse,
        sender: 'ai',
        timestamp: new Date(),
      };
      
      setMessages(prevMessages => [...prevMessages, aiMessage]);
    } catch (error) {
      toast.error('Failed to get a response. Please try again.');
      console.error('Error getting AI response:', error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="container mx-auto max-w-4xl px-4 py-8">
      <div className="flex flex-col h-[calc(100vh-300px)] min-h-[500px]">
        <div className="bg-card rounded-t-lg p-4 border border-border">
          <h1 className="text-2xl font-bold text-center">Chat with Mindful</h1>
          <p className="text-muted-foreground text-center text-sm mt-1">
            I'm here to listen, support, and provide guidance whenever you need it.
          </p>
        </div>

        {/* Chat Messages */}
        <div className="flex-1 overflow-y-auto p-4 border-x border-border bg-secondary/30">
          <div className="space-y-4">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[80%] rounded-lg p-3 ${
                    message.sender === 'user'
                      ? 'bg-primary text-primary-foreground'
                      : 'bg-accent text-accent-foreground glass'
                  }`}
                >
                  <div className="flex items-center space-x-2 mb-1">
                    <div className="w-6 h-6 rounded-full flex items-center justify-center">
                      {message.sender === 'user' ? (
                        <User className="w-4 h-4" />
                      ) : (
                        <Bot className="w-4 h-4" />
                      )}
                    </div>
                    <span className="text-xs opacity-70">
                      {message.sender === 'user' ? 'You' : 'Mindful'}
                    </span>
                  </div>
                  <div className="text-sm whitespace-pre-wrap">{message.content}</div>
                  <div className="text-xs opacity-50 text-right mt-1">
                    {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </div>
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex justify-start">
                <div className="flex items-center space-x-2 bg-accent rounded-lg p-3 max-w-[80%] text-accent-foreground glass">
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span className="text-sm">Mindful is typing...</span>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Input Area */}
        <div className="p-4 border-x border-b border-border rounded-b-lg bg-card">
          <div className="flex space-x-2">
            <Input
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="Type your message..."
              onKeyDown={(e) => e.key === 'Enter' && !isLoading && handleSendMessage()}
              disabled={isLoading}
              className="flex-1"
            />
            <Button
              onClick={handleSendMessage}
              disabled={isLoading || !inputValue.trim()}
              className="w-10 h-10 p-0"
            >
              {isLoading ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Send className="h-4 w-4" />
              )}
              <span className="sr-only">Send message</span>
            </Button>
          </div>
          <div className="mt-3">
            <p className="text-xs text-muted-foreground">
              Sample prompts: "I'm feeling anxious today", "I had a great day", "I'm struggling with..."
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChatPage;
