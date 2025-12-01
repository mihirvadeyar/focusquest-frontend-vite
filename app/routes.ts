import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [index("routes/HomePage.tsx"), route( "/tasks", "routes/TasksPage.tsx"),route( "/dashboard", "routes/DashboardPage.tsx")] satisfies RouteConfig;