import React from 'react';
import { useState } from 'react';
import { useRef } from 'react';
import '../styles/AssetParameters.css';
import InstrumentMap from './InstrumentMap';
import CheckedIcon from "../assets/checked.png";
import EditParameter from './EditParameter';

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

interface AssetParametersProps {
  parameters: Parameters | null;
  status: Status | undefined;
  data: any [];
}


const AssetParameters: React.FC<AssetParametersProps> = ({ parameters, status, data }) => {
    const [menuPosition, setMenuPosition] = useState<{ top: number; left: number } | null>(null);
    const [menuOptions, setMenuOptions] = useState<string[]>([]);
    const [operation, setOperation] = useState<string>("");
    const [showModalOperation, setShowModalOperation] = useState(false);

    const menuRef = useRef<HTMLDivElement>(null);

      const handleMenuClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    const rect = (e.target as HTMLElement).getBoundingClientRect();
    setMenuPosition({
      top: rect.top + window.scrollY,
      left: rect.right + 2,
    });
      setMenuOptions(['Edit parameters', 'Move', 'Delete']);
  };

  if (!parameters) {
    return <div className="asset-container">Select an instrument to view details</div>;
  }

  return (
    <div className="asset-container">
      <div className="asset-header">
        <h2>Instrument - {parameters.instrumentName}</h2>
        <p className="subtitle">{parameters.instrumentType}</p>
      </div>
      <div className='success-message'>
        <img src={CheckedIcon} style={{width:"15px", height:"15px"}}/>
        The Instrument - {parameters.instrumentName} mapped successfully.
        <span className='cancel-message'>✖</span>
        </div>
      <div className="parameters-section">
        <div className="section-title">Parameters</div>
        <div className="parameters">
          {Object.entries(parameters).map(([key, value]) => (
            value &&
            <div className="parameter-row" key={key}>
              <span className="label">{key}:</span>
              <span className="value" onClick={(e) => handleMenuClick(e)}>{value}</span>
            </div>
          ))}
          { status?.status === 'Unmapped' && <InstrumentMap InstrumentName={parameters.instrumentName} data= {data}/>}
        </div>
      </div>
      {menuPosition && menuOptions.length > 0 && (
        <div
          ref={menuRef}
          className="context-menu"
          style={{
            top: `${menuPosition.top}px`,
            left: `${menuPosition.left}px`,
            position: 'fixed',
            zIndex: 1,
          }}
        >
          {menuOptions.map((option, idx) => (
            <div
              key={idx}
              className="context-menu-item"
              onClick={() => {
                setOperation(option);
                setShowModalOperation(true);
                setMenuPosition(null);
              }}
            >
              {option}
            </div>
          ))}
        </div>
        )}
        {
          operation == "Edit parameters" && <EditParameter
            isOpen = {showModalOperation}
            onClose= {()=> {setShowModalOperation(false)}}
            parameter = {parameters}
            
            />
                 
        }
    </div>
  );
};

export default AssetParameters;