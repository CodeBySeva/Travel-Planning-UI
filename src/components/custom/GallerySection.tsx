const GallerySection = () => {
    return (
        <section className="max-w-7xl mx-auto bg-white py-12">
            <div className="text-[16px] text-[#BCA4FF] uppercase font-semibold mb-9">
                Photo Gallery
            </div>

            <div className="flex justify-between items-end gap-8 mb-28">
                <h2 className="text-5xl font-bold text-[#4E4B66]">
                    View the wonderful <br /> places you can visit
                </h2>

                <p className="text-[#000000] max-w-md">
                    Lorem ipsum dolor sit amet, consectetur <br />
                    adipiscing elit. Pellentesque pulvinar lorem justo, <br />
                    Lorem ipsum dolor sit amet, consectetur
                </p>
            </div>

            <div className="flex gap-8 overflow-auto scrollbar-hide  cursor-pointer">
                <div className="rounded-xl w-[569px] h-[603px] flex-shrink-0">
                    <img
                        src="/Rectangle 12.svg"
                        alt="Beach with hammock"
                        className="w-full h-full object-cover rounded-xl"
                    />
                </div>

                <div className="rounded-xl w-[569px] h-[603px] flex-shrink-0">
                    <img
                        src="/Rectangle 13.svg"
                        alt="Colorful building"
                        className="w-full h-full object-cover rounded-xl"
                    />
                </div>

                <div className="rounded-xl w-[569px] h-[603px] flex-shrink-0">
                    <img
                        src="/Rectangle 16.svg"
                        alt="Ocean view"
                        className="w-full h-full object-cover rounded-xl"
                    />
                </div>
            </div>

        </section>
    );
};

export default GallerySection;