import { Routes, Route, Navigate } from "react-router-dom";

import { NotFoundPage, PageLayout } from "@/features/layout";
import { lazy, Suspense } from "react";

const ShipsPage = lazy(() => import("@/features/ships/ShipsPage"));
const ProfilePage = lazy(() => import("@/features/profile/ProfilePage"));

export const AppRoutes = () => {
  return (
    <Suspense fallback={<div>Loading…</div>}>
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
    </Suspense>
  );
};
