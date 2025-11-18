import React, { useState } from "react";
import "../styles/EquipmentModal.css";

interface EquipmentModalProps {
  isOpen: boolean;
  onClose: () => void;
  onCreateAndMap: (name: string, type: string) => void;
}

const EquipmentModal: React.FC<EquipmentModalProps> = ({
  isOpen,
  onClose,
  onCreateAndMap,
}) => {
  const [name, setName] = useState("");
  const [type, setType] = useState("MAGNETIC SEPARATOR");

  if (!isOpen) return null;

  return (
    <div className="modal-overlay">
      <div className="modal-box">
        <button className="modal-close" onClick={onClose}>×</button>

        <h3 className="modal-title">New equipment</h3>

        <div className="modal-field">
          <label>Equipment name <span className="req">*</span></label>
          <input
            type="text"
            placeholder="Enter equipment name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>

        <div className="modal-field">
          <label>Equipment type</label>
          <select value={type} onChange={(e) => setType(e.target.value)}>
            <option>MAGNETIC SEPARATOR</option>
            <option>PUMP</option>
            <option>VALVE</option>
            <option>MOTOR</option>
          </select>
        </div>

        <div className="modal-actions">
          <button
            className="primary-btn"
            onClick={() => onCreateAndMap(name, type)}
          >
            Create and map
          </button>
          <button className="secondary-btn" onClick={onClose}>
            Map to existing equipment
          </button>
        </div>
      </div>
    </div>
  );
};

export default EquipmentModal;
