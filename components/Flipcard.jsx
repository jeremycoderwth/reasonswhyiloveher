

export function Flipcard({ data }) {
    return (
        <div className="group h-80 w-full perspective-[1000px]">
        
            {/* The inner container that actually flips */}
            <div className="relative h-full w-full transition-all duration-700 transform-3d group-hover:transform-[rotateY(180deg)] shadow-xl rounded-2xl">
                
                {/* --- FRONT OF CARD --- */}
                <div className="absolute inset-0 h-full w-full rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 p-6 flex flex-col items-center justify-center text-center backface-hidden">
                    <h3 className="text-2xl font-serif font-semibold">{data.title}</h3>
                    <p className="text-sm mt-4 text-gray-400 opacity-100 transition-opacity">
                        Hover to reveal
                    </p>
                </div>

                {/* --- BACK OF CARD --- */}
                {/* rotateY(180deg) makes it start flipped, so it faces forward when the parent flips */}
                <div className="absolute inset-0 h-full w-full rounded-2xl overflow-hidden transform-[rotateY(180deg)] backface-hidden">
                    {/* Background Image */}
                    <div 
                        className="absolute inset-0 bg-cover bg-center"
                        style={{ backgroundImage: `url(${data.image})` }}
                    />
                    {/* Glassmorphism overlay for text readability */}
                    <div className="absolute inset-0 bg-black/60 backdrop-blur-sm flex flex-col items-center justify-center p-6 text-center">
                        <p className="text-lg font-light leading-relaxed text-white">
                            "{data.description}"
                        </p>
                    </div>
                </div>
                
            </div>
        </div>
    );
}