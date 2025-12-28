import React ,{useContext, useEffect, useState} from "react";
import Header from "../../../shared/component/header/header";
import hederimg from "../../../assets/images/boy.png";
import axios from 'axios';
import Nodata from "../../../shared/component/nodata/nodata";
import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';
import Deleteconfirm from './../../../shared/component/DeleteConformation/deleteconfirmation';
import { use } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../../../context/Authcontext";





const Recipelist=()=>{
    const BASE_URL= 'https://upskilling-egypt.com:3006/'
     let {loginData} =useContext(AuthContext);
    
    const [recipeslist,setRecipesList] = useState([])
    const navigate =useNavigate();

    const [show, setShow] = useState(false);
        const [recipeId , setrecipeId] = useState(0)
    
        const handleClose = () => setShow(false);
        const handleShow = (id) => {
            setrecipeId(id)
            setShow(true)
        };   

        
    const [showdetails, setShowdetails] = useState(false);
        const [viewId , setviewId] = useState(0)
    
        const handleClosedetails = () => setShow(false);
        const handleShowdetails = (id) => {
            setviewId(id)
            setShowdetails(true)
        }; 
   
    const getAllRecipes =async()=>{
        try {
            let response =await axios.get('https://upskilling-egypt.com:3006/api/v1/Recipe/?pageSize=5&pageNumber=1',{headers:{Authorization:`Bearer ${localStorage.getItem('token')}`}});
           setRecipesList(response.data.data);
            
        } catch (error) {
            console.log(error)
        }
    }

     const deleteRecipe =async()=>{
        try {
            let response =await axios.delete(`https://upskilling-egypt.com:3006/api/v1/Recipe/${recipeId}`,
                {headers:{Authorization:`Bearer ${localStorage.getItem('token')}`}});
            getAllRecipes();
            handleClose()
            
        } catch (error) {
            console.log(error)
        }
    }
     
    const addToFav =async(id)=>{
        try {
            let response =await axios.post('https://upskilling-egypt.com:3006/api/v1/userRecipe/',{'recipeId':id},
                {headers:{Authorization:`Bearer ${localStorage.getItem('token')}`}});
                console.log(response)
                
            
            
        } catch (error) {
            console.log(error)
        }

    }

    
  
    useEffect(()=>{
        getAllRecipes()

    },[])
    return(
        <>
        <Header title={'Recipe List'} description={'This is a of the application , you can now see the options'} imgurl={hederimg} />
         <div className="home-details d-flex justify-content-between align-items-center p-4">
            <div className="caption">
              <h4>Recipe table datails</h4> 
              <p>you can check all details</p>
            </div>
            {loginData?.userGroup != 'SystemUser'?    <button  className="btn btn-success" onClick={()=>{navigate("/dashboard/recipedata/add-recipe")}} > Add new item </button> : ''}
            
        </div>

        <Modal show={show} onHide={handleClose}>
         <Modal.Header closeButton>
          <Modal.Title></Modal.Title>
        </Modal.Header>
        <Modal.Body>
           <Deleteconfirm />
        </Modal.Body>
        <Modal.Footer>
          <Button variant="outline-danger" onClick={deleteRecipe}> Delete this item</Button>
        </Modal.Footer>

      </Modal>

        <Modal show={showdetails} onHide={handleClosedetails}>
         <Modal.Header closeButton>
          <Modal.Title>Recipe Details</Modal.Title>
        </Modal.Header>
        <Modal.Body>
        
          

        </Modal.Body>
        <Modal.Footer>
          <Button variant="outline-success" onClick={handleClosedetails} > ok</Button>
        </Modal.Footer>

      </Modal>
 


        <div className="table-container p-3">
            <table class="table table-striped table-hover">
                <thead className="bg-info">
                    <tr className="bg-info">
                    <th scope="col">id</th>
                    <th scope="col">name</th>
                    <th scope="col">imagePath</th>
                    <th scope="col">description</th>
                    <th scope="col">price</th>
                    <th scope="col">creationDate</th>
                     {/* <th scope="col">modificationDate</th>  */}
                    {/* <th scope="col">tag</th> */}
                    {/* <th scope="col">category</th> */}
                    <th scope="col">Actions</th>
                    </tr>
                </thead>
                <tbody>
                { recipeslist.length > 0 ?  
                recipeslist.map(recipe=>
                                            
                    <tr className="">
                        <th scope="row">{recipe.id} </th>
                        <td>{recipe.name}</td>
                        <td><img src={`https://upskilling-egypt.com:3006/${recipe.imagePath}`} className='imgsize'/></td>
                        <td>{recipe.description}</td>
                        <td>{recipe.price}</td>
                        <td>{recipe.creationDate}</td>
                       
                        <td>
         
                            <div className="dropdown">
                                {loginData?.userGroup !='SystemUser'? 
                                <div>
                                    <span data-bs-toggle="dropdown" style={{cursor:"pointer",fontSize:"15px"}} >
                                        <i class="fa-solid fa-ellipsis"></i>
                                    </span>
                                    <ul className="dropdown-menu">
                                        <li className="dropdown-item text-success" onClick={()=>handleShowdetails(recipe.id)}><li class="fa-regular fa-eye mx-2" ></li>View</li>
                                        <Link to={`/dashboard/recipedata/${recipe.id}`} style={{textDecoration:"none"}}><li className="dropdown-item text-success"><li class="fa-solid fa-pen-to-square mx-2"></li>Edit</li></Link>
                                        <li className="dropdown-item text-success" onClick={()=>handleShow(recipe.id)}><li class="fa-solid fa-trash mx-2"></li>Delete</li>
                                    </ul> 
                                </div> : <div><i class="fa fa-heart text-danger" onClick={()=>addToFav(recipe.id)}></i></div>}
                                
                                
                            </div>
                         </td>
                                            
                                            
                    </tr> ) : <Nodata />}
                </tbody>
            </table>

        </div>
        
        </>

    )
}

export default Recipelist;