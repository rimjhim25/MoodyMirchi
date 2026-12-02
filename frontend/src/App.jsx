
import {
  BrowserRouter,
  Routes,
  Route
} from "react-router-dom";

import { MotionConfig } from "framer-motion";

// Context
import { AuthProvider } from "./context/AuthContext";

// Layouts
import PublicLayout from "./layouts/PublicLayout";
import AuthLayout from "./layouts/AuthLayout";

// Route guards
import ProtectedRoute from "./routes/ProtectedRoute";
import GuestRoute from "./routes/GuestRoute";
import OnboardingRoute from "./routes/OnboardingRoute";

// Pages
import Landing from "./pages/Landing/Landing";
import Register from "./pages/Register/Register";
import Login from "./pages/Login/Login";
import TemporaryPage from "./pages/Temporary/TemporaryPage";

function App() {

  return (
    <MotionConfig reducedMotion="user">

      <BrowserRouter>

        <AuthProvider>

          <Routes>

            {/* PUBLIC ROUTES */}

            <Route element={<PublicLayout />}>

              <Route
                path="/"
                element={<Landing />}
              />

            </Route>

            {/* GUEST ROUTES */}

            <Route element={<GuestRoute />}>

              <Route element={<AuthLayout />}>

                <Route
                  path="/register"
                  element={<Register />}
                />

                <Route
                  path="/login"
                  element={<Login />}
                />

              </Route>

            </Route>

            {/* PROTECTED ROUTES */}

            <Route element={<ProtectedRoute />}>

              {/* Incomplete onboarding */}

              <Route
                element={
                  <OnboardingRoute
                    requireOnboarded={false}
                  />
                }
              >

                <Route
                  path="/onboarding"
                  element={
                    <TemporaryPage
                      type="onboarding"
                    />
                  }
                />

              </Route>

              {/* Completed onboarding */}

              <Route
                element={<OnboardingRoute />}
              >

                <Route
                  path="/dashboard"
                  element={
                    <TemporaryPage
                      type="dashboard"
                    />
                  }
                />

              </Route>

            </Route>

          </Routes>

        </AuthProvider>

      </BrowserRouter>

    </MotionConfig>
  );
}

export default App;