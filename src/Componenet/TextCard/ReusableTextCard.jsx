import { useRef, useEffect, useState } from "react";
import { Search, Shield, MapPin, Star } from "lucide-react";

export default function ReusableTextCard({
    badgeText = "✈️ EXPLORE THE WORLD",
    titleTop = "Discover The",
    titleMid = "Best Destinations",
    titleBottom = "In The World",
    description = "",
    showSearch = false,
    showStats = false,
    statuData = []
}) {
    const textRef = useRef(null);
    const statsRef = useRef(null);

    const [textVisible, setTextVisible] = useState(false);
    const [statsVisible, setStatsVisible] = useState(false);

    /* 🟢 Intersection Observer to trigger animation when visible */
    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.target === textRef.current && entry.isIntersecting) {
                        setTextVisible(true);
                    }
                    if (entry.target === statsRef.current && entry.isIntersecting) {
                        setStatsVisible(true);
                    }
                });
            },
            { threshold: 0.3 } // 30% visibility triggers animation
        );

        if (textRef.current) observer.observe(textRef.current);
        if (statsRef.current) observer.observe(statsRef.current);

        return () => observer.disconnect();
    }, []);

    return (
        <section className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20 px-6 lg:px-20 py-16 relative">

            {/* LEFT TEXT CONTENT */}
            <div
                ref={textRef}
                className={`
                    flex-1 space-y-6 lg:space-y-8 transition-all duration-700 
                    ${textVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}
                `}
            >
                {/* Badge */}
                <div className="inline-flex items-center gap-2 bg-gradient-to-r from-orange-50 to-amber-50 px-4 py-2 rounded-full border border-orange-100">
                    <span className="text-orange-500 font-semibold text-sm">{badgeText}</span>
                    <div className="w-2 h-2 bg-orange-400 rounded-full"></div>
                </div>

                {/* Title */}
                <div className="space-y-4">
                    <h1 className="text-2xl lg:text-4xl xl:text-6xl font-bold leading-tight">
                        <span className="bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent">{titleTop}</span><br />
                        <span className="bg-gradient-to-r from-orange-500 to-amber-500 bg-clip-text text-transparent">{titleMid}</span><br />
                        <span className="bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent">{titleBottom}</span>
                    </h1>

                    <p className="text-gray-600 text-md max-w-xl leading-relaxed font-light">
                        {description}
                    </p>
                </div>

                {/* Search */}
                {showSearch && (
                    <div className="relative max-w-lg group">
                        <div className="absolute inset-0 bg-gradient-to-r from-orange-400 to-amber-400 rounded-xl blur opacity-0 group-hover:opacity-30 transition"></div>
                        <div className="relative flex items-center bg-white border border-gray-200 rounded-xl p-2 shadow-lg">
                            <Search className="w-5 h-5 text-gray-400 ml-3 mr-2" />
                            <input
                                type="text"
                                placeholder="Search destinations, countries..."
                                className="flex-1 py-3 outline-none text-gray-700"
                            />
                            <button className="ml-2 px-6 py-3 bg-gradient-to-r from-orange-500 to-amber-500 text-white rounded-lg hover:from-orange-600 hover:to-amber-600 transition shadow-md">
                                Explore
                            </button>
                        </div>
                    </div>
                )}

                {/* Stats */}
                {showStats ? (
                    <div
                        ref={statsRef}
                        className={`
                            flex items-center justify-between transition-all duration-700
                            ${statsVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}
                        `}
                    >
                        {statuData.map((value, item) => (
                            <div
                                key={item}
                                className="bg-gray-200 px-5 py-1 rounded-md flex flex-col items-center gap-1"
                            >
                                <p className="flex items-center gap-x-2 font-bold">
                                    <span>{value.data}</span> <span>{value.icon}</span>
                                </p>
                                <p>{value.dataDes}</p>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div
                        ref={statsRef}
                        className={`
                            flex flex-wrap gap-6 pt-4 transition-all duration-700
                            ${statsVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}
                        `}
                    >
                        {/* Default stats */}
                        <div className="flex items-center gap-3">
                            <div className="p-2 bg-green-50 rounded-lg">
                                <Shield className="w-5 h-5 text-green-600" />
                            </div>
                            <div>
                                <p className="font-semibold text-gray-900">Safe Travel</p>
                                <p className="text-sm text-gray-500">Certified destinations</p>
                            </div>
                        </div>

                        <div className="flex items-center gap-3">
                            <div className="p-2 bg-blue-50 rounded-lg">
                                <MapPin className="w-5 h-5 text-blue-600" />
                            </div>
                            <div>
                                <p className="font-semibold text-gray-900">1000+ Locations</p>
                                <p className="text-sm text-gray-500">Worldwide coverage</p>
                            </div>
                        </div>

                        <div className="flex items-center gap-3">
                            <div className="p-2 bg-amber-50 rounded-lg">
                                <Star className="w-5 h-5 text-amber-600" />
                            </div>
                            <div>
                                <p className="font-semibold text-gray-900">4.9 Rating</p>
                                <p className="text-sm text-gray-500">15k+ reviews</p>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </section>
    );
}
