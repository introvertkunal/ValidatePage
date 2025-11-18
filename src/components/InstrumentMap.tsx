import "../styles/InstrumentMap.css";
import { useEffect, useState } from "react";
import AddEquipment from "./AddEquipment";

interface TreeNode {
  id: number;
  name: string;
  type: string;
  status?: string;
  children?: TreeNode[];
}

interface InstrumentMapProps {
  InstrumentName: string;
  data: any[];
}

const InstrumentMap: React.FC<InstrumentMapProps> = ({ InstrumentName, data }) => {
  const [equipment, setEquipment] = useState<string[]>([]);
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    const equipmentList: string[] = [];

    const traverse = (nodes: TreeNode[]) => {
      for (const node of nodes) {
        if (node.type === "Equipment") equipmentList.push(node.name);
        if (node.children) traverse(node.children);
      }
    };
    
    
    traverse(data);
    setEquipment(equipmentList);
  }, [data]);

  return (
    <div className="unmapped-container">
      <h4 style={{ marginBottom: "2px" }}>
        Instrument {InstrumentName} has gone undetected due to
      </h4>
      <p
        style={{
          fontStyle: "italic",
          marginTop: "auto",
          fontSize: "14px",
        }}
      >
        {"<the reason for being unmapped goes here>"}
      </p>

      <h5 style={{ color: "rgb(8, 166, 8)" }}>
        How would you like to map {InstrumentName} to an Equipment?
      </h5>

      <div className="action-btn-map">
        <button
          className="map-to-new-equip-btn"
          onClick={() => setShowModal(true)}
        >
          Map to new equipment
        </button>
        <select className="map-to-existing-equip-btn">
          <option value="">Choose equipment</option>
          {equipment.map((item, index) => (
            <option key={index} value={item.toLocaleLowerCase()}>
              {item}
            </option>
          ))}
        </select>
      </div>

      {/* <EquipmentModal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        onCreateAndMap={handleCreateAndMap}
      /> */}

      <AddEquipment 
       isOpen={showModal}
       onClose={()=> setShowModal(false)}
       unitId = {1}
       />
       
    </div>
  );
};

export default InstrumentMap;
