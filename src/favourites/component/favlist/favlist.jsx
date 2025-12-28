import axios from "axios";
import React, { useEffect, useState } from "react";
import hederimg from "../../../assets/images/boy.png";
import Nodata from "../../../shared/component/nodata/nodata";
import nodata from "../../../assets/images/nodata.png";
import { useNavigate } from "react-router-dom";
import Header from "../../../shared/component/header/header";



function Fav(){
    const [favlist, setFavlist] = useState([]);
    const navigate =useNavigate();


    const getFav =async()=>{
         try {
            let response =await axios.get('https://upskilling-egypt.com:3006/api/v1/userRecipe/',{headers:{Authorization:`Bearer ${localStorage.getItem('token')}`}})
            setFavlist(response.data.data)
            // navigate('/dashboard/favlist')

         } catch (error) {
            console.log(error)
            
         }
    }

    const removeFav=async(id)=>{
        try {
            let response =await axios.delete(`https://upskilling-egypt.com:3006/api/v1/userRecipe/${id}`,{headers:{Authorization:`Bearer ${localStorage.getItem('token')}`}})
            console.log(response)
            getFav();
        } catch (error) {
            console.log(error)
        }
    }

       useEffect(()=>{
            getFav();
    
        },[])
    return(
        <>
        <Header title={'Favourites List'} description={'This is a of the application , you can now see the options'} imgurl={hederimg} />

        <div className="p-3">
             { favlist.length > 0 ? (
                <div className="container">
                    <div className="row">
                        {favlist.map(fav=>
                        <div className="col-md-3">
                            <div className="item  rounded-3 mb-4" style={{backgroundColor: 'rgba(240, 255, 239, 1)'}}>
                                {fav.recipe.imagePath?(<img className=" favImage w-100 rounded-3 mb-3" style={{height: '180'}} src={`https://upskilling-egypt.com:3006/${fav.recipe.imagePath}`} alt=""/>) :(<img className="w-100" src={nodata} alt=""/>)}
                                <h4 className="mx-2">{fav.recipe.name} </h4>
                                <h5 className="mx-2">{fav.recipe.price}</h5>
                                <div className="d-flex justify-content-between mx-2">
                                    <p>{fav.recipe.description}</p>
                                    <i class="fa fa-heart text-danger fs-4" onClick={()=>removeFav(fav.id)}></i>
                                </div>

                            </div>
                        </div>
                       ) }
                    </div>
                </div> 

                // favlist.map(fav=>
                                            
                    // <tr className="">
                    //     <th scope="row">{fav.recipe.id} </th>
                    //     <td>{fav.recipe.name}</td>
                    //     <td><img src={`https://upskilling-egypt.com:3006/${fav.recipe.recipeImage}`} className='imgsize'/></td>
                    //     <td>{fav.recipe.description}</td>
                    //     <td>{fav.recipe.price}</td>
                    //     <td>{fav.recipe.creationDate}</td>
                    //     <td>

                            
                    //             <div>
                    //                 <span data-bs-toggle="dropdown" style={{cursor:"pointer",fontSize:"15px"}} >
                    //                     <i class="fa fa-heart text-danger"></i>
                    //                 </span>
                                   
                    //         </div>
                    //      </td>
                                            
                                            
                    // </tr>
                ) : <Nodata />}
                        
                 
             
        </div>
        </>
    )
}
export default Fav;