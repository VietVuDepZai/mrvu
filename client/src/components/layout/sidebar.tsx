import { Link, useLocation } from "wouter";
import { cn } from "@/lib/utils";
import {
  ChartLine,
  Home,
  ShoppingCart,
  Users,
  Bus,
  ListTodo,
  Building,
  ChartBar,
  Download,
  User,
  LogOut
} from "lucide-react";

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

const navigation = [
  { name: "Trang chủ", href: "/", icon: Home },
  { name: "Đơn hàng", href: "/orders", icon: ShoppingCart },
  { name: "Khách hàng", href: "/customers", icon: Users },
  { name: "Người dùng", href: "/users", icon: Bus },
  { name: "Phân công công việc", href: "/assignments", icon: ListTodo },
  { name: "Chi nhánh & Khu vực", href: "/branches", icon: Building },
];

const analyticsNav = [
  { name: "Báo cáo", href: "/reports", icon: ChartBar },
  { name: "Xuất dữ liệu", href: "/export", icon: Download },
];

export default function Sidebar({ isOpen, onClose }: SidebarProps) {
  const [location] = useLocation();

  return (
    <>
      <aside className={cn(
        "w-64 bg-white shadow-lg flex-shrink-0 flex flex-col transition-transform duration-300 ease-in-out",
        "lg:translate-x-0 lg:static lg:inset-0",
        isOpen ? "translate-x-0" : "-translate-x-full",
        "fixed inset-y-0 left-0 z-50 lg:z-auto"
      )}>
        {/* Logo Section */}
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
              <ChartLine className="text-white text-lg" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-900">MrVu CRM</h1>
              <p className="text-xs text-gray-500">Quản lý doanh nghiệp</p>
            </div>
          </div>
        </div>

        {/* Navigation Menu */}
        <nav className="flex-1 p-4 space-y-2">
          <div className="space-y-1">
            {navigation.map((item) => {
              const isActive = location === item.href;
              const Icon = item.icon;
              
              return (
                <Link key={item.name} href={item.href}>
                  <div
                    className={cn(
                      "flex items-center px-3 py-2 text-sm font-medium rounded-lg transition-colors",
                      isActive
                        ? "bg-primary text-white"
                        : "text-gray-700 hover:bg-gray-100"
                    )}
                    onClick={onClose}
                  >
                    <Icon className="w-5 h-5 mr-3" />
                    {item.name}
                    {item.name === "Orders" && (
                      <span className="ml-auto bg-primary text-white text-xs px-2 py-1 rounded-full">
                        24
                      </span>
                    )}
                  </div>
                </Link>
              );
            })}
          </div>

          <div className="pt-4 mt-4 border-t border-gray-200">
            <p className="px-3 text-xs font-semibold text-gray-400 uppercase tracking-wide">Analytics</p>
            <div className="mt-2 space-y-1">
              {analyticsNav.map((item) => {
                const Icon = item.icon;
                
                return (
                  <Link key={item.name} href={item.href}>
                    <div
                      className="flex items-center px-3 py-2 text-sm font-medium text-gray-700 rounded-lg hover:bg-gray-100 transition-colors"
                      onClick={onClose}
                    >
                      <Icon className="w-5 h-5 mr-3" />
                      {item.name}
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </nav>

        {/* User Profile Section */}
        <div className="p-4 border-t border-gray-200">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-gray-300 rounded-full flex items-center justify-center">
              <User className="text-gray-600 text-sm" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-gray-900 truncate">Admin User</p>
              <p className="text-xs text-gray-500 truncate">System Administrator</p>
            </div>
            <button className="text-gray-400 hover:text-gray-600">
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </aside>
    </>
  );
}
