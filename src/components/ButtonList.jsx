import Button from "./Button";


function ButtonList({handleEditAreaButton}){

  return (
    <div className="button-list">
      <Button handleClick={() => {handleEditAreaButton(1)}}/>
      <Button handleClick={() => {handleEditAreaButton(2)}}/>
      <Button handleClick={() => {handleEditAreaButton(3)}}/>
      <Button handleClick={() => {handleEditAreaButton(4)}}/>
      <Button handleClick={() => {handleEditAreaButton(5)}}/>
    </div>
  )
}

export default ButtonList;