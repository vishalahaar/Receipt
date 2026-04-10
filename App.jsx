import { BrowserRouter, Routes, Route } from "react-router-dom";
import UploadPage from "./pages/UploadPage";
import ViewFilesPage from "./pages/ViewFilesPage";

export default function App(){
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<UploadPage />} />
        <Route path="/files" element={<ViewFilesPage />} />
      </Routes>
    </BrowserRouter>
  );
}