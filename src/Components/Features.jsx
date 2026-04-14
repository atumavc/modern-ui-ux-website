import SyntaxHighlighter from "react-syntax-highlighter";
import { nightOwl } from "react-syntax-highlighter/dist/esm/styles/hljs";

const features = [
    {
        title: "AI Code Completion",
        description: "Our AI code completion feature uses advanced machine learning algorithms to analyze your code and provide intelligent suggestions as you type. ",
        codeSnippet: `function handleSubmit() {
        // AI suggests next line 
        const data = await fetch('/api/submit')
        // Auto-completed by AI
    }`,
        imagePosition: "left",
    },
     {
        title: "Automated Testing",
        description: "Our automated testing feature uses AI to generate comprehensive test cases and execute them seamlessly. It helps you ensure code quality and catch bugs early in the development process.",
         codeSnippet: `function handleSubmit() {
        // AI generates test cases 
        const testCases = generateTestCases('/api/submit')
        // Auto-executed by AI
    }`,
        imagePosition: "right",
    },
     {
        title: "Smart Debugging",
        description: "Our smart debugging feature uses AI to identify and resolve issues in your code more efficiently. It provides actionable insights and suggestions to help you troubleshoot problems faster.",
        codeSnippet: `// AI suggests fix:
        const result = await processData(input)
        // AI identifies issue and suggests fix`,
        imagePosition: "left",
    },
];

export default function Features() {
    return  <section id="features" className="py-16 sm:py-20 px-10 sm:px-6 lg:px-8 relative  ">

        <div className="max-w-6xl mx-auto ">
            <div className="text-center mb-12 sm:mb-16 lg:mb-20 ">
                <h2 className="text-5xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 sm:mb-6">
                    <span className="bg-gradient-to-b from-white to-gray-300 bg-clip-text text-transparent">Your Complete Development</span>
                <br/>
                <span  className="bg-gradient-to-b from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                    Workflow
                </span>
                </h2>
            </div>
            
            <div className="space-y-16 sm:space-y-20 lg:space-y-32">
                {features.map((feature, key) => (
                    <div 
                    key={key} 
                    className={`flex flex-col lg:flex-row items-center gap-8 sm:gap-12 ${feature.imagePosition === "right" ? "lg:flex-row-reverse" : ""}`}
                    >
                        <div className="flex-1 w-full">
                            <div className="relative group">
                                <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 to-purple-500/20 rounded-xl sm:rounded-2xl transition-all duration-500"/>
                            <div className="relative overflow-hidden rounded-xl border border-gray-700/50 bg-gray-900/50 p-4 backdrop-blur-sm transition-all duration-300 group-hover:border-blue-600/50 sm:rounded-2xl sm:p-6">
                                <div className="bg-gray-950 rounded-lg p-3 sm:p-4 font-mono text-xs sm:text-sm">
                                    <div className="flex items-center space-x-1 sm:space-x-2 mb-3 sm:mb-4">
                                        <div className="flex items-center space-x-1 sm:space-x-2 ">
                        <div className="w-2 h-2 sm:w-3 sm:h-3 rounded-full bg-red-500"/>
                        <div className="w-2 h-2 sm:w-3 sm:h-3 rounded-full bg-yellow-500"/>
                        <div className="w-2 h-2 sm:w-3 sm:h-3 rounded-full bg-green-500"/>
                    </div>
                    <span className="text-gray-400 ml-2 text-xs sm:ml-4 sm:text-sm">{feature.title}</span>
                                    </div>
                                    <div>
                                        <SyntaxHighlighter language="javascript" style={nightOwl}
                        customStyle={{
                            margin: 0,
                            background: "transparent",
                            borderRadius: "8px",
                            fontSize: '0.75rem',
                            lineHeight: '1.4',
                            height: '100%',
                             }}
                             wrapLines={true}
                             >
                            {feature.codeSnippet}
                        </SyntaxHighlighter>
                                    </div>
                                </div>
                            </div>
                            </div>
                        </div>
                        <div className="flex-1 w-full ">
                            <div className="max-w-lg mx-auto lg:mx-0 text-center lg:text-left">
                                <h3 className="text-4xl sm:text-3xl lg:text-4xl font-bold mb-4 sm:mb-6 text-white">{feature.title}</h3>
                                <p className="text-base leading-relaxed text-gray-300 sm:text-lg">{feature.description}</p>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    </section>;
}
