import React from "react";
import { useContext, useState, useEffect } from "react";
import Store from "./Storage";
import "./App.css"
import { useParams } from "react-router-dom";
function Detailed_card_info() {
    const { storeData } = useContext(Store);
    const { index } = useParams();
    console.log(storeData);//name ; xxx ,p xx p xx de xx

    const need = storeData.filter((ele, i) => i == index); 

    return (
        <div className="parent">
            <div className="infoParent">
                <img src={need[0].image} alt="" />
                <p className="description" ><strong>name : </strong>{need[0].name} </p>
                <p><strong>Brand : </strong>{need[0].brand} </p>
                <p><strong>Price : </strong>₹ {need[0].price} </p>
                <p><strong>Location : </strong>📍{need[0].location} </p>

                <p className="description" >{need[0].description} </p>
            </div>
        </div>

    )
}
export default Detailed_card_info;