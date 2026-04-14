import { Briefcase, Globe, Mail } from "lucide-react";

const footerLinks = {
    Product: ['Features', 'Roadmap', 'Pricing', 'Changelog'],
    Company: ['About', 'Careers', 'Press', 'Blog', 'Partners'],
    Resources: ['Documentation', 'Community', 'Support', 'Contact'],
    Legal: ['Privacy Policy', 'Terms of Service', 'Cookie Policy'],
};

export default function Footer() {
    return (
        <footer className="border-t border-slate-800 bg-slate-950/50 backdrop-blur-sm  ">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 lg:py-16">

                <div className="hidden gap-6 sm:mb-12 sm:grid sm:grid-cols-3 sm:gap-8 lg:grid-cols-6 lg:gap-12">
                    <div className="col-span-1 sm:col-span-3 lg:col-span-2 text-center sm:text-left" >
                        <div className=" flex items-center justify-center sm:justify-start space-x-2 mb-3 sm:mb-4">
                            <div className="rounded-lg">
                                <img
                                src="/logo.png"
                                alt="i4CodeFlow Logo"
                                className="w-6 h-6 sm:w-8 sm:h-8"
                                />
                            </div>
                            <span className="text-lg sm:text-xl font-bold">
                                <span className="text-white">i4Code</span>
                                    <span className="text-blue-400">Flow</span>
                                </span>
                        </div>
                        <p className="text-gray-400 mb-4 sm:mb-6 max-w-xs mx-auto sm:mx-0 text-sm sm:text-base">
                            Transform your coding experience with i4CodeFlow - the ultimate AI-powered code assistant. Boost productivity, enhance code quality, and streamline your development process with our intelligent suggestions and real-time feedback. Say goodbye to coding roadblocks and hello to seamless coding flow!
                        </p>
                        <div className="flex items-center justify-center gap-3 sm:justify-start">
                            <a
                            href="#"
                            className="p-2 sm:p-2.5 bg-slate-800 rounded-lg hover:bg-slate-700 transition-colors duration-200"><Globe className="w-5 h-5 sm:w-5 sm:h-5"/>
                            </a>
                            <a
                            href="#"
                            className="p-2 sm:p-2.5 bg-slate-800 rounded-lg hover:bg-slate-700 transition-colors duration-200"><Briefcase className="w-5 h-5 sm:w-5 sm:h-5"/>
                            </a>
                            <a
                            href="#"
                            className="p-2 sm:p-2.5 bg-slate-800 rounded-lg hover:bg-slate-700 transition-colors duration-200"><Mail className="w-5 h-5 sm:w-5 sm:h-5"/>
                            </a>
                        </div>
                    </div>

                    <div className="sm:col-span-3 lg:col-span-4">
                        <div className="grid grid-cols-3 lg:grid-cols-4 gap-6 sm:gap-8 lg:gap-12">
                            {Object.entries(footerLinks).map(([category, links]) => (
                               <div key={category}>
                                <h3 className="font-semibold text-white mb-3 sm:mb-4 text-sm sm:text-base">
                                    {category}
                                </h3>
                                <ul className="space-y-2 sm:space-y-3">
                                    {links.map((link) => (
                                        <li key={link}>
                                            <a
                                                href="#"
                                                className="text-gray-400 hover:text-white transition-colors duration-200 text-xs sm:text-sm"
                                            >
                                                {link}
                                            </a>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                            ))}
                        </div>
                    </div>
                </div>

            </div>
        </footer>
    );
}
