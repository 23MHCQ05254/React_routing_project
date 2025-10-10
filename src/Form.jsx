import React, { useState } from "react";
import { Link } from "react-router-dom";
import Store from "./Storage";
import { useContext } from "react";
function Form(){
    const {storeData,setStoreData}=useContext(Store);
    
    const [data,setData]=useState(
        {
            name:"",
            brand:"",
            price:"" 
        }
    ); 
    
  
    const GetData=(key,event)=>{
        setData({...data,[key]:event.target.value});

    }

    const handleSubmit=()=>{
        
        setStoreData([...storeData,data]);
        console.log(storeData);
    }
    return(
        <>

            <form action="">
                <label  >name: </label>
                <input type="text" name="name"  onChange={(event) =>GetData("name",event) }  /><br /><br />

                <label  >Brand: </label>
                <input type="text" name="brand" onChange={(event) =>GetData("brand",event) } /><br /><br />

                <label  >Price: </label>
                <input type="text" name="price" onChange={(event) =>GetData("price",event) } /><br /><br />

                <label  >Chooseimage: </label>
                <input type="file" /> 

                <button type="button" onClick={handleSubmit} >Add Data</button>
            </form>            
        </>
    )
}
export default Form;