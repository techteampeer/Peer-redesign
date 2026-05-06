import { useState } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  // Define routes that belong to the Training/Certification section
  const trainingRoutes = [
    '/itil-overview',
    '/itil-certification',
    '/itil-foundation',
    '/ai-certification',
    '/ppm-agile-certification'
  ];

  const isTrainingPage = trainingRoutes.includes(location.pathname);

  return (
    <>
      <div className="block-gradient text-primary-text py-2 text-sm border-b border-white/10">
        <div className="container mx-auto px-6 lg:px-12 flex flex-col sm:flex-row justify-between items-center gap-2">
          <div className="flex items-center space-x-6">
            <span className="flex items-center gap-2"><span className="material-icons text-sm">phone</span> +1 732 444 4645</span>
            <span className="flex items-center gap-2"><span className="material-icons text-sm">email</span> contact@peer-consulting.com</span>
          </div>
          <div className="flex items-center space-x-4">
            <a className="hover:text-gray-300 icon-hover transition-colors" href="https://www.linkedin.com/company/peer-consulting/posts/?feedView=all"><span className="sr-only">LinkedIn</span>
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"></path></svg>
            </a>
            <a className="hover:text-gray-300 icon-hover transition-colors" href="#"><span className="sr-only">X (Twitter)</span>
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
            </a>
          </div>
        </div>
      </div>
      <header className="bg-white dark:bg-background-dark border-b border-border-light dark:border-white/10 sticky top-0 z-50 shadow-sm">
        <div className="container mx-auto px-6 lg:px-12 h-20 flex justify-between items-center">
          <Link className="flex items-center gap-3 group" to="/">
            <svg viewBox="0 0 100 100" className="w-16 h-16 flex-shrink-0 transition-transform group-hover:scale-105 drop-shadow-sm">
              <defs>
                <g id="hs-color">
                  <circle cx="0" cy="-36" r="10" />
                  <path d="M -26,-20 C -12,-10 -2,6 0,20 C 2,6 12,-10 26,-20 C 14,-14 4,-6 0,-9 C -4,-6 -14,-14 -26,-20 Z" />
                </g>
              </defs>
              <g transform="translate(50, 50)">
                <use href="#hs-color" fill="#7cb342" transform="rotate(-54)" />
                <use href="#hs-color" fill="#fbc02d" transform="rotate(18)" />
                <use href="#hs-color" fill="#e64a19" transform="rotate(90)" />
                <use href="#hs-color" fill="#0a1930" transform="rotate(162)" />
                <use href="#hs-color" fill="#0288d1" transform="rotate(234)" />
              </g>
            </svg>
            <div className="flex flex-col justify-center gap-[2px]">
              <div className="flex items-baseline leading-none">
                <span className="text-[#202020] font-black font-display text-[26px] tracking-tight">PEER</span>
              </div>
              <div className="flex items-baseline leading-none mt-[-2px]">
                <span className="text-[#202020] font-black font-display text-[24px] tracking-tight">CONSULTING</span>
              </div>
              <span className="text-gray-500 font-body text-[11px] font-bold tracking-[0.22em] leading-none mt-[2px]">RESOURCES</span>
            </div>
          </Link>

          {!isTrainingPage ? (
            <nav className="hidden md:flex space-x-8 h-full items-center">
              <NavLink className={({isActive}) => `nav-link h-full flex items-center font-medium px-1 ${isActive ? "active-nav-link" : ""}`} to="/">Home</NavLink>
              <NavLink className={({isActive}) => `nav-link h-full flex items-center font-medium px-1 ${isActive ? "active-nav-link" : ""}`} to="/about">About</NavLink>
              <NavLink className={({isActive}) => `nav-link h-full flex items-center font-medium px-1 ${isActive ? "active-nav-link" : ""}`} to="/services">Services</NavLink>
              <NavLink className={({isActive}) => `nav-link h-full flex items-center font-medium px-1 ${isActive ? "active-nav-link" : ""}`} to="/blogs">Blogs</NavLink>
              <NavLink className={({isActive}) => `nav-link h-full flex items-center font-medium px-1 ${isActive ? "active-nav-link" : ""}`} to="/careers">Career</NavLink>
            </nav>
          ) : (
            <nav className="hidden md:flex space-x-8 h-full items-center">
              <Link to="/services" className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gray-50 dark:bg-white/5 text-gray-600 dark:text-gray-400 hover:text-accent hover:bg-accent/5 transition-all font-bold text-sm group">
                <span className="material-icons text-lg group-hover:-translate-x-1 transition-transform">arrow_back</span>
                Back to Services
              </Link>
              <div className="h-6 w-[1px] bg-gray-200 dark:bg-gray-800 mx-2"></div>
              <div className="flex items-center space-x-6">
                <NavLink to="/itil-certification" className={({isActive}) => `text-sm font-black uppercase tracking-widest transition-all ${isActive ? "text-accent border-b-2 border-accent pb-1" : "text-gray-500 hover:text-accent"}`}>ITIL®</NavLink>
                <NavLink to="/ai-certification" className={({isActive}) => `text-sm font-black uppercase tracking-widest transition-all ${isActive ? "text-accent border-b-2 border-accent pb-1" : "text-gray-500 hover:text-accent"}`}>AI & Machine Learning</NavLink>
                <NavLink to="/ppm-agile-certification" className={({isActive}) => `text-sm font-black uppercase tracking-widest transition-all ${isActive ? "text-accent border-b-2 border-accent pb-1" : "text-gray-500 hover:text-accent"}`}>PPM & Agile</NavLink>
              </div>
            </nav>
          )}

          <div className="hidden md:flex items-center ml-8">
            <Link to="/contact" className="premium-cta-button px-6 py-2.5 rounded-lg font-bold shadow-sm active:scale-95">
              Contact Us
            </Link>
          </div>
          <button aria-label="menu" className="md:hidden text-primary-text dark:text-white p-2" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            <span className="material-icons">menu</span>
          </button>
        </div>

        {/* Mobile Menu */}
        <div className={`${isMenuOpen ? "flex" : "hidden"} md:hidden bg-white dark:bg-background-dark border-t border-border-light dark:border-white/10 px-6 py-4 flex flex-col`} id="mobile-menu">
          {!isTrainingPage ? (
            <>
              <NavLink className={({isActive}) => `nav-link font-medium text-primary-text dark:text-white py-2 border-b border-border-light dark:border-white/10 ${isActive ? "active-nav-link" : ""}`} to="/" onClick={() => setIsMenuOpen(false)}>Home</NavLink>
              <NavLink className={({isActive}) => `nav-link font-medium text-primary-text dark:text-white py-2 border-b border-border-light dark:border-white/10 ${isActive ? "active-nav-link" : ""}`} to="/about" onClick={() => setIsMenuOpen(false)}>About</NavLink>
              <NavLink className={({isActive}) => `nav-link font-medium text-primary-text dark:text-white py-2 border-b border-border-light dark:border-white/10 ${isActive ? "active-nav-link" : ""}`} to="/services" onClick={() => setIsMenuOpen(false)}>Services</NavLink>
              <NavLink className={({isActive}) => `nav-link font-medium text-primary-text dark:text-white py-2 border-b border-border-light dark:border-white/10 ${isActive ? "active-nav-link" : ""}`} to="/blogs" onClick={() => setIsMenuOpen(false)}>Blogs</NavLink>
              <NavLink className={({isActive}) => `nav-link font-medium text-primary-text dark:text-white py-2 border-b border-border-light dark:border-white/10 ${isActive ? "active-nav-link" : ""}`} to="/careers" onClick={() => setIsMenuOpen(false)}>Career</NavLink>
            </>
          ) : (
            <>
              <Link to="/services" className="nav-link font-medium text-gray-500 py-3 border-b border-border-light dark:border-white/10 flex items-center gap-2" onClick={() => setIsMenuOpen(false)}>
                <span className="material-icons text-sm">arrow_back</span> Back to Services
              </Link>
              <NavLink to="/itil-certification" className="nav-link font-bold text-gray-600 dark:text-gray-400 py-3 border-b border-border-light dark:border-white/10" onClick={() => setIsMenuOpen(false)}>ITIL®</NavLink>
              <NavLink to="/ai-certification" className="nav-link font-bold text-gray-600 dark:text-gray-400 py-3 border-b border-border-light dark:border-white/10" onClick={() => setIsMenuOpen(false)}>Artificial Intelligence</NavLink>
              <NavLink to="/ppm-agile-certification" className="nav-link font-bold text-gray-600 dark:text-gray-400 py-3 border-b border-border-light dark:border-white/10" onClick={() => setIsMenuOpen(false)}>PPM & Agile</NavLink>
            </>
          )}
        </div>
      </header>
    </>
  );
}

