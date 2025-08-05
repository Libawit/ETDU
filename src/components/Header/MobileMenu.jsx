import { XMarkIcon } from '@heroicons/react/24/outline';
import MobileDropdown from '../Dropdown/MobileDropdown';

const MobileMenu = ({ navItems, open, setOpen }) => {
  return (
    <div
      className={`fixed inset-0 bg-primary z-50 ${
        open ? 'block' : 'hidden'
      } overflow-y-auto`}
      onClick={() => setOpen(false)}
    >
      <div
        className="w-4/5 max-w-sm h-full bg-primary"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex justify-between items-center p-4 border-b border-gray-200">
          <div className="flex items-center">
            <div className="w-10 h-10 flex items-center justify-center bg-white rounded-full mr-2">
              <img
                className="w-8 h-8 rounded-full"
                src="img/logo.jpg"
                alt="University Logo"
              />
            </div>
            <span className="text-white font-bold">ETDU</span>
          </div>
          <button
            type="button"
            className="text-gray-500 focus:outline-none"
            onClick={() => setOpen(false)}
          >
            <XMarkIcon className="h-8 w-8 text-white" aria-hidden="true" />
          </button>
        </div>

        <nav className="p-4">
          <ul className="space-y-4">
            {navItems.map((item) => {
              if (item.subItems) {
                return <MobileDropdown key={item.name} item={item} />;
              }
              return (
                <li key={item.name}>
                  <a
                    href={item.href}
                    className="block text-white font-medium py-3 hover:text-secondary transition-colors"
                    onClick={() => setOpen(false)}
                  >
                    {item.name}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </div>
  );
};

export default MobileMenu;