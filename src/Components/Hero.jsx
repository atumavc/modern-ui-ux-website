import { ArrowRight, ChevronDown, LayoutDashboard, PanelTop, Play, Sparkles, Wand2 } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import SyntaxHighlighter from "react-syntax-highlighter";
import { codeExamples, floatingCards } from "../Data/CodeExamples";
import { nightOwl } from "react-syntax-highlighter/dist/esm/styles/hljs";

const floatingCardIcons = {
    layoutDashboard: LayoutDashboard,
    sparkles: Sparkles,
    wand2: Wand2,
    panelTop: PanelTop,
};

export default function Hero() {
    const [activeTab, setActiveTab] = useState("App.jsx");
    const sectionRef = useRef(null);
    const ActiveCardIcon = floatingCardIcons[floatingCards[activeTab]?.icon] ?? Sparkles;

    useEffect(() => {
        const section = sectionRef.current;
        let frameId = null;

        if (!section) {
            return undefined;
        }

        section.style.setProperty("--spotlight-x", `${window.innerWidth / 2}px`);
        section.style.setProperty("--spotlight-y", `${window.innerHeight / 4}px`);

        function handleMouseMove(e) {
            if (frameId) {
                cancelAnimationFrame(frameId);
            }

            frameId = requestAnimationFrame(() => {
                section.style.setProperty("--spotlight-x", `${e.clientX}px`);
                section.style.setProperty("--spotlight-y", `${e.clientY}px`);
                frameId = null;
            });
        }

        window.addEventListener("mousemove", handleMouseMove);

        return () => {
            if (frameId) {
                cancelAnimationFrame(frameId);
            }

            window.removeEventListener("mousemove", handleMouseMove);
        };
    }, []);
    return (
    <section
        ref={sectionRef}
        className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden px-4 pt-16 sm:px-6 sm:pt-20 lg:px-10 xl:px-12"
    >
        <div className="absolute inset-0 opacity-30" 
        style={{
            background: "radial-gradient(600px circle at var(--spotlight-x, 50%) var(--spotlight-y, 25%), rgba(59,130,246,0.15), transparent 40%)"
        }}  
        />

        <div className="absolute top-20 left-4 sm:left-10 w-48 sm:w-72 h-48 sm:h-72 bg-blue-500/10 rounded-full blur-3xl animate-pulse"/>
        <div className="absolute bottom-20 right-4 sm:right-10 w-64 sm:w-96 h-64 sm:h-96 bg-cyan-500/10 rounded-full blur-3xl animate-pulse delay-1000"/>

        <div className="max-w-7xl mx-auto text-center relative w-full lg:px-4 xl:px-6">
            <div className="max-w-7xl mx-auto flex flex-col lg:grid lg:grid-cols-2 text-center lg:text-left gap-6 sm:gap-8 lg:gap-12 items-center relative ">
               <div>
                <div className="inline-flex items-center space-x-2 px-3 sm:px-4 py-2 bg-blue-500/10 border border-blue-500/20 rounded-full mb-4 sm:mb-6 animate-in slide-in-from-bottom duration-700">
                    <Sparkles className="w-4 h-4 text-blue-400 "/>
                    <span className="text-xs sm:text-sm  text-blue-300 ">Introducing i4CodeFlow AI</span>
                </div>
                <h1 className="text-5xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-semibold mb-4 sm:mb-6 animate-in slide-in-from-bottom duration-700 delay-100 leading-tight ">
                    <span className="bg-gradient-to-r from-white via-blue-100 to-cyan-100 bg-clip-text text-transparent block mb-1 sm:mb-2 ">Code Faster</span>
                    <span className="bg-gradient-to-b from-blue-400 via-cyan-400 to-blue-400 bg-clip-text text-transparent block mb-1 sm:mb-2 ">Build Better</span>
                    <span className="bg-gradient-to-r from-white via-blue-100 to-cyan-100 bg-clip-text text-transparent block mb-1 sm:mb-2 ">With i4CodeFlow AI</span>
                </h1>

                <p className="text-md sm:text-base lg:text-lg text-gray-400 max-w-2xl mx-auto lg:mx-0 mb-6 sm:mb-8 animate-in slide-in-from-bottom duration-700 delay-200 leading-relaxed ">
                    Accelerate your development with AI-powered code generation, intelligent suggestions, and seamless integration. i4CodeFlow AI is your ultimate coding companion, designed to boost productivity and help you build better software, faster than ever before.
                </p>

                <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 sm:gap-4 mb-8 sm:mb-12 animate-in slide-in-from-bottom duration-700 delay-300">
                    <button type="button" className="group flex w-full items-center justify-center space-x-2 rounded-lg bg-gradient-to-b from-blue-600 to-blue-400 px-6 py-3 text-sm font-semibold transition-all duration-300 hover:scale-102 sm:w-auto sm:px-8 sm:py-4 sm:text-base">
                        <span>Start Coding Free</span>
                        <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 sm:h-5 sm:w-5"/>
                    </button>

                        <button type="button" className="group flex w-full items-center justify-center space-x-2 rounded-lg border border-white/10 bg-white/5 px-6 py-3 text-sm font-semibold transition-all duration-300 hover:bg-white/10 sm:w-auto sm:px-8 sm:py-4 sm:text-base">
                        <div className="p-2 bg-white/10 rounded-full group-hover:bg-white/20 duration-300 transition-colors">
                        <Play className="h-4 w-4 fill-white sm:h-5 sm:w-5"/>
                        </div>
                        <span>Watch Demo</span>
                        </button>
                </div>
               </div>

        <div className="relative order-2 w-full">
            <div className=" relative bg-white/5 backdrop-blur-xl rounded-xl sm:rounded-2xl p-3 sm:p-4 shadow-2xl border border-white/10">
                <div className="bg-gradient-to-br from-gray-900/20 to-gray-800/20 backdrop-blur-sm rounded-lg overflow-hidden h-[280px] sm:h-[350px] lg:h-[450px] border border-white/5 ">
                   <div className="flex items-center justify-between px-3 sm:px-4 py-2 sm:py-3 bg-white/5 backdrop-blur-sm border-b border-white/10">
                   <div className="flex items-center space-x-2 ">
                    <div className="flex items-center space-x-1 sm:space-x-2 ">
                        <div className="w-2 h-2 sm:w-3 sm:h-3 rounded-full bg-red-500"/>
                        <div className="w-2 h-2 sm:w-3 sm:h-3 rounded-full bg-yellow-500"/>
                        <div className="w-2 h-2 sm:w-3 sm:h-3 rounded-full bg-green-500"/>
                    </div>
                    <span className="text-xs sm:text-sm text-gray-300">i4CodeFlow AI
                    </span>
                     </div>
                     <ChevronDown className="w-3 h-3 sm:w-4 sm:h-4 text-gray-400"/>
                   </div> 

                   <div className="relative flex h-full flex-col p-3 sm:p-4">

                    <div className="hide-scrollbar mb-3 flex items-center gap-2 overflow-x-auto pb-1 sm:mb-4">
                        <button 
                        type="button"
                        onClick={() => setActiveTab('App.jsx')}
                        className={`inline-flex min-h-10 items-center rounded-lg border px-3 py-2 text-xs sm:text-sm ${ activeTab === "App.jsx" 
                        ? "bg-blue-500/30 text-white border-blue-400/20 shadow-[0_0_0_1px_rgba(96,165,250,0.15)]" 
                            : "bg-white/5 text-gray-300 border-white/10 hover:bg-white/10"} transition-all duration-200 whitespace-nowrap`}>App.jsx
                            </button>
                        <button 
                        type="button"
                        onClick={() => setActiveTab('Hero.jsx')}
                        className={`inline-flex min-h-10 items-center rounded-lg border px-3 py-2 text-xs sm:text-sm ${ activeTab === "Hero.jsx" 
                        ? "bg-blue-500/30 text-white border-blue-400/20 shadow-[0_0_0_1px_rgba(96,165,250,0.15)]" 
                            : "bg-white/5 text-gray-300 border-white/10 hover:bg-white/10"} transition-all duration-200 whitespace-nowrap`} >Hero.jsx</button>
                        <button 
                        type="button"
                        onClick={() => setActiveTab('Navbar.jsx')}
                        className={`inline-flex min-h-10 items-center rounded-lg border px-3 py-2 text-xs sm:text-sm ${ activeTab === "Navbar.jsx" 
                        ? "bg-blue-500/30 text-white border-blue-400/20 shadow-[0_0_0_1px_rgba(96,165,250,0.15)]" 
                            : "bg-white/5 text-gray-300 border-white/10 hover:bg-white/10"} transition-all duration-200 whitespace-nowrap`}>Navbar.jsx</button>
                    </div>

                    <div className="hide-scrollbar relative min-h-0 flex-grow overflow-auto rounded-lg">
                        <SyntaxHighlighter language="javascript" style={nightOwl}
                        customStyle={{
                            margin: 0,
                            borderRadius: "8px",
                            fontSize: '11px',
                            lineHeight: '1.4',
                            height: '100%',
                            border: '1px solid #3c3c3c',
                            wordWrap:  'break-word',
                            whiteSpace: 'pre-wrap',
                            textAlign: 'left'
                             }}>
                            {codeExamples[activeTab]}
                        </SyntaxHighlighter>
                    </div>
                </div>
                </div>

                <div
                  className={`hidden lg:block absolute bottom-4 right-4 w-72 translate-x-8 translate-y-8 rounded-2xl border border-white/10 p-4 shadow-2xl backdrop-blur-xl ${floatingCards[activeTab]?.bgColor ?? "bg-blue-500/20"}`}
                >
                    <div className="flex items-center space-x-3 mb-3">
                        <div className={`flex h-10 w-10 items-center justify-center rounded-full bg-slate-950/60 text-sm font-semibold ${floatingCards[activeTab]?.IconColor ?? "text-blue-400"}`}>
                            <ActiveCardIcon className="h-5 w-5" />
                        </div>
                        <div>
                            <p className={`text-sm font-semibold ${floatingCards[activeTab]?.textColor ?? "text-blue-200"}`}>
                                {floatingCards[activeTab]?.title}
                            </p>
                            <p className="text-xs text-white/60">Live AI feature</p>
                        </div>
                    </div>

                    <p className={`text-sm leading-6 ${floatingCards[activeTab]?.contentColor ?? "text-blue-300"}`}>
                        {floatingCards[activeTab]?.content}
                    </p>
                </div>
            </div>
        </div>
          </div>
        </div>
    </section>
    );
}   
