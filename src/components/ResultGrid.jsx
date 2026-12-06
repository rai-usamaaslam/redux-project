
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";

import {
  fetchPhotos,
  fetchVideos,
  fetchGifs,
} from "../api/mediaApi";

import {
  setLoading,
  setError,
  setResults,
} from "../redux/features/searchSlice";

const ResultGrid = () => {
  const dispatch = useDispatch();

  const { query, activeTab, loading, error, results } = useSelector(
    (state) => state.search
  );

  const getData = async () => {
    if (!query.trim()) return;

    dispatch(setLoading());

    try {
      let data = [];

      if (activeTab === "photos") {
        const response = await fetchPhotos(query);

        data = response.results.map((item) => ({
          id: item.id,
          type: "photo",
          title: item.alt_description,
          thumbnail: item.urls.small,
          src: item.urls.full,
        }));
      }

      else if (activeTab === "videos") {
        const response = await fetchVideos(query);

        data = response.videos.map((video) => ({
          id: video.id,
          type: "video",
          description: video.url,
          thumbnail: video.image,
          url: video.video_files?.[0]?.link,
          alt: video.url,
        }));
      }

      else if (activeTab === "gif") {
        const response = await fetchGifs(query);

        data = response.data.map((gif) => ({
          id: gif.id,
          type: "gif",
          description: gif.title,
          url: gif.images.fixed_height.url,
          alt: gif.title,
        }));
      }

      dispatch(setResults(data));

    } catch (error) {
      dispatch(setError(error.message));
    }
  };

  useEffect(() => {
    getData();
  }, [query, activeTab]);

  return (
    <div>
      <button onClick={getData} disabled={loading}>
        {loading ? "Loading..." : "Fetch Data"}
      </button>

      {error && <p>{error}</p>}

      <div>
        {results.map((item) => (
          <div key={item.id}>
            <img
              src={item.thumbnail || item.url}
              alt={item.alt || item.title || ""}
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default ResultGrid;
