import React from "react";
import { useContext, useState, useEffect } from "react";
import Store from "./Storage";
import "./App.css"
import { useParams } from "react-router-dom";
function Detailed_card_info() {
    const { storeData } = useContext(Store);
    const { index } = useParams();
    console.log(storeData);

    ///filter method to filter the element base on idex
    const need = storeData.filter((ele, i) => i == index);

    return (
        <>
            <h1>id:{index}</h1>
            <h1>name:{need[0].name}</h1>
            <img  src={need[0].image} alt=""  />
        </>
    )
}
export default Detailed_card_info;