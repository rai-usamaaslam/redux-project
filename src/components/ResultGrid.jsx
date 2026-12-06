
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

  useEffect(() => {
    if (!query.trim()) {
      dispatch(setResults([]));
      return;
    }

    let isMounted = true;

    const getData = async () => {
      try {
        dispatch(setLoading());

        let data = [];

        // Fetch Photos
        if (activeTab === "photos") {
          const response = await fetchPhotos(query);

          data = response.results.map((item) => ({
            id: item.id,
            type: "photo",
            title: item.alt_description || "Untitled photo",
            thumbnail: item.urls.small,
            src: item.urls.full,
          }));
        }

        // Fetch Videos
        else if (activeTab === "videos") {
          const response = await fetchVideos(query);

          data = response.videos.map((video) => ({
            id: video.id,
            type: "video",
            title: video.url,
            thumbnail: video.image,
            src: video.video_files?.[0]?.link,
          }));
        }

        // Fetch GIFs
        else if (activeTab === "gif") {
          const response = await fetchGifs(query);

          data = response.data.map((gif) => ({
            id: gif.id,
            type: "gif",
            title: gif.title,
            thumbnail: gif.images.fixed_height.url,
            src: gif.images.original.url,
          }));
        }

        if (isMounted) {
          dispatch(setResults(data));
        }

      } catch (error) {
        if (isMounted) {
          const message =
            error.response?.data?.errors?.[0] ||
            error.response?.data?.error ||
            error.message;

          dispatch(setError(message));
        }
      }
    };

    getData();

    return () => {
      isMounted = false;
    };

  }, [query, activeTab, dispatch]);

  // Loading State
  if (loading) {
    return <h2 className="text-center p-5">Loading...</h2>;
  }

  // Error State
  if (error) {
    return (
      <h2 className="text-red-500 text-center p-5">
        Error: {error}
      </h2>
    );
  }

  // Empty State
  if (!results.length) {
    return (
      <h2 className="text-center p-5">
        Search for photos, videos or GIFs.
      </h2>
    );
  }

  // Results
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 p-5">
      {results.map((item) => (
        <div
          key={item.id}
          className="rounded-lg overflow-hidden bg-gray-800"
        >
          {item.type === "video" ? (
            <video
              src={item.src}
              poster={item.thumbnail}
              controls
              className="w-full h-48 object-cover"
            />
          ) : (
            <img
              src={item.thumbnail}
              alt={item.title}
              className="w-full h-48 object-cover"
            />
          )}

          <h3 className="text-white p-2">
            {item.title}
          </h3>
        </div>
      ))}
    </div>
  );
};

export default ResultGrid;
