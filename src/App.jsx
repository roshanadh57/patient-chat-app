import { useState } from 'react';
import Sidebar from './components/Sidebar';
import ChatWindow from './components/ChatWindow';
import { PATIENTS } from './constants/patients';

function App() {
  const [activePatient, setActivePatient] = useState(null);

  return (
    <div className="flex h-screen w-full overflow-hidden font-sans">
      <Sidebar 
        patients={PATIENTS} 
        activePatient={activePatient} 
        onSelectPatient={setActivePatient} 
      />
      
      <main className="flex-1 h-full">
        {activePatient ? (
          <ChatWindow key={activePatient.id} patient={activePatient} />
        ) : (
          <div className="h-full flex flex-col items-center justify-center text-slate-400 bg-slate-50">
            
            <h2 className="text-xl font-medium">Select a patient to view details and chat</h2>
          </div>
        )}
      </main>
    </div>
  );
}

export default App;