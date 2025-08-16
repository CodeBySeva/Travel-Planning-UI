const ChecklistSection = () => {
    return (
        <section className="py-24 relative overflow-hidden">
            <div className="max-w-6xl mx-auto text-center relative z-10">
                <p className="text-[#BCA4FF] uppercase font-semibold text-[16px] mb-9">
                    Planning ahead
                </p>
                <h2 className="text-5xl md:text-4xl lg:text-5xl font-bold text-[#4E4B66] mb-12">
                    Let’s review your <br /> checklist of everything
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-20 items-center relative z-10">

                    <div className="flex flex-col items-end gap-27">
                        <div className="flex items-center gap-8 text-right">
                            <p className="text-[#4E4B66] text-[18px] font-semibold">
                                Lorem ipsum dolor sit <br /> amet, consectetur ds.
                            </p>
                            <button className="w-12 h-12 rounded-full border border-[#5F2EEA] flex items-center justify-center text-[#5F2EEA] text-2xl">
                                &gt;
                            </button>
                        </div>
                        <div className="flex items-center gap-8 text-right pr-15">
                            <p className="text-[#4E4B66] text-[18px] font-semibold">
                                Lorem ipsum dolor sit <br /> amet, consectetur ds.
                            </p>
                            <button className="w-12 h-12 rounded-full border border-[#5F2EEA] flex items-center justify-center text-[#5F2EEA] text-2xl">
                                &gt;
                            </button>
                        </div>
                        <div className="flex items-center gap-8 text-right">
                            <p className="text-[#4E4B66] text-[18px] font-semibold">
                                Lorem ipsum dolor sit <br /> amet, consectetur ds.
                            </p>
                            <button className="w-12 h-12 rounded-full border border-[#5F2EEA] flex items-center justify-center text-[#5F2EEA] text-2xl">
                                &gt;
                            </button>
                        </div>
                    </div>

                    <div className="relative h-[400px] md:h-[500px]">
                    </div>

                    <div className="flex flex-col items-start gap-27">
                        <div className="flex items-center gap-8 text-left">
                            <button className="w-12 h-12 rounded-full border border-[#5F2EEA] flex items-center justify-center text-[#5F2EEA] text-2xl">
                                &lt;
                            </button>
                            <p className="text-[#4E4B66] text-[18px] font-semibold">
                                Lorem ipsum dolor sit <br /> amet, consectetur ds.
                            </p>
                        </div>
                        <div className="flex items-center gap-8 text-left pl-15">
                            <button className="w-12 h-12 rounded-full border border-[#5F2EEA] flex items-center justify-center text-[#5F2EEA] text-2xl">
                                &lt;
                            </button>
                            <p className="text-[#4E4B66] text-[18px] font-semibold">
                                Lorem ipsum dolor sit <br /> amet, consectetur ds.
                            </p>
                        </div>
                        <div className="flex items-center gap-8 text-left">
                            <button className="w-12 h-12 rounded-full border border-[#5F2EEA] flex items-center justify-center text-[#5F2EEA] text-2xl">
                                &lt;
                            </button>
                            <p className="text-[#4E4B66] text-[18px] font-semibold">
                                Lorem ipsum dolor sit <br /> amet, consectetur ds.
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            <div className="absolute inset-0 flex justify-center items-center z-0 pointer-events-none mt-60">
                <img
                    src="/AirHelp.svg"
                    alt="Checklist background"
                />
            </div>
        </section>
    );
};

export default ChecklistSection;