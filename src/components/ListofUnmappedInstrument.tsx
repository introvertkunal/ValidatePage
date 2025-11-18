
import "../styles/ListofUnmappedInstrument.css"


interface ListofUnmappedInstrumentProps {
    onClose: ()=> void;
    listUnmapped: string[];
}

const ListofUnmappedInstrument:React.FC<ListofUnmappedInstrumentProps> = ({onClose, listUnmapped}) => {

    return (
    <div className="list-overlay">
    <div className="list-container"
     ><div className="unmapped-instrument-header">
         Unmapped Instruments
         <button className="unmapped-cancel" 
          onClick={onClose}
         >X</button>
     </div>
     <div className="unmapped-instrument-list">
        {
            listUnmapped.map((item, index)=> (
                <div key={index} className="unmapped-instrument-item" 
                onClick={()=> {onClose()}}
                >
                    {item}
                </div>
            ))
        }
     </div>
     </div>
    </div>
    );
};

export default ListofUnmappedInstrument;