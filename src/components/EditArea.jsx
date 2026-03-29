import PersonalEditArea from "./PersonalEditArea";
import EducationEditArea from "./EducationEditArea";
import ExperienceEditArea from "./ExperienceEditArea";
import SkillsEditArea from "./SkillsEditArea";
import LinksEditArea from "./LinksEditArea";
import "../styles/EditArea.css";


function EditArea({selectedArea, cvInfo, setCVInfo, handlePrint, loadSampleCV, clearCV}){
  const areas = ["personal", "education", "experience", "skills", "links"];

  const handleChange = (e) => {
    const newObj = {...cvInfo[areas[selectedArea-1]], [e.target.name]: e.target.value};
    const newState = {...cvInfo, [areas[selectedArea-1]]: newObj};
    setCVInfo(newState);
  }

  const handleChangeArray = (arrItem) => {
    // const arr = cvInfo[areas[selectedArea-1]];
    // const index = arr.findIndex(item => item.id === parseInt(e.target.closest(".wrapper").id));
    // const item = arr[index];
    // const newItem = {...item, [e.target.name]: e.target.value};
    // const newArr = [...arr];
    // newArr.splice(index, 1, newItem);
    const newState = {...cvInfo, [areas[selectedArea-1]]: arrItem};
    setCVInfo(newState);
  }

  const deleteItemArray = (id) => {
    const arr = cvInfo[areas[selectedArea-1]];
    const index = arr.findIndex(item => item.id === id);
    const newArr = [...arr];
    newArr.splice(index, 1);
    const newState = {...cvInfo, [areas[selectedArea-1]]: newArr};
    setCVInfo(newState); 
  }

  const deleteItem = () => {
    const newObj = {};
    for(let prop in cvInfo[areas[selectedArea-1]]){
      newObj[prop] = "";
    }
    const newState = {...cvInfo, [areas[selectedArea-1]]: newObj};
    setCVInfo(newState); 
  }

  const addItemArray = (newItem) => {
    const arr = cvInfo[areas[selectedArea-1]];
    const newArr = [...arr];
    newArr.push(newItem);

    const newState = {...cvInfo, [areas[selectedArea-1]]: newArr};
    setCVInfo(newState); 
  }

  return (
    <div className="edit-section-right">
      <div className="buttons-container">
        <button className="load-sample-btn" onClick={loadSampleCV}>Sample</button>
        <button className="clear-btn" onClick={clearCV}>Clear</button>
        <button className="download-pdf-btn" onClick={handlePrint}>PDF</button>
      </div>
      <div className="edit-area">
        {selectedArea === 1 && <PersonalEditArea data={cvInfo["personal"]} handleChange={handleChange} handleDelete={deleteItem} />}
        {selectedArea === 2 && <EducationEditArea data={cvInfo["education"]} handleChange={handleChangeArray} handleDelete={deleteItemArray} handleAdd={addItemArray} />}
        {selectedArea === 3 && <ExperienceEditArea data={cvInfo["experience"]} handleChange={handleChangeArray} handleDelete={deleteItemArray} handleAdd={addItemArray} />}
        {selectedArea === 4 && <SkillsEditArea data={cvInfo["skills"]} handleChange={handleChange} handleDelete={deleteItem}/>}
        {selectedArea === 5 && <LinksEditArea data={cvInfo["links"]} handleChange={handleChange} handleDelete={deleteItem}/>}
      </div>
    </div>
  )
}

export default EditArea;