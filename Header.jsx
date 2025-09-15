import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { library } from '@fortawesome/fontawesome-svg-core'
//import { ReactComponent as AppleLogo } from './app-logo.png';
/* import all the icons in Free Solid, Free Regular, and Brands styles */
import { fas } from '@fortawesome/free-solid-svg-icons'
import { far } from '@fortawesome/free-regular-svg-icons'
import { fab } from '@fortawesome/free-brands-svg-icons'

import ReactDOM from "react-dom/client";
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';

library.add(fas, far, fab)

const Header = () => {
  return (
    <Router>
    <header className="fixed top-0 left-0 w-full bg-black/50 backdrop-blur-md z-50 text-white font-sans">
      <nav className="container mx-auto px-4 py-3">
        <ul className="flex justify-between items-center text-sm">
          {/* Left-aligned items (optional) */}
          <div className="hidden md:flex flex-1"></div>

          {/* Centered navigation items */}
          <div className="flex-1 flex justify-center space-x-6 lg:space-x-10">
            <li class="logo-item">
      <a href="/" class="logo-link">
        <svg class="apple-logo" viewBox="0 0 512 512" xmlns="http://www.w3.org/2000/svg">
          {/*<!-- The SVG path for the logo goes here --> */}
         {/* <!-- Use a source like Simple Icons to find a clean Apple logo SVG path --> */}
        </svg>
      </a>
    </li>
    {/*  <!-- Other navigation links --> */}
  <div className="container w-[100vw] h-[8vh] flex justify-center items-center">
   <div className=" sticky bg-nav-bg nav flex justify-center items-center p-3 gap-8 text-white">
    <FontAwesomeIcon className='text-white' icon="fa-brands fa-apple" />
    <h3><Link to="https://www.apple.com/in/shop/goto/store" style={{ color: '#FFF' }}>Store</Link></h3>
    <h3><Link to="https://www.apple.com/in/mac/" style={{ color: '#FFF' }}>Mac</Link></h3>
    <h3><Link to="https://www.apple.com/in/ipad/" style={{ color: '#FFF' }}>Ipad</Link></h3>
    <h3><Link to="https://www.apple.com/in/iphone/" style={{ color: '#FFF' }}>Iphone</Link></h3>
    <h3><Link to="https://www.apple.com/in/watch/" style={{ color: '#FFF' }}>Watch</Link></h3>
    <h3><Link to="https://www.apple.com/in/airpods/" style={{ color: '#FFF' }}>Airpods</Link></h3>
    <h3><Link to="https://www.apple.com/in/tv-home/" style={{ color: '#FFF' }}>TV & Home</Link></h3>
    <h3><Link to="https://www.apple.com/in/entertainment/" style={{ color: '#FFF' }}>Entertainment</Link></h3>
    <h3><Link to="https://www.apple.com/in/shop/goto/buy_accessories" style={{ color: '#FFF' }}>Accessories</Link></h3>
    <h3><Link to="https://support.apple.com/en-in/?cid=gn-ols-home-hp-tab" style={{ color: '#FFF' }}>Support</Link></h3>
    <FontAwesomeIcon icon="fa-solid fa-magnifying-glass" />
    <FontAwesomeIcon icon="fa-solid fa-bag-shopping" />
   </div>
    </div>
          </div>
        </ul>
      </nav>
    </header>
    </Router>
  );
};

export default Header;