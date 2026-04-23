import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from './routes/Layout';
import TeamRoster from './routes/TeamRoster';
import DraftChampion from './routes/DraftChampion';
import './index.css'
import ChampionDetail from './routes/ChampionDetail';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<TeamRoster />} />
          <Route path="create" element={<DraftChampion />} />
          <Route path="champion/:name" element={<ChampionDetail />} />
        </Route>
      </Routes>
    </BrowserRouter>
  </React.StrictMode>,
)