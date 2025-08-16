const Footer = () => {
    return (
        <footer className="px-8 mt-25 mb-5">
            <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-30 text-[14px] text-[#6E7191]">
                <div className="max-w-[257px]">
                    <h3 className="text-[#5F2EEA] font-semibold mb-8 text-[20px]">Travelulu</h3>
                    <p className="mb-6 leading-relaxed text-[#000000]">
                        Lorem ipsum dolor sit amet, <br /> consectetur adipiscing elit. Sed <br /> ac ullamcorper magna, ac <br /> laoreet ex. Integer a consequat <br /> lectus. Nullam tortor sem
                    </p>
                    <p className="text-xs font-bold text-[#000000]">Copyright 2021, All Rights Reserved.</p>
                </div>

                <div className="pl-45">
                    <h3 className="font-semibold mb-7 text-[#14142B] text-[20px]">Services</h3>
                    <ul className="space-y-5 text-[#6E7191]">
                        <li>Planning</li>
                        <li>Financing</li>
                        <li>Purchasing</li>
                        <li>Meeting</li>
                        <li>Flying</li>
                    </ul>
                </div>

                <div className="pl-20">
                    <h3 className="font-semibold mb-7 text-[#14142B] text-[20px]">Continents</h3>
                    <ul className="space-y-5 text-[#6E7191]">
                        <li>North America</li>
                        <li>South America</li>
                        <li>Asia</li>
                        <li>Africa</li>
                        <li>Europe</li>
                        <li>Australia</li>
                    </ul>
                </div>

                <div>
                    <h3 className="font-semibold mb-7 text-[#14142B] text-[20px]">Contact</h3>
                    <ul className="space-y-5 text-[#6E7191]">
                        <li>
                            <a href="mailto:travelulu@website.com" className="text-[#5F2EEA] hover:underline">
                                travelulu@website.com
                            </a>
                        </li>
                        <li>22 Street Address, <br />
                            Suburb Address <br />
                            Main City, PO Box <br />
                            Country</li>
                        <li>08 8888 88888</li>
                    </ul>
                </div>
            </div>
        </footer>
    );
};

export default Footer;