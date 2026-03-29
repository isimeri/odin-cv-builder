import Button from "./Button";
import Icon from '@mdi/react';
import { mdiAccount } from '@mdi/js';
import { mdiSchool } from '@mdi/js';
import { mdiBriefcase } from '@mdi/js';
import { mdiLicense } from '@mdi/js';
import { mdiLinkVariant } from '@mdi/js';
import "../styles/ButtonList.css";

function ButtonList({setSelectedArea, selectedArea}){

  return (
    <div className="button-list">
      <Button className={"personal"} selected={selectedArea === 1} handleClick={() => {setSelectedArea(1)}} ><Icon path={mdiAccount} size={1.5} /></Button>
      <Button className={"education"} selected={selectedArea === 2} handleClick={() => {setSelectedArea(2)}} ><Icon path={mdiSchool} size={1.5} /></Button>
      <Button className={"experience"} selected={selectedArea === 3} handleClick={() => {setSelectedArea(3)}} ><Icon path={mdiBriefcase} size={1.5} /></Button>
      <Button className={"skills"} selected={selectedArea === 4} handleClick={() => {setSelectedArea(4)}} ><Icon path={mdiLicense} size={1.5} /></Button>
      <Button className={"links"} selected={selectedArea === 5} handleClick={() => {setSelectedArea(5)}} ><Icon path={mdiLinkVariant} size={1.5} /></Button>
    </div>
  )
}

export default ButtonList;