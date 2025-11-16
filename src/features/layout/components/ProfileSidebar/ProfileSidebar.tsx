import { SidebarContainer, VerticalNavigationItem } from "@/shared/components";

const MOCK_PROFILE_SIDENAV_ITEMS = [
  {
    id: 0,
    title: "Language",
  },
];

export const ProfileSidebar = () => {
  return (
    <SidebarContainer>
      {MOCK_PROFILE_SIDENAV_ITEMS.map((item) => (
        <VerticalNavigationItem key={item.id} active title={item.title} oClick={() => {}} />
      ))}
    </SidebarContainer>
  );
};
