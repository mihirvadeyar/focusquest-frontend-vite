import React from "react";

interface MenuItemProps {
    icon: React.ReactNode;
    label: string;
    collapsed: boolean;
    active?: boolean;
}

// Custom modern menu item
const MenuItem: React.FC<MenuItemProps> = ({ icon, label, collapsed, active = false }) => {
  return (
    <div
      className={`
        flex items-center 
        gap-4 
        px-4 py-3 
        my-1 
        rounded-xl 
        cursor-pointer 
        transition-all 
        duration-200
        group
        ${active 
          ? "bg-indigo-600 text-white shadow-sm" 
          : "text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800"
        }
      `}
    >
      <span className={`${active ? "text-white" : "text-gray-500"} transition`}>
        {icon}
      </span>

      {!collapsed && (
        <span className="font-medium">{label}</span>
      )}
    </div>
  );
}

export default MenuItem;