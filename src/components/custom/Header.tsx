const Header = () => {
  return (
    <header className="flex items-center justify-between py-8 bg-white shadow mb-16">
      <h1 className="text-[34px] font-bold text-purple-700 px-33">Travelulu</h1>
      <div className="px-16 cursor-pointer">
        <img src="/Menu.svg" alt="Menu" />
      </div>
    </header>
  );
};

export default Header;
