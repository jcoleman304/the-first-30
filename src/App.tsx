import { Navigate, Route, Routes } from 'react-router-dom'
import { RequireAuth, RequireOnboarded } from './components/Guards'
import Splash from './screens/Splash'
import Auth from './screens/Auth'
import Onboarding from './screens/Onboarding'
import Home from './screens/Home'
import DailyMessage from './screens/DailyMessage'
import EveningInventory from './screens/EveningInventory'
import Journal from './screens/Journal'
import Emergency from './screens/Emergency'
import Milestone from './screens/Milestone'
import Story from './screens/Story'
import Settings from './screens/Settings'
import Legal from './screens/Legal'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Splash />} />
      <Route path="/auth" element={<Auth />} />
      <Route path="/legal/:doc" element={<Legal />} />

      {/* Authenticated but pre-onboarding */}
      <Route
        path="/onboarding"
        element={
          <RequireAuth>
            <Onboarding />
          </RequireAuth>
        }
      />

      {/*
        Emergency is reachable with auth only (NOT gated behind onboarding) so a person
        in crisis is never blocked by a setup step. Spec §6.
      */}
      <Route
        path="/emergency"
        element={
          <RequireAuth>
            <Emergency />
          </RequireAuth>
        }
      />

      {/* Core app — requires completed onboarding */}
      <Route
        path="/home"
        element={
          <RequireOnboarded>
            <Home />
          </RequireOnboarded>
        }
      />
      <Route
        path="/day/:day"
        element={
          <RequireOnboarded>
            <DailyMessage />
          </RequireOnboarded>
        }
      />
      <Route
        path="/inventory"
        element={
          <RequireOnboarded>
            <EveningInventory />
          </RequireOnboarded>
        }
      />
      <Route
        path="/journal"
        element={
          <RequireOnboarded>
            <Journal />
          </RequireOnboarded>
        }
      />
      <Route
        path="/milestone/:day"
        element={
          <RequireOnboarded>
            <Milestone />
          </RequireOnboarded>
        }
      />
      <Route
        path="/story"
        element={
          <RequireOnboarded>
            <Story />
          </RequireOnboarded>
        }
      />
      <Route
        path="/settings"
        element={
          <RequireOnboarded>
            <Settings />
          </RequireOnboarded>
        }
      />

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
