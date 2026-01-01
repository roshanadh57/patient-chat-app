import { useState } from 'react';
import { Send, Loader2 } from 'lucide-react';

export default function ChatWindow({ patient }) {
  const [query, setQuery] = useState("");
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleSend = async (e) => {
    e.preventDefault();
    if (!query.trim()) return;

    const userMessage = { role: 'user', content: query };
    setMessages(prev => [...prev, userMessage]);
    setLoading(true);

    // This is the structure you requested
    const requestPayload = {
      query: query,
      patient_id: patient.id,
      document_type: ""
    };

    console.log("Sending Request:", requestPayload);

    try {
      // Replace URL with your actual backend endpoint
      // const res = await fetch('YOUR_BACKEND_API', {
      //   method: 'POST',
      //   body: JSON.stringify(requestPayload)
      // });
      // const data = await res.json();

      // MOCK BACKEND RESPONSE based on your requirement
      setTimeout(() => {
        const mockResponse = {
          "query": query,
          "patient_id": patient.id,
          "document_type": "",
          "answer": "Based on the context, the patient visited the doctor on Jan 12th, Feb 5th, and March 20th 2024."
        };
        
        setMessages(prev => [...prev, { role: 'bot', content: mockResponse.answer }]);
        setLoading(false);
      }, 1000);

    } catch (error) {
      console.error("Error:", error);
      setLoading(false);
    }

    setQuery("");
  };

  return (
    <div className="flex flex-col h-full bg-slate-50">
      {/* Header */}
      <div className="bg-white p-4 shadow-sm border-b">
        <h2 className="text-lg font-semibold text-slate-800">{patient.name}</h2>
        <p className="text-xs text-slate-500">Patient ID: {patient.id}</p>
      </div>

      {/* Chat Area */}
      <div className="flex-1 overflow-y-auto p-6 space-y-4">
        {messages.length === 0 && (
          <div className="text-center text-slate-400 mt-10">
            Ask a question about {patient.name}'s medical history.
          </div>
        )}
        {messages.map((msg, i) => (
          <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[80%] p-3 rounded-lg ${
              msg.role === 'user' 
                ? 'bg-blue-600 text-white rounded-br-none' 
                : 'bg-white border text-slate-800 rounded-bl-none shadow-sm'
            }`}>
              {msg.content}
            </div>
          </div>
        ))}
        {loading && (
          <div className="flex justify-start">
            <div className="bg-white border p-3 rounded-lg flex items-center gap-2">
              <Loader2 size={16} className="animate-spin" /> Analyzing context...
            </div>
          </div>
        )}
      </div>

      {/* Input Area */}
      <form onSubmit={handleSend} className="p-4 bg-white border-t">
        <div className="flex gap-2">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Type your query (e.g., visit dates)..."
            className="flex-1 p-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <button 
            type="submit" 
            disabled={loading}
            className="bg-blue-600 text-white p-2 rounded-md hover:bg-blue-700 disabled:opacity-50 transition-colors"
          >
            <Send size={20} />
          </button>
        </div>
      </form>
    </div>
  );
}