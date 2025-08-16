const ContactSection = () => {
    return (
        <section className="flex justify-center  items-center mt-5">
            <div className="flex justify-center items-center max-w-7xl bg-[#5F2EEA] rounded-4xl h-[436px] text-center text-white w-full relative overflow-hidden">
                <div className="relative z-10">
                    <h2 className="text-[48px] font-bold mb-8">
                        Need more information<br />to get started?
                    </h2>
                    <button className="mt-2 w-[243px] h-[64px] border border-white rounded-full text-[16px] font-semibold hover:bg-white hover:text-violet-700 transition cursor-pointer">
                        CONTACT US
                    </button>
                </div>
            </div>
        </section>
    );
};

export default ContactSection;