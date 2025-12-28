import React, { useState } from "react";
import SideBar from "../sidebar/sidebar";
import Navbar from "../Navbar/navbar";
import { Outlet } from "react-router-dom";

const Masterlayout=()=>{
    const [iscollapsed ,setiscollapsed] = useState(false);

    return(
        <div className="d-flex  vh-100">
            <div className="" >
                <SideBar iscollapsed={iscollapsed} setiscollapsed={setiscollapsed}/>
            </div>
            <div className={`content ${iscollapsed?" collapsed":""} w-100`}>
                <Navbar/>
                <Outlet/>
            </div>
        </div>
           
    )
}

export default Masterlayout;