import { useState } from 'react';
import { supabase } from '../client';

export default function DraftChampion() {
  // Set up our state with some default starting values
  const [champion, setChampion] = useState({ name: '', role: 'Top', region: 'Demacia' });

  // Handle the form submission
  const draftChamp = async (event) => {
    event.preventDefault();

    const { error } = await supabase
      .from('Champions') // Matches your table name
      .insert({ 
        championName: champion.name, // Matches your column name!
        role: champion.role, 
        region: champion.region 
      });

    if (error) {
      console.error("Error drafting champion:", error);
    } else {
      window.location = "/"; 
    }
  };

  // Update state as the user types or selects options
  const handleChange = (event) => {
    const { name, value } = event.target;
    setChampion((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  return (
    <div style={{ maxWidth: "500px", margin: "0 auto", color: "white" }}>
      <h2>Lock in your Champion</h2>
      <form onSubmit={draftChamp} style={{ display: "flex", flexDirection: "column", gap: "15px" }}>
        
        {/* Champion Name Input */}
        <div>
          <label style={{ display: "block", marginBottom: "5px", color: "#C8AA6E" }}>Champion Name:</label>
          <input 
            type="text" 
            name="name" 
            value={champion.name} 
            onChange={handleChange} 
            placeholder="e.g. Darius, Jinx, Ahri"
            required
            style={{ width: "100%", padding: "8px", borderRadius: "4px", border: "1px solid #555", backgroundColor: "#222", color: "white" }}
          />
        </div>

        {/* Role Dropdown */}
        <div>
          <label style={{ display: "block", marginBottom: "5px", color: "#C8AA6E" }}>Role:</label>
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
          <label style={{ display: "block", marginBottom: "5px", color: "#C8AA6E" }}>Region:</label>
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

        {/* Submit Button */}
        <button 
          type="submit" 
          style={{ padding: "10px", marginTop: "10px", backgroundColor: "#C8AA6E", color: "#111", border: "none", borderRadius: "4px", fontWeight: "bold", cursor: "pointer" }}
        >
          Draft to Team
        </button>
      </form>
    </div>
  );
}