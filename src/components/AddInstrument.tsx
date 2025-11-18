import { addInstrument } from "../services/api";
import "../styles/AddInstrument.css";
import { useState } from "react";

interface AddInstrumentProps {
    isOpen : boolean;
    onClose : () => void;
    equipmentId: number | null;

}

class Parameter {
  instrumentName: string;
  instrumentType: string;
  ioType: string;
  dataType: string;
  parent: string;

  constructor(instrumentName: string, instrumentType: string, ioType: string, dataType: string){
    this.instrumentName = instrumentName;
    this.instrumentType = instrumentType;
    this.ioType = ioType;
    this.dataType = dataType;
    this.parent = "";
  }
}

class Instrument {
  name: string;
  type: string;
  status: string;
  parameters: Parameter;

  constructor(name:string, status: string, parameters: Parameter){
    this.name = name;
    this.type = "Instrument";
    this.status = status;
    this.parameters = parameters;
  }

}

const AddInstrument:React.FC<AddInstrumentProps> = ({isOpen, onClose, equipmentId}) => {
   const [name, setName] = useState("");
   const [status, setStatus] = useState("Mapped");
   const [type, setType] = useState("");
   const [ioType, setIoType] = useState("");
   const [dataType, setDataType] = useState("");
   
   if(!isOpen) return;

   const handleAddInstrument = async() => {
      const parameter = new Parameter(name,type,ioType,dataType);

      const instrument = new Instrument(name,status,parameter);

      const msg = await addInstrument(equipmentId, instrument);

      alert(msg);

      onClose();
      window.location.reload();
   }
   
      return(
      <div className="add-modal-overlay"
       >
       <div className="add-modal-box">
         <button className="modal-close" onClick={onClose}>×</button>
   
           <h3 className="modal-title">Add Instrument</h3>
   
           <div className="modal-field">
             <label>Instrument Name <span className="req">*</span></label>
             <input
               type="text"
               placeholder="Enter instrument name"
               value={name}
               onChange={(e) => setName(e.target.value)}
             />
           </div>

           <div className="modal-field">
             <label>Instrument Type <span className="req">*</span></label>
             <input
               type="text"
               placeholder="Enter instrument type"
               value={type}
               onChange={(e) => setType(e.target.value)}
             />
           </div>

           
   
           <div className="modal-field">
             <label>Instrument Status <span className="req">*</span></label>
             <select value={status} onChange={(e) => setStatus(e.target.value)}>
               <option>Mapped</option>
               <option>Unmapped</option>
             </select>
           </div>
            <div className="para-wrap">
            <div className="modal-field-1">
             <label>I/O Type <span className="req">*</span></label>
             <input
               type="text"
               placeholder="Enter I/O type"
               value={ioType}
               onChange={(e) => setIoType(e.target.value)}
             />
           </div>

            <div className="modal-field-1">
             <label>Data Type <span className="req">*</span></label>
             <input
               type="text"
               placeholder="Enter data type"
               value={dataType}
               onChange={(e) => setDataType(e.target.value)}
             />
           </div>
           </div>
   
           <div className="modal-actions">
             <button
               className="add-btn"
               onClick={handleAddInstrument}
             >
               ADD
             </button>
           </div>
       </div>
      </div>
      );
}

export default AddInstrument;