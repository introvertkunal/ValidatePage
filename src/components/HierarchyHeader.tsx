import React from 'react';
import "../styles/HierarchyHeader.css";
import wrenchIcon from '../assets/wrench.png';
import filterIcon from '../assets/filter.png';
import expandIcon from '../assets/html-code.png';
import { uploadExcelValidate } from '../services/api';

            const HierarchyHeader : React.FC = () => {
            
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
        <div className='hierarchy-header'>
            <h4>Assets</h4>
               <label htmlFor="file-upload" className="validate">Validate</label>
                <input
                type="file"
                id="file-upload"
                style={{display:"none"}}
                accept=".xlsx, application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
                onChange={handleExcelUpload}
                >
                </input>
            <button className='add-buttons'
             title='Add Asset'>+</button>
            <button className='search-button'
             title='Settings'>
                <img src={wrenchIcon} />
            </button>
            <button className='filter-button'
             title='filter'>
                <img src ={filterIcon}/>
            </button>
            <button className='expand-button'
             title='expand'>
                <img src = {expandIcon}/>
            </button>
        </div>
    );
};

export default HierarchyHeader;