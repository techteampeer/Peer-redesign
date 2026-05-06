import React from 'react';
import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <>
      <section className="py-20 lg:py-32 relative overflow-hidden" style={{ background: 'linear-gradient(135deg, #bae6fd 0%, #dbeafe 20%, #eff5fa 55%, #f8fbfd 100%)' }}>
<div className="absolute -right-20 -top-20 w-96 h-96 bg-blue-400 rounded-full blur-3xl opacity-20 pointer-events-none"></div>
<div className="absolute -left-20 bottom-0 w-80 h-80 bg-indigo-400 rounded-full blur-3xl opacity-10 pointer-events-none"></div>
<div className="container mx-auto px-6 lg:px-12 relative z-10 grid grid-cols-12 gap-8 items-center">
<div className="col-span-12 lg:col-span-8">
<h1 className="text-primary-text text-4xl lg:text-[56px] font-display font-bold leading-tight mb-6 tracking-tight">
                    Driving Digital Transformation Through Trusted Technology Solutions
                </h1>
<p className="text-slate-600 text-lg lg:text-[20px] font-body mb-10 max-w-2xl leading-relaxed">
                    We empower organizations to navigate complexity and achieve sustainable growth through innovative IT strategies and expert consulting.
                </p>
<div className="flex flex-col sm:flex-row gap-4">
<Link className="inline-flex justify-center items-center px-8 py-4 bg-primary text-white font-bold rounded hover:bg-primary-dark transition-colors shadow-lg transform hover:-translate-y-px" to="/services">
                        Explore Our Services
                    </Link>
<Link className="inline-flex justify-center items-center px-8 py-4 border border-primary text-primary-text font-bold rounded hover:bg-primary hover:text-white transition-colors" to="/about">
                        Learn About Us
                    </Link>
</div>
</div>
<div className="hidden lg:block lg:col-span-4 relative h-full min-h-[300px] rounded-xl shadow-lg overflow-hidden border border-blue-100/50"
  style={{ background: 'linear-gradient(135deg, #bae6fd 0%, #e0f2fe 35%, #f0f9ff 60%, #ffffff 100%)' }}>
  {/* soft indigo glow bottom-left, blue glow top-right — matching About page style */}
  <div className="absolute -bottom-10 -left-10 w-48 h-48 bg-blue-400 rounded-full blur-3xl opacity-20 pointer-events-none"></div>
  <div className="absolute -top-10 -right-10 w-40 h-40 bg-indigo-400 rounded-full blur-3xl opacity-15 pointer-events-none"></div>
  <img alt="Abstract data visualization network nodes" className="hero-zoom absolute inset-0 w-full h-full object-cover opacity-25 mix-blend-multiply" data-alt="Abstract data visualization network nodes" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBg8YlflsMnxgK-xgtbqEj42WfhTF16Q5IZ4emcRiGmFIFVjU47Cj98y7k1NI9eUg3wVqMizUi1DFTjeazFJZWsSzS6ROdLWOjk7bpGOa87MoqcuM6hEaN68mk0bR6kvmtVQ3TC_48zrl_i053-7l36hZwT9XrffEN92ph5UBAFfogJAjz6MMJDUMTFaE0wx-GgANSZVLB8x9q6wE_F-VaVpvWuh5y0CQIZamiPKG48uk-l_1X0jnZ4bgu50kblVA_y18chXB4wY5yd"/>
</div>
</div>
</section>
<section className="py-16 bg-white dark:bg-background-dark border-y border-border-light dark:border-white/10">
<div className="container mx-auto px-6 lg:px-12 mb-8 text-center">
<h2 className="text-3xl lg:text-4xl font-display font-bold text-primary-text dark:text-white mb-4">Certifications</h2>
</div>
<div className="relative w-full overflow-hidden pb-4">
<div className="flex w-[200%] animate-scroll pause-hover">
<div className="flex w-1/2 justify-around items-center px-4 gap-6">
  {/*  Card 1  */}
  <div className="bg-white px-4 py-4 shadow-md rounded border border-gray-100 flex flex-col items-center justify-center w-48 h-24 flex-shrink-0 cursor-pointer hover:shadow-lg transition-shadow">
     <span className="text-[10px] font-bold text-blue-600 uppercase tracking-tighter leading-none mb-1 text-center">New York State Of Opportunity</span>
     <span className="text-xs font-black text-gray-800 tracking-wide text-center">MWBE CERTIFIED</span>
  </div>
  {/*  Card 2  */}
  <div className="bg-white px-4 py-4 shadow-md rounded border border-gray-100 flex flex-col items-center justify-center w-48 h-24 flex-shrink-0 cursor-pointer hover:shadow-lg transition-shadow">
     <span className="text-[10px] font-bold text-blue-500 uppercase tracking-tighter leading-none mb-1">New York City</span>
     <span className="text-3xl font-black text-blue-900 tracking-tighter leading-none">M/WBE</span>
     <span className="text-[8px] text-gray-500 uppercase mt-1 text-center">Minority and Women-Owned Business</span>
  </div>
  {/*  Card 3  */}
  <div className="bg-white px-4 py-4 shadow-md rounded border border-gray-100 flex flex-col items-center justify-center w-48 h-24 flex-shrink-0 cursor-pointer hover:shadow-lg transition-shadow">
     <div className="w-12 h-12 rounded-full border-2 border-yellow-500 flex items-center justify-center bg-blue-50">
       <span className="text-[8px] text-center font-bold text-blue-900 leading-none">THE STATE OF<br />NEW JERSEY</span>
     </div>
  </div>
  {/*  Card 4  */}
  <div className="bg-blue-800 px-4 py-4 shadow-md rounded flex flex-col items-center justify-center w-48 h-24 flex-shrink-0 border border-yellow-400 cursor-pointer hover:shadow-lg transition-shadow">
     <span className="text-sm font-black text-white leading-tight text-center">PORT AUTHORITY<br />NY NJ</span>
     <span className="text-[9px] text-yellow-400 mt-2 tracking-widest uppercase text-center">AIR LAND RAIL SEA</span>
  </div>
  {/*  Card 5  */}
  <div className="bg-white px-4 py-4 shadow-md rounded border border-gray-100 flex flex-col items-center justify-center w-48 h-24 flex-shrink-0 cursor-pointer hover:shadow-lg transition-shadow">
     <span className="text-xl font-black text-gray-800 tracking-tight">HUB<span className="text-yellow-500">Zone</span></span>
     <span className="text-[10px] tracking-[0.2em] text-gray-500 mt-1 uppercase text-center border-t border-black w-full pt-1">Certified</span>
  </div>
  {/*  Card 6  */}
  <div className="bg-black px-4 py-4 shadow-md rounded flex items-center justify-center w-48 h-24 flex-shrink-0 cursor-pointer hover:shadow-lg transition-shadow">
     <span className="text-2xl font-serif text-white tracking-tighter">Connectic<span className="text-red-500 text-3xl leading-none">~</span>t</span>
  </div>
</div>
{/*  DUPLICATE SET FOR INFINITE SCROLL  */}
<div className="flex w-1/2 justify-around items-center px-4 gap-6">
  {/*  Card 1  */}
  <div className="bg-white px-4 py-4 shadow-md rounded border border-gray-100 flex flex-col items-center justify-center w-48 h-24 flex-shrink-0 cursor-pointer hover:shadow-lg transition-shadow">
     <span className="text-[10px] font-bold text-blue-600 uppercase tracking-tighter leading-none mb-1 text-center">New York State Of Opportunity</span>
     <span className="text-xs font-black text-gray-800 tracking-wide text-center">MWBE CERTIFIED</span>
  </div>
  {/*  Card 2  */}
  <div className="bg-white px-4 py-4 shadow-md rounded border border-gray-100 flex flex-col items-center justify-center w-48 h-24 flex-shrink-0 cursor-pointer hover:shadow-lg transition-shadow">
     <span className="text-[10px] font-bold text-blue-500 uppercase tracking-tighter leading-none mb-1">New York City</span>
     <span className="text-3xl font-black text-blue-900 tracking-tighter leading-none">M/WBE</span>
     <span className="text-[8px] text-gray-500 uppercase mt-1 text-center">Minority and Women-Owned Business</span>
  </div>
  {/*  Card 3  */}
  <div className="bg-white px-4 py-4 shadow-md rounded border border-gray-100 flex flex-col items-center justify-center w-48 h-24 flex-shrink-0 cursor-pointer hover:shadow-lg transition-shadow">
     <div className="w-12 h-12 rounded-full border-2 border-yellow-500 flex items-center justify-center bg-blue-50">
       <span className="text-[8px] text-center font-bold text-blue-900 leading-none">THE STATE OF<br />NEW JERSEY</span>
     </div>
  </div>
  {/*  Card 4  */}
  <div className="bg-blue-800 px-4 py-4 shadow-md rounded flex flex-col items-center justify-center w-48 h-24 flex-shrink-0 border border-yellow-400 cursor-pointer hover:shadow-lg transition-shadow">
     <span className="text-sm font-black text-white leading-tight text-center">PORT AUTHORITY<br />NY NJ</span>
     <span className="text-[9px] text-yellow-400 mt-2 tracking-widest uppercase text-center">AIR LAND RAIL SEA</span>
  </div>
  {/*  Card 5  */}
  <div className="bg-white px-4 py-4 shadow-md rounded border border-gray-100 flex flex-col items-center justify-center w-48 h-24 flex-shrink-0 cursor-pointer hover:shadow-lg transition-shadow">
     <span className="text-xl font-black text-gray-800 tracking-tight">HUB<span className="text-yellow-500">Zone</span></span>
     <span className="text-[10px] tracking-[0.2em] text-gray-500 mt-1 uppercase text-center border-t border-black w-full pt-1">Certified</span>
  </div>
  {/*  Card 6  */}
  <div className="bg-black px-4 py-4 shadow-md rounded flex items-center justify-center w-48 h-24 flex-shrink-0 cursor-pointer hover:shadow-lg transition-shadow">
     <span className="text-2xl font-serif text-white tracking-tighter">Connectic<span className="text-red-500 text-3xl leading-none">~</span>t</span>
  </div>
</div>
</div>
</div>
</section>
<section className="py-20 bg-background-light dark:bg-[#0d1219]">
<div className="container mx-auto px-6 lg:px-12">
<div className="text-center max-w-3xl mx-auto mb-16">
<h2 className="text-3xl lg:text-4xl font-display font-bold text-primary-text dark:text-white mb-4">Our Core Capabilities</h2>
<p className="text-slate-600 dark:text-slate-400">Comprehensive IT solutions designed to meet the evolving demands of the digital landscape.</p>
</div>
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
<div className="bg-white dark:bg-background-dark p-10 rounded card-hover group cursor-pointer flex flex-col items-center text-center border border-transparent hover:-translate-y-3 hover:shadow-2xl hover:bg-[#0d2248] transition-all duration-200">
<span className="material-symbols-outlined text-6xl bg-gradient-to-br from-cyan-400 to-purple-500 text-transparent bg-clip-text mb-6 inline-block group-hover:from-white group-hover:to-cyan-200 transition-all duration-200">display_settings</span>
<h3 className="text-xl font-bold font-display text-primary-text dark:text-white mb-4 group-hover:text-white transition-colors duration-200">Software Application Services</h3>
<p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed group-hover:text-blue-100 transition-colors duration-200">
                        We develop custom applications that fulfill your business requirements using existing and emerging technologies.
                    </p>
</div>
<div className="bg-white dark:bg-background-dark p-10 rounded card-hover group cursor-pointer flex flex-col items-center text-center border border-transparent hover:-translate-y-3 hover:shadow-2xl hover:bg-[#0d2248] transition-all duration-200">
<span className="material-symbols-outlined text-6xl bg-gradient-to-br from-cyan-400 to-purple-500 text-transparent bg-clip-text mb-6 inline-block group-hover:from-white group-hover:to-cyan-200 transition-all duration-200">groups</span>
<h3 className="text-xl font-bold font-display text-primary-text dark:text-white mb-4 group-hover:text-white transition-colors duration-200">Business Consulting / Advisory</h3>
<p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed group-hover:text-blue-100 transition-colors duration-200">
                        We provide full suite of IT Consulting Services to transform your business. Leverage our deep industry knowledge and technical expertise.
                    </p>
</div>
<div className="bg-white dark:bg-background-dark p-10 rounded card-hover group cursor-pointer flex flex-col items-center text-center border border-transparent hover:-translate-y-3 hover:shadow-2xl hover:bg-[#0d2248] transition-all duration-200">
<span className="material-symbols-outlined text-6xl bg-gradient-to-br from-cyan-400 to-purple-500 text-transparent bg-clip-text mb-6 inline-block group-hover:from-white group-hover:to-cyan-200 transition-all duration-200">language</span>
<h3 className="text-xl font-bold font-display text-primary-text dark:text-white mb-4 group-hover:text-white transition-colors duration-200">Digital Transformation</h3>
<p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed group-hover:text-blue-100 transition-colors duration-200">
                        We can help drive your transformation and innovation agenda by and building programs that help you operate stronger today and prepare for tomorrow.
                    </p>
</div>
<div className="bg-white dark:bg-background-dark p-10 rounded card-hover group cursor-pointer flex flex-col items-center text-center border border-transparent hover:-translate-y-3 hover:shadow-2xl hover:bg-[#0d2248] transition-all duration-200">
<span className="material-symbols-outlined text-6xl bg-gradient-to-br from-cyan-400 to-purple-500 text-transparent bg-clip-text mb-6 inline-block group-hover:from-white group-hover:to-cyan-200 transition-all duration-200">settings</span>
<h3 className="text-xl font-bold font-display text-primary-text dark:text-white mb-4 group-hover:text-white transition-colors duration-200">Systems Integration</h3>
<p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed group-hover:text-blue-100 transition-colors duration-200">
                        We can help you manage and/or deliver your critical IT programs and projects. We provide analysis, technical and governance expertise.
                    </p>
</div>
<div className="bg-white dark:bg-background-dark p-10 rounded card-hover group cursor-pointer flex flex-col items-center text-center border border-transparent hover:-translate-y-3 hover:shadow-2xl hover:bg-[#0d2248] transition-all duration-200">
<span className="material-symbols-outlined text-6xl bg-gradient-to-br from-cyan-400 to-purple-500 text-transparent bg-clip-text mb-6 inline-block group-hover:from-white group-hover:to-cyan-200 transition-all duration-200">gpp_good</span>
<h3 className="text-xl font-bold font-display text-primary-text dark:text-white mb-4 group-hover:text-white transition-colors duration-200">Quality Assurance</h3>
<p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed group-hover:text-blue-100 transition-colors duration-200">
                        We can provide the assurance that your organization deserves through engineering-led QA, solutions assessment, and validation.
                    </p>
</div>
<div className="bg-white dark:bg-background-dark p-10 rounded card-hover group cursor-pointer flex flex-col items-center text-center border border-transparent hover:-translate-y-3 hover:shadow-2xl hover:bg-[#0d2248] transition-all duration-200">
<span className="material-symbols-outlined text-6xl bg-gradient-to-br from-cyan-400 to-purple-500 text-transparent bg-clip-text mb-6 inline-block group-hover:from-white group-hover:to-cyan-200 transition-all duration-200">how_to_reg</span>
<h3 className="text-xl font-bold font-display text-primary-text dark:text-white mb-4 group-hover:text-white transition-colors duration-200">Staffing</h3>
<p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed group-hover:text-blue-100 transition-colors duration-200">
                        We can help you hire exceptional talent (individuals or team) when you need it. We assume end-to-end ownership and accountability.
                    </p>
</div>
</div>
<div className="text-center mt-12">
<Link className="btn-primary inline-flex items-center justify-center px-6 py-3 font-semibold rounded" to="/services">
                    View All Services
                </Link>
</div>
</div>
</section>
<section className="py-20 bg-primary-light text-primary-text dark:bg-background-dark">
<div className="container mx-auto px-6 lg:px-12">
<div className="grid grid-cols-12 gap-12 items-center">
<div className="col-span-12 lg:col-span-6">
<div className="w-16 h-1 bg-accent-blue mb-6"></div>
<h2 className="text-3xl lg:text-4xl font-display font-bold text-white mb-6">
                        Your Strategic Partner in Innovation
                    </h2>
<p className="text-slate-300 font-body text-lg leading-relaxed mb-6">
                        At Peer Consulting Resources, we don't just solve IT problems; we build the foundations for your future success. With over 15 years of industry experience, we bridge the gap between complex technology and business objectives.
                    </p>
<p className="text-slate-300 font-body text-lg leading-relaxed mb-8">
                        Our team of dedicated experts works alongside your staff to deliver tailored solutions that drive efficiency, enhance security, and promote scalability.
                    </p>
<Link className="text-white font-bold inline-flex items-center gap-2 hover:underline decoration-2 underline-offset-4 decoration-accent-blue transition-all" to="/about">
                        Read Our Full Story <span className="material-icons text-sm">arrow_forward</span>
</Link>
</div>
<div className="col-span-12 lg:col-span-6 relative h-[400px]">
<img alt="Diverse team collaborating in modern office" className="absolute inset-0 w-full h-full object-cover rounded-lg shadow-sm" data-alt="Diverse team collaborating in modern office" src="https://lh3.googleusercontent.com/aida-public/AB6AXuA5YHLyIM-OaEcUBU0gUvcWvtVpHWN4N0cH5keQhQ1lvhuU49ClI6xXrk5MsOKERCAMR6x_K8BF--FNO8odhZDk-CWg2QUZE05UhrFbkA5hdWtAWL882AoyexK-dypgdeftqXth7jqZcZEaACINvir6IAh8vodNsPsHVAyQ2InIM7oq93ML6oQJYYNMvs3yNVa_rU1R6RtdvcBnzO0k5DD8D_k4QF5ljRCWh85FF_omEa0lZHFkR2ZkmAu111H26Qlg4rBIr6p4lv85"/>
<div className="absolute -bottom-6 -left-6 w-24 h-24 bg-white/10 rounded-full -z-10 hidden lg:block"></div>
<div className="absolute -top-6 -right-6 w-32 h-32 bg-[#051126] rounded-full -z-10 hidden lg:block"></div>
</div>
</div>
</div>
</section>
<section className="py-20 bg-background-light dark:bg-slate-800">
<div className="container mx-auto px-6 lg:px-12 text-center">
<div className="mb-12">
<h2 className="text-3xl lg:text-4xl font-display font-bold text-primary-text dark:text-white mb-4">Industries We Serve</h2>
<p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">Delivering specialized expertise across key sectors to drive value and compliance.</p>
</div>
<div className="grid grid-cols-1 lg:grid-cols-2 gap-8 text-left max-w-5xl mx-auto">
<div className="relative overflow-hidden rounded-xl block-gradient text-primary-text p-8 lg:p-10 shadow-sm border border-transparent hover:border-accent-blue transition-colors duration-300 cursor-default">
<div className="absolute top-0 right-0 w-32 h-32 bg-[#081a3a]/5 rounded-bl-full -mr-8 -mt-8"></div>
<h3 className="text-2xl font-bold font-display text-white mb-4 relative z-10">Public Sector</h3>
<p className="text-slate-300 text-sm leading-relaxed mb-6 relative z-10">Helping federal, state, and local government agencies address critical technology challenges, achieve greater efficiencies, and better serve their citizens through industry best practices.</p>
<ul className="grid grid-cols-1 sm:grid-cols-2 gap-y-3 gap-x-2 relative z-10 text-sm">
<li className="flex items-start text-slate-300">
<span className="material-icons text-accent-blue text-[16px] mr-2 mt-[3px]">check_circle</span>
    Advisory/Business Consulting
</li>
<li className="flex items-start text-slate-300">
<span className="material-icons text-accent-blue text-[16px] mr-2 mt-[3px]">check_circle</span>
    Legacy Modernization
</li>
<li className="flex items-start text-slate-300">
<span className="material-icons text-accent-blue text-[16px] mr-2 mt-[3px]">check_circle</span>
    Infrastructure &amp; Cloud Services
</li>
<li className="flex items-start text-slate-300">
<span className="material-icons text-accent-blue text-[16px] mr-2 mt-[3px]">check_circle</span>
    Digital Transformation
</li>
<li className="flex items-start text-slate-300">
<span className="material-icons text-accent-blue text-[16px] mr-2 mt-[3px]">check_circle</span>
    Enterprise Product Dev
</li>
<li className="flex items-start text-slate-300">
<span className="material-icons text-accent-blue text-[16px] mr-2 mt-[3px]">check_circle</span>
    Quality Eng. &amp; Assurance
</li>
<li className="flex items-start text-slate-300">
<span className="material-icons text-accent-blue text-[16px] mr-2 mt-[3px]">check_circle</span>
    Software App Services
</li>
<li className="flex items-start text-slate-300">
<span className="material-icons text-accent-blue text-[16px] mr-2 mt-[3px]">check_circle</span>
    IT Staffing
</li>
</ul>
</div>
<div className="relative overflow-hidden rounded-xl block-gradient text-primary-text p-8 lg:p-10 shadow-sm border border-transparent hover:border-accent-blue transition-colors duration-300 cursor-default">
<div className="absolute top-0 right-0 w-32 h-32 bg-[#081a3a]/5 rounded-bl-full -mr-8 -mt-8"></div>
<h3 className="text-2xl font-bold font-display text-white mb-4 relative z-10">Private Sector</h3>
<p className="text-slate-300 text-sm leading-relaxed mb-6 relative z-10">Delivering mission-critical solutions and fostering technology modernization across Financial, Healthcare, Pharmaceutical, Retail, Telecom, Utilities, and other key industries.</p>
<ul className="grid grid-cols-1 sm:grid-cols-2 gap-y-3 gap-x-2 relative z-10 text-sm">
<li className="flex items-start text-slate-300">
<span className="material-icons text-accent-blue text-[16px] mr-2 mt-[3px]">check_circle</span>
    COTS &amp; MOTS Solutions
</li>
<li className="flex items-start text-slate-300">
<span className="material-icons text-accent-blue text-[16px] mr-2 mt-[3px]">check_circle</span>
    Digital Transformation
</li>
<li className="flex items-start text-slate-300">
<span className="material-icons text-accent-blue text-[16px] mr-2 mt-[3px]">check_circle</span>
    Infrastructure &amp; Cloud Services
</li>
<li className="flex items-start text-slate-300">
<span className="material-icons text-accent-blue text-[16px] mr-2 mt-[3px]">check_circle</span>
    Systems Integration
</li>
<li className="flex items-start text-slate-300">
<span className="material-icons text-accent-blue text-[16px] mr-2 mt-[3px]">check_circle</span>
    Software App Services
</li>
<li className="flex items-start text-slate-300">
<span className="material-icons text-accent-blue text-[16px] mr-2 mt-[3px]">check_circle</span>
    Quality Eng. &amp; Assurance
</li>
<li className="flex items-start text-slate-300">
<span className="material-icons text-accent-blue text-[16px] mr-2 mt-[3px]">check_circle</span>
    Enterprise Product Dev
</li>
<li className="flex items-start text-slate-300">
<span className="material-icons text-accent-blue text-[16px] mr-2 mt-[3px]">check_circle</span>
    IT Staffing
</li>
</ul>
</div>
</div>
</div>
</section>
<section className="py-20 bg-[#0d1117] relative border-t border-white/10">
<div className="container mx-auto px-6 lg:px-12 text-center">
  <h2 className="text-3xl lg:text-5xl font-display font-bold text-white mb-16 tracking-tight">Clients and Technology Partners</h2>
  
  <div className="grid grid-cols-1 md:grid-cols-2 gap-16 relative">
    
    {/*  Clients side  */}
    <div>
       <div className="flex items-center justify-center mb-10">
          <div className="h-px bg-white/20 flex-grow"></div>
          <h3 className="text-3xl font-bold text-[#84cc16] px-6 font-display">Clients</h3>
          <div className="h-px bg-white/20 flex-grow"></div>
       </div>

       <div className="flex flex-wrap justify-center gap-6 items-center text-white/70">
          <span className="text-xl font-bold font-serif italic">petco</span>
          <span className="text-xl font-black bg-white rounded-full text-black px-2 py-1 leading-none tracking-tighter">gsk</span>
          <div className="text-[10px] font-bold text-center leading-tight">NYC<br /><span className="text-[8px] font-normal">Consumer and<br />Worker Protection</span></div>
          <div className="text-[10px] font-bold text-center leading-tight">NYC<br /><span className="text-[8px] font-normal">Small Business<br />Services</span></div>
          <div className="text-[10px] font-bold text-center leading-tight">NYC<br /><span className="text-[8px] font-normal">Department of<br />Education</span></div>
          <span className="text-[10px] font-bold uppercase tracking-widest border border-white/50 px-2 py-1 rounded-full">FDNY</span>
          <div className="text-[10px] font-bold text-center leading-tight">DENVER<br /><span className="text-[7px] font-normal uppercase">The Mile High City</span></div>
          <span className="text-sm font-bold tracking-tight lowercase text-white">desibasket</span>
          <div className="text-[10px] font-bold text-center leading-tight">NYC<br /><span className="text-[7px] font-normal">Housing Preservation &amp; Development</span></div>
          <span className="text-xs font-bold tracking-widest">Liquidnet<span className="text-blue-500 text-[10px]">~</span></span>
          <span className="text-sm font-serif">galax<span className="font-bold">Solutions</span></span>
          <span className="text-lg font-black tracking-tighter">Genmab</span>
          <div className="text-[8px] font-bold text-center leading-tight uppercase border border-white/30 p-1">New York City<br />Housing<br />Authority</div>
          <span className="text-sm font-semibold flex items-center gap-1"><span className="grid grid-cols-2 gap-[1px] w-2 h-2"><span className="bg-[#f25022]"></span><span className="bg-[#7fba00]"></span><span className="bg-[#00a4ef]"></span><span className="bg-[#ffb900]"></span></span> Microsoft</span>
          <span className="text-lg font-serif font-bold tracking-tight">Prudential</span>
          <span className="text-sm font-black tracking-tight border-t-[3px] border-white pt-1">NEW YORK CITY DOT</span>
          <span className="text-[10px] font-bold border rounded-full px-2 py-1">OATH NYC</span>
          <div className="text-[8px] font-bold leading-tight">Department of<br />Youth &amp; Community<br />Development</div>
          <span className="text-xs font-black uppercase">City of Anaheim</span>
          <span className="text-xs font-black tracking-tighter">NYC<span className="text-[8px]">DOITT</span></span>
       </div>
    </div>

    {/*  Partners side  */}
    <div>
       <div className="flex items-center justify-center mb-10">
          <div className="h-px bg-white/20 flex-grow"></div>
          <h3 className="text-3xl font-bold text-[#84cc16] px-6 font-display">Partners</h3>
          <div className="h-px bg-white/20 flex-grow"></div>
       </div>

       <div className="flex flex-wrap justify-center gap-8 items-center text-white/80">
          <span className="text-xl font-semibold flex items-center gap-2 mb-2"><span className="grid grid-cols-2 gap-[1px] w-4 h-4"><span className="bg-white"></span><span className="bg-white"></span><span className="bg-white"></span><span className="bg-white"></span></span> Microsoft</span>
          <span className="text-2xl font-bold tracking-tighter lowercase mb-2">gcom</span>
          <div className="text-xl font-black tracking-tight leading-none mb-2">orbit<br /><span className="text-[8px] font-normal uppercase tracking-widest text-white/50">reporting + analytics</span></div>
          <span className="text-2xl font-black italic tracking-tighter mb-2">SAIC.</span>
          <span className="text-xl font-light mb-2">PruTech</span>
          <span className="text-2xl font-serif font-semibold italic mb-2">Spruce</span>
          <span className="text-xl font-bold tracking-widest uppercase mb-2 text-gray-300">Archibus</span>
          <span className="text-xl font-sans font-bold tracking-tight mb-2">Accela</span>
          <div className="mb-2 text-center"><span className="text-xl font-black uppercase tracking-widest">Mythics</span><br /><span className="text-[8px] text-white/50">where your digital modernization takes flight</span></div>
          <div className="mb-2 text-center"><span className="text-xl font-black uppercase tracking-tighter">TEKsystems<span className="text-blue-500 font-sans text-xs">®</span></span><br /><span className="text-[8px] italic uppercase text-right block">Own change</span></div>
          <span className="text-xl font-black uppercase tracking-tight mb-2">SIMPLIGOV</span>
          <span className="text-2xl font-bold lowercase tracking-tighter mb-2">infor</span>
          <div className="mb-2 text-center"><span className="text-xl font-bold tracking-widest uppercase text-white/90">RANGAM</span><br /><span className="text-[8px] italic text-white/60">Empathy Drives Innovation®</span></div>
          <div className="text-center mb-2"><span className="material-icons text-white/70">hub</span><br /><span className="text-sm font-bold uppercase tracking-widest">Synergy<br />Technologies</span></div>
          <div className="text-center mb-2"><span className="text-sm font-serif font-bold">Synergy America, Inc.</span><br /><span className="text-[8px] italic text-white/50">Technology Staffing &amp; Solutions</span></div>
       </div>
    </div>
  </div>
</div>
</section>

<section className="py-20 bg-white dark:bg-background-dark">
<div className="container mx-auto px-6 lg:px-12">
<div className="flex flex-col md:flex-row justify-between items-end mb-12">
<div className="max-w-2xl">
<h2 className="text-3xl lg:text-4xl font-display font-bold text-primary-text dark:text-white mb-4">Join Our Team</h2>
<p className="text-slate-600 dark:text-slate-400 text-lg">
                        We are constantly looking for talented individuals to help us drive innovation. Explore our latest opportunities.
                    </p>
</div>
<Link className="hidden md:inline-flex items-center text-primary-text dark:text-white font-bold hover:underline decoration-2 underline-offset-4 decoration-accent-blue transition-all" to="/careers">
                    View All Openings <span className="material-icons text-sm ml-2">arrow_forward</span>
</Link>
</div>
<div className="grid grid-cols-1 md:grid-cols-2 gap-8">
<div className="border border-border-light dark:border-white/10 rounded p-8 hover:border-accent-blue transition-colors duration-300">
<div className="flex justify-between items-start mb-4">
<h3 className="text-xl font-bold text-primary-text dark:text-white font-display">Senior Solutions Architect</h3>
<span className="px-3 py-1 bg-green-100 text-green-700 text-xs font-bold rounded-full uppercase">Remote</span>
</div>
<p className="text-slate-600 dark:text-slate-300 mb-6 line-clamp-2">
                        Lead the design and implementation of complex enterprise solutions. You will work closely with stakeholders to define technical requirements and ensure scalable architecture.
                    </p>
<Link className="btn-primary inline-flex items-center justify-center px-6 py-2 text-sm font-semibold rounded" to="/careers">
                        Apply Now
                    </Link>
</div>
<div className="border border-border-light dark:border-white/10 rounded p-8 hover:border-accent-blue transition-colors duration-300">
<div className="flex justify-between items-start mb-4">
<h3 className="text-xl font-bold text-primary-text dark:text-white font-display">Data Engineer</h3>
<span className="px-3 py-1 bg-blue-100 text-blue-700 text-xs font-bold rounded-full uppercase">New York, NY</span>
</div>
<p className="text-slate-600 dark:text-slate-300 mb-6 line-clamp-2">
                        Build and maintain robust data pipelines. We are looking for an expert in Python and SQL who can transform raw data into actionable business insights.
                    </p>
<Link className="btn-primary inline-flex items-center justify-center px-6 py-2 text-sm font-semibold rounded" to="/careers">
                        Apply Now
                    </Link>
</div>
</div>
<div className="mt-8 md:hidden text-center">
<Link className="inline-flex items-center text-primary-text dark:text-white font-bold hover:underline decoration-2 underline-offset-4 decoration-accent-blue transition-all" to="/careers">
                    View All Openings <span className="material-icons text-sm ml-2">arrow_forward</span>
</Link>
</div>
</div>
</section>
    </>
  );
}
