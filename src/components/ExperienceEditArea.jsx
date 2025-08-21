import { useState } from "react";
import { Fragment } from "react";
import DeleteButton from "./DeleteButton";

function ExperienceEditArea({data, handleChange, handleDelete}){
  const [selectedId, setSelectedId] = useState(0);

  const handleSelectId = (e) => {
    setSelectedId(parseInt(e.target.id));
  }

  return (
    <>
      <div className="hwrapper title-hwrapper">
        <h2>Experience</h2>
      </div>
      {data.map(item => {
        return (
          <Fragment key={item.id}>
            <div id={item.id} className="hwrapper subtitle-hwrapper">
              <h3 id={item.id} onClick={handleSelectId}>{item.company}</h3>
              <DeleteButton handleDelete={handleDelete} />
            </div>
            { item.id === selectedId || data.length === 1 ?
              <div id={item.id} className="wrapper">
                <label htmlFor="company-name">Company <input type="text" id="company-name" name="company" value={item.company} onChange={handleChange} /></label>
                <label htmlFor="job-title">Job title <input type="text" id="job-title" name="jobTitle" value={item.jobTitle} onChange={handleChange} /></label>
                <label htmlFor="start-date">Start date <input type="text" id="start-date" name="startDate" value={item.startDate} onChange={handleChange}/></label>
                <label htmlFor="end-date">End date <input type="text" id="end-date" name="endDate" value={item.endDate} onChange={handleChange}/></label>
                <label htmlFor="description">Description<textarea name="description" id="description" rows={6} value={item.description} onChange={handleChange} ></textarea></label>
              </div>
              : ""
            }
          </Fragment>
        )
      })}

    </>
  )
}

export default ExperienceEditArea;