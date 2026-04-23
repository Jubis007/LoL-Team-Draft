import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { supabase } from '../client';

export default function ChampionDetail() {
  const { name } = useParams(); // Grabs the champion name from the URL
  const navigate = useNavigate(); // Hook to safely redirect the user
  
  const [champion, setChampion] = useState({ championName: '', role: '', region: '' });

  // 1. Fetch the champion's current stats when the page loads
  useEffect(() => {
    const fetchChamp = async () => {
      const { data, error } = await supabase
        .from('Champions')
        .select()
        .eq('championName', name)
        .single(); // Ensures we only get one row back

      if (error) {
        console.error("Error fetching champion:", error);
      } else if (data) {
        setChampion(data);
      }
    };
    fetchChamp();
  }, [name]);

  // 2. The UPDATE Function
  const updateChamp = async (event) => {
    event.preventDefault();
    await supabase
      .from('Champions')
      .update({ role: champion.role, region: champion.region })
      .eq('championName', name);

    navigate("/"); // Send back to roster
  };

  // 3. The DELETE Function
  const deleteChamp = async (event) => {
    event.preventDefault();
    await supabase
      .from('Champions')
      .delete()
      .eq('championName', name);

    navigate("/"); // Send back to roster
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    setChampion((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <div style={{ maxWidth: "500px", margin: "0 auto", color: "white" }}>
      <h2>Inspect: {champion.championName}</h2>
      <p style={{ color: "#aaa", marginBottom: "20px" }}>Current Role: {champion.role} | Region: {champion.region}</p>
      
      <form onSubmit={updateChamp} style={{ display: "flex", flexDirection: "column", gap: "15px" }}>
        
        {/* We disable the name input because it's our Primary Key! */}
        <div>
          <label style={{ display: "block", marginBottom: "5px", color: "#C8AA6E" }}>Champion Name (Locked):</label>
          <input 
            type="text" 
            value={champion.championName} 
            disabled
            style={{ width: "100%", padding: "8px", borderRadius: "4px", border: "1px solid #555", backgroundColor: "#111", color: "#666" }}
          />
        </div>

        {/* Role Dropdown */}
        <div>
          <label style={{ display: "block", marginBottom: "5px", color: "#C8AA6E" }}>Update Role:</label>
          <select 
            name="role" 
            value={champion.role} 
            onChange={handleChange}
            style={{ width: "100%", padding: "8px", borderRadius: "4px", border: "1px solid #555", backgroundColor: "#222", color: "white" }}
          >
            <option value="Top">Top</option>
            <option value="Jungle">Jungle</option>
            <option value="Mid">Mid</option>
            <option value="ADC">ADC</option>
            <option value="Support">Support</option>
          </select>
        </div>

        {/* Region Dropdown */}
        <div>
          <label style={{ display: "block", marginBottom: "5px", color: "#C8AA6E" }}>Update Region:</label>
          <select 
            name="region" 
            value={champion.region} 
            onChange={handleChange}
            style={{ width: "100%", padding: "8px", borderRadius: "4px", border: "1px solid #555", backgroundColor: "#222", color: "white" }}
          >
            <option value="Demacia">Demacia</option>
            <option value="Noxus">Noxus</option>
            <option value="Ionia">Ionia</option>
            <option value="Zaun">Zaun</option>
            <option value="Piltover">Piltover</option>
            <option value="Freljord">Freljord</option>
          </select>
        </div>

        <div style={{ display: "flex", gap: "10px", marginTop: "10px" }}>
          <button 
            type="submit" 
            style={{ flex: 1, padding: "10px", backgroundColor: "#C8AA6E", color: "#111", border: "none", borderRadius: "4px", fontWeight: "bold", cursor: "pointer" }}
          >
            Update Champion
          </button>
          
          <button 
            type="button" 
            onClick={deleteChamp}
            style={{ flex: 1, padding: "10px", backgroundColor: "#e74c3c", color: "white", border: "none", borderRadius: "4px", fontWeight: "bold", cursor: "pointer" }}
          >
            Delete Champion
          </button>
        </div>

      </form>
    </div>
  );
}