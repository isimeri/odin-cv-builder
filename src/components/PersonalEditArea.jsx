import DeleteButton from "./DeleteButton";

function PersonalEditArea({data, handleChange, handleDelete}){

  return (
    <>
      <div className="hwrapper title-hwrapper">
        <h2>Personal</h2>
        <DeleteButton handleDelete={handleDelete} />
      </div>
      <label htmlFor="first-name">First Name <input type="text" id="first-name" name="firstName" value={data.firstName} onChange={handleChange}/></label>
      <label htmlFor="last-name">Last Name <input type="text" id="last-name" name="lastName" value={data.lastName} onChange={handleChange}/></label>
      <label htmlFor="email">Email <input type="email" id="email" name="email" value={data.email} onChange={handleChange}/></label>
      <label htmlFor="phone">Phone <input type="tel" id="phone" name="phone" value={data.phone} onChange={handleChange}/></label>
      <label htmlFor="description">Description<textarea name="description" id="description" rows={6} onChange={handleChange} value={data.description}></textarea></label>
    </>
  )
}

export default PersonalEditArea;