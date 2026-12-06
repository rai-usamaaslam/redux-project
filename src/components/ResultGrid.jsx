import { useDispatch, useSelector } from "react-redux";
import { fetchPhotos, fetchVideos, fetchGifs } from "../api/mediaApi";
import {
  setQuery,
  setLoading,
  setError,
  setResults,
} from "../redux/features/searchSlice";
const ResultGrid = () => {
  const { query, activeTab, loading, error, results } = useSelector(
    (store) => store.search,
  );
  useEffect(() => {
    const getData = async () => {
      let data;
      if (activeTab === "photos") {
        let response = await fetchPhotos(query);
        data = response.results.map((items) => ({
          id: items.id,
          type: "photo",
          title: items.alt_description,
          thumbnail: items.urls.small,
          src: items.urls.full,
        }));
      }
      if (activeTab === "videos") {
        let response = await fetchVideos(query);
        data = response.videos.map((video) => ({
          id: video.id,
          type: "video",
          description: video.alt_description,
          url: video.urls.full,
          alt: video.alt_description,
        }));
      }
      if (activeTab === "gif") {
        let response = await fetchGifs(query);
        data = response.data.map((gif) => ({
          id: gif.id,
          type: "gif",
          description: gif.title,
          url: gif.images.fixed_height.url,
          alt: gif.title,
        }));
      }
    };
    getData();
  }, [query, activeTab]);
  return (
    <div>
      <button onClick={getData}>Fetch Data</button>
    </div>
  );
};

export default ResultGrid;
