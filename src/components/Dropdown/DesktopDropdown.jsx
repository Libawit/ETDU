import { useState } from 'react';
import { ChevronDownIcon } from '@heroicons/react/24/outline';

const DesktopDropdown = ({ item }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div 
      className="relative group" 
      onMouseEnter={() => setIsOpen(true)}
      onMouseLeave={() => setIsOpen(false)}
    >
      <button className="text-white flex items-center hover:bg-secondary hover:px-3 hover:py-2 rounded-lg transition-all">
        {item.name} <ChevronDownIcon className="ml-1 h-4 w-4" />
      </button>
      <div
        className={`absolute left-0 mt-2 w-48 bg-primary shadow-dropdown rounded-lg ${
          isOpen ? 'opacity-100 visible' : 'opacity-0 invisible'
        } transition-all duration-300 z-50`}
      >
        {item.subItems.map((subItem) => (
          <a
            key={subItem.name}
            href={subItem.href}
            className="block px-4 py-2 text-white text-sm hover:bg-secondary"
          >
            {subItem.name}
          </a>
        ))}
      </div>
    </div>
  );
};

export default DesktopDropdown;