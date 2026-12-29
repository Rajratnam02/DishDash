import { Route, Routes } from "react-router-dom";
import Navbar from "./components/Navbar";
import ScrollToTop from "./components/ScrollToTop";
import Homepage from "./pages/Homepage";
import CategoryFoodPage from "./pages/CategoryFoodPage";
import RecipePage from "./pages/RecipePage";
import PageNotFound from "./pages/PageNotFound";

export default function App() {
  return (
    <div className="min-h-screen bg-paper text-ink">
      <ScrollToTop />
      <Navbar />
      <main className="mx-auto max-w-[1200px] px-6 pb-[96px] md:px-[56px]">
        <Routes>
          <Route path="/" element={<Homepage />} />
          <Route path="/category/:id" element={<CategoryFoodPage />} />
          <Route path="/recipe/:id" element={<RecipePage />} />
          <Route path="*" element={<PageNotFound />} />
        </Routes>
      </main>
    </div>
  );
}
