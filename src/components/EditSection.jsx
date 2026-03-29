import { useState } from "react";
import ButtonList from "./ButtonList";
import EditArea from "./EditArea";
import "../styles/EditSection.css";

function EditSection({cvInfo, setCVInfo, handlePrint, loadSampleCV, clearCV}){
  const [selectedArea, setSelectedArea] = useState(1);

  return (
    <section className="edit-section">
      <ButtonList setSelectedArea={setSelectedArea} selectedArea={selectedArea} />
      <EditArea selectedArea={selectedArea} cvInfo={cvInfo} setCVInfo={setCVInfo} handlePrint={handlePrint} loadSampleCV={loadSampleCV} clearCV={clearCV} />
    </section>
  )
}

export default EditSection;