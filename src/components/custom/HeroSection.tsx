const HeroSection = () => {
    return (
        <section className="relative flex flex-col-reverse md:flex-row items-center justify-between py-[12px] h-[624px] mb-15">
            <img
                src="Boarding.svg"
                alt="Travel illustration"
                className="absolute top-0 right-0 object-cover z-0 w-[1090px]"
            />

            <div className="mw-[64px] text-center md:text-left px-33 relative z-10 flex flex-col gap-[25px]">
                <h2 className="text-[64px] font-bold leading-tight text-[#4E4B66]">
                    Plan your next big <br /> trip overseas.
                </h2>
                <div className="flex justify-center md:justify-start space-x-6">
                    <button className="bg-[#5F2EEA] text-white px-16 py-4 rounded-full font-semibold hover:bg-[#5F3EEA] transition cursor-pointer">
                        BEGIN PLANS
                    </button>
                    <button className="border-2 border-[#5F2EEA] text-[#5F2EEA] px-16 py-4 rounded-full font-semibold hover:bg-purple-50 
                     transition cursor-pointer">
                        REVIEW PLANS
                    </button>
                </div>
            </div>
        </section>
    );
};

export default HeroSection;
