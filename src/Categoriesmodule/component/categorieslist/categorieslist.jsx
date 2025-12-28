import React ,{useEffect, useState} from "react";
import Header from "../../../shared/component/header/header"
import Deleteconfirm from '../../../shared/component/DeleteConformation/deleteconfirmation'
import hederimg from "../../../assets/images/boy.png"
import axios from 'axios';
import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';
// import {Button , Modal} from 'react-bootstrap'
import Nodata from "../../../shared/component/nodata/nodata";
import { useNavigate ,useParams} from "react-router-dom";
import { useForm } from "react-hook-form";
import {  toast } from 'react-toastify';

// import Deleteconfirm from './../../../shared/component/DeleteConformation/deleteconfirmation';
// import { type } from './../../../../node_modules/@types/react-transition-group/Transition.d';






const Categorieslist=()=>{
    const [categorieslist,setCategoriesList] = useState([])
     
    
    const [value,setValue] = useState('');
    const handleChange=(e)=>{
        setValue(e.target.value);

    }

  
    const navigate =useNavigate();
    let {register,formState:{errors},handleSubmit} = useForm();

    const [show, setShow] = useState(false);
    const [catId , setcatId] = useState(0);
    const handleClose = () => setShow(false);
    const handleShow = (id) => {
        setcatId(id)
        setShow(true)
    };   

    const [showAdd, setShowAdd] = useState(false);
    const [categoryId , setCategoryId]= useState(0);
    const handleCloseAdd = () => setShowAdd(false);
    const handleShowAdd = (category) => {
    setCategoryId(category.id)
    setValue(category.name)
    setShowAdd(true)
    };

    
    //  const[update,setUpdate]= useState(null)

    // const [showUpdate, setShowUpdate] = useState(false);
    // const [catUpdate , setCatUpdate] = useState(0);
    // const handleCloseUpdate = () => setShowUpdate(false);
    // const handleShowUpdate = (id) => {
    //     setCatUpdate(id)
    //     setShowUpdate(true)
    // };   
    

    

    
      
   
    let onSubmit= async(data)=>{
        
        if (categoryId) {

            try {
            let response =await axios.put(`https://upskilling-egypt.com:3006/api/v1/Category/${categoryId}}`,{name:value},{headers:{Authorization:`Bearer ${localStorage.getItem('token')}`}})
            getAllCategories();
            handleCloseAdd();
             toast.success('Category Item updated successfully',{
                                        position:"top-center",
                                        autoClose:3000,
                                        theme:"colored"
                                    })


           // navigate("/dashboard/recipelist")
            } catch (error) {console.log(error)}
            
       } else {
            try {
            let response =await axios.post('https://upskilling-egypt.com:3006/api/v1/Category/',{name:value},{headers:{Authorization:`Bearer ${localStorage.getItem('token')}`}})
            getAllCategories();
            setValue("");
            handleCloseAdd();
            toast.success('Recipe Item added successfully',{
                                        position:"top-center",
                                        autoClose:3000,
                                        theme:"colored"
                                    })


            // navigate("/dashboard/recipelist")
        } catch (error) {
            console.log(error)
        }
        }
    }
        
    
    const getAllCategories =async()=>{
        try {
            let response =await axios.get('https://upskilling-egypt.com:3006/api/v1/Category/?pageSize=10&pageNumber=1',{headers:{Authorization:`Bearer ${localStorage.getItem('token')}`}});
            setCategoriesList(response.data.data);
            
        } catch (error) {
            console.log(error)
        }
    }

    // const AddCategory=async()=>{
    //     try {
    //         let response=await axios.post('https://upskilling-egypt.com:3006/api/v1/Category/',{name:value},{headers:{Authorization:`Bearer ${localStorage.getItem('token')}`}})
    //         console.log(response)
    //         getAllCategories();
    //         setValue("");
    //         handleCloseAdd();
    //         toast.success('Recipe Item added successfully',{
    //                                     position:"top-center",
    //                                     autoClose:3000,
    //                                     theme:"colored"
    //                                 })
    //     } catch (error) {
    //         console.log(error)
    //     }
    // }

    const deleteCategory =async()=>{
        try {
            let response =await axios.delete(`https://upskilling-egypt.com:3006/api/v1/Category/${catId}`,
                {headers:{Authorization:`Bearer ${localStorage.getItem('token')}`}});
            getAllCategories();
            setValue("");
            handleClose()
            toast.success('Category Item deleted successfully',{
                                        position:"top-center",
                                        autoClose:3000,
                                        theme:"colored"
                                    })
            
            
        } catch (error) {
            console.log(error)
        }
    }

    // const updateCategory= async()=>{
    //     try {
    //         let responce =await axios.get(`https://upskilling-egypt.com:3006/api/v1/Category/${categoryId}`,{headers:{Authorization:`Bearer ${localStorage.getItem('token')}`}})
    //         console.log(responce)
    //         setCatUpdate(responce);
    //         handleCloseAdd();
    //         toast.success('Category Item updated successfully',{
    //                                     position:"top-center",
    //                                     autoClose:3000,
    //                                     theme:"colored"
    //                                 })
    //     } catch (error) {
    //         console.log(error)
    //     }
    // }

 

    useEffect(()=>{
        getAllCategories()
       
    },[])
    return(
         <>
   
       <Modal show={showAdd} onHide={handleCloseAdd} className="mt-5">
         <Modal.Header closeButton>
          <Modal.Title>{categoryId?"Update Category":"Add Category"}</Modal.Title>
        </Modal.Header>
        <Modal.Body>
           <form className="w-85 pt-3 m-auto " onSubmit={handleSubmit(onSubmit)}>
             <input type="text"  class="form-control my-2" placeholder="Category Name" onChange={handleChange} value={value} aria-label="Username" aria-describedby="basic-addon1"/>
             {errors.createCategory&&<span className="text-danger">{errors.createCategory.message}</span>}

             <div className="btns w-100 d-flex justify-content-end  mt-4 ">
                <button className="btn btn-success mx-2" >{categoryId?"Update":"Save"}</button>
            </div>
             </form>
        </Modal.Body>
        

      </Modal>

        <Header title={'Categories List'} description={'You can now add your items that any user can order it from the Application and you can edit'} imgurl={hederimg} />
         <div className="home-details d-flex justify-content-between align-items-center p-4">
            <div className="caption">
              <h4>Category table details</h4>
              <p>you can check all details</p>
            </div>
            <button className="btn btn-success" onClick={handleShowAdd}  >Create new category</button>

        </div>
       {/* <Modal show={showUpdate} onHide={handleCloseUpdate}>
         <Modal.Header closeButton>
          <Modal.Title></Modal.Title>
        </Modal.Header>
        <Modal.Body>
           <form className="w-85 pt-3 m-auto " onSubmit={handleSubmit(onSubmit)}>
             <input type="text"  class="form-control my-2" placeholder="Category Name" defaultValue={update?.data.name} aria-label="Username" aria-describedby="basic-addon1"/>
             {errors.createCategory&&<span className="text-danger">{errors.createCategory.message}</span>}

             <div className="btns w-100 d-flex justify-content-end  mt-4 ">
                <button className="btn btn-success mx-2" onClick={updateCategory} >Update</button>
            </div>
             </form>
        </Modal.Body>
        <Modal.Footer>
          
        </Modal.Footer>

      </Modal> */}
       

      <Modal show={show} onHide={handleClose}>
         <Modal.Header closeButton>
          <Modal.Title></Modal.Title>
        </Modal.Header>
        <Modal.Body>
           <Deleteconfirm />
        </Modal.Body>
        <Modal.Footer>
          <Button variant="outline-danger" onClick={deleteCategory}> Delete this item</Button>
        </Modal.Footer>

      </Modal>
      
        <div className="table-container p-3">
            <table class="table table-striped table-hover">
                <thead >
                    <tr >
                    <th scope="col">#</th>
                    <th scope="col">Categories</th>
                    <th scope="col">Categories Creation Data</th>
                    <th scope="col">Actions</th>

                    </tr>
                </thead>
                <tbody>
                    {   categorieslist.length >0?
                        categorieslist.map(category=>
                            <tr>
                                <th scope="row">{category.id} </th>
                                <td>{category.name}</td>
                                <td>{category.creationDate}</td>
                                <td>
                                 {/* <i  class="fa fa-edit text-warning mx-2" aria-hidden="true"></i>
                                 <i onClick={()=>handleShow(category.id)} class="fa fa-trash text-danger" aria-hidden="true"></i> */}
                                 <div className="dropdown">
                                <span data-bs-toggle="dropdown" style={{cursor:"pointer",fontSize:"10px"}} >
                                    <i class="fa-solid fa-ellipsis"></i>
                                </span>
                                <ul className="dropdown-menu ">
                                    <li className="dropdown-item  text-success "><li  class="fa-regular fa-eye mx-2"></li>View</li>
                                    <li className="dropdown-item  text-success" onClick={()=>handleShowAdd(category)} ><li class="fa-solid fa-pen-to-square mx-2"></li>Edit</li>
                                    <li className="dropdown-item  text-success" onClick={()=>handleShow(category.id)}><li class="fa-solid fa-trash mx-2"></li>Delete</li>
                                </ul>
                            </div>
                                </td>
                            </tr>) :<Nodata />
                    }
                </tbody>
            </table>

        </div>
        </>


    )
}

export default Categorieslist;