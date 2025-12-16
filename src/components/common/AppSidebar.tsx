"use client";

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarHeader,
  SidebarTrigger,
  useSidebar,
} from "@/src/components/ui/sidebar";
import { useLang } from "@/src/providers/LanguageProvider";

import {
  Home,
  Users,
  FolderKanban,
  ChevronDown,
  ChevronRight,
  Timer,
  Sparkles,
  LayoutGrid,
} from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { GiSkills } from "react-icons/gi";
import { usePathname } from "next/navigation";
import { cn } from "@/src/lib/utils";

export default function AppSidebar() {
  const { state } = useSidebar();
  const [openUsers, setOpenUsers] = useState(true);
  const [openProjects, setOpenProjects] = useState(true);
  const [openSkills, setOpenSkills] = useState(true);
  const [openSprints, setOpenSprints] = useState(true);
  const { lang } = useLang();
  const { t } = useTranslation();
  const pathname = usePathname();

  const isActive = (path: string) => pathname === path;

  const menuItems = [
    {
      href: "/users",
      icon: Users,
      label: t("sideBar.userManagement"),
      color: "sky",
    },
    {
      href: "/projects",
      icon: FolderKanban,
      label: t("sideBar.projectList"),
      color: "indigo",
    },
    /* Boards menu commented out per request
    {
      href: "/boards",
      icon: LayoutGrid,
      label: "برد کانبان",
      color: "violet",
    },
    */
    {
      href: "/skills",
      icon: GiSkills,
      label: t("sideBar.skills"),
      color: "purple",
    },
    {
      href: "/sprints",
      icon: Timer,
      label: "اسپرینت",
      color: "emerald",
    },
  ];

  return (
    <Sidebar
      collapsible="icon"
      side={lang === "fa" ? "right" : "left"}
      className="border-none shadow-xl shadow-black/5 dark:shadow-black/20"
    >
      {/* Header */}
      <SidebarHeader className="border-b border-gray-100 dark:border-gray-800">
        <div className="flex items-center gap-3 px-4 py-5">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-lg shadow-indigo-500/25">
            <Sparkles className="w-5 h-5 text-white" />
          </div>
          {state !== "collapsed" && (
            <div className="flex flex-col">
              <h1 className="text-base font-black text-gray-800 dark:text-white tracking-tight">
                TaskManager
              </h1>
              <span className="text-[10px] text-gray-400 dark:text-gray-500 font-medium">
                مدیریت پروژه
              </span>
            </div>
          )}
        </div>
      </SidebarHeader>

      <SidebarContent className="px-3 py-4">
        <SidebarGroup>
          <SidebarGroupLabel className="text-[10px] font-bold uppercase tracking-wider text-gray-400 dark:text-gray-500 mb-2 px-3">
            {state !== "collapsed" && "منو اصلی"}
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu className="space-y-1">
              {menuItems.map((item) => {
                const Icon = item.icon;
                const active = isActive(item.href);
                return (
                  <SidebarMenuItem key={item.href}>
                    <SidebarMenuButton
                      asChild
                      isActive={active}
                      className={cn(
                        "group relative rounded-xl transition-all duration-200",
                        active
                          ? "bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 font-bold shadow-sm"
                          : "hover:bg-gray-50 dark:hover:bg-gray-800/50 text-gray-600 dark:text-gray-400"
                      )}
                    >
                      <Link
                        href={item.href}
                        className="flex items-center gap-3 px-3 py-2.5"
                      >
                        <div
                          className={cn(
                            "w-8 h-8 rounded-lg flex items-center justify-center transition-all",
                            active
                              ? "bg-indigo-100 dark:bg-indigo-800/50 text-indigo-600 dark:text-indigo-400"
                              : "bg-gray-100 dark:bg-gray-800 text-gray-500 dark:text-gray-400 group-hover:bg-gray-200 dark:group-hover:bg-gray-700"
                          )}
                        >
                          <Icon className="w-4 h-4" />
                        </div>
                        <span className="text-sm">{item.label}</span>
                        {active && (
                          <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-6 bg-indigo-500 rounded-full" />
                        )}
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                );
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="border-t border-gray-100 dark:border-gray-800 p-4">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-gray-200 to-gray-300 dark:from-gray-700 dark:to-gray-800 flex items-center justify-center">
            <span className="text-xs font-bold text-gray-600 dark:text-gray-400">
              TM
            </span>
          </div>
          {state !== "collapsed" && (
            <div className="flex flex-col">
              <span className="text-xs font-medium text-gray-600 dark:text-gray-300">
                نسخه ۱.۰.۰
              </span>
              <span className="text-[10px] text-gray-400 dark:text-gray-500">
                © 2025 TaskManager
              </span>
            </div>
          )}
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}
