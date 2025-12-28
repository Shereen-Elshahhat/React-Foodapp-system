import axios from "axios";
import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import {  toast } from 'react-toastify';
import { useNavigate, useParams } from "react-router-dom";
// import { data } from "react-router-dom";

const Recipedata=()=>{
    const [recipeslist,setRecipesList] = useState([])
  
    
    const [tagsList,setTagsList] = useState([])
    let {register,formState:{errors},handleSubmit} = useForm();
    const navigate =useNavigate();

    const {id} =useParams()
    console.log(id)


    const appendToFormData =(data)=>{
        const formData = new FormData();
        formData.append('name',data.name);
        formData.append('description',data.description);
        formData.append('price',data.price);
        formData.append('tagId',data.tagId);
        formData.append('categoriesIds',data.categoriesIds);
        formData.append('recipeImage',data.recipeImage[0])
        return formData;

    }
    
    const[update,setUpdate]= useState(null)
    // const[isLoading, setIsLoading]= useState<Boolean>(true)

    let onSubmit= async(data)=>{
        let resipeData =appendToFormData(data);
        if (id) {
            try {
            let response =await axios.put(`https://upskilling-egypt.com:3006/api/v1/Recipe/${id}`,resipeData,{headers:{Authorization:`Bearer ${localStorage.getItem('token')}`}})
            // console.log(response.data)
             toast.success('Recipe Item updated successfully',{
                            position:"top-center",
                            autoClose:3000,
                            theme:"colored"
                        })
            navigate("/dashboard/recipelist")
        } catch (error) {
            console.log(error)
        }
            
        } else {
            try {
            let response =await axios.post('https://upskilling-egypt.com:3006/api/v1/Recipe/',resipeData,{headers:{Authorization:`Bearer ${localStorage.getItem('token')}`}})
            // console.log(response.data)
             toast.success('Recipe Item added successfully',{
                            position:"top-center",
                            autoClose:3000,
                            theme:"colored"
                        })
            navigate("/dashboard/recipelist")
        } catch (error) {
            console.log(error)
        }
        }
        
    }
    
    const updateRecipe= async()=>{
        try {
            let responce =await axios.get(`https://upskilling-egypt.com:3006/api/v1/Recipe/${id}`,{headers:{Authorization:`Bearer ${localStorage.getItem('token')}`}})
            console.log(responce)
            setUpdate(responce);
        } catch (error) {
            console.log(error)
        }
    }


    const getAllRecipes =async()=>{
        try {
            let response =await axios.get('https://upskilling-egypt.com:3006/api/v1/Recipe/?pageSize=10&pageNumber=1',{headers:{Authorization:`Bearer ${localStorage.getItem('token')}`}});
            setRecipesList(response.data.data);
            
        } catch (error) {
            console.log(error)
        }
    }

    const getAllTags =async()=>{
        try {
            let response =await axios.get('https://upskilling-egypt.com:3006/api/v1/tag/?pageSize=10&pageNumber=1',{headers:{Authorization:`Bearer ${localStorage.getItem('token')}`}});
            console.log(response.data)
            setTagsList(response.data);
            
        } catch (error) {
            console.log(error)
        }
    }

     useEffect(()=>{
            getAllRecipes();
            getAllTags();
            if(id)
                updateRecipe();
        },[])
    return(
        <>

        <div className="home-details  d-flex justify-content-between align-items-center p-4">
            <div className="caption">
              <h4>{id?"Update Recipe":"Fill The Recipes"}</h4>
              <p className="text-muted">you can check all details you can check all details</p>
            </div>
            <button  onClick={()=>{navigate("/dashboard/recipelist")}} className="btn btn-success">Fill Recipes <i className="fa fa-arrow-right"></i> </button>
        </div>
        <h6 className="mx-4">Add New Item :</h6>
        <form className="w-75 p-3 m-auto" onSubmit={handleSubmit(onSubmit)}>
            <input {...register('name',{required:"field is required"})} type="text"  class="form-control my-2" 
            placeholder="Recipe Name"
            defaultValue={update?.data.name}
             aria-label="Username" aria-describedby="basic-addon1"/>
            {errors.name&&<span className="bg-danger">{errors.name.message}</span>}

            <select {...register('tagId',{required:"field is required"})} class="form-control" defaultValue={update?.data.tagId} >
                <option disabled>Choose</option>
                {tagsList.map(tag=><option key={tag.id} value={tag.id} >{tag.name}</option>)}
            </select>
            {errors.tagId&&<span className="bg-danger">{errors.tagId.message}</span>}

            <input {...register('price',{required:"field is required"})} type="number"  class="form-control my-2" 
            defaultValue={update?.data.price}
            placeholder="Recipe Number" aria-label="Username" aria-describedby="basic-addon1"/>
            {errors.price&&<span className="bg-danger">{errors.price.message}</span>}
            
           <select {...register('categoriesIds',{required:"field is required"})} class="form-control my-2" defaultValue={update?.data.categoriesIds}>
               <option disabled>Choose</option>
               {recipeslist.map(cat=><option key={cat.id} value={cat.id} >{cat.name}</option>)}
            </select>
            {errors.categoriesIds&&<span className="bg-danger">{errors.categoriesIds.message}</span>}
            
            <textarea {...register('description',{required:"field is required"})} class="form-control my-2" defaultValue={update?.data.description} placeholder="Recipe Description "></textarea>
            {errors.description&&<span className="bg-danger">{errors.description.message}</span>}
            
            <input {...register('recipeImage')} type="file"  class="form-control my-2" placeholder="recipe file" defaultValue={update?.data.recipeImage} aria-label="file" aria-describedby="basic-addon1"/>
            {errors.recipeImage&&<span className="bg-danger">{errors.recipeImage.message}</span>}
            
            <div className="btns d-flex justify-content-end my-3">
                <button className="btn btn-success mx-2">{id?"Update":"Save"}</button>
                <button className="btn btn-outline-success mx-2" onClick={()=>{navigate("/dashboard/recipelist")}}>Cancel</button>
            </div>

        </form>

        </>

    ) 
}

export default Recipedata;