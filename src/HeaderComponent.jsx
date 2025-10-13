import React from "react";
import './App.css'
import { Form, Link } from "react-router-dom";
function HeaderComponent(){

    return(
        <>
            <header>
                <div>
                    <Link to="/addData" >AddData</Link>
                    <Link to="/viewData" >ViewData</Link>
                </div>

            </header>
            
        </>
    )
}

export default HeaderComponent;