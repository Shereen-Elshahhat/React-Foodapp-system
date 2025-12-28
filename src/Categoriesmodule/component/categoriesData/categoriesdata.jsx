import React,{useState} from "react";
import { useNavigate } from "react-router-dom";
// import { Button, Modal } from "react-bootstrap";
import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';


const Categoriesdata=()=>{
    const navigate =useNavigate();
     const [showFirst, setShowFirst] = useState(false);
  const [showSecond, setShowSecond] = useState(false);

    return(
        <>
         <div className="home-details  d-flex justify-content-between align-items-center p-4">
            <div className="caption">
              <h4>Fill The Category</h4>
              <p className="text-muted">you can check all details you can check all details</p>
            </div>
            <button  onClick={()=>{navigate("/dashboard/categorieslist")}} className="btn btn-success">Fill Category <i className="fa fa-arrow-right"></i> </button>
        </div>
        <h6 className="mx-4">Add New Item :</h6>
       



      <Button onClick={() => setShowFirst(true)}>
        Open First Modal
      </Button>

      <Button onClick={() => setShowSecond(true)} className="ms-2">
        Open Second Modal
      </Button>

      {/* First Modal */}
      <Modal show={showFirst} onHide={() => setShowFirst(false)}>
        <Modal.Header closeButton>
          <Modal.Title>First Modal</Modal.Title>
        </Modal.Header>
        <Modal.Body>This is the first modal</Modal.Body>
        <Modal.Footer>
          <Button onClick={() => setShowFirst(false)}>Close</Button>
        </Modal.Footer>
      </Modal>

      {/* Second Modal */}
      <Modal show={showSecond} onHide={() => setShowSecond(false)}>
        <Modal.Header closeButton>
          <Modal.Title>Second Modal</Modal.Title>
        </Modal.Header>
        <Modal.Body>This is the second modal</Modal.Body>
        <Modal.Footer>
          <Button onClick={() => setShowSecond(false)}>Close</Button>
        </Modal.Footer>
      </Modal>
    

        </>

    )
}

export default Categoriesdata;
