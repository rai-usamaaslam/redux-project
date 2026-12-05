import React from "react";
import { fetchPhotos } from "./api/mediaApi";
const App = () => {
  return (
    <div className="h-screen w-screen bg-gray-950 text-white ">
      <button
        className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
        onClick={async () => {
          const data = await fetchPhotos("nature");
          console.log(data.results);
        }}
      >
        Get Photos
      </button>
    </div>
  );
};

export default App;
