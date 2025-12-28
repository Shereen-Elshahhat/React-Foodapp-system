import React, { useContext } from "react";
import Header from "../../../shared/component/header/header"
import hederimg from "../../../assets/images/girl.png"
import {useNavigate} from "react-router-dom";
import { AuthContext } from "../../../context/Authcontext";


const Dashboard=()=>{
    let {loginData} = useContext(AuthContext)
    let navigate = useNavigate()
    return(
        <>
        <Header title={`Hello , ${loginData?.userName}`} description={'This is a welcoming screen for the entry of the application , you can now see the options'} imgurl={hederimg} />
        <div className="home-details d-flex justify-content-between align-items-center mt-2 p-4">
            <div className="caption">
              <h4>Fill The Recipes !</h4>
              <p>you can now fill the meals easily using the table and form , click here and sill it with the table !</p>
            </div>
            <button onClick={()=>navigate('/dashboard/recipelist')} className="btn btn-success">Fill Recipes <i class="fa fa-arrow-right" aria-hidden="true"></i></button>
        </div>
        </>

    )
}

export default Dashboard;