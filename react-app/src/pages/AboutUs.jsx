import React from 'react';
import { Link } from 'react-router-dom';

export default function AboutUs() {
  return (
    <>
      {/*  Navigation Bar End  */}
<section className="relative bg-primary-light overflow-hidden">
<div className="absolute inset-0 opacity-10">
<div className="absolute right-0 top-0 -mr-20 -mt-20 h-96 w-96 rounded-full bg-blue-400 blur-3xl"></div>
<div className="absolute left-0 bottom-0 -ml-20 -mb-20 h-80 w-80 rounded-full bg-indigo-500 blur-3xl"></div>
</div>
<div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32 flex flex-col items-center text-center">
<span className="text-accent-blue font-semibold tracking-wider text-sm uppercase mb-4">About Peer Consulting Resources</span>
<h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-white tracking-tight max-w-4xl leading-tight mb-6">
                To Help Our Clients Build <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-700 to-indigo-800">Stronger &amp; Innovative</span> Businesses
</h1>
<p className="mt-4 max-w-2xl text-xl text-slate-700 font-light">
                By providing technology professionals and/or software services.
            </p>
</div>
</section>
<section className="py-20 bg-white dark:bg-slate-900">
<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
<div className="lg:grid lg:grid-cols-2 lg:gap-16 items-center">
<div className="relative mb-12 lg:mb-0 group">
<div className="absolute inset-0 block-gradient transform translate-x-3 translate-y-3 rounded-xl opacity-20 group-hover:translate-x-4 group-hover:translate-y-4 transition-transform duration-300"></div>
<div className="relative rounded-xl overflow-hidden shadow-xl aspect-[4/3]">
<img alt="Diverse team collaborating in modern office" className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-700" data-alt="Professional team meeting around a conference table" src="https://lh3.googleusercontent.com/aida-public/AB6AXuB7qL2ALKetkmC6Io0Q8Evj4r3i6exXngnACWcl7ph2aeG2OLteHdgHIo3EVBPnxoHO-JN2kQB7Rn606IbimLss8FZ7pVrv8jD4LdPpbdVI8WebBWOI8SOAnvNAPGosUyADMUWss6Hglvt7GotxQnc4W8KGjolWeS-F5e6y4CHD_C7oGLkbu5bNrJzDFEDrgypUDjmgMqvnhfLmsHtS6QsHFDUfWdQI6JVVvJgRBeyJ9768HzE-PNd4JhkgmK3pSV8FeCEjuR763R-J"/>
</div>
</div>
<div>
<h2 className="text-3xl font-heading font-bold text-primary-text dark:text-white mb-6">Who We Are</h2>
<div className="prose prose-lg text-slate-600 dark:text-slate-300 mb-8 font-display">
<p className="mb-4">
                            Peer Consulting Resources, Inc. is a technology company that provides information technology, consulting, and sourcing services. We combine technology innovation, deep industry &amp; business process expertise, and our passion for client satisfaction to ensure that business' functions work faster, cheaper, and better.
                        </p>
<p>
                            Peer Consulting helps its clients transform their businesses and take them to the next level with its ability to conceptualize, architect, implement, test, and support new and expanded functionalities.
                        </p>
</div>
<div className="bg-background-light dark:bg-slate-800 border-l-4 border-primary p-6 rounded-r-lg hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors duration-150">
<h3 className="text-xl font-heading font-bold text-primary-text dark:text-blue-100 mb-2">Our Mission</h3>
<p className="text-slate-700 dark:text-slate-300 italic transition-colors duration-120">
                            "To help our clients build stronger and innovative businesses by providing technology professionals and/or software services."
                        </p>
</div>
<div className="mt-8">
<a className="inline-flex items-center text-primary-text dark:text-blue-300 font-semibold hover:text-accent-blue dark:hover:text-accent-blue transition-colors duration-120 group" href="#">
                            Learn more about our history
                            <span className="material-icons-outlined ml-2 transform group-hover:translate-x-1 transition-transform duration-120">arrow_forward</span>
</a>
</div>
</div>
</div>
</div>
</section>
<section className="py-20 bg-background-light dark:bg-background-dark">
<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
<div className="text-center mb-16">
<h2 className="text-3xl font-heading font-bold text-primary-text dark:text-white">Our Core Values</h2>
<p className="mt-4 text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">The principles that guide every decision we make and every relationship we build.</p>
</div>
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
      <div className="bg-white dark:bg-slate-800 p-8 rounded-lg border border-slate-200 dark:border-slate-700 hover:border-transparent hover:shadow-2xl hover:bg-[#0d2248] transition-all duration-300 group flex flex-col items-center text-center h-full transform hover:-translate-y-3 cursor-pointer">
        <div className="w-14 h-14 rounded-full bg-blue-50 dark:bg-slate-700 flex items-center justify-center mb-6 group-hover:bg-white group-hover:text-[#0d2248] transition-colors duration-300 text-primary-text dark:text-blue-300">
          <span className="material-icons-outlined text-3xl">sentiment_satisfied_alt</span>
        </div>
        <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3 font-heading group-hover:text-white transition-colors">Customer-centric</h3>
        <p className="text-sm text-slate-600 dark:text-slate-400 group-hover:text-blue-100 transition-colors leading-relaxed">We acknowledge that we are here because of the customer. We conduct ourselves with passion and commitment towards customer satisfaction, always motivated to exceed expectations.</p>
      </div>
      <div className="bg-white dark:bg-slate-800 p-8 rounded-lg border border-slate-200 dark:border-slate-700 hover:border-transparent hover:shadow-2xl hover:bg-[#0d2248] transition-all duration-300 group flex flex-col items-center text-center h-full transform hover:-translate-y-3 cursor-pointer">
        <div className="w-14 h-14 rounded-full bg-blue-50 dark:bg-slate-700 flex items-center justify-center mb-6 group-hover:bg-white group-hover:text-[#0d2248] transition-colors duration-300 text-primary-text dark:text-blue-300">
          <span className="material-icons-outlined text-3xl">verified_user</span>
        </div>
        <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3 font-heading group-hover:text-white transition-colors">Integrity</h3>
        <p className="text-sm text-slate-600 dark:text-slate-400 group-hover:text-blue-100 transition-colors leading-relaxed">We do what is right. We adhere to moral and legal principles, value and respect our clients, and take ownership of our behaviors and results.</p>
      </div>
      <div className="bg-white dark:bg-slate-800 p-8 rounded-lg border border-slate-200 dark:border-slate-700 hover:border-transparent hover:shadow-2xl hover:bg-[#0d2248] transition-all duration-300 group flex flex-col items-center text-center h-full transform hover:-translate-y-3 cursor-pointer">
        <div className="w-14 h-14 rounded-full bg-blue-50 dark:bg-slate-700 flex items-center justify-center mb-6 group-hover:bg-white group-hover:text-[#0d2248] transition-colors duration-300 text-primary-text dark:text-blue-300">
          <span className="material-icons-outlined text-3xl">groups</span>
        </div>
        <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3 font-heading group-hover:text-white transition-colors">Teamwork</h3>
        <p className="text-sm text-slate-600 dark:text-slate-400 group-hover:text-blue-100 transition-colors leading-relaxed">We appreciate different behavioral styles and perspectives, actively work to break down silos, and collaborate globally to achieve more together than we can on our own.</p>
      </div>
      <div className="bg-white dark:bg-slate-800 p-8 rounded-lg border border-slate-200 dark:border-slate-700 hover:border-transparent hover:shadow-2xl hover:bg-[#0d2248] transition-all duration-300 group flex flex-col items-center text-center h-full transform hover:-translate-y-3 cursor-pointer">
        <div className="w-14 h-14 rounded-full bg-blue-50 dark:bg-slate-700 flex items-center justify-center mb-6 group-hover:bg-white group-hover:text-[#0d2248] transition-colors duration-300 text-primary-text dark:text-blue-300">
          <span className="material-icons-outlined text-3xl">lightbulb</span>
        </div>
        <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3 font-heading group-hover:text-white transition-colors">Innovation</h3>
        <p className="text-sm text-slate-600 dark:text-slate-400 group-hover:text-blue-100 transition-colors leading-relaxed">We value innovation as the cornerstone of our existence, actively promote it through curiosity and continuous learning, and encourage risk-taking to challenge the status quo.</p>
      </div>
      <div className="bg-white dark:bg-slate-800 p-8 rounded-lg border border-slate-200 dark:border-slate-700 hover:border-transparent hover:shadow-2xl hover:bg-[#0d2248] transition-all duration-300 group flex flex-col items-center text-center h-full transform hover:-translate-y-3 cursor-pointer">
        <div className="w-14 h-14 rounded-full bg-blue-50 dark:bg-slate-700 flex items-center justify-center mb-6 group-hover:bg-white group-hover:text-[#0d2248] transition-colors duration-300 text-primary-text dark:text-blue-300">
          <span className="material-icons-outlined text-3xl">military_tech</span>
        </div>
        <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3 font-heading group-hover:text-white transition-colors">Quality</h3>
        <p className="text-sm text-slate-600 dark:text-slate-400 group-hover:text-blue-100 transition-colors leading-relaxed">We place quality above everything else. We measure everything that matters, drive continuous improvement, and define ourselves by our ability to deliver the highest quality solutions.</p>
      </div>
</div>
</div>
</section>
<section className="py-20 bg-white dark:bg-slate-900">
<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
<div className="mb-12 text-center">
<span className="text-primary-text font-semibold tracking-wider text-sm uppercase mb-2 block">Global Reach</span>
<h2 className="text-3xl font-heading font-bold text-slate-900 dark:text-white">Our Presence</h2>
<p className="mt-4 text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">Strategically located to serve clients across time zones with round-the-clock support.</p>
</div>
<div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
<div className="relative group rounded-xl overflow-hidden shadow-lg h-64 md:h-80 cursor-default">
<img alt="Princeton New Jersey architecture" className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" data-alt="Modern building facade representing corporate headquarters" data-location="Princeton, NJ" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBtw2wLRM50o4JStyZE4-zfF-5ufY06qmdsG1buBCJ6f9GPxEKT4NG_7iaNGLXpw3kbJBwQy_HgF5nQpcDoO-tSyf6v-4U7pXMMCZ1zOj4RhXV7Q15qnTJ5oqZ2jrBJZZQerEti4dB2oWJSHNArNFc95VzZWZcMes5MeO7ZzBG11SCDcjQ6HXMqG2b2ZRT-HjniIn34sUrzmoTRPudvstBeh5FrEI5aMOuyvqRIP81e-b_wxSkdNrDcKYrc6vZyd3A-BgdexZYsySNM"/>
<div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/50 to-transparent opacity-90 transition-opacity duration-300 group-hover:opacity-100"></div>
<div className="absolute bottom-0 left-0 p-8 w-full transition-all duration-300 group-hover:pb-10">
<div className="flex items-center text-accent-blue mb-2 transition-transform duration-300 group-hover:-translate-y-1">
<span className="material-icons-outlined mr-2">business</span>
<span className="uppercase tracking-widest text-xs font-bold">Headquarters</span>
</div>
<h3 className="text-2xl font-bold text-white font-heading transition-transform duration-300 group-hover:-translate-y-1">Princeton, NJ</h3>
<p className="text-slate-200 mt-2 text-sm opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-4 group-hover:translate-y-0 delay-75">
                            Driving our North American operations and client relations.
                        </p>
</div>
</div>
<div className="relative group rounded-xl overflow-hidden shadow-lg h-64 md:h-80 cursor-default">
<img alt="Bengaluru tech park skyline" className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" data-alt="Glass office building representing technology center" data-location="Bengaluru, India" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDNo-BW-2DQFmJOCGPGckOp7-1xu77VC9nixtiHBLgThOnxylbF1LHdcwWXCpWXDmfhXt0L4KOrt_Y-P8kH-2uSmusZ3g-6PxgisKkQbm72PCX_huQ-77QmGFwxrDj9TV-sOX87NYVgCc6gWBiLEC4kmKzD-D1md8Yqgj3PFdjsWLVYsMc5b4RvYfbfaS3jQ1kITitqyZFSd1w6KY-CMtn14ZGSLU_fuGNRqz4VetKBuff06LaEKl8tKBj_mvjbwlKGoCPyN4NsIgCX"/>
<div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/50 to-transparent opacity-90 transition-opacity duration-300 group-hover:opacity-100"></div>
<div className="absolute bottom-0 left-0 p-8 w-full transition-all duration-300 group-hover:pb-10">
<div className="flex items-center text-accent-blue mb-2 transition-transform duration-300 group-hover:-translate-y-1">
<span className="material-icons-outlined mr-2">code</span>
<span className="uppercase tracking-widest text-xs font-bold">Global Delivery Center</span>
</div>
<h3 className="text-2xl font-bold text-white font-heading transition-transform duration-300 group-hover:-translate-y-1">Bengaluru, India</h3>
<p className="text-slate-200 mt-2 text-sm opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-4 group-hover:translate-y-0 delay-75">
                            Powering innovation and 24/7 technical excellence.
                        </p>
</div>
</div>
</div>
</div>
</section>
    </>
  );
}
