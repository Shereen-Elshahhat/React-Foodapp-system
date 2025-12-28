import React from "react";
import nodata from "../../../assets/images/nodata.png";

const Nodata =()=> {
    return(
       <>
        <div className="text-center">
            <img src={nodata} />
            <h5>sorry, there is nodata</h5>
           
        </div>
       </>

    )
    
}
export default Nodata;