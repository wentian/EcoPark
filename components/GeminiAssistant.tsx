import React, { useState } from 'react';
import { MessageSquare, X, Send, Sparkles } from 'lucide-react';

const GeminiAssistant: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<{role: 'user'|'model', text: string}[]>([
    {role: 'model', text: '您好，我是园区智能助手。我可以帮您查询危化品存储标准、生成安全月报或查询应急预案。'}
  ]);
  const [input, setInput] = useState('');
  const [isThinking, setIsThinking] = useState(false);

  const handleSend = () => {
    if (!input.trim()) return;
    const userMsg = input;
    setMessages(prev => [...prev, {role: 'user', text: userMsg}]);
    setInput('');
    setIsThinking(true);

    // Mock Gemini Response
    setTimeout(() => {
       let response = "我已收到您的请求。";
       if (userMsg.includes("报告")) response = "正在根据本月数据为您生成《园区10月安全运营月报》，包含隐患整改率98%，危化品吞吐量150吨。";
       else if (userMsg.includes("火灾")) response = "根据《园区综合应急预案》，火灾发生时请立即触发一级响应，系统将自动切断相关区域电源并通知消防队。";
       else response = "好的，正在查询相关数据...";
       
       setMessages(prev => [...prev, {role: 'model', text: response}]);
       setIsThinking(false);
    }, 1500);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
       {!isOpen && (
         <button 
           onClick={() => setIsOpen(true)}
           className="w-14 h-14 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-full shadow-lg hover:shadow-xl flex items-center justify-center text-white transition-all transform hover:scale-105"
         >
           <Sparkles size={24} />
         </button>
       )}

       {isOpen && (
         <div className="w-80 md:w-96 bg-white rounded-2xl shadow-2xl border border-slate-100 flex flex-col overflow-hidden animate-fade-in-up" style={{height: '500px'}}>
            <div className="bg-gradient-to-r from-slate-800 to-slate-900 p-4 flex justify-between items-center text-white">
               <div className="flex items-center">
                  <Sparkles size={18} className="text-blue-400 mr-2" />
                  <span className="font-bold">AI 智能助手</span>
               </div>
               <button onClick={() => setIsOpen(false)} className="text-slate-400 hover:text-white"><X size={18}/></button>
            </div>
            <div className="flex-1 overflow-y-auto p-4 bg-slate-50 space-y-3">
               {messages.map((msg, idx) => (
                 <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                    <div className={`max-w-[85%] p-3 rounded-lg text-sm ${
                      msg.role === 'user' 
                        ? 'bg-blue-600 text-white rounded-br-none' 
                        : 'bg-white border border-slate-200 text-slate-800 rounded-bl-none shadow-sm'
                    }`}>
                      {msg.text}
                    </div>
                 </div>
               ))}
               {isThinking && (
                 <div className="flex justify-start">
                    <div className="bg-white border border-slate-200 p-3 rounded-lg rounded-bl-none shadow-sm flex space-x-1">
                       <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce"></div>
                       <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce delay-100"></div>
                       <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce delay-200"></div>
                    </div>
                 </div>
               )}
            </div>
            <div className="p-3 bg-white border-t border-slate-100">
               <div className="relative">
                  <input 
                    type="text" 
                    value={input}
                    onChange={e => setInput(e.target.value)}
                    onKeyDown={e => e.key === 'Enter' && handleSend()}
                    className="w-full pl-4 pr-10 py-2 bg-slate-100 rounded-full text-sm focus:outline-none focus:ring-1 focus:ring-blue-500"
                    placeholder="输入指令或问题..."
                  />
                  <button 
                    onClick={handleSend}
                    className="absolute right-2 top-1.5 text-blue-600 hover:text-blue-700 p-1"
                  >
                    <Send size={16} />
                  </button>
               </div>
            </div>
         </div>
       )}
    </div>
  );
};

export default GeminiAssistant;
