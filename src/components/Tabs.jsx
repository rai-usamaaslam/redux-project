import React from "react";
import { useDispatch } from "react-redux";
import { useSelector } from "react-redux";
import { setActiveTab } from "../redux/features/searchSlice";

const Tabs = () => {
  const tabs = ["photos", "videos", "gif"];
  const dispatch = useDispatch();
  const activeTabs = useSelector((state) => state.search.activeTab);
  return (
    <div className="flex gap-5 p-10">
      {tabs.map(function (elem, index) {
        return (
          <button
            key={index}
            className={`${activeTabs == elem ? "bg-blue-700" : "bg-gray-800"} px-4 py-2 m-2 rounded-md active:scale-95 transition-all duration-200 cursor-pointer`}
            onClick={() => dispatch(setActiveTab(elem))}
          >
            {elem}
          </button>
        );
      })}
    </div>
  );
};

export default Tabs;
