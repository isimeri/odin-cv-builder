import { useState } from "react";
import ButtonList from "./ButtonList";
import EditArea from "./EditArea";
import "../styles/EditSection.css";

function EditSection({cvInfo, setCVInfo}){
  const [selectedArea, setSelectedArea] = useState(1);

  const handleEditAreaButton = (id) => {
    setSelectedArea(id);
  }
  return (
    <section className="edit-section">
      <ButtonList handleEditAreaButton={handleEditAreaButton} selectedArea={selectedArea} />
      <EditArea selectedArea={selectedArea} cvInfo={cvInfo} setCVInfo={setCVInfo} />
    </section>
  )
}

export default EditSection;