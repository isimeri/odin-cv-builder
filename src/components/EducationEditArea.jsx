import { useState, useEffect } from "react";
import { Fragment } from "react";
import DeleteButton from "./DeleteButton";

function EducationEditArea({data, handleChange, handleDelete, handleAdd}){
  const [selectedId, setSelectedId] = useState(0);
  const [newItemFlag, setNewItemFlag] = useState(false);
  const [currentItem, setCurrentItem] = useState({});

  const handleSelectId = (e) => {
    setSelectedId(parseInt(e.target.id));
    setNewItemFlag(false);
    const item = data.find(it => it.id === parseInt(e.target.id));
    setCurrentItem(item);
  }

  const handleAddNewItem = () => {
    const school = document.getElementById("school").value;
    const degree = document.getElementById("degree").value;
    const startDate = document.getElementById("start-date").value;
    const endDate = document.getElementById("end-date").value;

    const newObj = {id: data.length+1, school, degree, startDate, endDate};
    handleAdd(newObj);

    setSelectedId(newObj.id);
    setNewItemFlag(false);
  }

  const handleCancel = () => {
    setNewItemFlag(false);
    setSelectedId(0);
  }

  const updateState = (e) => {
    e.preventDefault();
    const oldItemIndex = data.findIndex(it => it.id === selectedId);
    const newArr = [...data];
    newArr.splice(oldItemIndex, 1, currentItem);
    handleChange(newArr);
  }

  const updateCurrentItem = (e) => {
    const newItem = {...currentItem, [e.target.name]: e.target.value};
    setCurrentItem(newItem);
  }

  useEffect(() => {
    if(data.length === 0){
      setCurrentItem({});
      setSelectedId(0);
    } else {
      const item = data.find(it => it.id === selectedId);
      setCurrentItem(item);
    }
  },[data]);

  return (
    <div className="education-edit-area">
      <div className="hwrapper title-hwrapper">
        <h2>Education</h2>
      </div>
      {data.map(item => {
        return (
          <Fragment key={item.id}>
            <div className="hwrapper subtitle-hwrapper">
              <h3 id={item.id} onClick={handleSelectId}>{item.school}</h3>
              <button className="delete-btn" onClick={handleDelete}>Delete</button>
            </div>
            { newItemFlag === false && (item.id === selectedId) ?
              <form id="update-education-form" onSubmit={updateState} className="wrapper">
                <label htmlFor="school">School <input type="text" id="school" name="school" value={currentItem.school} onChange={updateCurrentItem}/></label>
                <label htmlFor="degree">Degree <input type="text" id="degree" name="degree" value={currentItem.degree} onChange={updateCurrentItem}/></label>
                <label htmlFor="start-date">Start date <input type="text" id="start-date" name="startDate" value={currentItem.startDate} onChange={updateCurrentItem}/></label>
                <label htmlFor="end-date">End date <input type="text" id="end-date" name="endDate" value={currentItem.endDate} onChange={updateCurrentItem}/></label>
                <div className="form-buttons-container">
                  <button type="button" onClick={handleCancel}>Cancel</button>
                  <button type="submit">Save</button>
                </div>
              </form>
              : ""
            }
          </Fragment>
        )
      })}
      { !newItemFlag && <button onClick={() => setNewItemFlag(true)}>Add</button>}
       {newItemFlag && (
        <>
          <form id="new-education-form" className="wrapper" onSubmit={handleAddNewItem}>
            <label htmlFor="school">School <input type="text" id="school" name="school" required /></label>
            <label htmlFor="degree">Degree <input type="text" id="degree" name="degree" required /></label>
            <label htmlFor="start-date">Start date <input type="text" id="start-date" name="startDate" /></label>
            <label htmlFor="end-date">End date <input type="text" id="end-date" name="endDate" /></label>
            <div className="form-buttons-container">
              <button type="button" onClick={handleCancel}>Cancel</button>
              <button type="submit">Save</button>
            </div>
          </form>
        </>
      )}
    </div>
  )
}

export default EducationEditArea;