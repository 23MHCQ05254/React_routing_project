import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import './App.css'
import { ToastContainer } from "react-toastify";
import { toast } from "react-toastify";
import Store from "./Storage";
import { useContext } from "react";
function Form(){
    const {storeData,setStoreData}=useContext(Store);
    const navigate=useNavigate();
    const [data,setData]=useState(
        {
            name    :"",
            brand :"",
            price: "",
            image: "",
            location:"",
            description:""
        }
    );
    const GetData=(key,event)=>{
        if(key==="image"){
            const file=event.target.files[0];
            const path=URL.createObjectURL(file);
            setData({...data,[key]    :    path});
        }
        else{
            setData({...data,[key]    :    event.target.value});
        }

    }

    const handleSubmit = () => {
        if (!data.name || !data.brand || !data.price || !data.image) {
            window.alert("Enter all the fields");
            return;
        }
        setStoreData([...storeData, data]);
        setData({
            name    : "",
            brand    :"",
            price   : "",
            image   :"",
            description:"",
            location:""

        });

        document.getElementById("image").value = "";
        window.alert("Successfully added");
       

        navigate('/viewData');

        
    };

    return(
        <>
            <div className="formContainer">
                <h1>Add Data...</h1>
                <form action="">

                    <div className="form-group">
                        <label htmlFor="name">Name   :   </label>
                        <input
                        type="text"
                        id="name"
                        name="name"
                        value={data.name}
                        onChange={(event) => GetData("name", event)}
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="brand">Brand   :   </label>
                        <input
                        type="text"
                        id="brand"
                        name="brand"
                        value={data.brand}
                        onChange={(event) => GetData("brand", event)}
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="price">Price    :    </label>
                        <input
                        type="number"
                        id="price"
                        name="price"
                        value={data.price}
                        onChange={(event) => GetData("price", event)}
                        />
                    </div>
                    <div className="form-group">
                        <label htmlFor="price">Location  :  </label>
                        <input
                        type="text"
                        id="location"
                        name="location"
                        value={data.location}
                        onChange={(event) => GetData("location", event)}
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="image">Choose Image    :    </label>
                        <input
                        type="file"
                        id="image"
                        onChange={(event) => GetData("image", event)}
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="description">Description : </label>
                        <textarea
                        id="description"
                        name="description"
                        placeholder="Enter description..."
                        value={data.description}
                        onChange={(event) => GetData("description", event)}
                        ></textarea>
                    </div>

                    <button type="button" onClick={handleSubmit}>
                        Add Data
                    </button>
                    <ToastContainer />
                </form>
                <Link to="/viewData" className="vd" >ViewData</Link>
            </div>

                
    
        </>
    )
}
export default Form;