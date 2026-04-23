import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { supabase } from '../client';

export default function TeamRoster() {
  const [champions, setChampions] = useState([]);

  useEffect(() => {
    const fetchChampions = async () => {
      const { data, error } = await supabase
        .from('Champions')
        .select()
        .order('created_at', { ascending: false }); 

      if (error) {
        console.error("Error fetching roster:", error);
      } else {
        setChampions(data);
      }
    };

    fetchChampions();
  }, []);

  const totalChampions = champions.length;

  // 1. Calculate Dominant Region
  const regionCounts = {};
  champions.forEach(champ => {
    regionCounts[champ.region] = (regionCounts[champ.region] || 0) + 1;
  });
  let topRegion = "None";
  let maxCount = 0;
  for (const [region, count] of Object.entries(regionCounts)) {
    if (count > maxCount) { maxCount = count; topRegion = region; }
  }

  // 2. NEW: Calculate ALL Roles
  const roleCounts = { Top: 0, Jungle: 0, Mid: 0, ADC: 0, Support: 0 };
  champions.forEach(champ => {
    if (roleCounts[champ.role] !== undefined) roleCounts[champ.role]++;
  });

  // 3. STRETCH FEATURE #3: Custom Success Metric (Team Synergy)
  // Synergy goes up for every unique role you have filled.
  const uniqueRolesFilled = Object.values(roleCounts).filter(count => count > 0).length;
  const synergyScore = totalChampions > 0 ? (uniqueRolesFilled / 5) * 100 : 0;
  
  // If you have exactly 5 champs and 5 unique roles, your team is Ranked Ready!
  const isRankedReady = synergyScore === 100 && totalChampions === 5;

  return (
    <div style={{ color: "white" }}>
      <h2>Your Team Roster</h2>

      {/* Stats Dashboard */}
      {totalChampions > 0 && (
        <div style={{
          display: "flex", 
          justifyContent: "space-between",
          padding: "20px", 
          marginBottom: "30px",
          backgroundColor: "#111", 
          // The border changes based on our custom success metric!
          border: isRankedReady ? "2px solid #00ff00" : "2px solid #C8AA6E", 
          boxShadow: isRankedReady ? "0 0 20px #00ff00" : "0 4px 8px rgba(0,0,0,0.5)",
          borderRadius: "8px",
          transition: "all 0.3s ease"
        }}>
          
          <div style={{ textAlign: "center", flex: 1 }}>
            <h4 style={{ color: "#C8AA6E", margin: "0 0 10px 0" }}>TOTAL</h4>
            <p style={{ fontSize: "1.5rem", margin: 0, fontWeight: "bold" }}>{totalChampions}</p>
          </div>

          <div style={{ textAlign: "center", flex: 1, borderLeft: "1px solid #333", borderRight: "1px solid #333" }}>
            <h4 style={{ color: "#C8AA6E", margin: "0 0 10px 0" }}>TOP REGION</h4>
            <p style={{ fontSize: "1.5rem", margin: 0, fontWeight: "bold" }}>{topRegion}</p>
          </div>

          {/* User Requested Feature: Full Role Breakdown */}
          <div style={{ textAlign: "center", flex: 2, borderRight: "1px solid #333" }}>
            <h4 style={{ color: "#C8AA6E", margin: "0 0 10px 0" }}>ROLE BREAKDOWN</h4>
            <div style={{ display: "flex", justifyContent: "space-evenly", fontSize: "0.9rem" }}>
              <div><strong>Top:</strong> {roleCounts.Top}</div>
              <div><strong>Jng:</strong> {roleCounts.Jungle}</div>
              <div><strong>Mid:</strong> {roleCounts.Mid}</div>
              <div><strong>ADC:</strong> {roleCounts.ADC}</div>
              <div><strong>Sup:</strong> {roleCounts.Support}</div>
            </div>
          </div>

          <div style={{ textAlign: "center", flex: 1 }}>
            <h4 style={{ color: "#C8AA6E", margin: "0 0 10px 0" }}>SYNERGY</h4>
            <p style={{ fontSize: "1.5rem", margin: 0, fontWeight: "bold", color: isRankedReady ? "#00ff00" : "white" }}>
              {synergyScore}%
            </p>
          </div>

        </div>
      )}

      {/* Champion Cards Map */}
      <div style={{ display: "flex", flexWrap: "wrap", gap: "20px" }}>
        {champions && champions.length > 0 ? (
          champions.map((champ) => (
            <div 
              key={champ.championName} 
              style={{ 
                border: "2px solid #C8AA6E", 
                padding: "20px", 
                borderRadius: "8px", 
                backgroundColor: "#1a1a1a", 
                minWidth: "250px",
                boxShadow: "0 4px 8px rgba(0,0,0,0.3)"
              }}
            >
              <h3 style={{ color: "#C8AA6E", marginTop: 0, borderBottom: "1px solid #333", paddingBottom: "10px" }}>
                {champ.championName}
              </h3>
              <p><strong>Class:</strong> {champ.championClass}</p>
              <p><strong>Role:</strong> {champ.role}</p>
              <p><strong>Region:</strong> {champ.region}</p>
              
              <Link 
                to={`/champion/${champ.championName}`} 
                style={{ display: "inline-block", marginTop: "15px", padding: "8px 16px", backgroundColor: "#C8AA6E", color: "#111", textDecoration: "none", borderRadius: "4px", fontWeight: "bold" }}
              >
                Inspect Champion
              </Link>
            </div>
          ))
        ) : (
          <div style={{ textAlign: "center", width: "100%", padding: "40px", backgroundColor: "#1a1a1a", borderRadius: "8px" }}>
            <p style={{ color: "#888", fontSize: "1.2rem" }}>No champions drafted yet. Head to the Draft phase!</p>
          </div>
        )}
      </div>
    </div>
  );
}