import React from 'react';
import { Link } from 'react-router-dom';

export default function Blogs() {
  return (
    <>
      {/*  Navigation Bar End  */}
<header className="bg-primary-light text-primary-text py-20 relative overflow-hidden">
<div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] pointer-events-none"></div>
<div className="absolute -right-20 -top-20 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl"></div>
<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
<span className="text-accent-blue font-title font-semibold tracking-wider uppercase text-sm mb-3 block">Peer Consulting Blog</span>
<h1 className="text-4xl md:text-5xl font-title font-bold mb-4 tracking-tight">Insights &amp; Perspectives</h1>
<p className="text-lg md:text-xl text-slate-700 max-w-2xl mx-auto font-light">
                Expert analysis, industry trends, and strategic thinking on the future of IT, digital transformation, and business resilience.
            </p>
</div>
</header>
<main className="flex-grow max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16 w-full">
<div className="flex flex-col lg:flex-row gap-12">
<div className="lg:w-3/4">
<div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
<article className="group bg-white dark:bg-[#1a2332] rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 border border-gray-100 dark:border-gray-800 hover:border-[#1789c1] dark:hover:border-[#1789c1] flex flex-col h-full">
<div className="h-48 overflow-hidden relative">
<img alt="Abstract digital network visualization in blue" className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500" data-alt="Abstract network graphic representing cloud architecture" src="https://lh3.googleusercontent.com/aida-public/AB6AXuA-VdHiTpGqbp4ptl595vUqmnNimNGvTKBluld2eFsbDBkBxP9Or4-ZrZ4rg4jlVzovX2OaC8_gM-wWZmP2z6V8D29d-CaOzCjL78KA4XlkYJ8hEXUT8bQNPHus_NMoZCleObzc38a8x1K-UD2J0rQQlg3ZOPBL6H6T8Qmyc-d6hn8fwuYmobFaMz4lj4Di6NZDNHeQpkyMuhLAz8wzaV68GsmaO39wynzWenzkHP8k8bpB2bTeDJevOLgvT7pJHpRBA5O7GNd9tQJ_"/>
<div className="absolute inset-0 block-gradient/10 group-hover:bg-transparent transition-colors"></div>
</div>
<div className="p-6 flex flex-col flex-grow">
<div className="flex items-center justify-between mb-4">
<span className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide">Oct 24, 2023</span>
<span className="inline-block px-3 py-1 text-xs font-bold text-primary-text dark:text-blue-300 border border-primary dark:border-blue-300 rounded-full hover:bg-[rgba(8,26,58,0.06)] transition-colors">
                                    Cloud Infrastructure
                                </span>
</div>
<h2 className="text-xl font-title font-bold text-primary-text dark:text-white mb-3 leading-tight">
<a className="hover-underline-animation dark:after:bg-blue-300" href="#">
                                    Navigating the Shift to Hybrid Cloud Architectures
                                </a>
</h2>
<p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed mb-6 flex-grow line-clamp-3">
                                As enterprises scale, the limitations of pure public or private clouds become apparent. Discover how a hybrid approach offers the optimal balance of flexibility, security, and cost-efficiency.
                            </p>
<a className="inline-flex items-center text-primary-text dark:text-blue-300 font-semibold text-sm group-hover:translate-x-1 transition-transform" href="#">
                                Read Full Article <span className="material-icons text-sm ml-1">arrow_forward</span>
</a>
</div>
</article>
<article className="group bg-white dark:bg-[#1a2332] rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 border border-gray-100 dark:border-gray-800 hover:border-[#1789c1] dark:hover:border-[#1789c1] flex flex-col h-full">
<div className="h-48 overflow-hidden relative">
<img alt="Cybersecurity concept with lock icon on digital screen" className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500" data-alt="Digital lock symbolizing cybersecurity" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDZpHIe83K_r1-gV1KV9hKyQ_72SMlWG_9dWZd-8W5R35ZcspEFbjEsfoxxbsxvQr9tYoMji3hfEyPQdbsHljofBYUMn-8aTB6yxhruAyr7D1zkqiB3M_kLQIkjOcRpbzHREweZssuSPA8z1lGmyQpgGcAduPhAj7nxupK9pZPvdgZfyrmf8UU13XnMAB-tTHb8-gF7YztZ3TVK8laMrzK3Zux3JScxB2PWomLM8SR6jif7Blp5r206wO4ZwjtIjzrZloPzzXkmQauX"/>
</div>
<div className="p-6 flex flex-col flex-grow">
<div className="flex items-center justify-between mb-4">
<span className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide">Oct 18, 2023</span>
<span className="inline-block px-3 py-1 text-xs font-bold text-primary-text dark:text-blue-300 border border-primary dark:border-blue-300 rounded-full hover:bg-[rgba(8,26,58,0.06)] transition-colors">
                                    Security
                                </span>
</div>
<h2 className="text-xl font-title font-bold text-primary-text dark:text-white mb-3 leading-tight">
<a className="hover-underline-animation dark:after:bg-blue-300" href="#">
                                    The Role of AI in Modern Cybersecurity Defense
                                </a>
</h2>
<p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed mb-6 flex-grow line-clamp-3">
                                Threat actors are using AI to launch sophisticated attacks. Learn how organizations are countering with AI-driven security operations centers (SOCs) for real-time threat detection.
                            </p>
<a className="inline-flex items-center text-primary-text dark:text-blue-300 font-semibold text-sm group-hover:translate-x-1 transition-transform" href="#">
                                Read Full Article <span className="material-icons text-sm ml-1">arrow_forward</span>
</a>
</div>
</article>
<article className="group bg-white dark:bg-[#1a2332] rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 border border-gray-100 dark:border-gray-800 hover:border-[#1789c1] dark:hover:border-[#1789c1] flex flex-col h-full">
<div className="h-48 overflow-hidden relative">
<img alt="Team working on digital transformation strategy on whiteboard" className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500" data-alt="Business team discussing strategy" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCOwBCsI6_5gSRCbPxp5mS92gOABTrQbBletBI8iea5XlGHMU0oHBWzJFImF8s6CZp2JpsIu_magfcx7IwpsFhEND1uuJUKWi_ppBPaBhusXYmVHl0fVgeNGeLYwF31Kw1DPWuxUcIgdHG7GfgQcGjnr4wZbOJA4nk6R6dvssMW8llNzgplZBZC6ZEBhfNc3rPnSTXzWXZlEtwpZF1h2f7WUtvG4H6bgMytvrYLyeIlAmKqRxWrs7pcs8w5FL_rwYCHTYoF_kJz4J4S"/>
</div>
<div className="p-6 flex flex-col flex-grow">
<div className="flex items-center justify-between mb-4">
<span className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide">Oct 10, 2023</span>
<span className="inline-block px-3 py-1 text-xs font-bold text-primary-text dark:text-blue-300 border border-primary dark:border-blue-300 rounded-full hover:bg-[rgba(8,26,58,0.06)] transition-colors">
                                    Digital Transformation
                                </span>
</div>
<h2 className="text-xl font-title font-bold text-primary-text dark:text-white mb-3 leading-tight">
<a className="hover-underline-animation dark:after:bg-blue-300" href="#">
                                    Optimizing Legacy Systems for Digital Agility
                                </a>
</h2>
<p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed mb-6 flex-grow line-clamp-3">
                                Not every legacy system needs to be replaced. We explore strategies for refactoring and wrapping legacy code to integrate seamlessly with modern microservices.
                            </p>
<a className="inline-flex items-center text-primary-text dark:text-blue-300 font-semibold text-sm group-hover:translate-x-1 transition-transform" href="#">
                                Read Full Article <span className="material-icons text-sm ml-1">arrow_forward</span>
</a>
</div>
</article>
<article className="group bg-white dark:bg-[#1a2332] rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 border border-gray-100 dark:border-gray-800 hover:border-[#1789c1] dark:hover:border-[#1789c1] flex flex-col h-full">
<div className="h-48 overflow-hidden relative">
<img alt="Diverse group of professionals collaborating in office" className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500" data-alt="Professional staffing collaboration" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCNr3k8t9HTUqh-cReangkk8Jt88OCsSlw6muuHioUASCGKbDE2rWY5XMf_osxW7FKRj0pHk88SdHB-EF3305MhMo6dEfd6YMoFCwYujP__OlJYNwbf1AFWNoRJgPs3-tO79sFKHKP9Q8vpEi0RXSL_PZl12g7pZ9f3X_WYE4U2tZB8v4_LYmF1GHqezkDEDg1SZhzBoMJSECUuvlm82GX2x-m_UFsxeh7d6zOEQmaqW5UbKr_RjC0D2gJqJERMoaJt3pH95FyU0OwP"/>
</div>
<div className="p-6 flex flex-col flex-grow">
<div className="flex items-center justify-between mb-4">
<span className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide">Sep 28, 2023</span>
<span className="inline-block px-3 py-1 text-xs font-bold text-primary-text dark:text-blue-300 border border-primary dark:border-blue-300 rounded-full hover:bg-[rgba(8,26,58,0.06)] transition-colors">
                                    Resource Management
                                </span>
</div>
<h2 className="text-xl font-title font-bold text-primary-text dark:text-white mb-3 leading-tight">
<a className="hover-underline-animation dark:after:bg-blue-300" href="#">
                                    Staff Augmentation vs. Managed Services: A Guide
                                </a>
</h2>
<p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed mb-6 flex-grow line-clamp-3">
                                Choosing the right engagement model is critical for project success. We break down the pros and cons of staff augmentation versus fully managed service agreements.
                            </p>
<a className="inline-flex items-center text-primary-text dark:text-blue-300 font-semibold text-sm group-hover:translate-x-1 transition-transform" href="#">
                                Read Full Article <span className="material-icons text-sm ml-1">arrow_forward</span>
</a>
</div>
</article>
<article className="group bg-white dark:bg-[#1a2332] rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 border border-gray-100 dark:border-gray-800 hover:border-[#1789c1] dark:hover:border-[#1789c1] flex flex-col h-full">
<div className="h-48 overflow-hidden relative">
<img alt="Data analytics dashboard visualization" className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500" data-alt="Data analytics visualization screen" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBiKPubp1P5Hrqrvokz0S0s2WDNjlGVBLfWA3tYrVkpft2idZ8xQ4WkL1XYpXzDVeE0aDLRNL3Zl8EQhc5gus31E7e7Tgahj2FXwr0LtnyzbYWDqtvmmScjZdmoW67cV9aKuQNh1v2vUOKsGY8-9Dgo27dQ2DSvpedWoXrCGd1fSNtBejqHHrTxOTLzqrVJ2xb6X-cd1Duoj5RfjnwB7Q9mZ4nE5QEL7WCoxH2Vx0bMXcLD3Aex-2361itWy0_52iJon7XIcCNJoSIT"/>
</div>
<div className="p-6 flex flex-col flex-grow">
<div className="flex items-center justify-between mb-4">
<span className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide">Sep 15, 2023</span>
<span className="inline-block px-3 py-1 text-xs font-bold text-primary-text dark:text-blue-300 border border-primary dark:border-blue-300 rounded-full hover:bg-[rgba(8,26,58,0.06)] transition-colors">
                                    Data Strategy
                                </span>
</div>
<h2 className="text-xl font-title font-bold text-primary-text dark:text-white mb-3 leading-tight">
<a className="hover-underline-animation dark:after:bg-blue-300" href="#">
                                    Data Governance in the Age of Big Data
                                </a>
</h2>
<p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed mb-6 flex-grow line-clamp-3">
                                With great data comes great responsibility. How to implement a governance framework that ensures compliance without stifling innovation and speed.
                            </p>
<a className="inline-flex items-center text-primary-text dark:text-blue-300 font-semibold text-sm group-hover:translate-x-1 transition-transform" href="#">
                                Read Full Article <span className="material-icons text-sm ml-1">arrow_forward</span>
</a>
</div>
</article>
<article className="group bg-white dark:bg-[#1a2332] rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 border border-gray-100 dark:border-gray-800 hover:border-[#1789c1] dark:hover:border-[#1789c1] flex flex-col h-full">
<div className="h-48 overflow-hidden relative">
<img alt="Agile workflow board with sticky notes" className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500" data-alt="Kanban board with project tasks" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBvIair1g1glmWkU-x0WTn62AWoEL6RHgwtVSB5U5BpCsIwf5Ix_ftdbPHtf50_wS6zEt937vN6CpRTI0KighFq_2gseUOzfcgr4Xv_NJebYSqrTvp6RXSeBStGceBc84albHjkNUkGZYk6wOLeF4XejE8ufG3Ipa5igVRst5rjEPEGZ6BYUWJF-vXWxG8J3Czokdq_g9g5xRd1E6Z4cYr4NxVkD9ZG_Zf9hc4J5lxhQVlCkoim4ekSwJ7NionFP-1FWeUtDTRSG5bC"/>
</div>
<div className="p-6 flex flex-col flex-grow">
<div className="flex items-center justify-between mb-4">
<span className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide">Sep 02, 2023</span>
<span className="inline-block px-3 py-1 text-xs font-bold text-primary-text dark:text-blue-300 border border-primary dark:border-blue-300 rounded-full hover:bg-[rgba(8,26,58,0.06)] transition-colors">
                                    Project Management
                                </span>
</div>
<h2 className="text-xl font-title font-bold text-primary-text dark:text-white mb-3 leading-tight">
<a className="hover-underline-animation dark:after:bg-blue-300" href="#">
                                    Implementing Agile Methodologies in Large Enterprises
                                </a>
</h2>
<p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed mb-6 flex-grow line-clamp-3">
                                Scaling Agile is notoriously difficult. We discuss the SAFe framework and cultural shifts required to move a 5,000-person organization to an Agile mindset.
                            </p>
<a className="inline-flex items-center text-primary-text dark:text-blue-300 font-semibold text-sm group-hover:translate-x-1 transition-transform" href="#">
                                Read Full Article <span className="material-icons text-sm ml-1">arrow_forward</span>
</a>
</div>
</article>
</div>
<div className="flex items-center justify-center space-x-2">
<button className="px-4 py-2 bg-white dark:bg-[#1a2332] border border-gray-200 dark:border-gray-700 text-gray-500 dark:text-gray-300 rounded hover:bg-gray-50 dark:hover:bg-gray-800 disabled:opacity-50 hover-text-accent-blue transition-colors duration-120">
                        Previous
                    </button>
<button className="px-4 py-2 bg-primary-light text-primary-text border border-primary rounded font-semibold">1</button>
<button className="px-4 py-2 bg-white dark:bg-[#1a2332] border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 rounded hover:bg-gray-50 dark:hover:bg-gray-800 font-semibold hover-text-accent-blue transition-colors duration-120">2</button>
<button className="px-4 py-2 bg-white dark:bg-[#1a2332] border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 rounded hover:bg-gray-50 dark:hover:bg-gray-800 font-semibold hover-text-accent-blue transition-colors duration-120">3</button>
<button className="px-4 py-2 bg-white dark:bg-[#1a2332] border border-gray-200 dark:border-gray-700 text-gray-500 dark:text-gray-300 rounded hover:bg-gray-50 dark:hover:bg-gray-800 hover-text-accent-blue transition-colors duration-120">
                        Next
                    </button>
</div>
</div>
<aside className="lg:w-1/4 space-y-8">
<div className="bg-white dark:bg-[#1a2332] p-6 rounded-lg shadow-sm border border-gray-100 dark:border-gray-800">
<h3 className="text-lg font-title font-bold text-primary-text dark:text-white mb-4 border-l-4 border-primary dark:border-blue-400 pl-3">Search Insights</h3>
<div className="relative">
<input className="w-full pl-4 pr-10 py-2.5 rounded border border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-gray-700 dark:text-gray-300 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent" placeholder="Keywords..." type="text"/>
<button className="absolute right-2 top-2 text-gray-400 hover:text-primary-text">
<span className="material-icons">search</span>
</button>
</div>
</div>
<div className="bg-white dark:bg-[#1a2332] p-6 rounded-lg shadow-sm border border-gray-100 dark:border-gray-800">
<h3 className="text-lg font-title font-bold text-primary-text dark:text-white mb-4 border-l-4 border-primary dark:border-blue-400 pl-3">Categories</h3>
<ul className="space-y-3">
<li>
<a className="flex items-center justify-between group hover-text-accent-blue transition-colors duration-120" href="#">
<span className="text-gray-600 dark:text-gray-300 group-hover:text-inherit transition-colors duration-120">Cloud Infrastructure</span>
<span className="bg-gray-100 dark:bg-gray-700 text-gray-500 dark:text-gray-400 text-xs px-2 py-1 rounded-full group-hover:bg-primary-light/10 group-hover:text-primary-text transition-colors">12</span>
</a>
</li>
<li>
<a className="flex items-center justify-between group hover-text-accent-blue transition-colors duration-120" href="#">
<span className="text-gray-600 dark:text-gray-300 group-hover:text-inherit transition-colors duration-120">Cybersecurity</span>
<span className="bg-gray-100 dark:bg-gray-700 text-gray-500 dark:text-gray-400 text-xs px-2 py-1 rounded-full group-hover:bg-primary-light/10 group-hover:text-primary-text transition-colors">8</span>
</a>
</li>
<li>
<a className="flex items-center justify-between group hover-text-accent-blue transition-colors duration-120" href="#">
<span className="text-gray-600 dark:text-gray-300 group-hover:text-inherit transition-colors duration-120">Digital Transformation</span>
<span className="bg-gray-100 dark:bg-gray-700 text-gray-500 dark:text-gray-400 text-xs px-2 py-1 rounded-full group-hover:bg-primary-light/10 group-hover:text-primary-text transition-colors">15</span>
</a>
</li>
<li>
<a className="flex items-center justify-between group hover-text-accent-blue transition-colors duration-120" href="#">
<span className="text-gray-600 dark:text-gray-300 group-hover:text-inherit transition-colors duration-120">Resource Management</span>
<span className="bg-gray-100 dark:bg-gray-700 text-gray-500 dark:text-gray-400 text-xs px-2 py-1 rounded-full group-hover:bg-primary-light/10 group-hover:text-primary-text transition-colors">5</span>
</a>
</li>
<li>
<a className="flex items-center justify-between group hover-text-accent-blue transition-colors duration-120" href="#">
<span className="text-gray-600 dark:text-gray-300 group-hover:text-inherit transition-colors duration-120">Data Strategy</span>
<span className="bg-gray-100 dark:bg-gray-700 text-gray-500 dark:text-gray-400 text-xs px-2 py-1 rounded-full group-hover:bg-primary-light/10 group-hover:text-primary-text transition-colors">9</span>
</a>
</li>
</ul>
</div>
<div className="bg-white dark:bg-[#1a2332] p-6 rounded-lg shadow-sm border border-gray-100 dark:border-gray-800">
<h3 className="text-lg font-title font-bold text-primary-text dark:text-white mb-4 border-l-4 border-primary dark:border-blue-400 pl-3">Archives</h3>
<select className="w-full p-2.5 rounded border border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-gray-700 dark:text-gray-300 focus:outline-none focus:ring-2 focus:ring-primary">
<option>Select Month</option>
<option>October 2023</option>
<option>September 2023</option>
<option>August 2023</option>
<option>July 2023</option>
<option>June 2023</option>
</select>
</div>
<div className="bg-primary-light/5 dark:block-gradient/20 p-6 rounded-lg border border-primary/10 dark:border-primary/30">
<h3 className="text-lg font-title font-bold text-primary-text dark:text-white mb-2">Subscribe to Insights</h3>
<p className="text-sm text-gray-600 dark:text-gray-300 mb-4">Get the latest trends and analysis delivered to your inbox.</p>
<form className="space-y-3">
<input className="w-full px-4 py-2 rounded border border-gray-300 dark:border-gray-700 focus:outline-none focus:ring-2 focus:ring-primary" placeholder="Email Address" type="email"/>
<button className="w-full bg-primary-light hover:bg-primary-light/90 text-primary-text font-bold py-2 rounded transition-colors shadow-sm" type="button">
                            Subscribe
                        </button>
</form>
</div>
</aside>
</div>
</main>
    </>
  );
}
