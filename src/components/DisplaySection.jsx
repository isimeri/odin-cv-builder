import { useState } from "react";

import Icon from '@mdi/react';
import { mdiPhone } from '@mdi/js';
import { mdiEmail } from '@mdi/js';
import { mdiWeb } from '@mdi/js';
import { mdiLinkedin } from '@mdi/js';
import { mdiGithub } from '@mdi/js';
import "../styles/DisplaySection.css";

function DisplaySection({cvInfo, reference}){
  function isEmpty(obj) {
    for(let prop in obj) {
      if(obj.hasOwnProperty(prop))
        return false;
    }

    return true;
  }

  function hasData(obj) {
    for(let prop in obj) {
      if(obj[prop] !== undefined && obj[prop] !== null && obj[prop] !== "")
        return true;
    }

    return false;
  }
  return (
    <section className="display-section" ref={reference}>
      <section className="display-subsection personal">
        <p className="fullname">{cvInfo["personal"].firstName} {cvInfo["personal"].lastName}</p>
        <div className="hwrapper">
          <p>{cvInfo["personal"].description}</p>
          <div className="vwrapper">
            {cvInfo["personal"].email && <p><Icon path={mdiEmail} size={1} /> {cvInfo["personal"].email}</p>}
            {cvInfo["personal"].phone && <p><Icon path={mdiPhone} size={1} /> {cvInfo["personal"].phone}</p>}
          </div>
        </div>
        {/* <div className="buttons-container">
          <button className="load-sample-btn" onClick={loadSampleCV}>Sample</button>
          <button className="clear-btn" onClick={clearCV}>Clear</button>
          <button className="download-pdf-btn" onClick={handlePrint}>PDF</button>
        </div> */}
      </section>
      {cvInfo['education'].length > 0 && <section className="display-subsection education">
        <h2>Education</h2>
        {cvInfo["education"].map(item => {
          return (
            <div key={item.id} className="education-card">
              <div className="hwrapper">
                <div className="vwrapper">
                  <h3 className="school">{item.school}</h3>
                  <p><span className="faded-text">Degree: </span>{item.degree}</p>
                </div>
                <p className="date">{item.startDate} - {item.endDate}</p>
              </div>
            </div>
          )
        })}
      </section>}
      {cvInfo['experience'].length > 0 &&<section className="display-subsection experience">
        <h2>Experience</h2>
        {cvInfo["experience"].map(item => {
          return (
            <div key={item.id} className="experience-card">
              <div className="hwrapper">
                <div className="vwrapper">
                  <h3 className="company">{item.company}</h3>
                  <p className="job-title">{item.jobTitle}</p>
                  <p className="description">{item.description}</p>
                </div>
                <p className="date">{item.startDate} - {item.endDate}</p>
              </div>
            </div>
          )
        })}
      </section>}
      {hasData(cvInfo.skills) && <section className="display-subsection skills">
        <h2>Skills and certifications</h2>
        {cvInfo.skills?.skills && <p><span className="faded-text">Skills: </span>{cvInfo["skills"]["skills"]}</p>}
        {cvInfo.skills?.certifications && <p><span className="faded-text">Certifications: </span>{cvInfo["skills"]["certifications"]}</p>}
      </section>}
      {hasData(cvInfo.links) && <section className="display-subsection links">
        <h2>Links</h2>
        {cvInfo["links"].website && <a href="#"><Icon path={mdiWeb} size={1} /> {cvInfo["links"].website}</a>}
        {cvInfo["links"].linkedin && <a href="#"><Icon path={mdiLinkedin} size={1} /> {cvInfo["links"].linkedin}</a>}
        {cvInfo["links"].github && <a href="#"><Icon path={mdiGithub} size={1} /> {cvInfo["links"].github}</a>}
      </section>}
    </section>
  )
}

export default DisplaySection;