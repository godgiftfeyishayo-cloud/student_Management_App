import { Route, Routes } from "react-router";
import Landing_Page from "./Landing_Page";
import Sign_Up_Page from "./Sign_Up_Page";
import Login_Page from "./Login_Page";

export default function App() {
  return (
    <Routes>
      <Route path="" element={<Landing_Page />} />
      <Route path="/login" element={<Login_Page />} />
      <Route path="/sign up" element={<Sign_Up_Page />} />
      <Route path="*" element={<div>404 Page Not Found</div>} />
    </Routes>
  );
}
