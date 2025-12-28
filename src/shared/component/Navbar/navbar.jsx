import React, { useContext } from "react";
import User from "../../../assets/images/user.png";
import { AuthContext } from "../../../context/Authcontext";


const Navbar=()=>{
    let {loginData} = useContext(AuthContext); 
    return(
        <>
         
         <nav className="navbar navbar-expand-lg ">
            <div className="container-fluid">

                <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
                <span className="navbar-toggler-icon"></span>
                </button>

                <form class="d-flex" className="w-50" role="search">
                    {/* <span className="m-2"><i class="fa fa-search bg-white p-2" aria-hidden="true"></i></span> */}
                  <input className="input-search "class="form-control me-2" type="search" placeholder="Search" aria-label="Search"/>
                </form>
                
              

 
                <div className="collapse navbar-collapse " id="navbarSupportedContent">
                    <div className="user-img ">
                        <img className="w-100" src={User}/>
                    </div>
                    <ul className="navbar-nav  mb-lg-0 ">
                        <li className="nav-item">
                        <a className="nav-link active" aria-current="page" href="#">{loginData?.userName}</a>
                        </li>
                    </ul>
                </div>
            </div>
        </nav>
        </>
      

    )
}

export default Navbar;