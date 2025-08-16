
const StatsSection = () => {
    return (
        <section className="grid grid-cols-1 md:grid-cols-3 text-center bg-white px-6 gap-6 border-t border-b border-gray-300">
            <div className="relative space-y-2 py-6 flex justify-center gap-5">
                <img src="/AirplaneTilt.svg" alt="icon" className='w-[37px] h-[37px]' />
                <div className="flex flex-col gap-4 text-start">
                    <h3 className="text-2xl font-bold text-[#2A00A2]">23,973</h3>
                    <span className="text-sm text-[#6E7191]">Travel to over 23 thousand <br /> locations around the world.</span>
                </div>
                <div className="hidden md:block absolute top-0 right-0 h-full w-px bg-gray-300"></div>
            </div>

            <div className="relative space-y-2 py-6 flex justify-center gap-5">
                <img src="/GlobeHemisphereEast.svg" alt="icon" className='w-[37px] h-[37px]' />
                <div className="flex flex-col gap-4 text-start">
                    <h3 className="text-2xl font-bold text-[#2A00A2]">82,000</h3>
                    <span className="text-sm text-[#6E7191]">Read tens of thousands of <br /> reviews of destinations.</span>
                </div>
                <div className="hidden md:block absolute top-0 right-0 h-full w-px bg-gray-300"></div>
            </div>

            <div className="space-y-2 py-6 flex justify-center gap-5">
                <img src="/Bicycle.svg" alt="icon" className='w-[37px] h-[37px]' />
                <div className="flex flex-col gap-4 text-start">
                    <h3 className="text-2xl font-bold text-[#2A00A2]">4,000,000</h3>
                    <span className="text-sm text-[#6E7191]">Visited by millions of <br /> travellers every single day.</span>
                </div>
            </div>
        </section>
    );
};

export default StatsSection;