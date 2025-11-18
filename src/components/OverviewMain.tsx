import '../styles/OverviewMain.css';
import AssetParameters from './AssetParameters';
import { useEffect, useState } from 'react';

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

interface OverviewMainProps {
  selectedInstrument: Parameters | null;
  status: Status | undefined;
  data: any []
}

const OverviewMain: React.FC<OverviewMainProps> = ({ selectedInstrument, status, data }) => {

   const [percentage, setPercentage] = useState(0); 

   useEffect(()=>{
  
      const interval = setInterval(()=>{
        setPercentage(prev => {
          if(prev >= 101){
            setPercentage(0);
          }
          return prev+1;
        });
      },1000)
  
      return ()=> clearInterval(interval);
  
    },[])
  return (
    <>
      {selectedInstrument ? (
        <AssetParameters parameters={selectedInstrument} status={status} data={data} />
      ) : (
        <div className="overview-main">
          <h2 className="success-text">Asset hierarchy generated successfully!</h2>
          <p className="info-text">You can manage the assets by</p>
          <ul className="checklist">
            <li>Validate the unmapped instruments</li>
            <li>Add a new equipment or an instrument</li>
            <li>Edit instrument parameters</li>
            <li>Remove an equipment or instrument</li>
          </ul>
        </div>
      )}
      <div className='percentage'>
        {percentage === 100 ? `✔️ File is downloaded successfully` : `${percentage}%` }
      </div>
      <div className='progress'>
        <div className='progress-bar'
         style={{width:`${percentage}%`}}>
          
        </div>
      </div>
    </>
  );
};

export default OverviewMain;