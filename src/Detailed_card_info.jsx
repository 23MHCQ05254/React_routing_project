import React from "react";
import { useContext,useState,useEffect } from "react";
import Store from "./Storage";
function Detailed_card_info(){
    const {storeData} =useContext(Store);
    return(
        <>
           
           <h1>detail card info</h1>

        </>
    )
}
export default Detailed_card_info;