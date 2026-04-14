
const testimonials = [
    {
        name: "John Doe",
        role: "CEO of TechCorp",
        image: "https://plus.unsplash.com/premium_photo-1682096252599-e8536cd97d2b?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        content: "This AI-powered development tool has transformed our workflow. The code generation feature saves us hours of manual coding, and the smart debugging has significantly reduced our troubleshooting time. Highly recommended!"
    },
    {
        name: "Karen Smith",
        role: "Senior Developer at DevSolutions",
        image: "https://plus.unsplash.com/premium_photo-1688350808212-4e6908a03925?q=80&w=1169&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        content: "As a developer, I was skeptical about using AI in my workflow, but this tool has exceeded my expectations. The automated testing feature generates comprehensive test cases that have helped us catch bugs early and improve our code quality. It's like having an extra pair of eyes on our code!"
    },
    {
        name: "Tawio Atuma",
        role: "Lead Engineer at InnovateX",
        image: "https://images.unsplash.com/photo-1531384441138-2736e62e0919?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        content: "The smart debugging feature is a game-changer. It identifies issues in our code and provides actionable insights to resolve them quickly. It's like having a senior developer guiding us through the debugging process. Our team has become more efficient and productive since we started using this tool."
    },
]

export default function Testimonials() {
    return (
    <section 
    id="testimonials" 
    className="py-16 sm:py-20 px-10 sm:px-6 lg:px-8 relative "
    >
        <div className="max-w-7xl mx-auto ">
            <div className="flex flex-col lg:flex-row items-start gap-8 sm:gap-12 lg:gap-16 ">

            <div className="lg:w-1/2 w-full text-center lg:text-left">
                <h2 className="text-5xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 sm:mb-6">
                    What developers are saying about us
                </h2>
                <p className="max-w-2xl mx-auto text-base text-gray-400 sm:text-lg">
                    Everything you need to build, test, and deploy your applications with AI-powered development tools.
                </p>
            </div>

            <div className="lg:w-1/2 w-full ">
                <div className="space-y-6 sm:space-y-8">
                     {testimonials.map((testimonial, key) => (
                        <div key={key} className="bg-slate-900/50 p-4 sm:p-6 backdrop-blur-sm border border-slate-800 rounded-xl sm:rounded-2xl ">
                            <div className="flex items-start space-x-3 sm:space-x-4">
                                <div className="flex-shrink-0">
                                    <div className="text-2xl sm:text-3xl lg:text-4xl font-bold  bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">"</div>

                                </div>
                                <div className="flex-grow">
                                    <p className="text-white text-base sm:text-lg leading-relaxed mb-3 sm:mb-4">{testimonial.content}</p>
                                    <div className="flex items-center space-x-2 sm:space-x-3">
                                        <img 
                                    src={testimonial.image} 
                                    alt={testimonial.name} 
                                    className="w-10 h-10 sm:w-12 sm:h-12 rounded-full object-cover" />
                                    <div> 
                                        <h4 className="text-sm sm:text-base font-semibold text-white">{testimonial.name}</h4>
                                        <p className="text-gray-400 text-xs sm:text-sm">{testimonial.role}</p>  
                                    </div>
                                    </div>
                                </div>

                            </div>
                        </div>
                     ))}
                            
                </div> 
            </div>
            </div>
            </div>
            </section>
    );

        
}
