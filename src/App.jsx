import { useState, useRef } from "react";
import EditSection from "./components/EditSection";
import DisplaySection from "./components/DisplaySection";
import { useReactToPrint } from 'react-to-print';
import "./styles/App.css";

const emptyCV = {
  personal: {
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    description: ""
  },
  education: [],
  experience: [],
  skills: {
    skills: "",
    certifications: ""
  },
  links: {
    website: "",
    linkedin: "",
    github: ""
  }
}
const exampleCV = {
  personal: {
    firstName: "John",
    lastName: "Smith",
    email: "john.smith@emoil.comb",
    phone: "555-555-5555",
    description: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Necessitatibus corporis non soluta minima dolor nobis ab sapiente tenetur assumenda expedita quidem harum."
  },
  education: [
    {
      id: 1,
      school: "Porktub University",
      degree: "Software engineer",
      startDate: "sep/2005",
      endDate: "jul/2008"
    },
    {
      id: 2,
      school: "Spedicey College",
      degree: "Fast runner",
      startDate: "sep/2008",
      endDate: "jul/2009"
    }
  ],
  experience: [
    {
      id: 1,
      company: "McDolan",
      jobTitle: "Sys Admin",
      startDate: "aug/2008",
      endDate: "jan/2014",
      description: "Lorem ipsum dolor sit, amet consectetur adipisicing elit. Deserunt doloremque assumenda sunt accusamus ratione asperiores recusandae, maxime necessitatibus quas exercitationem."
    },
    {
      id: 2,
      company: "Holemart",
      jobTitle: "Sys Admin",
      startDate: "apr/2014",
      endDate: "oct/2022",
      description: "Lorem ipsum dolor sit, amet consectetur adipisicing elit. Deserunt doloremque assumenda sunt accusamus ratione asperiores recusandae, maxime necessitatibus quas exercitationem."
    },
    {
      id: 3,
      company: "Flurflaba Corp",
      jobTitle: "CEO",
      startDate: "nov/2022",
      endDate: "present",
      description: "Lorem ipsum dolor sit, amet consectetur adipisicing elit. Deserunt doloremque assumenda sunt accusamus ratione asperiores recusandae, maxime necessitatibus quas exercitationem."
    }
  ],
  skills: {
    skills: "cooking, cleaning, coding",
    certifications: "MTT Data Structures, MTT Algorithms"
  },
  links: {
    website: "john-smith-example.teck",
    linkedin: "linkedin.com/john-smith-teck-example",
    github: "github.com/johnsmithteckexample"

  }
};

function App() {
  const [cvInfo, setCVInfo] = useState(exampleCV);

  const loadSampleCV = () => {
    setCVInfo(exampleCV);
  }

  const clearCV = () => {
    setCVInfo(emptyCV);
  }

  const componentRef = useRef();
  const handlePrint = useReactToPrint({
    contentRef: componentRef,
    documentTitle: `CV`
  });


  return (
    <div className="App">
      <h1 className="title">Resume Builder</h1>
      <main>
        <EditSection cvInfo={cvInfo} setCVInfo={setCVInfo} handlePrint={handlePrint} loadSampleCV={loadSampleCV} clearCV={clearCV}/>
        <DisplaySection cvInfo={cvInfo} reference={componentRef} />
      </main>
      <footer>
        <p>Developed by <a href="https://github.com/isimeri">isimeri</a> as part of <a href="https://www.theodinproject.com">The Odin Project</a> curriculum.</p>
      </footer>
    </div>
  );
}

export default App;
