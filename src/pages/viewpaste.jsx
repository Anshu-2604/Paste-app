import React from "react"
import './viewpaste.css'
import { useSelector } from "react-redux";
import { useParams, useSearchParams } from "react-router-dom"
function Viewpaste(){
    const params=useParams();// return an object {id:vjkjdf}
    const paste=useSelector((state)=> state.paste.pastes)
    const index=paste.findIndex((p)=>p.id===params.id)
    return(
        <div className="view">
            
                <h1>Title:-{paste[index].Title}</h1>
                <hr/>
                <p>{paste[index].content}</p>
            
                
        </div>
    )
}
export default Viewpaste