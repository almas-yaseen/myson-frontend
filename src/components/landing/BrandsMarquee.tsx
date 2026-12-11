const brands = [
    '/images/brands/astoria.png',
    '/images/brands/hamilton-beach.png',
    '/images/brands/winterhalter.png',
    '/images/brands/pradeep.jpg',
    '/images/brands/western.png',
    '/images/brands/hoshizaki.png',
    '/images/brands/merrychef.png',
    '/images/brands/convotherm.jpg',
    '/images/brands/lincoln.jpg',
    '/images/brands/dihr.png',
];

export const BrandsMarquee = () => (
    <section className="py-8" id="brands">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 overflow-hidden">
            <h2 className="text-3xl font-bold text-gray-900 mb-10 text-center">Shop from Top Brands</h2>
            <div className="relative w-full mask-fade-x">
                <div className="flex items-center gap-8 w-max animate-marquee whitespace-nowrap">
                    {[...brands, ...brands].map((src, i) => (
                        <div
                            key={i}
                            className="max-w-24 md:max-w-40 aspect-square flex items-center justify-center overflow-hidden"
                        >
                            <img
                                src={src}
                                alt={`Brand ${i % brands.length + 1}`}
                                className="w-full h-full object-contain mix-blend-darken"
                            />
                        </div>
                    ))}
                </div>
            </div>
        </div>
    </section>
);
