function Navbar(props) {
  return (
    <nav className="navbar">
      <h2 className="logo">{props.title}</h2>
      <ul className="nav-links">
        <li><a href="#">Home</a></li>
        <li><a href="#">About</a></li>
        <li><a href="#">Services</a></li>
        <li><a href="#">Contact</a></li>
      </ul>


       <div className="search-container">
        <input type="text" placeholder="Search..." />
        <button>Search</button>
      </div>
    </nav>
  );
}
export default Navbar;