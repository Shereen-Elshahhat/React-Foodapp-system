import React from "react";
import logo from "../../../assets/images/logo-img.png";
import vector from "../../../assets/images/vector.png";
import image from "../../../assets/images/image.png";
import { useNavigate } from "react-router-dom";

const Notfound=()=>{
    const navigate =useNavigate();
    return(
        <>
        
        {/* <div className="container-fluid notfound-page"> */}
            <div className="page-img d-flex" >
                    <div className="ms-auto ps-4 w-70 parent">
                        <img className="bbdanger vh-100" src={vector} alt=""/>
                        {/* <div ><img className="bbimage vh-100" src={image} alt=""/></div> */}
                    </div>
                   
                   
                    <div className="notfound-content w-30 vh-100 mx-5 ">
                       <div className="logo">
                          <img className="" src={logo} alt=""/>
                       </div>
                       <div className="w-100 mt-5 text-right p-5">
                       <h2 >Oops.</h2>
                       <h5 className="text-success">Page Not Found</h5>
                       <p className="pt-1">This Page doesn’t exist or was removed!<br/>
                           We suggest you  back to home.</p>
                       <button className="bg-success w-100 p-3 mt-5 text-white fs-5"  onClick={()=>{navigate("/dashboard")}} style={{border: "none"}} ><i class="fa fa-arrow-left" aria-hidden="true"></i> Back To Home</button>
                       </div>
                    </div>
                    
                    
            </div>
             {/* <div className="victor-image"> <img className="" src={image} alt=""/></div> */}

            

        </>

    )
}

export default Notfound;


// import React from 'react'
// import logo_notFound from "../../../assets/images/logo_notFound.png"
// import { useNavigate } from 'react-router-dom'

// export default function NotFound() {
//   let navigate = useNavigate()
//   return (
//     <>
//       <div className='d-flex justify-content-between vh-100'>
//         <div className='w-50'>
           
//               <img src={logo_notFound} alt=""  className='ms-3'/>
//               <div className='m-5'>
//                    <h3 >Oops.... </h3>
//                   <h3 className=' main_color'>Page  not found </h3>
//                   <p className='d-block w-50'>
//                     This Page doesn’t exist or was removed!
//                           We suggest you  back to home.
//                   </p>
//                   <button className='main_dash_btn my-2' onClick={()=>navigate("/dashboard")}><i className="fa-solid fa-arrow-left"></i> Back To Home</button>

//               </div>
             
              
 
//         </div>
//         <div className='w-50'>
//           <svg  height="100%" viewBox="0 0 900 845" fill="none" xmlns="http://www.w3.org/2000/svg"></svg>