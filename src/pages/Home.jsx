import { useState, useEffect } from 'react';
import hero_one from '../../src/assets/heroImages/hero_one.jpg';
import hero_two from '../../src/assets/heroImages/hero_two.jpg';
import hero_three from '../../src/assets/heroImages/hero_three.jpg';
import hero_four from '../../src/assets/heroImages/hero_four.jpg';
import { Search, MapPin, Shield, Star, Plus } from 'lucide-react';
import useScrollAnimation from '../hooks/useScrollAnimation';
import ImageCollider from '../Componenet/ImageCard/ImageCollider';
import ResuseabeTextCard from '../Componenet/TextCard/ReusableTextCard';
import ReusableTextCard from '../Componenet/TextCard/ReusableTextCard';

export default function Home() {
    const [activeImage, setActiveImage] = useState(0);
    const [scrollY, setScrollY] = useState(0);

    const textRef = useScrollAnimation(0.2);
    const imagesRef = useScrollAnimation(0.15);
    const statsRef = useScrollAnimation(0.25);

    const images = [hero_one, hero_two, hero_three, hero_four];
    const statuData = [{
        id: 1,
        data: "2000",
        dataDes: "Our Explorers",
        icon: <Plus size={15} />
    },
    {
        id: 2,
        data: "50",
        dataDes: "Our Destinations",
        icon: <Plus size={15} />
    },
    {
        id: 3,
        data: "100",
        dataDes: "Our Countries",
        icon: <Plus size={15} />

    }
    ]

    // Auto rotate hero image
    useEffect(() => {
        const interval = setInterval(() => {
            setActiveImage((prev) => (prev + 1) % images.length);
        }, 5000);
        return () => clearInterval(interval);
    }, []);

    // Parallax movement
    useEffect(() => {
        const handleScroll = () => setScrollY(window.scrollY);
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <main>
            <section className="relative px-6 lg:px-20 py-16 lg:py-24 overflow-hidden">

                {/* Background gradient blur */}
                <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-orange-100 to-transparent rounded-full -translate-y-32 translate-x-32 blur-3xl opacity-50"></div>
                <div className="absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-tr from-blue-50 to-transparent rounded-full -translate-x-64 translate-y-64 blur-3xl opacity-30"></div>

                <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20 relative z-10">

                    {/* LEFT CONTENT */}
                    <div
                        ref={textRef}
                        className="flex-1 space-y-6 lg:space-y-8 opacity-0"
                        style={{ transform: `translateY(${scrollY * 0.05}px)` }}
                    >
                        <div className="inline-flex items-center gap-2 bg-gradient-to-r from-orange-50 to-amber-50 px-4 py-2 rounded-full border border-orange-100 animate-pulse-subtle">
                            <span className="text-orange-500 font-semibold text-sm tracking-wide">✈️ EXPLORE THE WORLD</span>
                            <div className="w-2 h-2 bg-orange-400 rounded-full"></div>
                        </div>

                        <div className="space-y-4">
                            <h1 className="text-5xl lg:text-6xl xl:text-7xl font-bold leading-tight">
                                <span className="bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent">Discover The</span><br />
                                <span className="bg-gradient-to-r from-orange-500 to-amber-500 bg-clip-text text-transparent">Best Destinations</span><br />
                                <span className="bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent">In The World</span>
                            </h1>

                            <p className="text-gray-600 text-lg max-w-xl leading-relaxed font-light">
                                Find your perfect getaway with curated beautiful destinations and affordable family trips. Adventure awaits.
                            </p>
                        </div>

                        {/* SEARCH BAR */}
                        <div className="relative max-w-lg group">
                            <div className="absolute inset-0 bg-gradient-to-r from-orange-400 to-amber-400 rounded-xl blur opacity-0 group-hover:opacity-30 transition"></div>
                            <div className="relative flex items-center bg-white border border-gray-200 rounded-xl p-2 shadow-lg">
                                <Search className="w-5 h-5 text-gray-400 ml-3 mr-2" />
                                <input
                                    type="text"
                                    placeholder="Search destinations, countries..."
                                    className="flex-1 py-3 outline-none text-gray-700"
                                />
                                <button className="ml-2 px-6 py-3 bg-gradient-to-r from-orange-500 to-amber-500 text-white rounded-lg hover:from-orange-600 hover:to-amber-600 transition-all shadow-md">
                                    Explore
                                </button>
                            </div>
                        </div>

                        {/* STATS */}
                        <div ref={statsRef} className="flex flex-wrap gap-6 pt-4 opacity-0">
                            {/* 1 */}
                            <div className="flex items-center gap-3">
                                <div className="p-2 bg-green-50 rounded-lg"><Shield className="w-5 h-5 text-green-600" /></div>
                                <div>
                                    <p className="font-semibold text-gray-900">Safe Travel</p>
                                    <p className="text-sm text-gray-500">Certified destinations</p>
                                </div>
                            </div>
                            {/* 2 */}
                            <div className="flex items-center gap-3">
                                <div className="p-2 bg-blue-50 rounded-lg"><MapPin className="w-5 h-5 text-blue-600" /></div>
                                <div>
                                    <p className="font-semibold text-gray-900">1000+ Locations</p>
                                    <p className="text-sm text-gray-500">Worldwide coverage</p>
                                </div>
                            </div>
                            {/* 3 */}
                            <div className="flex items-center gap-3">
                                <div className="p-2 bg-amber-50 rounded-lg"><Star className="w-5 h-5 text-amber-600" /></div>
                                <div>
                                    <p className="font-semibold text-gray-900">4.9 Rating</p>
                                    <p className="text-sm text-gray-500">From 15k+ reviews</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* RIGHT IMAGES */}
                    <div
                        ref={imagesRef}
                        className="flex-1 max-w-xl relative opacity-0 parallax"
                        style={{ transform: `translateY(${scrollY * 0.08}px)` }}
                    >
                        {/* Main slider image */}
                        <div className="relative rounded-2xl overflow-hidden shadow-2xl mb-6 group">
                            <img
                                src={images[activeImage]}
                                className="w-full h-64 lg:h-80 object-cover transform group-hover:scale-105 transition duration-700"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/40"></div>

                            {/* dots */}
                            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
                                {images.map((_, idx) => (
                                    <button
                                        key={idx}
                                        onClick={() => setActiveImage(idx)}
                                        className={`w-2 h-2 rounded-full ${activeImage === idx ? 'w-8 bg-white' : 'bg-white/50'}`}
                                    ></button>
                                ))}
                            </div>

                            {/* Floating tag */}
                            <div className="absolute top-4 left-4 bg-white/90 px-4 py-2 rounded-full shadow-lg">
                                <span className="text-sm font-semibold bg-gradient-to-r from-orange-500 to-amber-500 bg-clip-text text-transparent">
                                    Trending Now
                                </span>
                            </div>
                        </div>

                        {/* GRID IMAGES */}
                        <div className="grid grid-cols-2 gap-4">
                            {[hero_three, hero_four, hero_one, hero_two].map((img, idx) => (
                                <div key={idx} className="relative rounded-xl overflow-hidden group cursor-pointer">
                                    <img src={img} className="w-full h-40 lg:h-48 object-cover group-hover:scale-110 transition duration-500" />
                                    <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition"></div>
                                    <div className="absolute bottom-3 left-3 text-white opacity-0 group-hover:opacity-100 transition-all translate-y-4 group-hover:translate-y-0">
                                        <p className="font-medium text-sm">Destination {idx + 1}</p>
                                        <p className="text-xs text-white/80">Explore →</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Scroll Indicator */}
                <div className="absolute bottom-8 left-1/2 -translate-x-1/2 hidden lg:block text-center">
                    <div className="animate-bounce">
                        <div className="w-6 h-10 border-2 border-gray-300 rounded-full flex justify-center mx-auto">
                            <div className="w-1 h-3 bg-gradient-to-b from-orange-500 to-amber-500 rounded-full mt-2"></div>
                        </div>
                    </div>
                    <p className="text-gray-500 text-sm mt-2 animate-fade-in-up delay-300">Scroll to explore ↓</p>
                </div>
            </section>
            <section className="mb-10 px-4">
                <div className="flex flex-col lg:flex-row items-center justify-center gap-12">

                    {/* FIX: Add a wrapper with fixed max width */}
                    <div className="w-full lg:w-1/2 flex justify-center">
                        <div className="w-full max-w-[550px]">
                            <ImageCollider
                                height={520}
                                baseImage={{
                                    src: hero_one,
                                    alt: "Featured Image",
                                    badge: "✨ Featured Destination",
                                    overlay: true
                                }}
                                layers={[
                                    {
                                        src: hero_two,
                                        position: "top-8 left-0",
                                        height: "h-[300px]",
                                        width: "1/3",
                                        caption: "Mountain Getaway",
                                        hoverLift: true
                                    },
                                    {
                                        src: hero_three,
                                        position: "bottom-8 right-0",
                                        height: "h-[250px]",
                                        width: "1/3",
                                        caption: "Beach Paradise",
                                        hoverLift: true
                                    },
                                ]}
                            />
                        </div>
                    </div>

                    <div className="w-full lg:w-1/2">
                        <ResuseabeTextCard
                            titleTop="We Recommend"
                            titleMid="Beautiful Destinations"
                            titleBottom="For Your Next Vacation"
                            isSearchOpen="true"
                            showStats="true"
                            statuData={statuData}
                            description="Let's choose your dream destination. We provide many destinations and offer the best ones every week."
                            badgeText='About'
                        />
                    </div>

                </div>
            </section>
            <section>
                
            </section>


        </main>
    );
}
