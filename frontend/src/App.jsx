import { Route, Routes } from "react-router";
import ComponentPreview from "./pages/ComponentPreview.jsx";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<ComponentPreview />} />
    </Routes>
  );
}
