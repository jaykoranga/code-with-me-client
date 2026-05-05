import { Link, useNavigate } from "react-router-dom";
import { ROUTES } from "../constants/routes";
import { useAppDispatch, useAppSelector } from "../store/hooks";
import { useGetMeQuery, useLogoutMutation } from "../store/services/authApi";
import { getAuth, resetAuthState } from "../store/slices/authSlice";

function Navbar() {
  const auth = useAppSelector(getAuth);
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { isLoading, isFetching } = useGetMeQuery();
  const [logout]=useLogoutMutation()

  const isAuthBootstrapLoading = (isLoading || isFetching);
  const displayName = auth.user?.userName || auth.user?.email || "Player";

  const handleLogout = async() => {
     try {
       await logout().unwrap()
       dispatch(resetAuthState());
       navigate(ROUTES.dashboard);
     } catch (error) {
       console.log("Logout Error:", error);
       
     }
    
  };

  return (
    <nav className="border-b border-slate-800 bg-slate-950/95 text-slate-100 backdrop-blur">
      <div className="mx-auto flex w-full max-w-5xl items-center justify-between px-6 py-4">
        <Link to={ROUTES.dashboard} className="text-lg font-bold tracking-tight hover:text-cyan-300">
          CodeWithMe
        </Link>

        {isAuthBootstrapLoading ? (
          <div className="rounded-lg border border-slate-800 px-4 py-2 text-sm text-slate-400">Loading...</div>
        ) : !auth.isLoggedIn ? (
          <div className="flex gap-3">
            <Link
              to={ROUTES.signIn}
              className="rounded-lg border border-slate-700 px-4 py-2 text-sm font-semibold hover:border-slate-500"
            >
              Sign Up
            </Link>
            <Link
              to={ROUTES.login}
              className="rounded-lg bg-cyan-500 px-4 py-2 text-sm font-semibold text-slate-950 hover:bg-cyan-400"
            >
              Login
            </Link>
          </div>
        ) : (
          <div className="flex items-center gap-3">
            <span className="text-sm text-slate-300">{displayName}</span>
            <button
              type="button"
              onClick={handleLogout}
              className="rounded-lg border border-slate-700 px-4 py-2 text-sm font-semibold hover:border-slate-500"
            >
              Logout
            </button>
          </div>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
