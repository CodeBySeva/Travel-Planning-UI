const SearchBar = () => {
    return (
        <div className="bg-white">
            <h2 className="text-[32px] text-[#000000] font-bold mb-6 w-full max-w-7xl mx-auto">
                Find deals on hotels, homes and much more...
            </h2>

            <div className="flex flex-col md:flex-row gap-5 mb-16 w-full max-w-7xl mx-auto">
                <div className="relative w-125">
                    <input
                        type="text"
                        placeholder="Where are you going?"
                        className="w-full h-[55px] px-6 pr-12 py-4 border border-[#14142B] rounded-[16px] text-[16px] md:text-base text-[#000000]
                         hover:border-black focus:outline-none focus:border-black bg-[#F7F7FC] placeholder-black"
                    />
                    <img
                        src="/Forward.svg"
                        alt="forward"
                        className="absolute right-4 top-1/2 transform -translate-y-1/2 pointer-events-none"
                    />
                </div>

                <div className="relative w-70">
                    <input
                        type="text"
                        placeholder="Check-in – Check-out"
                        className="w-full h-[55px] px-6 pr-12 py-4 border border-[#14142B] rounded-[16px] text-[16px] md:text-base text-[#000000]
                         hover:border-black focus:outline-none focus:border-black bg-[#F7F7FC] placeholder-black"
                    />
                    <img
                        src="/Forward.svg"
                        alt="forward"
                        className="absolute right-4 top-1/2 transform -translate-y-1/2 pointer-events-none"
                    />
                </div>

                <div className="relative w-70">
                    <input
                        type="text"
                        placeholder="2 adults – 0 children"
                        className="w-full h-[55px] px-6 pr-12 py-4 border border-[#14142B] rounded-[16px] text-[16px] md:text-base text-[#000000]
                         hover:border-black focus:outline-none focus:border-black bg-[#F7F7FC] placeholder-black"
                    />
                    <img
                        src="/Forward.svg"
                        alt="forward"
                        className="absolute right-4 top-1/2 transform -translate-y-1/2 pointer-events-none"
                    />
                </div>

                <button className="w-[156px] h-[55px] bg-[#ED2E7E] text-white rounded-[40px] font-semibold hover:bg-pink-600 transition cursor-pointer text-[16px]">
                    Search
                </button>
            </div>

            <hr className="border-t border-gray-300 mb-11" />
        </div>
    );
};

export default SearchBar;
