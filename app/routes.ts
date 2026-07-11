import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [


  index("routes/home.tsx"),
  
  // simple table
  route('users-table', 'routes/simple-table/users-table.tsx'),
  route('recipes-table', 'routes/simple-table/recipes-table.tsx'),

  // data table
  route('user-data', 'routes/data-table/user-data.tsx'),
  route('user-directory','routes/data-table/user-directory.tsx'),











] satisfies RouteConfig;
