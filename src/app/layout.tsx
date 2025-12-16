import { SidebarProvider } from "@/src/components/ui/sidebar";
import AppSidebar from "@/src/components/common/AppSidebar";
import TopNav from "@/src/components/common/TopNav";
import { Toaster } from "sonner";
import { ReactNode } from "react";
import "./globals.css";
import LanguageProvider from "../providers/LanguageProvider";
import { ThemeProvider } from "../providers/ThemeProvider";

interface RootLayoutProps {
  children: ReactNode;
  params: { locale: string };
}

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html
      lang="fa"
      dir="rtl"
      suppressHydrationWarning
      className="overflow-x-hidden"
    >
      <body className="flex font-sans overflow-x-hidden max-w-[100vw]">
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <LanguageProvider>
            <SidebarProvider>
              <AppSidebar />
              <div className="flex-1 flex flex-col min-h-screen bg-background overflow-x-hidden max-w-full">
                <TopNav />
                <main className="flex-1 overflow-y-auto overflow-x-hidden">
                  {children}
                </main>
              </div>
            </SidebarProvider>
            <Toaster richColors position="bottom-left" />
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
