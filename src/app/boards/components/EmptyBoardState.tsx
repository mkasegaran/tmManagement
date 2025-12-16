"use client";

import { LayoutGrid, Sparkles, Zap, Target } from "lucide-react";
import { Button } from "@/src/components/ui/button";

interface EmptyBoardStateProps {
  hasProject: boolean;
  onCreateBoard?: () => void;
}

export default function EmptyBoardState({
  hasProject,
  onCreateBoard,
}: EmptyBoardStateProps) {
  if (!hasProject) {
    return (
      <div className="flex-1 flex items-center justify-center p-8">
        <div className="text-center max-w-md">
          {/* Animated Icon */}
          <div className="relative mb-8">
            <div className="w-24 h-24 mx-auto rounded-3xl bg-gradient-to-br from-indigo-100 to-purple-100 dark:from-indigo-900/30 dark:to-purple-900/30 flex items-center justify-center">
              <Target className="w-12 h-12 text-indigo-500" />
            </div>
            <div className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-amber-100 dark:bg-amber-900/30 flex items-center justify-center animate-bounce">
              <Sparkles className="w-4 h-4 text-amber-500" />
            </div>
          </div>

          <h2 className="text-2xl font-black text-gray-800 dark:text-white mb-3">
            ابتدا یک پروژه انتخاب کنید
          </h2>
          <p className="text-gray-500 dark:text-gray-400 mb-6 leading-relaxed">
            برای مشاهده و مدیریت بردهای کانبان، لطفاً یک پروژه از لیست بالا
            انتخاب کنید
          </p>

          {/* Features */}
          <div className="flex items-center justify-center gap-6 text-xs text-gray-400 dark:text-gray-500">
            <div className="flex items-center gap-1.5">
              <LayoutGrid className="w-4 h-4" />
              <span>بردهای کانبان</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Zap className="w-4 h-4" />
              <span>مدیریت تسک</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 flex items-center justify-center p-8">
      <div className="text-center max-w-md">
        {/* Animated Icon */}
        <div className="relative mb-8">
          <div className="w-24 h-24 mx-auto rounded-3xl bg-gradient-to-br from-violet-100 to-indigo-100 dark:from-violet-900/30 dark:to-indigo-900/30 flex items-center justify-center animate-pulse">
            <LayoutGrid className="w-12 h-12 text-violet-500" />
          </div>
          <div className="absolute -bottom-2 -left-2 w-10 h-10 rounded-xl bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center">
            <Zap className="w-5 h-5 text-emerald-500" />
          </div>
        </div>

        <h2 className="text-2xl font-black text-gray-800 dark:text-white mb-3">
          هنوز بردی وجود ندارد
        </h2>
        <p className="text-gray-500 dark:text-gray-400 mb-8 leading-relaxed">
          برای این پروژه هیچ برد کانبانی ایجاد نشده است.
          <br />
          اولین برد خود را بسازید و شروع به مدیریت تسک‌ها کنید
        </p>

        <Button
          onClick={onCreateBoard}
          className="h-12 px-8 bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-700 hover:to-indigo-700 text-white rounded-xl font-bold shadow-lg shadow-violet-500/20 hover:shadow-violet-500/40 hover:-translate-y-0.5 active:translate-y-0 transition-all"
        >
          <LayoutGrid className="w-5 h-5 ml-2" />
          ایجاد اولین برد
        </Button>

        {/* Hints */}
        <div className="mt-8 pt-8 border-t border-gray-200 dark:border-gray-700">
          <p className="text-xs text-gray-400 dark:text-gray-500 mb-4">
            با ایجاد برد می‌توانید:
          </p>
          <div className="grid grid-cols-2 gap-3">
            <div className="p-3 rounded-xl bg-gray-50 dark:bg-gray-800/50 text-right">
              <div className="text-sm font-bold text-gray-700 dark:text-gray-200 mb-1">
                ستون‌های سفارشی
              </div>
              <div className="text-xs text-gray-500 dark:text-gray-400">
                ستون‌های متناسب با فرآیند کاری خود بسازید
              </div>
            </div>
            <div className="p-3 rounded-xl bg-gray-50 dark:bg-gray-800/50 text-right">
              <div className="text-sm font-bold text-gray-700 dark:text-gray-200 mb-1">
                Drag & Drop
              </div>
              <div className="text-xs text-gray-500 dark:text-gray-400">
                تسک‌ها را بین ستون‌ها جابجا کنید
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
