import { FolderKanban, Users, Timer, Sparkles } from "lucide-react";
import Link from "next/link";

export default function HomePage() {
  const quickLinks = [
    {
      href: "/users",
      icon: Users,
      title: "مدیریت کاربران",
      description: "افزودن و مدیریت اعضای تیم",
      color: "sky",
    },
    {
      href: "/projects",
      icon: FolderKanban,
      title: "پروژه‌ها",
      description: "مدیریت پروژه‌ها و وظایف",
      color: "indigo",
    },
    {
      href: "/sprints",
      icon: Timer,
      title: "اسپرینت‌ها",
      description: "برنامه‌ریزی و پیگیری اسپرینت‌ها",
      color: "emerald",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 p-8">
      {/* Hero Section */}
      <div className="max-w-4xl mx-auto text-center mb-12">
        <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center mx-auto mb-6 shadow-xl shadow-indigo-500/25">
          <Sparkles className="w-10 h-10 text-white" />
        </div>
        <h1 className="text-4xl font-black text-gray-800 dark:text-white mb-4 tracking-tight">
          به TaskManager خوش آمدید
        </h1>
        <p className="text-lg text-gray-500 dark:text-gray-400 max-w-2xl mx-auto">
          سیستم مدیریت پروژه و وظایف تیمی. پروژه‌ها را مدیریت کنید، اسپرینت‌ها
          را برنامه‌ریزی کنید و کارایی تیم را افزایش دهید.
        </p>
      </div>

      {/* Quick Links */}
      <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
        {quickLinks.map((link) => {
          const Icon = link.icon;
          return (
            <Link
              key={link.href}
              href={link.href}
              className="group bg-white dark:bg-gray-800 rounded-2xl p-6 border border-gray-100 dark:border-gray-700 shadow-sm hover:shadow-xl hover:shadow-indigo-500/10 transition-all duration-300 hover:-translate-y-1"
            >
              <div
                className={`w-14 h-14 rounded-xl bg-${link.color}-50 dark:bg-${link.color}-900/30 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}
              >
                <Icon
                  className={`w-7 h-7 text-${link.color}-600 dark:text-${link.color}-400`}
                />
              </div>
              <h3 className="text-lg font-bold text-gray-800 dark:text-white mb-2">
                {link.title}
              </h3>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                {link.description}
              </p>
            </Link>
          );
        })}
      </div>

      {/* Stats Section */}
      <div className="max-w-4xl mx-auto mt-12 bg-white dark:bg-gray-800 rounded-2xl p-8 border border-gray-100 dark:border-gray-700 shadow-sm">
        <h2 className="text-xl font-bold text-gray-800 dark:text-white mb-6 text-center">
          آمار کلی
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { label: "پروژه فعال", value: "۱۲", color: "indigo" },
            { label: "اعضای تیم", value: "۲۴", color: "sky" },
            { label: "اسپرینت جاری", value: "۳", color: "emerald" },
            { label: "وظایف باز", value: "۴۸", color: "orange" },
          ].map((stat, index) => (
            <div key={index} className="text-center">
              <div
                className={`text-3xl font-black text-${stat.color}-600 dark:text-${stat.color}-400 mb-1`}
              >
                {stat.value}
              </div>
              <div className="text-sm text-gray-500 dark:text-gray-400">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
