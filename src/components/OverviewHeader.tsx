import "../styles/OverviewHeader.css";
import { useState, useEffect } from "react";
import { replaceFile } from "../services/api";
import ListofUnmappedInstrument from "./ListofUnmappedInstrument";


interface TreeNode {
  id: number;
  name: string;
  type: string;
  status?: string;
  children?: TreeNode[];
}

interface OverViewHeaderProps {
  data: any [];
}

 const OverviewHeader: React.FC<OverViewHeaderProps> = ({data}) => {
  const [assetCount, setAssetCount] = useState(0);
  const [unmappedCount, setUnmappedCount] = useState(0);
  const [showUnmappedLoad, setShowUnmappedLoad] = useState(false);
  const [showMapReview, setShowMapReview] = useState(false);
  const [listofUnmappedInstrument, setListofUnmappedInstrument] = useState<string[]>([]);

  useEffect(() => {
    let totalAssets = 0;
    let totalUnmapped = 0;

    const traverse = (nodes: TreeNode[]) => {
      for (const node of nodes) {
        if (node.type === "Equipment" || node.type === "Instrument") totalAssets++;
        if ((node.type === "Equipment" || node.type === "Instrument") && node.status === "Unmapped")
          totalUnmapped++;
        if(node.type === "Instrument" && node.status==="Unmapped")
          listofUnmappedInstrument.push(node.name);
        if (node.children) traverse(node.children);
      }
    };

    traverse(data);
    setAssetCount(totalAssets);
    setUnmappedCount(totalUnmapped);
    setListofUnmappedInstrument(listofUnmappedInstrument);
  }, [data]);

  const uploadNewFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const formData = new FormData();
    formData.append("file", file);

    try {
      const msg = await replaceFile(file);
      console.log(msg);
      window.location.reload();
    } 
      catch (error) {
      console.error("Error uploading file:", error);
    }

    // Reset input so same file can be reselected later
    e.target.value = "";
  };


  useEffect(()=>{

    const interval = setInterval(()=>{
      setShowUnmappedLoad(prev => !prev);
    },3000)

    return ()=> clearInterval(interval);

  },[])

  return (
    <div className='overview-header'>
      <h5 className='overview-title'>Packaging Assets - An Overview</h5>
  
      
       {/* To insert div under another div like overlay then make one parent and another one child */}
        { showUnmappedLoad ?
        (
         <div className="loading-wrap">
          <div className="loading-animation">
             <div className="percentage-loading" 
              style={{width:`${((assetCount-unmappedCount)/assetCount) *100}%`}}
             >
              
             </div>
          </div>
          <div className="asset-count">{`${assetCount - unmappedCount} of ${assetCount} assets mapped. ` }
            <span className="alert-map" style={{color:"red"}}>{unmappedCount} </span>
            remaining 
          </div>
          </div>
        ) :
        (<div className='overview-subtitle'>
        <div className='total-asset-title'>
          Total assets
          <div className='total-asset'>{assetCount}</div>
        </div>

        <div className='total-unmapped-title'>
          <div className='text-line'>
            <span className='blinking-dot'></span>
            Unmapped assets
          </div>
          <div className='total-unmapped-asset'>{unmappedCount}</div>
        </div>
        </div>) }
      

      <button className='review-map-btn'
      onClick={()=> setShowMapReview(true) }
      >Review and Map</button>

      <label htmlFor='file-upload' className='upload-asset-btn'>
        Upload New File
      </label>
      <input
        type='file'
        id='file-upload'
        accept='application/json'
        style={{ display: "none" }}
        onChange={uploadNewFile} 
      />

      {showMapReview && <ListofUnmappedInstrument onClose={()=> setShowMapReview(false)} listUnmapped={listofUnmappedInstrument}/>}
    </div>
  );
};

export default OverviewHeader;
