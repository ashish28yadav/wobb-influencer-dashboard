import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster } from "sonner";

import { SearchPage } from "@/pages/SearchPage";
import { ProfileDetailPage } from "@/pages/ProfileDetailPage";

function App() {
  return (
    <BrowserRouter>
      {/* Toast Notifications */}
      <Toaster
        position="top-right"
        richColors
        closeButton
        expand={true}
      />

      <Routes>
        <Route path="/" element={<SearchPage />} />
        <Route
          path="/profile/:username"
          element={<ProfileDetailPage />}
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;