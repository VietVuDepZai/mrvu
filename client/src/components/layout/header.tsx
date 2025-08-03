import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Menu, Search, Bell, Plus } from "lucide-react";

interface HeaderProps {
  onMenuClick: () => void;
}

const getPageTitle = (pathname: string) => {
  switch (pathname) {
    case "/":
      return "Dashboard";
    case "/orders":
      return "Orders";
    case "/customers":
      return "Customers";
    case "/users":
      return "Users & Staff";
    case "/assignments":
      return "Work Assignments";
    case "/branches":
      return "Branches & Regions";
    default:
      return "Dashboard";
  }
};

export default function Header({ onMenuClick }: HeaderProps) {
  const [location] = useLocation();
  const pageTitle = getPageTitle(location);

  return (
    <header className="bg-white shadow-sm border-b border-gray-200 px-6 py-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <Button
            variant="ghost"
            size="sm"
            className="lg:hidden"
            onClick={onMenuClick}
          >
            <Menu className="text-xl" />
          </Button>
          <h2 className="text-2xl font-bold text-gray-900">{pageTitle}</h2>
        </div>
        
        <div className="flex items-center space-x-4">
          {/* Search Bar */}
          <div className="relative hidden md:block">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search className="text-gray-400" />
            </div>
            <Input
              type="text"
              placeholder="Search orders, customers..."
              className="w-80 pl-10"
            />
          </div>
          
          {/* Notifications */}
          <Button variant="ghost" size="sm" className="relative">
            <Bell className="text-xl" />
            <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">
              3
            </span>
          </Button>
          
          {/* Quick Actions */}
          <Button className="flex items-center space-x-2">
            <Plus className="w-4 h-4" />
            <span>New Order</span>
          </Button>
        </div>
      </div>
    </header>
  );
}
