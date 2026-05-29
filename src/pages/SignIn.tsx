import { Link } from "react-router-dom";
import { ROUTES } from "../constants/routes";
import { useState } from "react";
import { useRegisterMutation } from "../store/services/authApi";
import { useNavigate } from "react-router-dom";
import { useAppDispatch } from "../store/hooks";
import { setAuthSession, STATUS } from "../store/slices/authSlice";

function SignInPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  const [register, { isLoading }] = useRegisterMutation();
  const navigate = useNavigate();
  const dispatch = useAppDispatch();

  const handleSubmit = async () => {
    try {
      setErrorMsg("");
      if (!email || !password) {
        setErrorMsg("Email and password cannot be empty");
        return;
      }

      const response = await register({ email, password }).unwrap();

      dispatch(
        setAuthSession({
          user: {
            id: response.user.id,
            email: response.user.email,
            userName: response.user.userName || "",
            about: response.user.about,
            profilePic: response.user.profilePicture,
            totalMatch: response.user.totalMatchesPlayed,
            wins: response.user.wins,
            loss: response.user.losses,
          },
          isLoggedIn: true,
          status: STATUS.SUCCESS,
        }),
      );

      navigate(ROUTES.dashboard);
    } catch (err: any) {
      console.error("Signup Error:", err);
      if (err.status === "FETCH_ERROR") {
        setErrorMsg("Unable to connect to the server. Please check if the backend server is running.");
      } else if (err.data?.message) {
        setErrorMsg(err.data.message);
      } else {
        setErrorMsg("Registration failed. Please try again.");
      }
    } finally {
      setPassword(""); // only clear password to let user retry easily
    }
  };

  return (
    <main className="min-h-screen bg-slate-950 px-6 py-10 text-slate-100">
      <div className="mx-auto w-full max-w-md rounded-2xl border border-slate-800 bg-slate-900 p-8 shadow-xl">
        <h1 className="mb-2 text-2xl font-bold">Sign In</h1>
        <p className="mb-6 text-sm text-slate-400">Create your account to continue.</p>

        {errorMsg && (
          <div className="mb-4 rounded-xl border border-rose-500/20 bg-rose-500/10 p-4 text-sm text-rose-400">
            <div className="flex items-start gap-2.5">
              <svg className="mt-0.5 h-5 w-5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
              <span>{errorMsg}</span>
            </div>
          </div>
        )}

        <div className="space-y-4">
          {/* <label className="block text-sm font-medium">
            Username
            <input
              value={userName}
              onChange={(e) => setUserName(e.target.value)}
              className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2"
              type="text"
            />
          </label> */}
          <label className="block text-sm font-medium">
            Email
            <input
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2"
              type="email"
            />
          </label>
          <label className="block text-sm font-medium">
            Password
            <input
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2"
              type="password"
            />
          </label>

          <button
            type="button"
            className="w-full rounded-lg bg-cyan-500 px-4 py-2.5 font-semibold text-slate-950 hover:bg-cyan-400 disabled:cursor-not-allowed disabled:opacity-70"
            onClick={handleSubmit}
            disabled={isLoading}
          >
            {isLoading ? "Signing up..." : "Sign In"}
          </button>
        </div>

        <p className="mt-6 text-sm text-slate-400">
          Already have an account?{" "}
          <Link to={ROUTES.login} className="text-cyan-400 hover:text-cyan-300">
            Login
          </Link>
        </p>
        <p className="mt-2 text-sm text-slate-400">
          <Link to={ROUTES.dashboard} className="hover:text-slate-200">
            Back to dashboard
          </Link>
        </p>
      </div>
    </main>
  );
}

export default SignInPage;
