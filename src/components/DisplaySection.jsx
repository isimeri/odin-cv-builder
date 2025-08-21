import { useState } from "react";
import { Fragment } from "react";
import Icon from '@mdi/react';
import { mdiPhone } from '@mdi/js';
import { mdiEmail } from '@mdi/js';
import { mdiWeb } from '@mdi/js';
import { mdiLinkedin } from '@mdi/js';
import { mdiGithub } from '@mdi/js';
import "../styles/DisplaySection.css";

function DisplaySection({cvInfo}){
  return (
    <section className="display-section">
      <section className="display-subsection personal">
        <p className="fullname">{cvInfo["personal"].firstName} {cvInfo["personal"].lastName}</p>
        <div className="hwrapper">
          <p>{cvInfo["personal"].description}</p>
          <div className="vwrapper">
            {cvInfo["personal"].email && <p><Icon path={mdiEmail} size={1} /> {cvInfo["personal"].email}</p>}
            {cvInfo["personal"].phone && <p><Icon path={mdiPhone} size={1} /> {cvInfo["personal"].phone}</p>}
          </div>
        </div>
      </section>
      <section className="display-subsection education">
        <h2>Education</h2>
        {cvInfo["education"].map(item => {
          return (
            <Fragment key={item.id}>
              <div className="hwrapper">
                <div className="vwrapper">
                  <h3>{item.school}</h3>
                  <p>Degree: {item.degree}</p>
                </div>
                <p>{item.startDate} - {item.endDate}</p>
              </div>
            </Fragment>
          )
        })}
      </section>
      <section className="display-subsection experience">
        <h2>Experience</h2>
        {cvInfo["experience"].map(item => {
          return (
            <Fragment key={item.id}>
              <div className="hwrapper">
                <div className="vwrapper">
                  <h3>{item.company}</h3>
                  <p>{item.jobTitle}</p>
                  <p>{item.description}</p>
                </div>
                <p>{item.startDate} - {item.endDate}</p>
              </div>
            </Fragment>
          )
        })}
      </section>
      <section className="display-subsection skills">
        <h2>Skills and certifications</h2>
        {cvInfo.skills?.skills && <p>Skills: {cvInfo["skills"]["skills"]}</p>}
        {cvInfo.skills?.certifications && <p>Certifications: {cvInfo["skills"]["certifications"]}</p>}
      </section>
      <section className="display-subsection links">
        <h2>Links</h2>
        {cvInfo["links"].website && <a href="#"><Icon path={mdiWeb} size={1} /> {cvInfo["links"].website}</a>}
        {cvInfo["links"].linkedin && <a href="#"><Icon path={mdiLinkedin} size={1} /> {cvInfo["links"].linkedin}</a>}
        {cvInfo["links"].github && <a href="#"><Icon path={mdiGithub} size={1} /> {cvInfo["links"].github}</a>}
      </section>
    </section>
  )
}

export default DisplaySection;