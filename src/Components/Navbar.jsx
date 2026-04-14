import { Menu, X } from 'lucide-react';
import { useState } from 'react'; 

const navLinks = [
    { href: '#features', label: 'Features' },
    { href: '#pricing', label: 'Pricing' },
    { href: '#testimonials', label: 'Testimonials' },
];

export default function Navbar({ scrolled }) {
    const [mobileMenuIsOpen, setMobileMenuIsOpen] = useState(false);

    return (
        <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${ scrolled ? "bg-slate-950/80 backdrop-blur-lg border-b border-slate-800 " : "bg-slate-950/20 backdrop-blur-sm"}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center h-14 sm:h-16 md:h-20">
                <div className='flex items-center space-x-1 group cursor-pointer'>
                <div>
                    <img src='/logo.png' alt="14CODEFLOW" className='w-6 h-6 sm:w-8 sm:h-8' 
                    />
                </div>
                <span className="text-lg sm:text-xl md:text-2xl font-medium"> 
                <span className="text-white">i4Code</span>
                <span className="text-blue-400">Flow</span>
                </span>
            </div>

            <div className="hidden md:flex items-center space-x-6 lg:space-x-8">
                {navLinks.map((link) => (
                    <a key={link.href} href={link.href} className="text-sm lg:text-base text-gray-300 hover:text-white ">
                        {link.label}
                    </a>
                ))}
            </div>

            <button type="button" aria-label="Toggle navigation menu" className="md:hidden p-2 text-gray-300 hover:text-white" 
            onClick={() => setMobileMenuIsOpen((prev) => !prev)}
            >
            {mobileMenuIsOpen ? (
            <X className='w-5 h-5 sm:w-6 sm:h-6'/>
        ) : (
                <Menu className='w-5 h-5 sm:w-6 sm:h-6' />
            )}
            </button>
            </div>
        </div> 
        {mobileMenuIsOpen && (
        <div className="md:hidden bg-slate-900/95 backdrop-blur-lg border-t border-slate-800 animate-in slide-in-from-top duration-300">
            <div className='px-4 py-4 sm:py-6 space-y-3 sm:space-y-4 text-center'>
            {navLinks.map((link) => (
                <a 
                 key={link.href}
                 href={link.href} 
                 onClick={() => setMobileMenuIsOpen(false)}
                 className="block text-sm lg:text-base text-gray-300 hover:text-white ">
                    {link.label}
                 </a>
            ))}
             </div></div>
             )}
      </nav>
    );
}
