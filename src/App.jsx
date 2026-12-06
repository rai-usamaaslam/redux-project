import SearchBar from "./components/SearchBar";
import Tabs from "./components/Tabs";
import ResultGrid from "./components/ResultGrid";
const App = () => {
  return (
    <div className="h-screen w-screen bg-gray-950 text-white ">
      <SearchBar />
      <Tabs />
      <ResultGrid />
    </div>
  );
};

export default App;
