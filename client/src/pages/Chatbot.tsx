import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Send, Bot, User } from "lucide-react";
import { useState, useRef, useEffect } from "react";

interface Message {
  id: number;
  text: string;
  sender: 'user' | 'bot';
  timestamp: Date;
}

export default function Chatbot() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      text: "Hello! I'm your agricultural assistant. I can help you with crop advice, pricing information, and farming best practices. How can I assist you today?",
      sender: 'bot',
      timestamp: new Date()
    }
  ]);
  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const getBotResponse = (userMessage: string): string => {
    // Simple rule-based chatbot - todo: remove mock functionality
    // TODO: Integrate AI API here (OpenAI, Gemini, etc.)
    // Steps to integrate:
    // 1. Add API_KEY to .env file (e.g., OPENAI_API_KEY or GEMINI_API_KEY)
    // 2. Install SDK: npm install openai or @google/generative-ai
    // 3. Replace this function with actual API call
    // Example for OpenAI:
    // const response = await openai.chat.completions.create({
    //   model: "gpt-3.5-turbo",
    //   messages: [{ role: "user", content: userMessage }]
    // });
    // return response.choices[0].message.content;

    const lowerMessage = userMessage.toLowerCase();
    
    if (lowerMessage.includes('price') || lowerMessage.includes('cost')) {
      return "Crop prices vary based on quality, season, and market demand. For the most accurate pricing, I recommend using our Price Prediction tool. Would you like me to guide you through it?";
    } else if (lowerMessage.includes('crop') || lowerMessage.includes('plant')) {
      return "I can help with crop recommendations! For personalized predictions based on your soil type, area, and season, try our Crop Prediction feature. What specific crop are you interested in?";
    } else if (lowerMessage.includes('dhalari') || lowerMessage.includes('broker')) {
      return "Looking to connect with brokers? Check out the Dhalari Info section where you can find verified brokers in your area, their rates, and contact information.";
    } else if (lowerMessage.includes('help') || lowerMessage.includes('support')) {
      return "I'm here to help! You can ask me about:\n• Crop predictions and recommendations\n• Market prices and trends\n• Finding brokers (Dhalaris)\n• Farming best practices\n• How to use this platform\n\nWhat would you like to know?";
    } else if (lowerMessage.includes('weather') || lowerMessage.includes('rain')) {
      return "Weather is crucial for farming! While I don't have real-time weather data yet, I recommend checking your local weather forecast and planning your farming activities accordingly. Good soil moisture is key during planting season.";
    } else {
      return "Thank you for your question! I'm still learning. For specific queries, you might want to explore our Crop Prediction, Price Prediction, or Dhalari Info sections. Is there anything specific I can help you with?";
    }
  };

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim()) return;

    const userMessage: Message = {
      id: messages.length + 1,
      text: inputValue,
      sender: 'user',
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue("");
    setIsTyping(true);

    // Simulate bot typing delay
    setTimeout(() => {
      const botResponse: Message = {
        id: messages.length + 2,
        text: getBotResponse(inputValue),
        sender: 'bot',
        timestamp: new Date()
      };
      setMessages(prev => [...prev, botResponse]);
      setIsTyping(false);
    }, 1000);
  };

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <div className="mb-6">
        <h1 className="text-3xl font-bold mb-2">AI Chatbot Assistant</h1>
        <p className="text-muted-foreground">Get instant help with your farming questions</p>
      </div>

      <Card className="flex flex-col h-[calc(100vh-16rem)]">
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {messages.map(message => (
            <div
              key={message.id}
              className={`flex gap-3 ${message.sender === 'user' ? 'flex-row-reverse' : 'flex-row'}`}
              data-testid={`message-${message.sender}-${message.id}`}
            >
              <Avatar className="w-8 h-8">
                <AvatarFallback className={message.sender === 'bot' ? 'bg-primary text-primary-foreground' : 'bg-secondary'}>
                  {message.sender === 'bot' ? <Bot className="w-4 h-4" /> : <User className="w-4 h-4" />}
                </AvatarFallback>
              </Avatar>
              
              <div className={`flex flex-col ${message.sender === 'user' ? 'items-end' : 'items-start'} flex-1 max-w-md`}>
                <div className={`rounded-2xl px-4 py-3 ${
                  message.sender === 'user' 
                    ? 'bg-primary text-primary-foreground' 
                    : 'bg-accent text-accent-foreground'
                }`}>
                  <p className="text-sm whitespace-pre-line">{message.text}</p>
                </div>
                <span className="text-xs text-muted-foreground mt-1">
                  {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </span>
              </div>
            </div>
          ))}

          {isTyping && (
            <div className="flex gap-3">
              <Avatar className="w-8 h-8">
                <AvatarFallback className="bg-primary text-primary-foreground">
                  <Bot className="w-4 h-4" />
                </AvatarFallback>
              </Avatar>
              <div className="bg-accent rounded-2xl px-4 py-3">
                <div className="flex gap-1">
                  <span className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></span>
                  <span className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></span>
                  <span className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></span>
                </div>
              </div>
            </div>
          )}
          
          <div ref={messagesEndRef} />
        </div>

        <div className="p-4 border-t">
          <form onSubmit={handleSendMessage} className="flex gap-2">
            <Input
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="Type your message..."
              className="flex-1"
              data-testid="input-message"
            />
            <Button type="submit" size="icon" className="rounded-full" data-testid="button-send">
              <Send className="w-4 h-4" />
            </Button>
          </form>
        </div>
      </Card>
    </div>
  );
}
