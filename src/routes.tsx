import { Routes, Route, Navigate } from "react-router-dom";

import { ShipsPage } from "@/features/ships";
import { NotFoundPage, PageLayout } from "@/features/layout";
import { ProfilePage } from "@/features/profile";

export const AppRoutes = () => {
  return (
    <Routes>
      <Route element={<PageLayout />}>
        <Route path="/" element={<Navigate to="/tech-tree" replace />} />
        <Route path="/port" element={<div> Work in Progress </div>} />
        <Route path="/tech-tree" element={<ShipsPage />} />
        <Route path="/equipment" element={<div> Work in Progress </div>} />
        <Route path="/profile" element={<ProfilePage />} />
      </Route>
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
};
