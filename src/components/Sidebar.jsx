import { User } from 'lucide-react';

export default function Sidebar({ patients, activePatient, onSelectPatient }) {
  return (
    <div className="w-80 bg-slate-900 text-white h-screen flex flex-col border-r border-slate-700">
      <div className="p-6 border-b border-slate-700">
        <h1 className="text-xl font-bold">Patient Records</h1>
      </div>
      <div className="flex-1 overflow-y-auto">
        {patients.map((patient) => (
          <button
            key={patient.id}
            onClick={() => onSelectPatient(patient)}
            className={`w-full flex items-center gap-3 p-4 transition-colors hover:bg-slate-800 ${
              activePatient?.id === patient.id ? 'bg-blue-600 hover:bg-blue-600' : ''
            }`}
          >
            <div className="bg-slate-700 p-2 rounded-full">
              <User size={20} />
            </div>
            <div className="text-left">
              <p className="font-medium truncate w-48">{patient.name}</p>
              <p className="text-xs text-slate-400 truncate w-40 italic">ID: {patient.id.slice(0, 8)}...</p>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}