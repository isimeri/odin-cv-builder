import { useEffect, useState } from "react";
import { Fragment } from "react";
import DeleteButton from "./DeleteButton";

function ExperienceEditArea({data, handleChange, handleDelete, handleAdd}){
  const [selectedId, setSelectedId] = useState(0);
  const [newItemFlag, setNewItemFlag] = useState(false);
  const [currentItem, setCurrentItem] = useState({});

  const handleSelectId = (e) => {
    setSelectedId(parseInt(e.target.id));
    setNewItemFlag(false);
    const item = data.find(it => it.id === parseInt(e.target.id));
    setCurrentItem(item);
  }


  const handleAddNewItem = (e) => {
    e.preventDefault();
    // const form = document.querySelector("#new-experience-form")
    const company = document.getElementById("company-name").value
    const jobTitle = document.getElementById("job-title").value
    const startDate = document.getElementById("start-date").value
    const endDate = document.getElementById("end-date").value
    const description = document.getElementById("description").value

    const newObj = {id: data.length+1, company, jobTitle, startDate, endDate, description}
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
    <div className="experience-edit-area">
      <div className="hwrapper title-hwrapper">
        <h2>Experience</h2>
      </div>
      {data.map(item => {
        return (
          <Fragment key={item.id}>
            <div className="hwrapper subtitle-hwrapper">
              <h3 id={item.id} onClick={handleSelectId}>{item.company}</h3>
              <button className="delete-btn" onClick={handleDelete}>Delete</button>
            </div>
            { !newItemFlag && (item.id === selectedId) ?
              <form id="update-experience-form" onSubmit={updateState} className="wrapper">
                <label htmlFor="company-name">Company
                  <input type="text" id="company-name" name="company" value={currentItem.company} onChange={updateCurrentItem} required />
                </label>
                <label htmlFor="job-title">Job title
                  <input type="text" id="job-title" name="jobTitle" value={currentItem.jobTitle} onChange={updateCurrentItem} required />
                </label>
                <label htmlFor="start-date">Start date
                  <input type="text" id="start-date" name="startDate" value={currentItem.startDate} onChange={updateCurrentItem} required />
                </label>
                <label htmlFor="end-date">End date
                  <input type="text" id="end-date" name="endDate" value={currentItem.endDate} onChange={updateCurrentItem} required/>
                </label>
                <label htmlFor="description">Description
                  <textarea name="description" id="description" rows={6} value={currentItem.description} onChange={updateCurrentItem} ></textarea>
                </label>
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
      {!newItemFlag && <button onClick={() => {setNewItemFlag(true)}}>Add</button>}
      {newItemFlag && (
        <>
          <form id="new-experience-form" className="wrapper" onSubmit={handleAddNewItem}>
            <label htmlFor="company-name">Company <input type="text" id="company-name" name="company" required/></label>
            <label htmlFor="job-title">Job title <input type="text" id="job-title" name="jobTitle" required/></label>
            <label htmlFor="start-date">Start date <input type="text" id="start-date" name="startDate" required/></label>
            <label htmlFor="end-date">End date <input type="text" id="end-date" name="endDate" required/></label>
            <label htmlFor="description">Description<textarea name="description" id="description" rows={6}></textarea></label>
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

export default ExperienceEditArea;