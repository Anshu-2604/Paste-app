import React, { useEffect, useState } from "react"
import { useParams } from "react-router-dom";
import './Home.css'
import { useDispatch,useSelector } from "react-redux";
import {AddToPaste,UpdateToPaste} from '../pasteSlice.js'
 function Home(){
    const [title,setTitle]=useState('');
    const [value,setValue]=useState('');
    const params=useParams();// return the object
    const pasteId=params.id
    const dispatch=useDispatch();
    const pastes = useSelector((state) => state.paste.pastes)
    const pastetoedit=pastes.findIndex((p)=>p.id===pasteId)

    useEffect(()=>{
        if(pastetoedit>=0){
            setTitle(pastes[pastetoedit].Title)
            setValue(pastes[pastetoedit].content)
        }
    },[pasteId]

    )
    function createPaste(){
        const paste={
            Title:title,
            content:value,
            id:pasteId || new Date().toISOString() 
        }
        if(pasteId){
            dispatch(UpdateToPaste(paste))

        }
        else{
            dispatch(AddToPaste(paste))
        }
setValue('')
setTitle('')
    }
    return(
        <>
        <div className="Home">
        <input
        type="text"
        placeholder="enter title here"
        value={title}
        onChange={(e)=>setTitle(e.target.value)}
        id="Title"
        />
        <button id="Button" onClick={createPaste}>
        {
            pasteId ? "update my paste" : "create my paste"
        }
        </button>
        </div>
        <div>
            <textarea value={value}
            placeholder="enter your content"
            onChange={(e)=>setValue(e.target.value)}
            id="Text-area"
            ></textarea>
            
        </div>
        </>
    )
}
export default Home
