const NavButton = (props) => {
  const { show, onClick, icon } = props;
  
  return !show ? null : (
    <button onClick={onClick}>
      <i className={`text-5xl fa-solid text-violet-600 hover:text-violet-500 ${icon}`}></i>
    </button>
  );
};

export default NavButton;
