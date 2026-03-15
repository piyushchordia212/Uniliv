import { Home, Briefcase } from 'lucide-react';
import { useState } from 'react';

export function CategoryTabs() {
  const [activeTab, setActiveTab] = useState('homes');

  const tabs = [
    { id: 'homes', label: 'PGs', icon: Home },
    { id: 'hostels', label: 'Hostels', icon: Briefcase },
  ];

  return (
    <div className="flex items-center justify-center gap-4 sm:gap-8 py-4 border-b border-gray-200">
      {tabs.map((tab) => {
        const Icon = tab.icon;
        const isActive = activeTab === tab.id;
        
        return (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex flex-col items-center gap-2 pb-2 px-2 sm:px-4 transition relative ${
              isActive ? 'border-b-2 border-gray-900' : 'opacity-60 hover:opacity-100'
            }`}
          >
            <Icon className="w-6 h-6 sm:w-7 sm:h-7" />
            <span className="text-xs sm:text-sm">{tab.label}</span>
          </button>
        );
      })}
    </div>
  );
}