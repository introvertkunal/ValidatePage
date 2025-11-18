import { useState, useEffect, useRef } from 'react';
import '../styles/HierarchyMainList.css';
import AddEquipment from './AddEquipment';
import arrow from '../assets/down-arrow.png';
import location from '../assets/location.png';
import packageIcon from '../assets/package-box.png';
import AddInstrument from './AddInstrument';
import DeleteModal from './DeleteModal';
import { moveAsset } from '../services/api';


interface Parameters {
  'instrumentName': string;
  'instrumentType': string;
  'ioType': string;
  'dataType': string;
   parent: string;
}

interface Status {
  status?: string;
}

interface TreeNode {
  id: number;
  name: string;
  type: string;
  status?: string;
  children?: TreeNode[];
  parameters?: Parameters;
}

interface HierarchyMainListProps {
  onSelectInstrument: (parameters: Parameters | null, status : Status | undefined ) => void;
  data : any[];
}

const HierarchyMainList: React.FC<HierarchyMainListProps> = ({ onSelectInstrument, data }) => {
  const [expanded, setExpanded] = useState<{ [key: number]: boolean }>({});
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const [menuPosition, setMenuPosition] = useState<{ top: number; left: number } | null>(null);
  const [menuOptions, setMenuOptions] = useState<string[]>([]);
  const [activeNodeId, setActiveNodeId] = useState<number | null>(null);
  const [parentId, setParentId] = useState<number | null >(null);
  const [add, setAdd] = useState(false);
  const [addInstru, setAddInstru] = useState(false);
  const [deleteOp, setDeleteOp] = useState(false);
  const [showModalOperation, setShowModalOperation] = useState(false);
  const [type, setType] = useState<string | undefined>("");
  const [draggingNodeId, setDraggingNodeId] = useState<number | null>(null);
  const [dropTargetId, setDropTargetId] = useState<number | null>(null);
  
 

  const menuRef = useRef<HTMLDivElement>(null);
 


  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setMenuPosition(null);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);


  const MenuFeatures = (option:string, activeNodeId: number | null) => {
    if(!activeNodeId) return;

    const parentActiveNode = findParentId(data,activeNodeId);

    switch(option){
        case 'Add Equipment':
            console.log("Add eqipment is called");
            setAdd(true);
            setShowModalOperation(true);
            setParentId(parentActiveNode);
            break;
        case 'Add Instrument':
            console.log("Add Instrument is called");
            setAddInstru(true);
            setShowModalOperation(true);
            break;
        case 'Move':
            console.log("Move is called");
            break;
        case 'Delete':
            console.log("Delete is called");
            setDeleteOp(true);
            setShowModalOperation(true);
            break;
        case 'Approve':
            console.log("Approve is called");
            break;  
        case 'Map to new Equipment':
            console.log("Map to new Equipment is called");
            setAdd(true);
            setShowModalOperation(true);
            break;  
        case 'Map to Existing Equipment':
            console.log("Map to Existing Equipment is called");
            break;  
            
        default:
            console.log("This is not a valid option")
            break;
            
    }

};

  const toggleExpand = (id: number) => {
    setExpanded((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleSelect = (node: TreeNode) => {
    if (node.type === 'Instrument' && node.parameters) {
      setSelectedId(node.id);
      onSelectInstrument(node.parameters, {status: node.status});
    } else {
      setSelectedId(null);
      onSelectInstrument(null, undefined);
    }
  };

    const findParentId = ( 
      nodes: TreeNode[],
      targetId: number,
      parentId: number | null = null,
      ): number | null => {
      for (const node of nodes) {
        if (node.id === targetId) {
          return parentId;
        }
        if (node.children && node.children.length > 0) {
          const found = findParentId(node.children, targetId, node.id);
          if (found !== null) return found;
        }
      }
      return null;
    }

  const handleDragStart = (e: React.DragEvent, nodeId: number, nodeType: string) => {
  e.stopPropagation();
  // Allow only Equipment or Instrument to be dragged
  if (nodeType !== "Equipment" && nodeType !== "Instrument") {
    e.preventDefault();
    return;
  }

  setDraggingNodeId(nodeId);
  e.dataTransfer.effectAllowed = "move";
  e.dataTransfer.setData("type", nodeType); // store type
};

const handleDragOver = (e: React.DragEvent, targetNode: TreeNode) => {
  e.preventDefault();
  e.stopPropagation();

  const draggedType = e.dataTransfer.getData("type");

  // VALIDATION LOGIC
  let isValidDrop = false;
  if (draggedType === "Equipment" && targetNode.type === "Unit") {
    isValidDrop = true;
  } else if (draggedType === "Instrument" && targetNode.type === "Equipment") {
    isValidDrop = true;
  }

  // Only one drop target visible
  if (isValidDrop) {
    setDropTargetId(targetNode.id);
  } else {
    setDropTargetId(null);
  }
};

const handleDrop = async (e: React.DragEvent, targetNode: TreeNode) => {
  e.preventDefault();
  e.stopPropagation();

  const draggedType = e.dataTransfer.getData("type");

  let isValidDrop = false;
  if (draggedType === "Equipment" && targetNode.type === "Unit") {
    isValidDrop = true;
  } else if (draggedType === "Instrument" && targetNode.type === "Equipment") {
    isValidDrop = true;
  }

  if (!isValidDrop) {
    setDropTargetId(null);
    setDraggingNodeId(null);
    return;
  }

  console.log(
    `✅ Moved ${draggedType} (ID: ${draggingNodeId}) under ${targetNode.type} (ID: ${targetNode.id})`
  );

  // Clear highlights
  setDropTargetId(null);
  setDraggingNodeId(null);

  const msg = await moveAsset(draggingNodeId,targetNode.id, draggedType);
  alert(msg);
  window.location.reload(); 

};



  const handleMenuClick = (e: React.MouseEvent, node: TreeNode) => {
    e.stopPropagation();
    const rect = (e.target as HTMLElement).getBoundingClientRect();
    setMenuPosition({
      top: rect.top + window.scrollY,
      left: rect.right + 5,
    });
    setActiveNodeId(node.id);

    if (node.type === 'Equipment') {
      setMenuOptions(['Add Equipment', 'Add Instrument', 'Move', 'Delete']);
      setType(node.type);
    }else if (node.type === 'Instrument' && node.status === 'Unmapped') {
      setMenuOptions(['Map to new Equipment', 'Map to Existing Equipment', 'Delete']);
      setType(node.type);
    }
     else if (node.type === 'Instrument') {
      setMenuOptions(['Approve', 'Move', 'Delete']);
      setType(node.type);
    } 
    else {
      setMenuOptions([]);
    }
  };

  const getIcon = (type: string) => {
    if (type === 'Area') return location;
    if (type === 'Unit') return packageIcon;
    return null;
  };

  const getArrowClass = (level: number) => {
    if (level === 0) return 'arrow-icon-area';
    if (level === 1) return 'arrow-icon-unit';
    return 'arrow-icon';
  };

  const renderTree = (nodes: TreeNode[], level: number = 0) => {
    return nodes.map((node) => {
      const hasChildren = node.children && node.children.length > 0;
      const isExpanded = expanded[node.id];
      const icon = getIcon(node.type);
      const isSelected = selectedId === node.id;
      const isDropTarget = dropTargetId === node.id;


      return (
        <div key={node.id}>
          <div
          className={`asset-item ${isSelected ? 'selected' : ''} ${isDropTarget ? 'drop-target' : ''}  ${draggingNodeId === node.id ? 'dragging' : ''}`}
          draggable={node.type === "Equipment" || node.type === "Instrument"}
          onDragStart={(e) => handleDragStart(e, node.id, node.type)}
          onDragOver={(e) => handleDragOver(e, node)}
          onDrop={(e) => handleDrop(e, node)}
          onClick={() => handleSelect(node)}
          title={node.type == "Instrument" ? `${node.type}: ${node.parameters?.instrumentType}` : node.type}
        >
            {hasChildren ? (
              <img
                className={getArrowClass(level)}
                src={arrow}
                onClick={(e) => {
                  e.stopPropagation();
                  toggleExpand(node.id);
                }}
                style={{
                  transform: isExpanded ? 'rotate(0deg)' : 'rotate(270deg)',
                  transition: 'transform 0.2s',
                }}
              />
            ) : node.type==="Equipment" ? (
              <div className={getArrowClass(level)} style={{ width: '15px' }}></div>
            ) : node.type === "Instrument" ?
            (<div className={getArrowClass(level)} style={{ width: '15px', marginLeft:"70px"}}></div>)
            : (<div className={getArrowClass(level)} style={{ width: '15px' }}></div>)
            }
            {icon && <img className={level === 0 ? 'area-icon' : 'unit-icon'} src={icon} />}
            {!icon && (
              <label className="check-item">
                <input type="checkbox" />
              </label>
            )}
            <div className="area-text">
              <span className="area-title">{node.name}</span>
              <span className="area-subtitle">{node.status || node.type}</span>
            </div>
            
              {node.status === 'Unmapped' && (<span className='review-status'>• Needs Review</span>)}
            
            {!icon && (
              <button
                className="three-dots-btn"
                onClick={(e) => handleMenuClick(e, node)}
              >
                ⋮
              </button>
            )}
          </div>

          {hasChildren && isExpanded && <div>{renderTree(node.children!, level + 1)}</div>}
        </div>
      );
    });
  };

  return (
    <div className="asset-list" style={{ position: 'relative' }}>
      {data && data.length > 0 ? (
        renderTree(data)
      ) : (
        <div className="no-asset-message">No assets available</div>
      )}

     {menuPosition && menuOptions.length > 0 && (
  <div
    ref={menuRef}
    className="context-menu"
    style={{
      top: `${menuPosition.top}px`,
      left: `${menuPosition.left}px`,
      position: 'fixed'
    }}
  >
    {menuOptions.map((option, idx) => (
      <div
        key={idx}
        className="context-menu-item"
        onClick={() => {
          MenuFeatures(option,activeNodeId);
          setMenuPosition(null);
        }}
      >
        {option}
      </div>
    ))}
  </div>
)}
          {add && <AddEquipment 
          isOpen = {showModalOperation}
          onClose={()=> {setShowModalOperation(false); setAdd(false)}}
          unitId = {parentId}
          />}

          {
            addInstru && <AddInstrument
            isOpen = {showModalOperation}
            onClose={()=> {setShowModalOperation(false); setAddInstru(false)}}
            equipmentId = {activeNodeId}
            />
          }
          
          {
            deleteOp && <DeleteModal 
            isOpen = {showModalOperation}
            onClose={()=> {setShowModalOperation(false); setDeleteOp(false)}}
            nodeId = {activeNodeId}
            nodeType = {type}

            />
          }

    </div>
    
  );
};

export  default HierarchyMainList;
