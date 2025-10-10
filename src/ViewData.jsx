import { useContext } from "react";
import Store from "./Storage";
import './App.css'
import { useState } from "react";
import { Link } from "react-router-dom";

function ViewData(){
    const {storeData,setStoreData}=useContext(Store);
    return(
        <>
            <div className="parent">
                {
                    storeData.map((ele)=>(
                        <div className="child">
                            <h1>{ele.name}</h1>
                        </div>
                    ))
                }
            </div>
        </>
    )
}
export default ViewData;