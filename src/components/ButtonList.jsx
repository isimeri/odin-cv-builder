import Button from "./Button";
import Icon from '@mdi/react';
import { mdiAccount } from '@mdi/js';
import { mdiSchool } from '@mdi/js';
import { mdiBriefcase } from '@mdi/js';
import { mdiLicense } from '@mdi/js';
import { mdiLinkVariant } from '@mdi/js';
import "../styles/ButtonList.css";

function ButtonList({handleEditAreaButton, selectedArea}){

  return (
    <div className="button-list">
      <Button className={"personal"} selected={selectedArea === 1} handleClick={() => {handleEditAreaButton(1)}} ><Icon path={mdiAccount} size={1.5} /></Button>
      <Button className={"education"} selected={selectedArea === 2} handleClick={() => {handleEditAreaButton(2)}} ><Icon path={mdiSchool} size={1.5} /></Button>
      <Button className={"experience"} selected={selectedArea === 3} handleClick={() => {handleEditAreaButton(3)}} ><Icon path={mdiBriefcase} size={1.5} /></Button>
      <Button className={"skills"} selected={selectedArea === 4} handleClick={() => {handleEditAreaButton(4)}} ><Icon path={mdiLicense} size={1.5} /></Button>
      <Button className={"links"} selected={selectedArea === 5} handleClick={() => {handleEditAreaButton(5)}} ><Icon path={mdiLinkVariant} size={1.5} /></Button>
    </div>
  )
}

export default ButtonList;