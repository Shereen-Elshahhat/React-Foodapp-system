import React, { useEffect, useState } from "react";
import Nodata from "../../../shared/component/nodata/nodata";
import Header from "../../../shared/component/header/header"
import axios from 'axios';
import hederimg from "../../../assets/images/boy.png"
import Button from 'react-bootstrap/Button';
import Deleteconfirm from './../../../shared/component/DeleteConformation/deleteconfirmation';
import Modal from 'react-bootstrap/Modal';

const Userlist=()=>{
    const [userslist , setUsersList] =useState([])
    const [show, setShow] = useState(false);
            const [userId , setUserId] = useState(0)
        
            const handleClose = () => setShow(false);
            const handleShow = (id) => {
                setUserId(id)
                setShow(true)
            };   
    

       const getAllUser =async()=>{
        try {
            let response =await axios.get('https://upskilling-egypt.com:3006/api/v1/Users/?pageSize=10&pageNumber=1',{headers:{Authorization:`Bearer ${localStorage.getItem('token')}`}});
           setUsersList(response.data.data);
            
        } catch (error) {
            console.log(error)
        }
    }
    const deleteUser =async()=>{
        try {
            let response =await axios.delete(`https://upskilling-egypt.com:3006/api/v1/Recipe/${userId}`,
                {headers:{Authorization:`Bearer ${localStorage.getItem('token')}`}});
            getAllUser();
            handleClose()
            
        } catch (error) {
            console.log(error)
        }
    }

    useEffect(()=>{
            getAllUser()
    
        },[])
    return(
          <>
        <Header title={'User List'} description={'You can now add your items that any user can order it from the Application and you can edit'} imgurl={hederimg} />
        <div className="home-details d-flex justify-content-between align-items-center p-4">
            <div className="caption">
              <h4>User table datails</h4>
              <p>you can check all details</p>
            </div>
        </div>

           <Modal show={show} onHide={handleClose}>
         <Modal.Header closeButton>
          <Modal.Title></Modal.Title>
        </Modal.Header>
        <Modal.Body>
           <Deleteconfirm />
        </Modal.Body>
        <Modal.Footer>
          <Button variant="outline-danger" onClick={deleteUser}> Delete this User</Button>
        </Modal.Footer>

      </Modal>
        <div className="table-container p-3">
            { userslist.length > 0 ?
            <table class="table table-striped table-hover">
                <thead >
                    <tr >
                    <th scope="col">User Id</th>
                    <th scope="col">UserName</th>
                    <th scope="col">Email</th>
                    <th scope="col">Country</th>
                    <th scope="col">phoneNumber</th>
                    <th scope="col">Actions</th>
                   
                    </tr>
                </thead>
                <tbody>
                      
                    { userslist.map(user=>
                                            
                    <tr className="">
                        <th scope="row">{user.id} </th>
                        <td>{user.userName} </td>
                        <td>{user.email} </td>
                        <td>{user.country}</td>
                        <td>{user.phoneNumber}</td>
                      
                        <td>
                            
                            <div className="dropdown">
                                <span data-bs-toggle="dropdown" style={{cursor:"pointer",fontSize:"15px"}} >
                                    <i class="fa-solid fa-ellipsis"></i>
                                </span>
                                <ul className="dropdown-menu">
                                    <li className="dropdown-item text-success"><li class="fa-regular fa-eye mx-2" ></li>View</li>
                                    {/* <Link to={`/dashboard/recipedata/${recipe.id}`} style={{textDecoration:"none"}}><li className="dropdown-item text-success"><li class="fa-solid fa-pen-to-square mx-2"></li>Edit</li></Link> */}
                                    <li className="dropdown-item text-success" onClick={()=>handleShow(user.id)}><li class="fa-solid fa-trash mx-2"></li>Delete</li>
                                </ul>
                            </div>
                         </td>
                                            
                                            
                    </tr> ) }
                </tbody>
            </table>: <Nodata />}
            </div>
        </>

    )
}

export default Userlist;