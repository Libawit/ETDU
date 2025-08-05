import DesktopDropdown from '../Dropdown/DesktopDropdown';

const DesktopNav = ({ navItems }) => {
  return (
    <nav className="hidden lg:flex items-center space-x-8">
      {navItems.map((item) => {
        if (item.subItems) {
          return <DesktopDropdown key={item.name} item={item} />;
        }
        return (
          <a
            key={item.name}
            href={item.href}
            className="text-white hover:bg-secondary hover:px-3 hover:py-2 rounded-lg transition-all"
          >
            {item.name}
          </a>
        );
      })}
    </nav>
  );
};

export default DesktopNav;