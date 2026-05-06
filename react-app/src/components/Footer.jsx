import { Link } from 'react-router-dom';

export default function Footer() {
  const scrollToTop = (e) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#1e1936] text-white mt-auto pt-20 pb-10 relative border-t-8 border-[#3b345c]">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="flex flex-col items-center md:items-start text-center md:text-left">
            <Link to="/" className="flex flex-col items-center md:items-start justify-center cursor-pointer group mb-6">
              <svg viewBox="0 0 100 100" className="w-20 h-20 flex-shrink-0 transition-transform group-hover:scale-105 mb-3 mx-auto md:mx-0">
                <defs>
                  <g id="hs-white">
                    <circle cx="0" cy="-36" r="10" />
                    <path d="M -26,-20 C -12,-10 -2,6 0,20 C 2,6 12,-10 26,-20 C 14,-14 4,-6 0,-9 C -4,-6 -14,-14 -26,-20 Z" />
                  </g>
                </defs>
                <g transform="translate(50, 50)">
                  <use href="#hs-white" fill="#ffffff" transform="rotate(-54)" />
                  <use href="#hs-white" fill="#ffffff" transform="rotate(18)" />
                  <use href="#hs-white" fill="#ffffff" transform="rotate(90)" />
                  <use href="#hs-white" fill="#ffffff" transform="rotate(162)" />
                  <use href="#hs-white" fill="#ffffff" transform="rotate(234)" />
                </g>
              </svg>
              <div className="flex flex-col justify-center text-center md:text-left w-full gap-0.5">
                <div className="flex flex-wrap items-center justify-center md:justify-start gap-1">
                  <span className="text-white font-black font-display text-xl leading-none tracking-tight">PEER</span>
                  <span className="text-white font-black font-display text-xl leading-none tracking-tight">CONSULTING</span>
                </div>
                <span className="text-white/80 font-body text-[10px] font-bold tracking-[0.3em] uppercase leading-none mt-1 mx-auto md:mx-0">RESOURCES</span>
              </div>
            </Link>
          </div>
          <div className="text-center md:text-left">
            <h4 className="font-bold text-[15px] mb-4 text-white tracking-wide">Peer Consulting Resources, Inc</h4>
            <ul className="space-y-3 inline-block md:block font-body">
              <li className="flex items-center gap-3 text-left">
                <span className="material-icons text-white/50 text-[18px]">location_on</span>
                <span className="text-white/70 text-sm">20 Jefferson Plaza, Princeton, NJ 08540</span>
              </li>
              <li className="flex items-center gap-3 text-left">
                <span className="material-icons text-white/50 text-[18px]">schedule</span>
                <span className="text-white/70 text-sm">Monday-Friday 9:00 AM - 5:30 PM</span>
              </li>
              <li className="flex items-center gap-3 text-left">
                <span className="material-icons text-white/50 text-[18px]">phone</span>
                <span className="text-white/70 text-sm">+1 732 444 4645</span>
              </li>
              <li className="flex items-center gap-3 text-left">
                <span className="material-icons text-white/50 text-[18px]">mail</span>
                <span className="text-white/70 text-sm hover:text-white transition-colors cursor-pointer">contact@peer-consulting.com</span>
              </li>
            </ul>
            <div className="flex justify-center md:justify-start gap-4 mt-6">
              <a className="text-white/50 hover:text-white transition-colors" href="#">
                <span className="sr-only">X (Twitter)</span>
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
              </a>
              <a className="text-white/50 hover:text-white transition-colors" href="https://www.linkedin.com/company/peer-consulting/posts/?feedView=all">
                <span className="sr-only">LinkedIn</span>
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"></path></svg>
              </a>
            </div>
          </div>
          <div className="text-center md:text-left">
            <ul className="space-y-4">
              <li><Link className="text-white/70 hover:text-white transition-colors text-sm" to="/">Home</Link></li>
              <li><Link className="text-white/70 hover:text-white transition-colors text-sm" to="/services">Services</Link></li>
              <li><a className="text-white/70 hover:text-white transition-colors text-sm" href="#">Industries</a></li>
              <li><a className="text-white/70 hover:text-white transition-colors text-sm" href="#">Company</a></li>
            </ul>
          </div>
          <div className="text-center md:text-left">
            <ul className="space-y-4">
              <li><Link className="text-white/70 hover:text-white transition-colors text-sm" to="/careers">Careers</Link></li>
              <li><Link className="text-white/70 hover:text-white transition-colors text-sm" to="/contact">Contact</Link></li>
              <li><Link className="text-white/70 hover:text-white transition-colors text-sm" to="/privacy-policy">Privacy Policy</Link></li>
              <li><Link className="text-white/70 hover:text-white transition-colors text-sm" to="/terms-of-use">Terms of Use</Link></li>
            </ul>
          </div>
        </div>
        <div className="flex justify-center items-center">
          <p className="text-white/50 text-[11px] font-body tracking-wider">© 2024 Peer Consulting Resources, Inc. All Rights Reserved.</p>
        </div>
        <div className="absolute bottom-8 right-6 lg:right-12">
          <a href="#" onClick={scrollToTop} aria-label="Scroll to top" className="w-10 h-10 bg-white rounded flex items-center justify-center group hover:bg-gray-200 transition-colors shadow-lg">
            <span className="material-icons text-black group-hover:-translate-y-1 transition-transform">expand_less</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
