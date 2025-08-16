const TestimonialsSection = () => {
    return (
        <section className="max-w-7xl mx-auto py-24 bg-white">
            <div>
                <div className="flex flex-col md:flex-row justify-between items-end mb-27 gap-6">
                    <div className="flex flex-col items-start">
                        <p className="text-[#BCA4FF] uppercase font-semibold text-[16px] mb-6">
                            Testimonials
                        </p>
                        <h2 className="text-5xl md:text-4xl lg:text-5xl font-bold text-[#4E4B66]">
                            Let’s see what fans of <br /> Travelulu have to say
                        </h2>
                    </div>

                    <div className="flex items-center gap-6">
                        <button className="w-[68px] h-[68px] rounded-full bg-[#5F2EEA] text-white text-3xl flex items-center justify-center cursor-pointer">
                            &lt;
                        </button>
                        <button className="w-[68px] h-[68px] rounded-full bg-[#5F2EEA] text-white text-3xl flex items-center justify-center cursor-pointer">
                            &gt;
                        </button>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <div className="relative pt-16 border border-[#E4DAFF] rounded-xl px-6 pb-8 text-center bg-white overflow-visible">
                        <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-23 h-23 rounded-full bg-[#E4DAFF] flex items-center justify-center overflow-hidde">
                            <img src="/Avatar face.svg" alt="Avatar" className="object-cover" />
                        </div>
                        <p className="font-semibold text-[#5F2EEA]">Joe Blo</p>
                        <p className="text-[#5F2EEA] text-sm mb-6">Visited: France</p>
                        <hr className="mb-6 border-[#E4E4E7] w-2/3 mx-auto" />
                        <p className="text-[#4E4B66] text-[18px]">
                            “Lorem ipsum dolor sit amet, <br /> consectetur adipiscing elit. <br /> Pellentesque pulvinar lorem <br /> justo, id faucibus mi.”
                        </p>
                    </div>

                    <div className="relative pt-16 border border-[#E4DAFF] rounded-xl px-6 pb-8 text-center bg-white overflow-visible">
                        <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-23 h-23 rounded-full bg-[#E9D7FE] flex items-center justify-center overflow-hidden">
                            <img src="/Avatar face 2.svg" alt="Avatar" className="object-cover pb-4" />
                        </div>
                        <p className="font-semibold text-[#5F2EEA]">Jane Blo</p>
                        <p className="text-[#5F2EEA] text-sm mb-6">Visited: France</p>
                        <hr className="mb-6 border-[#E4E4E7] w-2/3 mx-auto" />
                        <p className="text-[#4E4B66] text-[18px]">
                            “Lorem ipsum dolor sit amet, <br /> consectetur adipiscing elit. <br /> Pellentesque pulvinar lorem <br /> justo, id faucibus mi.”
                        </p>
                    </div>

                    <div className="relative pt-16 border border-[#E4DAFF] rounded-xl px-6 pb-8 text-center bg-white overflow-visible">
                        <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-23 h-23 rounded-full bg-[#E9D7FE] flex items-center justify-center overflow-hidd">
                            <img src="/Avatar 3.svg" alt="Avatar" className="w-18 h-18object-cover pt-3" />
                        </div>
                        <p className="font-semibold text-[#5F2EEA]">Joe Blo</p>
                        <p className="text-[#5F2EEA] text-sm mb-6">Visited: France</p>
                        <hr className="mb-6 border-[#E4E4E7] w-2/3 mx-auto" />
                        <p className="text-[#4E4B66] text-[18px]">
                            “Lorem ipsum dolor sit amet, <br /> consectetur adipiscing elit. <br /> Pellentesque pulvinar lorem <br /> justo, id faucibus mi.”
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default TestimonialsSection;