import { createSlice } from '@reduxjs/toolkit'
import toast, { LoaderIcon } from 'react-hot-toast';

export const pasteSlice = createSlice({
name: 'paste',
initialState:{
  pastes: localStorage.getItem("pastes")
  ? JSON.parse(localStorage.getItem("pastes"))
  :[]
}
,
reducers: {
    UpdateToPaste: (state,actions) => {
        const index=state.pastes.findIndex((p)=>p.id===actions.payload.id)//callback function needed
        state.pastes[index]=actions.payload
        localStorage.setItem("pastes",JSON.stringify(state.pastes))
        toast.success("Updated successfully")
    
    },
    AddToPaste: (state,actions) => {
        const p_title=state.pastes.find((p)=>{
            return p.Title===actions.payload.Title

        })
        if(p_title){ 
            toast.error("THIS title exists")
        
        }
        else{
        const paste=actions.payload
        state.pastes.push(paste)
        localStorage.setItem("pastes",JSON.stringify(state.pastes))
        toast.success("Paste successfully created")
        }
        
      
    },
    ClearPaste:(state,actions)=>{
    const index=state.pastes.findIndex((p)=>p.id===actions.payload.id)
    state.pastes.splice(index,1)
    localStorage.setItem("pastes",JSON.stringify(state.pastes))
    toast.success("Paste removed successfully")

    },
    ClearAllpaste:(state)=>{
        state.pastes=[]
        localStorage.removeItem("pastes")
        toast.success("successfully clear all paste")
    }
  },
})
export const { AddToPaste, UpdateToPaste,ClearPaste,ClearAllpaste} = pasteSlice.actions
export default pasteSlice.reducer