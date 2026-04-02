import { createBrowserRouter } from "react-router";
import { Layout } from "./components/Layout";
import { Home } from "./components/pages/Home";
import { RecordingScreen } from "./components/pages/RecordingScreen";
import { EntryReview } from "./components/pages/EntryReview";
import { Journal } from "./components/pages/Journal";
import { ViewEntry } from "./components/pages/ViewEntry";
import { Profile } from "./components/pages/Profile";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Layout,
    children: [
      { index: true, Component: Home },
      { path: "recording", Component: RecordingScreen },
      { path: "entry-review", Component: EntryReview },
      { path: "journal", Component: Journal },
      { path: "journal/:id", Component: ViewEntry },
      { path: "profile", Component: Profile },
    ],
  },
]);
