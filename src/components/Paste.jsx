import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { removeFromPastes, addToPastes } from "../redux/pasteSlice";
import { NavLink } from "react-router-dom";
import toast from "react-hot-toast";
import { PencilLine, Copy, Eye, Share, Trash2 } from "lucide-react";
const Paste = () => {
  const pastes = useSelector((state) => state.paste.pastes);
  const dispatch = useDispatch();
  
  const [searchTerm, setSearchTerm] = useState("");
  
  // Filtering search 
  const filteredData = pastes.filter((paste) =>
    paste.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleDelete = (pasteId) => {
    dispatch(removeFromPastes(pasteId));
  };

  // share option
  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: "Check out this paste!",
          text: pastes.value, // paste text
          url: window.location.href, // current page link
        });
        toast.success("Shared successfully!");
      } catch (err) {
        console.error("Error sharing:", err);
      }
    } else {
      alert("Sharing not supported in this browser. Copy the link instead!");
    }
  }


// paste date 
  const formatDate = (dateString) => {
  const date = new Date(dateString);
  return date.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "numeric",
    minute: "numeric",
    hour12: true,
  });
};



  return (
    <div className="p-4">
      <input
        className="bg-black p-2 rounded-2xl min-w-[600px] mt-4 text-white"
        type="search"
        placeholder="Search here"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />

      <div className="flex flex-col gap-5 mt-6">
        <h2 class="px-4 text-4xl font-bold border-b dark:border-gray-600 pb-4">All Pastes</h2>
       <div className="w-full px-4 pt-4 flex flex-col gap-y-5">
        {filteredData.length > 0 ? (
          filteredData.map((paste) => (
            <div key={paste._id} className="border border-gray-300 rounded-lg p-4 bg-black-200">
              <div className="flex justify-between items-center mb-2">
                <h3 className="text-lg bold text-white">
                  {paste.title}
                </h3>

                {/* {Icons} */}
                <div className="flex gap-2 ">
                  <NavLink 
                  to={`/?pasteId=${paste._id}`}
                  className="inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&amp;_svg]:pointer-events-none [&amp;_svg:not([class*='size-'])]:size-4 shrink-0 [&amp;_svg]:shrink-0 text-primary-foreground h-10 py-2 px-2 rounded-[0.2rem] bg-white dark:bg-black border dark:border-gray-600 hover:bg-transparent group hover:border-mandy-500"
                  >
                  <PencilLine 
                  className="text-white group-hover:text-cyan-500"
                  size={20}
                  />
                  </NavLink>

                 <NavLink 
                    to={`/pastes/${paste._id}`}
                    className="inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&amp;_svg]:pointer-events-none [&amp;_svg:not([class*='size-'])]:size-4 shrink-0 [&amp;_svg]:shrink-0 text-primary-foreground h-10 py-2 px-2 rounded-[0.2rem] bg-white dark:bg-black border dark:border-gray-600 hover:bg-transparent group hover:border-mandy-500"
                  >
                    <Eye
                            className="text-white group-hover:text-blue-500"
                            size={20}
                          />
                  </NavLink>
                  <NavLink 
                    onClick={() => handleDelete(paste?._id)}
                    className="inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&amp;_svg]:pointer-events-none [&amp;_svg:not([class*='size-'])]:size-4 shrink-0 [&amp;_svg]:shrink-0 text-primary-foreground h-10 py-2 px-2 rounded-[0.2rem] bg-white dark:bg-black border dark:border-gray-600 hover:bg-transparent group hover:border-mandy-500"
                  >
                    <Trash2
                          className="text-white group-hover:text-pink-500"
                          size={20}
                        />
                  </NavLink>
                  <NavLink 
                    onClick={() => {
                      navigator.clipboard.writeText(paste.value) 
                      toast.success("copied clipboard")
                    }}
                    className="inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&amp;_svg]:pointer-events-none [&amp;_svg:not([class*='size-'])]:size-4 shrink-0 [&amp;_svg]:shrink-0 text-primary-foreground h-10 py-2 px-2 rounded-[0.2rem] bg-white dark:bg-black border dark:border-gray-600 hover:bg-transparent group hover:border-mandy-500"
                    id="link-btn"
                  >
                    <Copy
                          className="text-white group-hover:text-green-500"
                          size={20}
                        />
                  </NavLink>
                  <NavLink 
                    onClick={() => handleShare(paste._id)}
                    className="inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&amp;_svg]:pointer-events-none [&amp;_svg:not([class*='size-'])]:size-4 shrink-0 [&amp;_svg]:shrink-0 text-primary-foreground h-10 py-2 px-2 rounded-[0.2rem] bg-white dark:bg-black border dark:border-gray-600 hover:bg-transparent group hover:border-mandy-500"
                  >
                    <Share
                    className="text-white group-hover:text-yellow-500"
                    size={20}
                    />
                  </NavLink>
                </div>
              </div>
              
                {/* {date of creation pastes} */}
              <div className="flex justify-end text-xs text-white mt-2 text-[15px]">
                <p className="gap-5" >created: {formatDate(paste.createdAt)} </p> 
              </div>
              <div className="text-white">
                {paste.value ? paste.value.substring(0, 100) + (paste.value.length > 100 ? "..." : "") : "No content"}
              </div>
              
            </div>
          ))
        ) : (
          <div className="text-center text-gray-500 mt-8">
            {pastes.length === 0 ? "No data found" : "No pastes match your search"}
          </div>
        )}
       </div>
      </div>
    </div>
  );
};

export default Paste;