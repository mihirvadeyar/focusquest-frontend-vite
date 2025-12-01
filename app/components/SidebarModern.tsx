import {
  LayoutDashboard,
  CheckSquare,
  Calendar,
  BarChart3,
  Settings,
  User,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { Button } from "./ui/button";
import { cn } from "./ui/utils";
import { useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

  interface SidebarProps {
    isCollapsed: boolean;
    onToggle: () => void;
  }

  const navigationItems = [
    { icon: LayoutDashboard, label: "Dashboard", page: "/dashboard" },
    { icon: CheckSquare, label: "Tasks", page: "/tasks" },
    { icon: Calendar, label: "About", page: "/" },
    { icon: BarChart3, label: "Analytics", page: "/" },
    { icon: User, label: "Profile", page: "/" },
    { icon: Settings, label: "Settings", page: "/" },
  ];

  
  export default function Sidebar({ isCollapsed, onToggle }: SidebarProps) {
    const navigate = useNavigate();
    const location = useLocation();
    const { token, setToken } = useAuth();

    const handleLogout = (): void => {
    setToken(null);
    };
    return (
      <div
        className={cn(
          "relative h-full bg-slate-900 text-white transition-all duration-300 ease-in-out flex flex-col",
          isCollapsed ? "w-20" : "w-64"
        )}
      >
        {/* Logo/Header */}
        <div className="h-16 flex items-center justify-between px-6 border-b border-slate-800">
          {!isCollapsed && (
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                <CheckSquare className="h-5 w-5" />
              </div>
              <span className="font-semibold">FocusQuest</span>
            </div>
          )}
          {isCollapsed && (
            <div className="w-full flex justify-center">
              <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                <CheckSquare className="h-5 w-5" />
              </div>
            </div>
          )}
        </div>

        {/* Navigation Items */}
        <nav className="flex-1 px-3 py-4 space-y-1 overflow-visible">
          {navigationItems.map((item, index) => {
            const isActive =
              item.page === "/" ? location.pathname === "/" : location.pathname.startsWith(item.page);
            return (
              <button
                key={index}
                className={cn(
                  "w-full flex items-center gap-3 px-3 py-3 rounded-lg transition-all duration-200 mx-2",
                  isActive
                    ? "bg-gradient-to-br from-blue-700 to-purple-800 text-white shadow-lg shadow-blue-600/50 rounded-xl ring-1 ring-blue-400/25"
                    : "text-slate-400 hover:bg-slate-800 hover:text-white"
                )}
                onClick={() => navigate(item.page)}
                style={isActive ? { borderRadius: "0.75rem" } : undefined}
              >
                <item.icon className="h-5 w-5 shrink-0" />
                {!isCollapsed && <span className="text-sm">{item.label}</span>}
              </button>
            );
          })}
          <Button
            variant="secondary"
            className={cn(
              "w-full flex items-center gap-3 px-3 py-3 rounded-lg transition-all duration-200 mx-2 mt-4",
              "text-slate-400 hover:bg-slate-800 hover:text-white"
            )}
            onClick={handleLogout}
          >
            <Settings className="h-5 w-5 shrink-0" />
            {!isCollapsed && <span className="text-sm">Logout</span>}
          </Button>
        </nav>

        {/* Toggle Button */}
        <div className="p-3 border-t border-slate-800">
          <Button
            variant="ghost"
            size="sm"
            onClick={onToggle}
            className={cn(
              "w-full hover:bg-slate-800 text-slate-400 hover:text-white",
              isCollapsed && "justify-center"
            )}
          >
            {isCollapsed ? (
              <ChevronRight className="h-5 w-5" />
            ) : (
              <>
                <ChevronLeft className="h-5 w-5" />
                <span className="ml-2">Collapse</span>
              </>
            )}
          </Button>
        </div>
      </div>
    );
  }

