import { useState } from 'react';
import { supabase } from '../client';

// 1. We map out the allowed Roles for each Class
const CLASS_RESTRICTIONS = {
  Fighter: ["Top", "Jungle", "Mid"],
  Mage: ["Mid", "Support"],
  Marksman: ["ADC", "Mid"],
  Assassin: ["Mid", "Jungle"],
  Tank: ["Top", "Jungle", "Support"],
  Enchanter: ["Support"]
};

export default function DraftChampion() {
  const [champion, setChampion] = useState({ 
    name: '', 
    championClass: 'Fighter', // New default Class
    role: 'Top',              // Default role must match the default class
    region: 'Demacia' 
  });

  const draftChamp = async (event) => {
    event.preventDefault();

    const { error } = await supabase
      .from('Champions')
      .insert({ 
        championName: champion.name, 
        championClass: champion.championClass, // Saving our new attribute!
        role: champion.role, 
        region: champion.region 
      });

    if (error) console.error("Error drafting:", error);
    else window.location = "/"; 
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    
    // 2. CRITICAL LOGIC: If the user changes the Class, we MUST automatically 
    // reset their Role to the first valid option in that new Class.
    if (name === "championClass") {
      setChampion((prev) => ({
        ...prev,
        championClass: value,
        role: CLASS_RESTRICTIONS[value][0] 
      }));
    } else {
      setChampion((prev) => ({ ...prev, [name]: value }));
    }
  };

  return (
    <div style={{ maxWidth: "500px", margin: "0 auto", color: "white" }}>
      <h2>Lock in your Champion</h2>
      <form onSubmit={draftChamp} style={{ display: "flex", flexDirection: "column", gap: "15px" }}>
        
        <div>
          <label style={{ display: "block", marginBottom: "5px", color: "#C8AA6E" }}>Champion Name:</label>
          <input 
            type="text" name="name" value={champion.name} onChange={handleChange} required
            style={{ width: "100%", padding: "8px", borderRadius: "4px", border: "1px solid #555", backgroundColor: "#222", color: "white" }}
          />
        </div>

        {/* 3. The New Class Dropdown */}
        <div>
          <label style={{ display: "block", marginBottom: "5px", color: "#C8AA6E" }}>Champion Class:</label>
          <select 
            name="championClass" value={champion.championClass} onChange={handleChange}
            style={{ width: "100%", padding: "8px", borderRadius: "4px", border: "1px solid #555", backgroundColor: "#222", color: "white" }}
          >
            {Object.keys(CLASS_RESTRICTIONS).map((className) => (
              <option key={className} value={className}>{className}</option>
            ))}
          </select>
        </div>

        {/* 4. The Restricted Role Dropdown */}
        <div>
          <label style={{ display: "block", marginBottom: "5px", color: "#C8AA6E" }}>Role (Restricted by Class):</label>
          <select 
            name="role" value={champion.role} onChange={handleChange}
            style={{ width: "100%", padding: "8px", borderRadius: "4px", border: "1px solid #C8AA6E", backgroundColor: "#111", color: "white" }}
          >
            {/* We dynamically map ONLY the roles allowed for the currently selected class */}
            {CLASS_RESTRICTIONS[champion.championClass].map((allowedRole) => (
              <option key={allowedRole} value={allowedRole}>{allowedRole}</option>
            ))}
          </select>
        </div>

        <div>
          <label style={{ display: "block", marginBottom: "5px", color: "#C8AA6E" }}>Region:</label>
          <select 
            name="region" value={champion.region} onChange={handleChange}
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

        <button type="submit" style={{ padding: "10px", marginTop: "10px", backgroundColor: "#C8AA6E", color: "#111", border: "none", borderRadius: "4px", fontWeight: "bold", cursor: "pointer" }}>
          Draft to Team
        </button>
      </form>
    </div>
  );
}