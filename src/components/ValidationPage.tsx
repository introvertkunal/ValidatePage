import {uploadExcelValidate} from '../services/api'
import "../styles/ValidationPage.css"
import arrowIcon from "../assets/down-arrow.png"

const ValidationPage:React.FC = () => {

      const handleExcelUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
                const file = e.target.files?.[0];
                if (!file) return;
    
                try {
                    const resultBlob = await uploadExcelValidate(file);
    
                    const url = window.URL.createObjectURL(resultBlob);
                    const a = document.createElement("a");
                    a.href = url;
                    a.download = "TestResult.xlsx";
                    a.click();
                    window.URL.revokeObjectURL(url);
    
                } catch (error) {
                    console.error("Error uploading:", error);
                }
    
                e.target.value = ""; // Allow selecting same file again
                };

   return (
    <div className='main-validate-wrap'>
    <label htmlFor="file-upload" className="validate">Validate</label>
                <input
                type="file"
                id="file-upload"
                style={{display:"none"}}
                accept=".xlsx, application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
                onChange={handleExcelUpload}
                ></input>
    <div className='response-container'>
       <div className='test-header'>
           Test Cases Automation
       </div>
       <div className='test-list'>
        <div className='api-method'>POST</div>
        <div className='api-endpoint'>https://localhost:7036/api/asset/add</div>
        <img src={arrowIcon} 
        style={{width:"15px", marginLeft:"auto"}}
        ></img>
       </div>
        <div className='api-description'>
            <div className='test-case-name'>Test Case: </div>
            <div className='input-payload'>Payload: 
                <span className='payload-type'>
                    Type:
                </span>
            </div>
            <div className='expected-status'>
              Expected Status:
              <span >

              </span>
            </div>
            

        </div>
       
    </div>
    </div>
    );
}

export default ValidationPage;