import DeleteButton from "./DeleteButton";

function SkillsEditArea({data, handleChange, handleDelete}){
  return (
    <>
      <div className="hwrapper title-hwrapper">
        <h2>Skills & certifications</h2>
        <DeleteButton handleDelete={handleDelete} />
      </div>
      <label htmlFor="skills">Skills <textarea id="skills" rows={6} name="skills" onChange={handleChange} value={data.skills}/></label>
      <label htmlFor="certifications">Certifications <textarea id="certifications" rows={6} name="certifications" onChange={handleChange} value={data.certifications}/></label>
    </>
  )
}

export default SkillsEditArea;