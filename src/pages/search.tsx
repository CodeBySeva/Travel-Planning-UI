import Header from '../components/custom/Header';
import SearchBar from '@/components/custom/SearchBar';
import ContactSection from '../components/custom/ContactSection';
import Footer from '../components/custom/Footer';

const Search = () => {
  return (
    <>
      <Header />
      <main className="font-sans text-gray-800">
        <SearchBar />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
};

export default Search;
