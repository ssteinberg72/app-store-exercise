import React, { useState } from 'react';

const footerData = {
  shopAndLearn: ['Store', 'Mac', 'iPad', 'iPhone', 'Watch', 'AirPods', 'TV & Home', 'AirTag', 'Accessories', 'Gift Cards'],
  appleServices: ['Apple Music', 'Apple TV+', 'Apple Arcade', 'iCloud', 'Apple One', 'Apple Books', 'Apple Podcasts', 'App Store'],
  appleStore: ['Find a Store', 'Genius Bar', 'Today at Apple', 'Apple Camp', 'Apple Store App', 'Certified Refurbished', 'Apple Trade In', 'Financing', 'Carrier Deals', 'Order Status', 'Shopping Help'],
  forBusiness: ['Apple and Business', 'Shop for Business'],
  forEducation: ['Apple and Education', 'Shop for K-12', 'Shop for University'],
  forHealthcare: ['Apple in Healthcare', 'Health on Apple Watch'],
  forGovernment: ['Shop for Government', 'Shop for Veterans and Military'],
  appleValues: ['Accessibility', 'Environment', 'Privacy', 'Supplier Responsibility'],
  aboutApple: ['Newsroom', 'Apple Leadership', 'Career Opportunities', 'Investors', 'Ethics & Compliance', 'Events', 'Contact Apple'],
};

const FooterSection = ({ title, links }) => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleSection = () => {
    setIsOpen(!isOpen);
  };

  return (
    <div className="border-b border-gray-300 md:border-b-0 py-3 md:py-0">
      <h3 className="flex justify-between items-center text-sm font-semibold cursor-pointer md:cursor-auto md:mb-2" onClick={toggleSection}>
        {title}
        <span className="md:hidden">
          {isOpen ? (
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
            </svg>
          ) : (
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          )}
        </span>
      </h3>
      <ul className={`text-xs space-y-1 mt-2 md:mt-0 ${isOpen ? 'block' : 'hidden'} md:block`}>
        {links.map((link, index) => (
          <li key={index}><a href="#" className="text-gray-600 hover:underline">{link}</a></li>
        ))}
      </ul>
    </div>
  );
};

const Footer = () => {
  return (
    <footer className="bg-[#F5F5F7] text-gray-800 font-sans mt-8">
      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="grid text-left grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-y-4 md:gap-x-4 lg:gap-x-8 text-sm">
          <FooterSection title="Shop and Learn" links={footerData.shopAndLearn} />
          <div className="col-span-1 md:col-span-1 lg:col-span-1">
            <FooterSection title="Apple Services" links={footerData.appleServices} />
            <div className="hidden md:block mt-6">
              <FooterSection title="For Business" links={footerData.forBusiness} />
            </div>
          </div>
          <div className="col-span-1 md:col-span-1 lg:col-span-1">
            <FooterSection title="Apple Store" links={footerData.appleStore} />
            <div className="hidden md:block mt-6">
              <FooterSection title="For Education" links={footerData.forEducation} />
            </div>
          </div>
          <div className="col-span-1 md:col-span-1 lg:col-span-1">
            <div className="hidden md:block">
              <FooterSection title="For Business" links={footerData.forBusiness} />
            </div>
            <div className="hidden md:block mt-6">
              <FooterSection title="For Healthcare" links={footerData.forHealthcare} />
            </div>
            <div className="hidden md:block mt-6">
              <FooterSection title="For Government" links={footerData.forGovernment} />
            </div>
          </div>
          <div className="col-span-1 md:col-span-2 lg:col-span-1">
            <div className="hidden md:block">
              <FooterSection title="Apple Values" links={footerData.appleValues} />
            </div>
            <div className="hidden md:block mt-6">
              <FooterSection title="About Apple" links={footerData.aboutApple} />
            </div>
          </div>
          <div className="md:hidden">
            <FooterSection title="For Business" links={footerData.forBusiness} />
            <FooterSection title="For Education" links={footerData.forEducation} />
            <FooterSection title="For Healthcare" links={footerData.forHealthcare} />
            <FooterSection title="For Government" links={footerData.forGovernment} />
            <FooterSection title="Apple Values" links={footerData.appleValues} />
            <FooterSection title="About Apple" links={footerData.aboutApple} />
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;