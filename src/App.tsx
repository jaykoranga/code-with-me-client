import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import Navbar from "./components/Navbar";
import { ROUTES } from "./constants/routes";
import DashboardPage from "./pages/dashboard/Dashboard";
import LoginPage from "./pages/Login";
import SignInPage from "./pages/SignIn";
import { useGetMeQuery } from "./store/services/authApi";
import { useEffect } from "react";
import { useAppDispatch } from "./store/hooks";
import { setAuthSession, STATUS } from "./store/slices/authSlice";

function App() {
  const dispatch=useAppDispatch()
 
  const {data}=useGetMeQuery()
  useEffect(()=>{
      if(data){
         dispatch(
             setAuthSession({
               user: {
                 email: data.user.email,
                 userName:  data.user.userName || "",
                 about: data.user.about,
                 profilePic: data.user.profilePicture,
                 totalMatch: data.user.totalMatchesPlayed,
                 wins: data.user.wins,
                 loss: data.user.losses,
               },
               isLoggedIn:true,
               status: STATUS.SUCCESS,
             }),
           );
      }
   
  },[data,dispatch])
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path={ROUTES.dashboard} element={<DashboardPage />} />
        <Route path={ROUTES.signIn} element={<SignInPage />} />
        <Route path={ROUTES.login} element={<LoginPage />} />
        <Route path="*" element={<Navigate to={ROUTES.dashboard} replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
