const ToolsSection = () => {
    return (
        <section className="max-w-7xl mx-auto py-21 bg-white text-gray-900">
            <div className="mx-auto flex justify-between items-center mb-21">
                <div className="flex flex-col gap-9">
                    <span className="text-[#BCA4FF] uppercase text-[16px] font-semibold tracking-wide">
                        TOOL LIST
                    </span>
                    <h2 className="text-5xl font-extrabold mb-4 text-[#4E4B66]">
                        Use our assortment <br /> of travel plan tools
                    </h2>
                </div>
                <div className="text-[16px] text-[#000000] leading-relaxed">
                    Lorem ipsum dolor sit amet, consectetur <br /> adipiscing elit. Pellentesque
                    pulvinar lorem justo, <br /> Lorem ipsum dolor sit amet, consectetur
                </div>
            </div>

            <div className="mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="h-[522px] border border-[#E4DAFF] rounded-xl p-15 flex flex-col items-center text-center">
                    <img
                        src="/Time.svg"
                        alt="Plan Trip Dates"
                        className="mb-7"
                        loading="lazy"
                    />
                    <p className="text-[16px] text-gray-600 mb-8">
                        orem ipsum dolor sit amet, <br /> consectetur adipiscing elit.
                    </p>
                    <button className="border border-purple-300 text-[#5F2EEA] text-[16px] font-semibold rounded-full w-[245px] h-[64px]
             hover:bg-purple-50
             hover:shadow-lg transition-shadow cursor-pointer">
                        LEARN MORE
                    </button>
                </div>

                <div className="h-[522px] border border-[#E4DAFF] rounded-xl p-15 flex flex-col items-center text-center">
                    <img
                        src="/Plane and Money.svg"
                        alt="Pay For Your Flights"
                        className="mb-5"
                        loading="lazy"
                    />
                    <h3 className="text-[#000000] font-bold mb-7 text-[17.7px]">Pay For Your Flights</h3>
                    <p className="text-[16px] text-gray-600 mb-8">
                        orem ipsum dolor sit amet, <br /> consectetur adipiscing elit.
                    </p>
                    <button className="border border-[#D9DBE9] text-[#5F2EEA] text-[16px] font-semibold rounded-full  w-[245px] h-[64px] hover:bg-purple-50 
             hover:shadow-lg transition-shadow cursor-pointer">
                        LEARN MORE
                    </button>
                </div>

                <div className="h-[522px] border border-[#E4DAFF] rounded-xl p-15 flex flex-col items-center text-center">
                    <img
                        src="/Money.svg"
                        alt="Plan Your Finances"
                        className="mb-5"
                        loading="lazy"
                    />
                    <h3 className="text-[#000000] font-bold mb-7 text-[17.7px]">Plan Your Finances</h3>
                    <p className="text-[16px] text-gray-600 mb-8">
                        orem ipsum dolor sit amet, <br /> consectetur adipiscing elit.
                    </p>
                    <button className="border border-[#D9DBE9] text-[#5F2EEA] text-[16px] font-semibold rounded-full  w-[245px] h-[64px] hover:bg-purple-50 
            hover:shadow-lg transition-shadow cursor-pointer">
                        LEARN MORE
                    </button>
                </div>
            </div>
        </section>
    );
};

export default ToolsSection;