import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useSearchParams } from "react-router-dom";
import { addToPastes, updateToPastes } from "../redux/pasteSlice";
import toast from "react-hot-toast";

const Home = () => {
  const [title, setTitle] = useState("");
  const [value, setValue] = useState("");
  const [searchparams, setSearchParams] = useSearchParams();
  const pasteId = searchparams.get("pasteId");
  const dispatch = useDispatch();
  const pastes = useSelector((state) => state.paste.pastes);

  // Load existing paste data when editing
  useEffect(() => {
    if (pasteId) {
      const existingPaste = pastes.find((paste) => paste._id === pasteId);
      if (existingPaste) {
        setTitle(existingPaste.title);
        setValue(existingPaste.value);
      }
    }
  }, [pasteId, pastes]);

  function createPaste() {
    const paste = {
      title: title,
      value: value,
      _id: pasteId || Date.now().toString(36),
      createAt: new Date().toISOString(),
    };

    if(!title.trim()){
      toast.error("title can't be empty")
      return;
    }
    if(!value.trim()){
      toast.error("content can't be empty")
      return;
    }
    

    if (pasteId) {
      // update - pass id and updated data separately
      dispatch(updateToPastes(paste));
    } else {
      // create
      dispatch(addToPastes(paste));
    }

    // after create and updation
    setTitle("");
    setValue("");
    setSearchParams({});
  }


  return (
    <div>
      <div className="flex relative top-10 flex-row gap-7 place-content-between">
        <input
          className='p-1 pl-4 rounded-2xl bg-black mt-4 w-[63%] text-white'
          type="text"
          placeholder="Enter title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />

        <button
          onClick={createPaste}
          required
          className="p-2 rounded-2xl bg-black mt-2 text-white hover:bg-gray-800 transition-colors"
        >
          {pasteId ? "Update Paste" : "Create Paste"}
        </button>
      </div>
      <div className="mt-15">
        <textarea
          className="rounded-2xl min-w-[500px] mt-4 bg-black p-4 text-white"
          value={value}
          placeholder="Enter content"
          onChange={(e) => setValue(e.target.value)}
          rows={20}
        />
      </div>
    </div>
  );
};

export default Home;
