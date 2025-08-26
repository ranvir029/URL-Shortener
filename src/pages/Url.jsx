import React, { useEffect, useState } from "react";
import axios from "axios";
import { IoCopyOutline } from "react-icons/io5";
import { MdDelete } from "react-icons/md";

const Url = () => {
  const [longurl, seturl] = useState("");
  const [shorturl, setshorturl] = useState(() => {
    const savedUrls = localStorage.getItem("shorturl");
    return savedUrls ? JSON.parse(savedUrls) : [];
  });

  // Save to local storage whenever shorturl changes
  useEffect(() => {
    localStorage.setItem("shorturl", JSON.stringify(shorturl));
  }, [shorturl]);

  const handelurl = async (e) => {
    e.preventDefault();
    const urlData = await axios.post(`${import.meta.env.VITE_API_URL}/urls`, {
      longurl: longurl,
    });

    const newUrl = {
      _id: urlData.data._id,
      longurl,
      shorturl: urlData.data.shorturl,
    };
    setshorturl([...shorturl, newUrl]);
    seturl("");
  };

  // Delete URL
  const handelDelete = async (id) => {
    try {
      await axios.delete(`${import.meta.env.VITE_API_URL}/delete/${id}`);
      setshorturl((prev) => prev.filter((item) => item._id !== id));
    } catch (e) {
      console.log(e);
    }
  };

  return (
    <>
      {/* Input + Button */}
      <div className="flex justify-center items-center mt-10 px-4">
        <form
          onSubmit={handelurl}
          className="flex flex-col sm:flex-row items-center w-full max-w-2xl gap-3"
        >
          <input
            type="url"
            name="longurl"
            placeholder="Enter your long URL"
            value={longurl}
            onChange={(e) => seturl(e.target.value)}
            autoComplete="off"
            className="outline-none border-2 border-blue-400 rounded-2xl w-full sm:flex-1 px-4 py-3 text-lg placeholder:text-gray-500"
          />
          <button
            type="submit"
            className="w-full sm:w-auto px-6 py-3 bg-red-600 rounded-2xl text-white font-semibold hover:bg-red-700 transition cursor-pointer"
          >
            Shorten
          </button>
        </form>
      </div>

      {/* URL List */}
      <div className="mt-8 flex flex-col items-center gap-4 px-4">
        {shorturl.slice().reverse().map((urlObject) => (
          <div
            key={urlObject._id}
            className="w-full max-w-4xl bg-[#0691ff] rounded-2xl p-5 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 shadow-md"
          >
            {/* Long URL + Delete */}
            <div className="flex flex-col gap-2 w-full sm:w-[60%]">
              <div className="flex justify-between items-center">
                <h2 className="text-lg sm:text-xl font-semibold text-[#12004f]">
                  Long URL:
                </h2>
                <button
                  onClick={() => handelDelete(urlObject._id)}
                  className="text-white hover:text-red-500 text-2xl cursor-pointer"
                  title="Delete URL"
                >
                  <MdDelete />
                </button>
              </div>
              <p className="text-white text-sm sm:text-base break-words">
                {urlObject.longurl}
              </p>
            </div>

            {/* Short URL + Copy */}
            <div className="flex flex-wrap items-center gap-3">
              <h2 className="text-lg sm:text-xl text-[#12004f]">Short URL:</h2>
              <a
                href={`${import.meta.env.VITE_API_URL}/s/${urlObject.shorturl}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-700 text-lg font-bold hover:underline"
              >
                {urlObject.shorturl}
              </a>
              <button
                className="cursor-pointer p-2 bg-white hover:bg-gray-200 rounded-xl"
                onClick={() => navigator.clipboard.writeText(urlObject.shorturl)}
                title="Copy Short URL"
              >
                <IoCopyOutline className="text-xl text-[#0691ff] cursor-pointer" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </>
  );
};

export default Url;
