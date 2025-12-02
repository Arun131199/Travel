import { useEffect, useRef, useState } from "react";

export default function ImageCollider({
    baseImage,
    layers = [],
    height = 500,
    className = ""
}) {

    const containerRef = useRef(null);
    const [visible, setVisible] = useState(false);

    // ✨ Trigger animation only when in viewport
    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) setVisible(true);
            },
            { threshold: 0.3 }
        );

        if (containerRef.current) observer.observe(containerRef.current);
        return () => observer.disconnect();
    }, []);

    return (
        <div
            ref={containerRef}
            className={`
                relative w-full max-w-6xl mx-auto transition-all duration-700
                ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}
                ${className}
            `}
            style={{ height: `${height}px` }}
        >

            {/* BASE IMAGE */}
            {baseImage && (
                <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-4/5">
                    <div className="relative group">
                        <img
                            src={baseImage.src}
                            alt={baseImage.alt || "Base Image"}
                            className="h-[400px] w-full object-cover rounded-2xl shadow-2xl 
                                    transform group-hover:scale-[1.02] transition-transform duration-500"
                        />

                        {/* Optional gradient overlay */}
                        {baseImage.overlay !== false && (
                            <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent rounded-2xl"></div>
                        )}

                        {/* Optional badge */}
                        {baseImage.badge && (
                            <div className="absolute bottom-6 left-6">
                                <span className="bg-white/90 backdrop-blur-sm px-4 py-2 rounded-full text-sm font-semibold shadow-lg">
                                    {baseImage.badge}
                                </span>
                            </div>
                        )}
                    </div>
                </div>
            )}

            {/* STACKED LAYERS */}
            {layers.map((item, index) => (
                <div
                    key={index}
                    className={`
                        absolute ${item.position} w-${item.width || "1/3"}
                        transform transition-transform duration-300
                        ${item.hoverLift ? "hover:-translate-y-2" : ""}
                    `}
                >
                    <div className="relative group">
                        <img
                            src={item.src}
                            alt={item.alt || "Layer image"}
                            className={`${item.height} w-full object-cover rounded-2xl shadow-xl
                                        transform group-hover:scale-105 transition-transform duration-500`}
                        />

                        {/* Hover overlay */}
                        {item.overlay !== false && (
                            <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent 
                                            opacity-0 group-hover:opacity-100 rounded-2xl transition-opacity duration-300"></div>
                        )}

                        {/* Hover caption */}
                        {item.caption && (
                            <div className="absolute bottom-4 left-4 text-white 
                                            transform translate-y-4 group-hover:translate-y-0 opacity-0 
                                            group-hover:opacity-100 transition-all duration-300">
                                <p className="font-medium text-sm">{item.caption}</p>
                            </div>
                        )}
                    </div>
                </div>
            ))}

            {/* Decorative Blurs */}
            <div className="absolute -top-4 -right-4 w-24 h-24 bg-gradient-to-br from-orange-400 to-amber-300 rounded-full blur-xl opacity-20"></div>
            <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-gradient-to-tr from-blue-400 to-cyan-300 rounded-full blur-xl opacity-20"></div>
        </div>
    );
}
