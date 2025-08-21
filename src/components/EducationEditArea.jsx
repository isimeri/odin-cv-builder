import { useState } from "react";
import { Fragment } from "react";
import DeleteButton from "./DeleteButton";

function EducationEditArea({data, handleChange, handleDelete, handleAdd}){
  const [selectedId, setSelectedId] = useState(0);
  const [newItemFlag, setNewItemFlag] = useState(false);

  const handleSelectId = (e) => {
    setSelectedId(parseInt(e.target.id));
  }

  const toggleNewItemFlag = () => {
    setNewItemFlag(!newItemFlag);
  }

  const handleAddNewItem = () => {
    const school = document.getElementById("school").value
    const degree = document.getElementById("degree").value
    const startDate = document.getElementById("start-date").value
    const endDate = document.getElementById("end-date").value

    const newObj = {id: data.length+1, school, degree, startDate, endDate}
    handleAdd(newObj);

    toggleNewItemFlag();
  }

  return (
    <>
      <div className="hwrapper title-hwrapper">
        <h2>Education</h2>
      </div>
      {data.map(item => {
        return (
          <Fragment key={item.id}>
            <div id={item.id} className="hwrapper subtitle-hwrapper">
              <h3 id={item.id} onClick={handleSelectId}>{item.school}</h3>
              <DeleteButton handleDelete={handleDelete} />
            </div>
            { newItemFlag === false && (item.id === selectedId || data.length === 1) ?
              <div id={item.id} className="wrapper">
                <label htmlFor="school">School <input type="text" id="school" name="school" value={item.school} onChange={handleChange}/></label>
                <label htmlFor="degree">Degree <input type="text" id="degree" name="degree" value={item.degree} onChange={handleChange}/></label>
                <label htmlFor="start-date">Start date <input type="text" id="start-date" name="startDate" value={item.startDate} onChange={handleChange}/></label>
                <label htmlFor="end-date">End date <input type="text" id="end-date" name="endDate" value={item.endDate} onChange={handleChange}/></label>
              </div>
              : ""
            }
          </Fragment>
        )
      })}
      {newItemFlag === false && <button onClick={toggleNewItemFlag}>Add</button>}
      {newItemFlag === true && (
        <>
          <div className="wrapper">
            <label htmlFor="school">School <input type="text" id="school" name="school" /></label>
            <label htmlFor="degree">Degree <input type="text" id="degree" name="degree" /></label>
            <label htmlFor="start-date">Start date <input type="text" id="start-date" name="startDate" /></label>
            <label htmlFor="end-date">End date <input type="text" id="end-date" name="endDate" /></label>
            <button onClick={handleAddNewItem}>Save</button>
          </div>
        </>
      )}
    </>
  )
}

export default EducationEditArea;