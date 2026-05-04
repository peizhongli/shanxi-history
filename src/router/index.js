import { createMemoryHistory, createRouter } from "vue-router";
import Entry from "../pages/Entry.vue";
import Activity from "../pages/Activity.vue";
import List from "../pages/List.vue";
import Details from "../pages/Details.vue";

const routes = [
  { path: "/", component: Entry },
  { path: "/activity", component: Activity },
  { path: "/list", component: List },
  { path: "/activity/:id", component: Details },
];

const router = createRouter({
  history: createMemoryHistory(),
  routes,
});

export default router;
