import "../styles/AddEquipment.css";
import { addEquipment } from "../services/api";
import { useState } from "react";

interface AddEquipmentProps {
  isOpen: boolean;
  onClose: () => void;
  unitId: number | null;
}

class Equipment {
  name: string;
  type:string;
  status:string;
  equipmentType:string;

  constructor(name:string, status:string, equipmentType:string){
    this.name = name;
    this.type = "Equipment";
    this.status = status;
    this.equipmentType= equipmentType;
  }
}


const AddEquipment:React.FC<AddEquipmentProps> = ({isOpen, onClose, unitId}) => {
     const [name, setName] = useState("");
     const [type, setType] = useState("");
     const [status, setStatus] = useState("Mapped");

     if(!isOpen) return;

     const handleAddEquipment = async() => {
         
        console.log(name,status,type,unitId)
         const equipment = new Equipment(name, status, type);
         const msg = await addEquipment(unitId, equipment);
         onClose();
         alert(msg);
         window.location.reload();
     }

   return(
   <div className="add-modal-overlay"
    >
    <div className="add-modal-box">
      <button className="modal-close" onClick={onClose}>×</button>

        <h3 className="modal-title">Add equipment</h3>

        <div className="modal-field">
          <label>Equipment Name <span className="req">*</span></label>
          <input
            type="text"
            placeholder="Enter equipment name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>
        <div className="modal-field">
          <label>Equipment Type <span className="req">*</span></label>
          <input
            type="text"
            placeholder="Enter equipment type"
            value={type}
            onChange={(e) => setType(e.target.value)}
          />
        </div>
        <div className="modal-field">
          <label>Equipment Status <span className="req">*</span> </label>
          <select value={status} onChange={(e) => setStatus(e.target.value)}>
            <option>Mapped</option>
            <option>Unmapped</option>
          </select>
        </div>

        <div className="modal-actions">
          <button
            className="add-btn" 
            onClick={handleAddEquipment}
          >
            ADD
          </button>
        </div>
    </div>
   </div>
   );
};

export default AddEquipment;