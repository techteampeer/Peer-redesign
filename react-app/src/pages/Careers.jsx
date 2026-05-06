import React from 'react';
import { Link } from 'react-router-dom';

export default function Careers() {
  return (
    <>
      {/*  Navigation Bar End  */}
<section className="relative bg-primary-light overflow-hidden">
<div className="absolute inset-0 pointer-events-none">
<div className="absolute -right-20 -top-20 w-96 h-96 bg-blue-500/30 rounded-full blur-3xl"></div>
<div className="absolute -left-20 top-20 w-80 h-80 bg-blue-400/20 rounded-full blur-3xl"></div>
</div>
<div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32 text-center">
<h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white tracking-tight mb-6">
                Join Our Team
            </h1>
<p className="mt-4 max-w-2xl mx-auto text-xl text-slate-300">
                Build the future of IT consulting with Peer Consulting Resources. We are looking for innovators, problem solvers, and leaders.
            </p>
<div className="mt-10">
<a className="inline-flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-lg text-white bg-primary hover:bg-primary-dark md:text-lg transition-colors duration-200" href="#open-positions">
                    View Open Positions
                </a>
</div>
</div>
</section>
<section className="py-20 bg-white dark:bg-surface-dark">
<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
<div className="text-center mb-16">
<h2 className="text-3xl font-bold text-primary-text dark:text-white sm:text-4xl">Our Culture Pillars</h2>
<p className="mt-4 text-lg text-slate-600 dark:text-slate-400">At Peer, we believe in a workplace defined by our core values.</p>
</div>
<div className="grid grid-cols-1 md:grid-cols-3 gap-10">
      <div className="relative group p-10 bg-white dark:bg-background-dark rounded-xl transition-all duration-300 hover:shadow-2xl hover:bg-[#0d2248] hover:-translate-y-3 cursor-pointer border border-transparent">
        <div className="w-14 h-14 bg-accent-blue/10 rounded-lg flex items-center justify-center mb-6 text-accent-blue group-hover:bg-white transition-colors">
          <span className="material-icons text-3xl">handshake</span>
        </div>
        <h3 className="text-xl font-bold text-primary-text dark:text-white mb-3 group-hover:text-white transition-colors">Alliance</h3>
        <p className="text-slate-600 dark:text-slate-400 leading-relaxed group-hover:text-blue-100 transition-colors">
          We build strong, lasting partnerships both internally within our teams and externally with our clients. Together, we achieve more.
        </p>
      </div>
      <div className="relative group p-10 bg-white dark:bg-background-dark rounded-xl transition-all duration-300 hover:shadow-2xl hover:bg-[#0d2248] hover:-translate-y-3 cursor-pointer border border-transparent">
        <div className="w-14 h-14 bg-accent-blue/10 rounded-lg flex items-center justify-center mb-6 text-accent-blue group-hover:bg-white transition-colors">
          <span className="material-icons text-3xl">visibility</span>
        </div>
        <h3 className="text-xl font-bold text-primary-text dark:text-white mb-3 group-hover:text-white transition-colors">Transparency</h3>
        <p className="text-slate-600 dark:text-slate-400 leading-relaxed group-hover:text-blue-100 transition-colors">
          Open communication is the foundation of our trust. We value honesty and clarity in every interaction and decision we make.
        </p>
      </div>
      <div className="relative group p-10 bg-white dark:bg-background-dark rounded-xl transition-all duration-300 hover:shadow-2xl hover:bg-[#0d2248] hover:-translate-y-3 cursor-pointer border border-transparent">
        <div className="w-14 h-14 bg-accent-blue/10 rounded-lg flex items-center justify-center mb-6 text-accent-blue group-hover:bg-white transition-colors">
          <span className="material-icons text-3xl">bolt</span>
        </div>
        <h3 className="text-xl font-bold text-primary-text dark:text-white mb-3 group-hover:text-white transition-colors">Empowerment</h3>
        <p className="text-slate-600 dark:text-slate-400 leading-relaxed group-hover:text-blue-100 transition-colors">
          We provide the tools, autonomy, and support you need to succeed. Your growth drives our collective innovation.
        </p>
      </div>
</div>
</div>
</section>
<section className="py-20 block-gradient text-primary-text flex-grow" id="open-positions">
<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
<div className="text-center mb-12">
<h2 className="text-3xl font-bold text-primary-text dark:text-white">Current Opportunities</h2>
<p className="mt-2 text-slate-600 dark:text-slate-400">Find your next role with us.</p>
</div>
<div className="bg-white dark:bg-surface-dark p-4 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 mb-10">
<div className="grid grid-cols-1 md:grid-cols-12 gap-4">
<div className="md:col-span-5 relative">
<div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
<span className="material-icons text-slate-400">search</span>
</div>
<input className="input-focus-transition block w-full pl-10 pr-3 py-3 border border-[#D0D5DD] dark:border-slate-600 rounded-lg leading-5 bg-white dark:bg-background-dark text-slate-900 dark:text-white placeholder-slate-500 sm:text-sm" placeholder="Search by job title, keyword..." type="text"/>
</div>
<div className="md:col-span-3">
<select className="input-focus-transition block w-full py-3 px-3 border border-[#D0D5DD] dark:border-slate-600 bg-white dark:bg-background-dark text-slate-900 dark:text-white rounded-lg sm:text-sm">
<option>All Locations</option>
<option>Remote</option>
<option>New York, NY</option>
<option>Chicago, IL</option>
<option>Austin, TX</option>
</select>
</div>
<div className="md:col-span-3">
<select className="input-focus-transition block w-full py-3 px-3 border border-[#D0D5DD] dark:border-slate-600 bg-white dark:bg-background-dark text-slate-900 dark:text-white rounded-lg sm:text-sm">
<option>All Departments</option>
<option>Engineering</option>
<option>Consulting</option>
<option>Design</option>
<option>Sales</option>
</select>
</div>
<div className="md:col-span-1">
<button className="w-full h-full bg-primary-light hover:bg-primary-light/80 text-primary-text font-medium py-3 px-4 rounded-lg flex items-center justify-center transition-colors">
<span className="material-icons text-sm">filter_list</span>
</button>
</div>
</div>
</div>
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
<div className="flex flex-col bg-white dark:bg-surface-dark rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 job-card-hover">
<div className="p-6 flex-grow">
<div className="flex justify-between items-start mb-4">
<span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200">
                                Engineering
                            </span>
<span className="text-xs text-slate-500 dark:text-slate-400">2 days ago</span>
</div>
<h3 className="text-xl font-bold text-primary-text dark:text-white mb-2">Senior Cloud Architect</h3>
<p className="text-sm text-slate-600 dark:text-slate-400 mb-6 line-clamp-2">
                            Lead cloud migration strategies for enterprise clients using AWS and Azure infrastructure.
                        </p>
<div className="space-y-2">
<div className="flex items-center text-sm text-slate-500 dark:text-slate-400">
<span className="material-icons text-lg mr-2 text-slate-400">location_on</span>
                                Remote / US
                            </div>
<div className="flex items-center text-sm text-slate-500 dark:text-slate-400">
<span className="material-icons text-lg mr-2 text-slate-400">work</span>
                                Full-time
                            </div>
</div>
</div>
<div className="px-6 pb-6 pt-2">
<button className="w-full bg-primary-light text-primary-text font-medium py-2.5 px-4 rounded-lg flex items-center justify-center group btn-hover-effect" onclick="window.location.href='Careers.html'">
                            Apply Now
                            <span className="material-icons text-sm ml-2 group-hover:translate-x-1 transition-transform">arrow_forward</span>
</button>
</div>
</div>
<div className="flex flex-col bg-white dark:bg-surface-dark rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 job-card-hover">
<div className="p-6 flex-grow">
<div className="flex justify-between items-start mb-4">
<span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-indigo-100 text-indigo-800 dark:bg-indigo-900 dark:text-indigo-200">
                                Data
                            </span>
<span className="text-xs text-slate-500 dark:text-slate-400">1 week ago</span>
</div>
<h3 className="text-xl font-bold text-primary-text dark:text-white mb-2">Lead Data Analyst</h3>
<p className="text-sm text-slate-600 dark:text-slate-400 mb-6 line-clamp-2">
                            Analyze complex datasets to drive business insights for our financial sector clients.
                        </p>
<div className="space-y-2">
<div className="flex items-center text-sm text-slate-500 dark:text-slate-400">
<span className="material-icons text-lg mr-2 text-slate-400">location_on</span>
                                Chicago, IL
                            </div>
<div className="flex items-center text-sm text-slate-500 dark:text-slate-400">
<span className="material-icons text-lg mr-2 text-slate-400">work</span>
                                Contract
                            </div>
</div>
</div>
<div className="px-6 pb-6 pt-2">
<button className="w-full bg-primary-light text-primary-text font-medium py-2.5 px-4 rounded-lg flex items-center justify-center group btn-hover-effect" onclick="window.location.href='Careers.html'">
                            Apply Now
                            <span className="material-icons text-sm ml-2 group-hover:translate-x-1 transition-transform">arrow_forward</span>
</button>
</div>
</div>
<div className="flex flex-col bg-white dark:bg-surface-dark rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 job-card-hover">
<div className="p-6 flex-grow">
<div className="flex justify-between items-start mb-4">
<span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">
                                Consulting
                            </span>
<span className="text-xs text-slate-500 dark:text-slate-400">New</span>
</div>
<h3 className="text-xl font-bold text-primary-text dark:text-white mb-2">IT Strategy Consultant</h3>
<p className="text-sm text-slate-600 dark:text-slate-400 mb-6 line-clamp-2">
                            Partner with C-suite executives to define technology roadmaps and digital transformation.
                        </p>
<div className="space-y-2">
<div className="flex items-center text-sm text-slate-500 dark:text-slate-400">
<span className="material-icons text-lg mr-2 text-slate-400">location_on</span>
                                New York, NY
                            </div>
<div className="flex items-center text-sm text-slate-500 dark:text-slate-400">
<span className="material-icons text-lg mr-2 text-slate-400">work</span>
                                Full-time
                            </div>
</div>
</div>
<div className="px-6 pb-6 pt-2">
<button className="w-full bg-primary-light text-primary-text font-medium py-2.5 px-4 rounded-lg flex items-center justify-center group btn-hover-effect" onclick="window.location.href='Careers.html'">
                            Apply Now
                            <span className="material-icons text-sm ml-2 group-hover:translate-x-1 transition-transform">arrow_forward</span>
</button>
</div>
</div>
<div className="flex flex-col bg-white dark:bg-surface-dark rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 job-card-hover">
<div className="p-6 flex-grow">
<div className="flex justify-between items-start mb-4">
<span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200">
                                Product
                            </span>
<span className="text-xs text-slate-500 dark:text-slate-400">3 days ago</span>
</div>
<h3 className="text-xl font-bold text-primary-text dark:text-white mb-2">Product Owner</h3>
<p className="text-sm text-slate-600 dark:text-slate-400 mb-6 line-clamp-2">
                            Manage the product backlog and stakeholder expectations for our internal platforms.
                        </p>
<div className="space-y-2">
<div className="flex items-center text-sm text-slate-500 dark:text-slate-400">
<span className="material-icons text-lg mr-2 text-slate-400">location_on</span>
                                Austin, TX
                            </div>
<div className="flex items-center text-sm text-slate-500 dark:text-slate-400">
<span className="material-icons text-lg mr-2 text-slate-400">work</span>
                                Full-time
                            </div>
</div>
</div>
<div className="px-6 pb-6 pt-2">
<button className="w-full bg-primary-light text-primary-text font-medium py-2.5 px-4 rounded-lg flex items-center justify-center group btn-hover-effect" onclick="window.location.href='Careers.html'">
                            Apply Now
                            <span className="material-icons text-sm ml-2 group-hover:translate-x-1 transition-transform">arrow_forward</span>
</button>
</div>
</div>
<div className="flex flex-col bg-white dark:bg-surface-dark rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 job-card-hover">
<div className="p-6 flex-grow">
<div className="flex justify-between items-start mb-4">
<span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200">
                                Engineering
                            </span>
<span className="text-xs text-slate-500 dark:text-slate-400">2 weeks ago</span>
</div>
<h3 className="text-xl font-bold text-primary-text dark:text-white mb-2">Frontend Developer</h3>
<p className="text-sm text-slate-600 dark:text-slate-400 mb-6 line-clamp-2">
                            Build responsive, accessible user interfaces using React and modern CSS frameworks.
                        </p>
<div className="space-y-2">
<div className="flex items-center text-sm text-slate-500 dark:text-slate-400">
<span className="material-icons text-lg mr-2 text-slate-400">location_on</span>
                                Remote / US
                            </div>
<div className="flex items-center text-sm text-slate-500 dark:text-slate-400">
<span className="material-icons text-lg mr-2 text-slate-400">work</span>
                                Contract
                            </div>
</div>
</div>
<div className="px-6 pb-6 pt-2">
<button className="w-full bg-primary-light text-primary-text font-medium py-2.5 px-4 rounded-lg flex items-center justify-center group btn-hover-effect" onclick="window.location.href='Careers.html'">
                            Apply Now
                            <span className="material-icons text-sm ml-2 group-hover:translate-x-1 transition-transform">arrow_forward</span>
</button>
</div>
</div>
<div className="flex flex-col bg-white dark:bg-surface-dark rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 job-card-hover">
<div className="p-6 flex-grow">
<div className="flex justify-between items-start mb-4">
<span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200">
                                Security
                            </span>
<span className="text-xs text-slate-500 dark:text-slate-400">5 days ago</span>
</div>
<h3 className="text-xl font-bold text-primary-text dark:text-white mb-2">Cybersecurity Analyst</h3>
<p className="text-sm text-slate-600 dark:text-slate-400 mb-6 line-clamp-2">
                            Monitor, detect, and respond to security threats to protect client infrastructure.
                        </p>
<div className="space-y-2">
<div className="flex items-center text-sm text-slate-500 dark:text-slate-400">
<span className="material-icons text-lg mr-2 text-slate-400">location_on</span>
                                Washington, DC
                            </div>
<div className="flex items-center text-sm text-slate-500 dark:text-slate-400">
<span className="material-icons text-lg mr-2 text-slate-400">work</span>
                                Full-time
                            </div>
</div>
</div>
<div className="px-6 pb-6 pt-2">
<button className="w-full bg-primary-light text-primary-text font-medium py-2.5 px-4 rounded-lg flex items-center justify-center group btn-hover-effect" onclick="window.location.href='Careers.html'">
                            Apply Now
                            <span className="material-icons text-sm ml-2 group-hover:translate-x-1 transition-transform">arrow_forward</span>
</button>
</div>
</div>
</div>
<div className="mt-12 flex justify-center">
<nav aria-label="Pagination" className="relative z-0 inline-flex rounded-md shadow-sm -space-x-px">
<a className="relative inline-flex items-center px-2 py-2 rounded-l-md border border-slate-300 dark:border-slate-600 bg-white dark:bg-surface-dark text-sm font-medium text-slate-500 hover:bg-slate-50 dark:hover:bg-slate-700" href="#">
<span className="material-icons text-sm">chevron_left</span>
</a>
<a aria-current="page" className="z-10 bg-primary-light/10 border-primary text-primary-text relative inline-flex items-center px-4 py-2 border text-sm font-medium" href="#">1</a>
<a className="bg-white dark:bg-surface-dark border-slate-300 dark:border-slate-600 text-slate-500 hover:bg-slate-50 dark:hover:bg-slate-700 relative inline-flex items-center px-4 py-2 border text-sm font-medium" href="#">2</a>
<a className="relative inline-flex items-center px-2 py-2 rounded-r-md border border-slate-300 dark:border-slate-600 bg-white dark:bg-surface-dark text-sm font-medium text-slate-500 hover:bg-slate-50 dark:hover:bg-slate-700" href="#">
<span className="material-icons text-sm">chevron_right</span>
</a>
</nav>
</div>
</div>
</section>
    </>
  );
}
