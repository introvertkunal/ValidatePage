import { deleteNode } from "../services/api";
import "../styles/DeleteModal.css";

interface DeleteModalProps {
    isOpen : boolean;
    onClose: () => void;
    nodeId: number | null;
    nodeType: string | undefined;
}

const DeleteModal:React.FC<DeleteModalProps> = ({isOpen, onClose, nodeId, nodeType}) => {

        if(!isOpen) return;

        const handleDelete = async () => {
              const msg = await deleteNode(nodeId, nodeType);
              console.log(nodeId,nodeType);
              alert(msg);
              onClose();
              window.location.reload();
        }
         return(
         <div className="add-modal-overlay">
          <div className="add-modal-box">
      
              <div className="delete-title">Are you Really want to Delete ?</div>
      
              <div className="modal-actions">
                <button
                  className="delete-btn"
                  onClick={handleDelete}
                >
                  Delete
                </button>
                <button className="cancel-btn" onClick={onClose}>Cancel</button>
              </div>
          </div>
         </div>
         ); 
}

export default DeleteModal;