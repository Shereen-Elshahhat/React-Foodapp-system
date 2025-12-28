import React, { useContext } from "react";
import { AuthContext } from "../../../context/Authcontext";


const Header=({title,description,imgurl})=>{
    let {loginData} =useContext(AuthContext)
    return(
        <>
        <div className="header-details ">
            <div className="container-fluid bg-success" style={{borderRadius:'20px'}}>
                <div className="row " >
                    <div className="col-md-8">
                        <div className="h-100 ms-3 d-flex flex-column justify-content-center  text-white">
                            <h2>{title}</h2>
                            <p>{description}</p>
                        </div>
                    </div>

                        <div className=" col-md-4 h-100 text-end">
                            <img className="w-75" src={imgurl} alt=""/>
                        </div>
                   
                </div>
            </div> 
        </div>

        </>

    )
}

export default Header;