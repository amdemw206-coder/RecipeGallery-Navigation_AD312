import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
  index("routes/home.tsx"),            // Maps to /
  route("gallery", "routes/gallery.jsx"), // Maps to /gallery
  route("recipe/:id", "routes/recipe.$id.jsx"), // Maps to /recipe/:id
] satisfies RouteConfig;