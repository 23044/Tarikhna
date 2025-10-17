import { Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import HomePage from "./pages/HomePage";
import HistoryPage from "./pages/HistoryPage";
import CulturesPage from "./pages/CulturesPage";
import RegionsPage from "./pages/RegionsPage";
import HeritagePage from "./pages/HeritagePage";
import SearchPage from "./pages/SearchPage";
import ContributionsPage from "./pages/ContributionsPage";

function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/histoire" element={<HistoryPage />} />
        <Route path="/cultures" element={<CulturesPage />} />
        <Route path="/regions" element={<RegionsPage />} />
        <Route path="/patrimoine" element={<HeritagePage />} />
        <Route path="/recherche" element={<SearchPage />} />
        <Route path="/contributions" element={<ContributionsPage />} />
      </Routes>
    </Layout>
  );
}

export default App;
