const BASE_URL = import.meta.env.VITE_URL_API;

export const fetchHierarchy = async () => {
    const response = await fetch(`${BASE_URL}/equipment`);
    if(!response.ok) throw new Error("Failed to fetch hierarchy");
    return await response.json();
};

export const replaceFile = async (file: File) => {
    
    const formData = new FormData();
    formData.append("file", file)

    const response = await fetch(`${BASE_URL}/equipment/uploadjson`,{
          method:"POST",
          body:formData
    });
    if(!response.ok) throw new Error("Failed to upload JSON file");
    return await response.text();
};

export const uploadExcelValidate = async (file: File) => {

    const formData = new FormData();
    formData.append("excelFile", file);  // <-- MUST match backend param name

    const response = await fetch('https://localhost:7242/api/Test/run-test-cases', {
        method: "POST",
        body: formData
    });

    if (!response.ok) throw new Error("Failed to upload Excel file");

    // Backend returns Excel → handle as blob
    const blob = await response.blob();
    return blob;    // return file data to caller
};


export const addEquipment = async(unitId: number | null, equipment: object) => {
    console.log(equipment);
    const response = await fetch(`${BASE_URL}/equipment/add-equipment?unitId=${unitId}`, {
        method:"POST",
        headers: {"Content-Type":"application/json"},
        body: JSON.stringify(equipment)
    });
    if(!response.ok) throw new Error("Failed to add equipment");
    return await response.text();
};

export const deleteNode = async(AssetId: number | null, type: string | undefined ) => {
    const response = await fetch(`${BASE_URL}/equipment/remove?AssetId=${AssetId}&type=${type}`,{
         method:"DELETE"
    });
    if(!response.ok) throw new Error("Failed to delete asset");
    return await response.text();
};

export const addInstrument = async(EquipmentId: number | null, Instrument: object ) => {
    console.log(Instrument);
    const response = await fetch(`${BASE_URL}/equipment/add-instrument?equipmentId=${EquipmentId}`,{
         method:"POST",
         headers: {"Content-Type":"application/json"},
         body: JSON.stringify(Instrument)
    });
    if(!response.ok) throw new Error("Failed to add Instrument");
    return await response.text();
};

export const moveAsset = async(nodeId: number | null, newParentId: number | null, type: string | undefined) => {
   const response = await fetch(`${BASE_URL}/equipment/reorder?nodeId=${nodeId}&newParentId=${newParentId}&nodeType=${type}`,{
         method:"PUT"
   });
   if(!response.ok) throw new Error("Failed to move asset");
   return await response.text();
}