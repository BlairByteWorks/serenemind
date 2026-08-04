import { useState, useRef, useEffect } from 'react';

function Chat() {
  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 18) return 'Good afternoon';
    return 'Good evening';
  };
  const greeting = getGreeting();

  const [messages, setMessages] = useState([]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const textareaRef = useRef(null);
  const chatEndRef = useRef(null);

  const handleInput = (e) => {
    setInputValue(e.target.value);
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = `${Math.min(textareaRef.current.scrollHeight, 160)}px`;
    }
  };

  const handleSend = (text = inputValue) => {
    if (text.trim() === '') return;
    
    const newUserMsg = {
      id: Date.now(),
      sender: 'user',
      text: text
    };
    
    setMessages(prev => [...prev, newUserMsg]);
    setInputValue('');
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
    }
    
    setIsTyping(true);
    setTimeout(() => {
      setIsTyping(false);
      setMessages(prev => [
        ...prev, 
        {
          id: Date.now() + 1,
          sender: 'ai',
          text: "I hear you. Taking time to reflect can be a great first step towards clarity. Tell me more about what's been on your mind."
        }
      ]);
    }, 1500);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleSuggestionClick = (text) => {
    handleSend(text);
  };

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  return (
    <div className="flex flex-col flex-grow relative h-screen pt-[80px] pb-[80px] bg-background">
      
      <div className="max-w-3xl mx-auto w-full flex flex-col flex-grow h-full relative">
        <div className="flex-grow overflow-y-auto py-16 px-6 flex flex-col gap-6 [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-thumb]:bg-black/10 [&::-webkit-scrollbar-thumb]:rounded-full">
          {messages.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center gap-4 px-5">
              <div className="w-16 h-16 rounded-full bg-surface-container-high flex items-center justify-center shadow-[0_4px_20px_rgba(0,0,0,0.05)]">
                <span className="material-symbols-outlined icon-filled text-[32px] text-primary">psychiatry</span>
              </div>
              <h2 className="font-headline-lg text-on-surface m-0">{greeting}.</h2>
              <p className="font-body-md text-on-surface-variant max-w-xl mx-auto m-0">
                Welcome to your secure space. I'm here to listen, reflect, and support you. How are you feeling today?
              </p>
              
              <div className="flex gap-3 flex-wrap justify-center mt-8">
                <button className="px-5 py-2.5 bg-surface-container-lowest border border-outline-variant rounded-full text-sm font-medium text-on-surface-variant cursor-pointer transition-all shadow-sm hover:border-primary hover:text-primary hover:-translate-y-0.5 hover:shadow-md" onClick={() => handleSuggestionClick("I'm feeling a bit overwhelmed lately.")}>
                  "I'm feeling overwhelmed"
                </button>
                <button className="px-5 py-2.5 bg-surface-container-lowest border border-outline-variant rounded-full text-sm font-medium text-on-surface-variant cursor-pointer transition-all shadow-sm hover:border-primary hover:text-primary hover:-translate-y-0.5 hover:shadow-md" onClick={() => handleSuggestionClick("I just need someone to listen to me.")}>
                  "I just need to vent"
                </button>
                <button className="px-5 py-2.5 bg-surface-container-lowest border border-outline-variant rounded-full text-sm font-medium text-on-surface-variant cursor-pointer transition-all shadow-sm hover:border-primary hover:text-primary hover:-translate-y-0.5 hover:shadow-md" onClick={() => handleSuggestionClick("I want to work on my anxiety.")}>
                  "Work on anxiety"
                </button>
              </div>
            </div>
          ) : (
            <>
              <div className="text-center w-full mb-6">
                <span className="bg-transparent px-4 py-1 rounded-full text-[12px] font-medium text-on-surface-variant">Today</span>
              </div>
              
              {messages.map(msg => (
                <div key={msg.id} className={`flex items-start gap-4 max-w-[85%] ${msg.sender === 'user' ? 'self-end flex-row-reverse' : 'self-start'}`}>
                  {msg.sender === 'ai' && (
                    <div className="shrink-0 w-9 h-9 rounded-full flex items-center justify-center border border-outline-variant/30 bg-surface-container-high">
                      <span className="material-symbols-outlined text-primary icon-filled" style={{ fontSize: '20px' }}>psychology</span>
                    </div>
                  )}
                  <div className={`px-5 py-4 rounded-[20px] leading-relaxed font-body-md ${msg.sender === 'user' ? 'rounded-tr-sm bg-primary-container text-on-primary-container' : 'rounded-tl-sm bg-surface-container-lowest text-on-surface shadow-sm border border-outline-variant/15'}`}>
                    <p className="m-0">{msg.text}</p>
                  </div>
                </div>
              ))}
              
              {isTyping && (
                <div className="flex items-start gap-4 max-w-[85%] self-start">
                  <div className="shrink-0 w-9 h-9 rounded-full flex items-center justify-center border border-outline-variant/30 bg-surface-container-high">
                    <span className="material-symbols-outlined text-primary icon-filled" style={{ fontSize: '20px' }}>psychology</span>
                  </div>
                  <div className="px-5 py-4 rounded-[20px] leading-relaxed font-body-md rounded-tl-sm bg-surface-container-lowest text-on-surface shadow-sm border border-outline-variant/15 flex gap-1.5 items-center">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary animate-bounce" style={{ animationDelay: '0ms' }}></div>
                    <div className="w-1.5 h-1.5 rounded-full bg-primary animate-bounce" style={{ animationDelay: '150ms' }}></div>
                    <div className="w-1.5 h-1.5 rounded-full bg-primary animate-bounce" style={{ animationDelay: '300ms' }}></div>
                  </div>
                </div>
              )}
            </>
          )}
          <div ref={chatEndRef} />
        </div>

        <div className="px-6 pt-4 pb-8 bg-transparent">
          <div className="relative w-full flex shadow-[0_4px_24px_rgba(0,0,0,0.06)] rounded-3xl bg-surface-container-lowest border border-outline-variant transition-all focus-within:border-primary focus-within:shadow-[0_6px_30px_rgba(0,0,0,0.08)]">
            <textarea 
              ref={textareaRef}
              className="w-full bg-transparent border-none py-4 pl-6 pr-14 resize-none outline-none min-h-[56px] max-h-[160px] overflow-y-auto font-sans text-base text-on-surface placeholder:text-on-surface/50 font-body-md" 
              placeholder="Message SereneMind..." 
              rows="1"
              value={inputValue}
              onChange={handleInput}
              onKeyDown={handleKeyDown}
            ></textarea>
            <button 
              className="absolute right-2 bottom-2 w-10 h-10 rounded-full border-none flex items-center justify-center cursor-pointer transition-all bg-primary text-on-primary hover:bg-primary/90 active:scale-95 disabled:bg-surface-container-high disabled:text-outline disabled:cursor-not-allowed"
              onClick={() => handleSend()}
              disabled={inputValue.trim() === ''}
              aria-label="Send message"
            >
              <span className="material-symbols-outlined icon-filled" style={{ fontSize: '20px' }}>arrow_upward</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Chat;
