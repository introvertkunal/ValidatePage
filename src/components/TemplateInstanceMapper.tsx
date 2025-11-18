import React, { useState } from "react";
import "../styles/TemplateInstanceMapper.css";
import data from "../Data/template.json";
import * as XLSX from "xlsx";


const TemplateInstanceMapper: React.FC = () => {
  const [selectedTemplates, setSelectedTemplates] = useState<{ [key: string]: string }>({});
  const [selectedInstances, setSelectedInstances] = useState<{ [key: string]: string }>({});

  const handleTemplateChange = (loopName: string, template: string) => {
    setSelectedTemplates((prev) => ({ ...prev, [loopName]: template }));

    // Find selected template to get instance list
    const loopData = data.find((d) => d.loopName === loopName);
    const selectedTemplateObj = loopData?.templateList.find((t) => t.templateName === template);

    if (selectedTemplateObj) {
      if (selectedTemplateObj.InstanceList.length === 1) {
        // Auto-select single instance
        setSelectedInstances((prev) => ({
          ...prev,
          [loopName]: selectedTemplateObj.InstanceList[0],
        }));
      } else {
        // Clear previous instance if multiple options exist
        setSelectedInstances((prev) => ({ ...prev, [loopName]: "" }));
      }
    }
  };

  const handleInstanceChange = (loopName: string, instance: string) => {
    setSelectedInstances((prev) => ({ ...prev, [loopName]: instance }));
  };

  const handleDownload = async () => {
    const response = await fetch("https://localhost:7073/api/equipment/excel", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });

    if (!response.ok) throw new Error("Export failed");

    const blob = await response.blob();
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "TemplateInstanceData.xlsx";
    a.click();
  };

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();

    reader.onload = (evt) => {
      const dataBinary = evt.target?.result;
      if (!dataBinary) return;

      const workbook = XLSX.read(dataBinary, { type: "binary" });
      const sheet = workbook.Sheets["TemplateMapping"];
      if (!sheet) {
        alert("TemplateMapping sheet not found");
        return;
      }

      const rows = XLSX.utils.sheet_to_json(sheet, { defval: "" });

      const newTemplates: { [key: string]: string } = {};
      const newInstances: { [key: string]: string } = {};

      rows.forEach((row: any) => {
        const loopName = row["Loop Name"];
        const templateName = row["Template Name"];
        const instanceName = row["Instance Name"];

        if (loopName && templateName) newTemplates[loopName] = templateName;
        if (loopName && instanceName) newInstances[loopName] = instanceName;
      });

      setSelectedTemplates(newTemplates);
      setSelectedInstances(newInstances);
    };

    reader.onloadend = () => {
      e.target.value = "";
    };

    reader.readAsBinaryString(file);
  };


  return (
    <div className="mapper-container">
      <div style={{display:"flex"}}>
      <button className="export" onClick={handleDownload}>
        Export
      </button>
      <label htmlFor="file-upload" className="import"> Import</label>
      <input
       type="file"
       id="file-upload"
       style={{display:"none"}}
       accept=".xlsx, application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
       onChange={handleUpload}
      >
      </input>
      </div>

      <h2 className="mapper-title">HMI Display</h2>

      <div className="mapper-list">
        {data.map((item) => {
          const selectedTemplate = selectedTemplates[item.loopName];
          const selectedInstance = selectedInstances[item.loopName];

          const selectedTemplateObj = item.templateList.find(
            (t) => t.templateName === selectedTemplate
          );

          const instanceOptions = selectedTemplateObj?.InstanceList || [];

          return (
            <div key={item.loopName} className="mapper-card">
              <div className="mapper-grid">
                {/* Read-only fields */}
                <div className="mapper-field">
                  <label>Loop Name</label>
                  <input value={item.loopName} readOnly />
                </div>

                <div className="mapper-field">
                  <label>Tag Name</label>
                  <input value={item.tagName} readOnly />
                </div>

                <div className="mapper-field">
                  <label>Type Name</label>
                  <input value={item.typeName} readOnly />
                </div>

                <div className="mapper-field">
                  <label>Sub-Type Name</label>
                  <input value={item.subTypeName} readOnly />
                </div>

                {/* Template Dropdown */}
                <div className="mapper-field">
                  <label>Template Name</label>
                  <select
                    value={selectedTemplate || ""}
                    onChange={(e) => handleTemplateChange(item.loopName, e.target.value)}
                  >
                    <option value="">Select Template</option>
                    {item.templateList.map((t, i) => (
                      <option key={i} value={t.templateName}>
                        {t.templateName}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Instance Dropdown or Auto-filled */}
                <div className="mapper-field">
                  <label>Instance Name</label>
                  {instanceOptions.length <= 1 ? (
                    <input
                      value={selectedInstance || ""}
                      readOnly
                      placeholder="Auto-filled"
                    />
                  ) : (
                    <select
                      value={selectedInstance || ""}
                      onChange={(e) => handleInstanceChange(item.loopName, e.target.value)}
                    >
                      <option value="">Select Instance</option>
                      {instanceOptions.map((inst, i) => (
                        <option key={i} value={inst}>
                          {inst}
                        </option>
                      ))}
                    </select>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default TemplateInstanceMapper;
