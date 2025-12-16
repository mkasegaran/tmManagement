import { SidebarProvider } from "@/src/components/ui/sidebar";
import AppSidebar from "./AppSidebar";
import TopNav from "./TopNav";
import { Toaster } from "sonner";

export default function RootLayoutContent({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <SidebarProvider>
      <AppSidebar />
      <div className="flex-1 flex flex-col min-h-screen bg-gray-50 dark:bg-gray-900">
        <TopNav />
        <main className="flex-1 overflow-auto">{children}</main>
      </div>
      <Toaster richColors position="bottom-left" />
    </SidebarProvider>
  );
}
