  import React from "react"
  import { useDispatch, useSelector } from "react-redux"
  import './paste.css'
  import Home from './Home.jsx'
  import { useNavigate } from "react-router-dom"
  import { ClearPaste } from "../pasteSlice.js"
  import {ClearAllpaste} from "../pasteSlice.js"
  function Paste(){
    const navigate=useNavigate();

    const dispatch=useDispatch();
    function update(pasteid,content){
      navigate(`/${pasteid}`)
      
      

    }

    function clear(paste_id){
  //reducers alway need a object as argument if actions is given as argument
    dispatch(ClearPaste({id:paste_id}))
  }
  function ClearAllPaste(){
    dispatch(ClearAllpaste())
  }
    const pastes = useSelector((state) => state.paste.pastes)
    return(
      <div>
        {
          <button id="clear-all-paste" onClick={ClearAllPaste}>clear all paste</button>
        }
        {
      pastes.map((p)=>{  
      return( 
    <div key={p.id} className="All-pastes">
      <h3>{p.Title}</h3>
      <div className="buttons">
      <button className="btn-v" onClick={()=>navigate(`/paste/${p.id}`)}>view</button>
      <button onClick={()=>clear(p.id)} className="btn-clr">clr</button>
      <button className="btn-e" onClick={()=>update(p.id,p.content)}>Edit </button>
      </div>
    </div>
      )
    })
  }
  </div>
    

  )

    

  }

  export default Paste