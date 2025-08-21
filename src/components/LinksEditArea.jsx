import DeleteButton from "./DeleteButton";

function LinksEditArea({data, handleChange, handleDelete}){
  return (
    <>
      <div className="hwrapper title-hwrapper">
        <h2>Links</h2>
        <DeleteButton handleDelete={handleDelete} />
      </div>
      <label htmlFor="website">Website<input type="text" id="website" name="website" value={data.website} onChange={handleChange}/></label>
      <label htmlFor="linkedin">LinkedIn<input type="text" id="linkedin" name="linkedin" value={data.linkedin} onChange={handleChange}/></label>
      <label htmlFor="github">GitHub<input type="text" id="github" name="github" value={data.github} onChange={handleChange} /></label>
    </>
  )
}

export default LinksEditArea;