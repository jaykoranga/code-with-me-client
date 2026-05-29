import { BrowserRouter, Navigate, Route, Routes, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar";
import { ROUTES } from "./constants/routes";
import DashboardPage from "./pages/dashboard/Dashboard";
import LoginPage from "./pages/Login";
import SignInPage from "./pages/SignIn";
import LobbyPage from "./pages/Lobby";
import BattlePage from "./pages/battle/Battle";
import { useGetMeQuery } from "./store/services/authApi";
import { useEffect } from "react";
import { useAppDispatch } from "./store/hooks";
import { setAuthSession, STATUS } from "./store/slices/authSlice";

function AppContent() {
  const dispatch = useAppDispatch();
  const { data } = useGetMeQuery();
  const location = useLocation();

  useEffect(() => {
    if (data) {
      dispatch(
        setAuthSession({
          user: {
            id: data.user.id,
            email: data.user.email,
            userName: data.user.userName || "",
            about: data.user.about,
            profilePic: data.user.profilePicture,
            totalMatch: data.user.totalMatchesPlayed,
            wins: data.user.wins,
            loss: data.user.losses,
          },
          isLoggedIn: true,
          status: STATUS.SUCCESS,
        }),
      );
    }
  }, [data, dispatch]);

  // Hide the global Navbar on the battle page
  const showNavbar = !location.pathname.startsWith("/battle/");

  return (
    <>
      {showNavbar && <Navbar />}
      <Routes>
        <Route path={ROUTES.dashboard} element={<DashboardPage />} />
        <Route path={ROUTES.signIn} element={<SignInPage />} />
        <Route path={ROUTES.login} element={<LoginPage />} />
        <Route path={ROUTES.lobby} element={<LobbyPage />} />
        <Route path={ROUTES.battle} element={<BattlePage />} />
        <Route path="*" element={<Navigate to={ROUTES.dashboard} replace />} />
      </Routes>
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}

export default App;
