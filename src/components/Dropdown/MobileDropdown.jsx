import { useState } from 'react';
import { ChevronDownIcon, ChevronUpIcon } from '@heroicons/react/24/outline';

const MobileDropdown = ({ item }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <li className="border-b border-gray-200 pb-2">
      <div
        className="dropdown-header flex justify-between items-center py-3 text-white font-medium cursor-pointer hover:text-secondary transition-colors"
        onClick={() => setIsOpen(!isOpen)}
      >
        <span>{item.name}</span>
        {isOpen ? (
          <ChevronUpIcon className="h-5 w-5" />
        ) : (
          <ChevronDownIcon className="h-5 w-5" />
        )}
      </div>
      <ul
        className={`dropdown-items pl-4 ${
          isOpen ? 'block' : 'hidden'
        } space-y-3 mt-2`}
      >
        {item.subItems.map((subItem) => (
          <li key={subItem.name}>
            <a
              href={subItem.href}
              className="block text-white text-sm py-2 hover:text-secondary transition-colors"
            >
              {subItem.name}
            </a>
          </li>
        ))}
      </ul>
    </li>
  );
};

export default MobileDropdown;