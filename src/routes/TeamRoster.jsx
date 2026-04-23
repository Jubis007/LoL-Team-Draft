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
        .order('created_at', { ascending: false }); // Sorts newest to oldest

      if (error) {
        console.error("Error fetching roster:", error);
      } else {
        setChampions(data);
      }
    };

    fetchChampions();
  }, []);

  return (
    <div style={{ color: "white" }}>
      <h2>Your Team Roster</h2>
      <div style={{ display: "flex", flexWrap: "wrap", gap: "20px", marginTop: "20px" }}>
        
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
              <p><strong>Role:</strong> {champ.role}</p>
              <p><strong>Region:</strong> {champ.region}</p>
              
              {/* This link will be used in our next step for the Detail/Edit page! */}
              <Link 
                to={`/champion/${champ.championName}`} 
                style={{ 
                  display: "inline-block", 
                  marginTop: "15px", 
                  padding: "8px 16px", 
                  backgroundColor: "#C8AA6E", 
                  color: "#111", 
                  textDecoration: "none", 
                  borderRadius: "4px", 
                  fontWeight: "bold" 
                }}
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