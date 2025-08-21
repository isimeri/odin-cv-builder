function Button({children, handleClick, className, selected}){
  const capitalized = className[0].toUpperCase() + className.slice(1);
  return (
    <button className={selected ? "edit-area-btn selected" : "edit-area-btn"} onClick={handleClick} title={capitalized} aria-label={className}>
      {children}
    </button>
  )
}

export default Button;