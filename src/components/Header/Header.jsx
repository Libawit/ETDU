import { useState } from 'react';
import Logo from './Logo';
import DesktopNav from './DesktopNav';
import MobileMenu from './MobileMenu';
import { Bars3Icon } from '@heroicons/react/24/outline';

const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { name: 'Home', href: '/' },
    {
      name: 'About Us',
      subItems: [
        { name: 'Mission & Vision', href: '/mission_vision' },
        { name: 'History', href: '/history' },
        { name: 'Campus', href: '/campus' },
      ],
    },
    {
      name: 'Academics',
      subItems: [
        { name: 'Colleges', href: '/colleges' },
        { name: 'Programs', href: '#' },
        { name: 'Research', href: '#' },
        { name: 'Academic Calendar', href: '#' },
      ],
    },
    {
      name: 'Admissions',
      subItems: [
        { name: 'Overview', href: '/overview' },
        { name: 'Graduate', href: '#' },
        { name: 'Undergraduate', href: '#' },
      ],
    },
    { name: 'News & Events', href: '/news_event' },
    { name: 'Contact', href: '/contact' },
  ];

  return (
    <header className="bg-primary shadow-header sticky top-0 z-50">
      <div className="container mx-auto px-5">
        <div className="flex justify-between items-center py-4">
          <Logo />
          <DesktopNav navItems={navItems} />
          <button
            type="button"
            className="lg:hidden text-gray-500 focus:outline-none"
            onClick={() => setMobileMenuOpen(true)}
          >
            <Bars3Icon className="h-8 w-8 text-white" aria-hidden="true" />
          </button>
        </div>
      </div>
      <MobileMenu 
        navItems={navItems} 
        open={mobileMenuOpen} 
        setOpen={setMobileMenuOpen} 
      />
    </header>
  );
};

export default Header;