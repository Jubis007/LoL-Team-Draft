import { Outlet, Link } from "react-router-dom";
// import './Layout.css'; // We will style this later!

const Layout = () => {
  return (
    <div>
      <nav style={{ 
        display: "flex", 
        justifyContent: "space-between", 
        padding: "20px", 
        backgroundColor: "#111", 
        color: "#C8AA6E" // Hex for that classic League of Legends gold
      }}>
        <h2 style={{ margin: 0 }}>🏆 LoL Team Draft</h2>
        <div style={{ display: "flex", gap: "20px" }}>
          <Link to="/" style={{ color: "white", textDecoration: "none" }}>Team Roster</Link>
          <Link to="/create" style={{ color: "white", textDecoration: "none" }}>Draft Champion</Link>
        </div>
      </nav>
      
      {/* The Outlet is where the specific page content loads! */}
      <div style={{ padding: "20px" }}>
        <Outlet /> 
      </div>
    </div>
  );
};

export default Layout;