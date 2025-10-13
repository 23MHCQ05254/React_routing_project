import { useContext, useEffect, useState } from "react";
import Store from "./Storage";
import "./App.css";
import { Form } from "react-router-dom";
import { Link, useNavigate } from "react-router-dom";
import Detailed_card_info from "./Detailed_card_info";

function ViewData() {
  const navigate=useNavigate();
  const { storeData, setStoreData } = useContext(Store);

  const GetInfo=(ele,index)=>{
    console.log(ele);
    navigate(`/detail-card/${index}`);
  }

  
  return (
    <>
      <div className="parent">
        {
          storeData.length > 0 ? (
            storeData.map((ele, index) => (

              <div className="child" key={index} onClick={()=>GetInfo(ele,index)} >
                <img className="image" src={ele.image} alt={ele.name} />
                <h1>{ele.name}</h1>
                <p>Price: ₹{ele.price}</p>
              </div>

            ))

          ) : (
            <h1>No data added</h1>
          )
        }
      </div>
    </>
  );
}

export default ViewData;
