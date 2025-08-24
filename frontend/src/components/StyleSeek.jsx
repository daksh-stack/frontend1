import { useState, useEffect, useRef } from 'react';
import { Heart, Mail, Search, Tag, Camera } from 'lucide-react';

export default function StyleSeek({ onNavigate }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [isScrolled, setIsScrolled] = useState(false);
  const searchBarRef = useRef(null);
  const heroRef = useRef(null);

  const handleSearch = (e) => {
    e.preventDefault();
    console.log('Searching for:', searchQuery);
    // Add your search logic here
  };

  const handleImageCapture = () => {
    console.log('Opening image capture for style analysis...');
    // Add your image capture and analysis logic here
    // This could open a camera modal, file picker, or direct camera access
  };

  const scrollToSearch = () => {
    searchBarRef.current?.scrollIntoView({ 
      behavior: 'smooth',
      block: 'center'
    });
  };

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY;
      setIsScrolled(scrollPosition > 100);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="bg-[#fafafa] text-[#1a1a1a] min-h-screen" style={{ fontFamily: 'Poppins, sans-serif' }}>
      {/* Header */}
      <header className="flex items-center justify-between px-6 py-4 max-w-7xl mx-auto animate-fade-in">
        <div className="flex items-center space-x-2 animate-slide-in-left">
          <img 
         alt="StyleSeek logo icon, black triangle with circle inside" 
            className="w-6 h-6 hover:rotate-12 transition-transform duration-300 animate-rotate-in" 
            height="24" src="https://storage.googleapis.com/a1aa/image/1d711b83-7d8e-40dd-81ca-57b71f6cfc62.jpg" 
            width="24"
          />
          <span className="font-extrabold text-sm select-none animate-slide-up animation-delay-100">
                FASHIONATE
          </span></div>

                 <nav className="hidden sm:flex space-x-8 text-sm font-normal text-[#1a1a1a] animate-slide-up animation-delay-200">
           <a className="hover:underline cursor-pointer hover:text-blue-600 transition-all duration-300" href="#">Contact</a>
           <button 
             onClick={() => onNavigate('about')}
             className="hover:underline cursor-pointer hover:text-blue-600 transition-all duration-300 bg-transparent border-none text-sm font-normal text-[#1a1a1a]"
           >
             About
           </button>
           <a className="hover:underline cursor-pointer hover:text-blue-600 transition-all duration-300" href="#">Categories</a>
         </nav>

        <div className="flex items-center space-x-4 animate-slide-in-right">
       <button 
            aria-label="Wishlist"  
          className="w-9 h-9 rounded border border-[#d1d1d1] flex items-center justify-center text-[#1a1a1a] hover:bg-[#f0f0f0] hover:scale-110 transition-all duration-300 hover-lift"
          >
            <Heart className="w-4 h-4" />
          </button>
          <button 
            aria-label="Cart" 
            className="w-9 h-9 rounded border border-[#d1d1d1] flex items-center justify-center text-[#1a1a1a] hover:bg-[#f0f0f0] hover:scale-110 transition-all duration-300 hover-lift"
          >
            <Mail className="w-4 h-4" />
          </button>
          <button 
            className="px-4 py-2 text-sm font-medium text-[#1a1a1a] hover:text-blue-600 hover:scale-105 transition-all duration-300 hover-lift"
          >
            Sign In
          </button>
          <button 
            className="px-4 py-2 text-sm font-medium bg-[#1a1a1a] text-white rounded-md hover:bg-gray-800 hover:scale-105 transition-all duration-300 hover-lift hover-glow"
          >
            Sign Up </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-6 pb-12">
                 {/* Hero Section */}
         <section 
           ref={heroRef}
           className="relative rounded-lg overflow-hidden mt-6 max-w-6xl mx-auto h-[400px] animate-fade-in hero-glow" 
           style={{backgroundColor: '#b28f7f'}}
         >
          <img 
            alt="Illustration of a woman with long light brown hair wearing a black coat on a warm brown background" 
            className="w-full h-full rounded-lg object-cover animate-zoom-in" 
            height="400"
            src="https://storage.googleapis.com/a1aa/image/0ff873f5-f37d-4dbf-6a61-2309f9ccf5d0.jpg" 
            width="1200"
          />
          <div className="absolute inset-0 bg-black bg-opacity-50 flex flex-col items-center justify-center px-6 text-center">
            <h1 className="text-white font-extrabold text-3xl sm:text-4xl md:text-5xl leading-tight max-w-3xl animate-float-up">
                 Discover Your Style
            </h1>
            <p className="text-white text-sm sm:text-base mt-2 max-w-2xl animate-float-up animation-delay-300">
          Explore the latest trends and exclusive offers from top brands. Find your perfect look today.
            </p>
                         <div 
               ref={searchBarRef}
               aria-label="Search for items"
               role="search" 
               className="mt-6 flex max-w-xl w-full rounded-lg overflow-hidden border border-white bg-white animate-float-up animation-delay-600 hover-lift"
             >
              <input 
                aria-label="Search for items"
                className="flex-grow px-4 py-2 text-sm text-[#4a4a4a] focus:outline-none focus:ring-2 focus:ring-white focus:ring-opacity-50 transition-all duration-300"
                placeholder="Search for items or analyze your style with AI"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyPress={(e) => {
                  if (e.key === 'Enter') {
                    handleSearch(e);
                  }
                }} />
              <button 
                aria-label="Capture image for style analysis"
                className="px-3 py-2 bg-gray-100 hover:bg-gray-200 text-gray-600 hover:text-gray-800 transition-all duration-300 border-l border-gray-200 hover:scale-105 transform"
                onClick={handleImageCapture}
                title="Analyze your style with AI"
                >
                <Camera className="w-4 h-4" />
              </button>
              <button 
            className="bg-black text-white font-bold px-5 py-2 text-sm hover:bg-gray-900 hover:scale-105 hover:shadow-xl transition-all duration-300 transform hover-glow"
                onClick={handleSearch}
              >
                Search
              </button>
            </div>
          </div>
        </section>

                 {/* Scroll-Triggered Fashion Images */}
         <section className="mt-16 max-w-7xl mx-auto relative overflow-hidden">
           <div className="flex justify-between items-center">
             <div className={`w-1/2 pr-8 transform transition-all duration-1000 ${isScrolled ? 'translate-x-0 opacity-100' : '-translate-x-full opacity-0'}`}>
               <img 
                 src="https://storage.googleapis.com/a1aa/image/89e7d4f7-d8d6-4e9e-17e0-13701066d2b9.jpg"
                 alt="Teen fashion trend - casual street style"
                 className="w-full h-64 object-cover rounded-lg shadow-2xl hover:scale-105 transition-transform duration-500"
               />
               <h3 className="text-lg font-bold mt-3 text-center">Street Style Vibes</h3>
               <p className="text-sm text-gray-600 text-center">Latest teen fashion trends</p>
             </div>
             <div className={`w-1/2 pl-8 transform transition-all duration-1000 ${isScrolled ? 'translate-x-0 opacity-100' : 'translate-x-full opacity-0'}`}>
               <img 
                 src="https://storage.googleapis.com/a1aa/image/72572b88-82f9-47b0-f7d7-402c93307f6a.jpg"
                 alt="Teen fashion trend - elegant evening wear"
                 className="w-full h-64 object-cover rounded-lg shadow-2xl hover:scale-105 transition-transform duration-500"
               />
               <h3 className="text-lg font-bold mt-3 text-center">Evening Elegance</h3>
               <p className="text-sm text-gray-600 text-center">Sophisticated teen looks</p>
             </div>
           </div>
         </section>

         {/* Features */}
         <section className="mt-10 max-w-6xl mx-auto animate-fade-in animation-delay-400">
           <h2 className="font-extrabold text-base mb-4 animate-slide-up animation-delay-500">Features</h2>
           <div className="flex flex-col sm:flex-row gap-4 justify-center">
             <button className="group animate-slide-up-stagger animation-delay-600 bg-gradient-to-r from-blue-500 to-purple-600 text-white font-bold py-8 px-12 rounded-xl hover:from-blue-600 hover:to-purple-700 hover:scale-110 hover:shadow-2xl transition-all duration-500 transform border-0 hover-lift hover-glow">
               <div className="text-center">
                 <h3 className="text-xl font-bold mb-2 group-hover:text-blue-100 transition-all duration-300">AI Tryout</h3>
                 <p className="text-sm text-blue-100 opacity-90 group-hover:opacity-100 transition-all duration-300">Experience our advanced AI styling assistant</p>
               </div>
             </button>
             <button className="group animate-slide-up-stagger animation-delay-800 bg-gradient-to-r from-green-500 to-teal-600 text-white font-bold py-8 px-12 rounded-xl hover:from-green-600 hover:to-teal-700 hover:scale-110 hover:shadow-2xl transition-all duration-500 transform border-0 hover-lift hover-glow">
               <div className="text-center">
                 <h3 className="text-xl font-bold mb-2 group-hover:text-green-100 transition-all duration-300">Chat-bot</h3>
                 <p className="text-sm text-green-100 opacity-90 group-hover:opacity-100 transition-all duration-300">Get instant help and style recommendations</p>
               </div>
             </button>
           </div>
         </section>



        {/* Explore Our Features */}
        <section className="mt-10 max-w-6xl mx-auto animate-fade-in animation-delay-800">
          <h2 className="font-extrabold text-base mb-4 animate-slide-up animation-delay-900">Explore Our Features</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 stagger-grid">
            <article className="border border-[#e5e5e5] rounded-lg p-4 flex flex-col space-y-2 hover:shadow-lg hover:scale-105 transition-all duration-500 transform group hover-lift">
              <div className="flex items-center space-x-2 text-[#4a4a4a] group-hover:text-blue-600 transition-all duration-300">
                <Search className="w-4 h-4 group-hover:rotate-12 group-hover:scale-110 transition-all duration-300" />
                <h3 className="font-semibold text-sm">Smart Search</h3>
              </div>
              <p className="text-xs text-[#6b6b6b] group-hover:text-[#4a4a4a] transition-all duration-300">
                Find exactly what you're looking for with our advanced search filters.
              </p>
            </article>
            <article className="border border-[#e5e5e5] rounded-lg p-4 flex flex-col space-y-2 hover:shadow-lg hover:scale-105 transition-all duration-500 transform group hover-lift">
              <div className="flex items-center space-x-2 text-[#4a4a4a] group-hover:text-blue-600 transition-all duration-300">
                <Heart className="w-4 h-4 group-hover:scale-110 group-hover:rotate-6 transition-all duration-300" />
                <h3 className="font-semibold text-sm">Wishlist</h3>
              </div>
              <p className="text-xs text-[#6b6b6b] group-hover:text-[#4a4a4a] transition-all duration-300">
                Save your favorite items for later and get notified when they're on sale.
              </p>
            </article>
            <article className="border border-[#e5e5e5] rounded-lg p-4 flex flex-col space-y-2 hover:shadow-lg hover:scale-105 transition-all duration-500 transform group hover-lift">
              <div className="flex items-center space-x-2 text-[#4a4a4a] group-hover:text-blue-600 transition-all duration-300">
                <Tag className="w-4 h-4 group-hover:rotate-12 group-hover:scale-110 transition-all duration-300" />
                <h3 className="font-semibold text-sm">Exclusive Deals</h3>
              </div>
              <p className="text-xs text-[#6b6b6b] group-hover:text-[#4a4a4a] transition-all duration-300">
                Access special discounts and promotions available only to our members.
              </p>
            </article>
          </div>
        </section>

                 {/* CTA Button */}
         <div className="mt-8 flex justify-center animate-fade-in animation-delay-1200">
           <button 
             onClick={scrollToSearch}
             className="bg-gradient-to-r from-black to-gray-800 text-white font-extrabold text-sm rounded-md px-8 py-3 hover:from-gray-800 hover:to-black hover:scale-110 hover:shadow-2xl transition-all duration-500 transform animate-bounce-subtle hover-lift hover-glow"
           >
             Get Started
           </button>
         </div>
      </main>
    </div>
  );
}
