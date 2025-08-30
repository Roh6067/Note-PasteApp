import React from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { useParams, useSearchParams } from 'react-router-dom';
import toast from 'react-hot-toast';
import { NavLink } from 'react-router-dom';
import {Copy} from "lucide-react";


const ViewPaste = () => {

  const {id} = useParams();

  const allPastes = useSelector((state) => state.paste.pastes)

  const paste = allPastes.filter((p) => p._id === id)[0];

  return (
    <div>
            <div className='relative top-10 flex flex-row gap-7 place-content-between'>
                <input 
                    className='p-1 pl-4 ml-4 rounded-2xl bg-black mt-2 w-[63%] text-white'
                    type="text" 
                    disabled
                    value={paste.title}
                    onChange={(e) => setTitle(e.target.value)}
                />
            </div>
            <div className='mt-8'>
                <NavLink 
                    onClick={() => {
                      navigator.clipboard.writeText(paste.value) 
                      toast.success("copied clipboard")
                    }}
                    className="flex ml-120 mr-5 px-3 py-1 rounded hover:text-green-500"
                    id="link-btn"
                  >
                    <Copy
                          className="text-white hover:text-green-500"
                          size={20}
                        />
                  </NavLink>
                <textarea 
                    className='rounded-2xl min-w-[500px] mt-4 bg-black p-4 text-white'
                    value={paste.value}
                    placeholder='Enter content here' 
                    disabled
                    onChange={(e) => setValue(e.target.value)} 
                    rows={20}
                />
            </div>
        </div>
  )
}

export default ViewPaste