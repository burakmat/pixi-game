import { Route, Routes } from "react-router-dom";

import Layout from "./Layout";
import Index from "../views";
import AdventurerDetail from "../views/adventurers/AdventurerDetail";
import AdventurerList from "../views/adventurers/Adventurers";
import Inventory from "../views/guild/inventory";
import MapScreen from "../views/mapscreen";
import AdventurerMarket from "../views/market/adventurers";
import QuestAdventurer from "../views/quest/AdventurerSelection";
import QuestIndex from "../views/quest/index";
import QuestDetail from "../views/quest/QuestResult";
import Pixi from "../views/pixi";
import BattleScene from "../views/encounter";

export default function AppRoutes() {
  return (
    <Routes>
      <Route element={<Layout />}>
        {/* Anasayfa */}
        <Route path="/" element={<Index />} />
        <Route path="/pixi" element={<Pixi />} />

        {/* Adventurer Pages */}
        <Route path="/adventurers" element={<AdventurerList />} />
        <Route path="/adventurers/:id" element={<AdventurerDetail />} />

        {/* Market */}
        <Route path="/market/adventurers" element={<AdventurerMarket />} />

        {/* Quests */}
        <Route path="/quest" element={<QuestIndex />} />
        <Route path="/quest/:name" element={<QuestDetail />} />
        <Route path="/quest/adventurer/:name" element={<QuestAdventurer />} />

        {/* Guild */}
        <Route path="/guild/inventory" element={<Inventory />} />

        {/* Map */}
        <Route path="/mapscreen" element={<MapScreen />} />

        <Route path="/encounter" element={<BattleScene />} />
      </Route>
    </Routes>
  );
}
