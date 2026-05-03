import { useState } from "react";
import { Link } from "react-router-dom";
import { ROUTES } from "../constants/routes";
import { useLoginMutation } from "../store/services/authApi";
import { useNavigate } from "react-router-dom";
import { useAppDispatch } from "../store/hooks";
import { setAuthSession, STATUS } from "../store/slices/authSlice";
function LoginPage() {
  //RTK query for login
  const [login, { isLoading }] = useLoginMutation();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate=useNavigate()

  const dispatch = useAppDispatch();

  const handleSubmit = async () => {
    try {
      
      if (!email || !password) {
        alert("email password cannot be empty");
        throw new Error("email password cannot be empty");
      }

      const body = { email, password };
      const response = await login(body).unwrap();
      
      dispatch(
        setAuthSession({
          
          user: {
            email: response.user.email,
            userName: response.user.userName,
            about: response.user.about,
            profilePic: response.user.profilePicture,
            totalMatch: response.user.totalMatchesPlayed,
            wins: response.user.wins,
            loss: response.user.losses,
          },
          isLoggedIn:true,
          status: STATUS.SUCCESS,
        }),
      );


        //navigate to dashboard
        navigate(ROUTES.dashboard)
     
    } 
    catch (error) {
      console.error("Login Error:",error);
      return
    }
    finally{
      setEmail("")
      setPassword("")
    }
  };

  // if (isError) {
  //   console.log(error);
  //   alert("some login error ");
  // }

  return (
    <main className="min-h-screen bg-slate-950 px-6 py-10 text-slate-100">
      <div className="mx-auto w-full max-w-md rounded-2xl border border-slate-800 bg-slate-900 p-8 shadow-xl">
        <h1 className="mb-2 text-2xl font-bold">Login</h1>
        <p className="mb-6 text-sm text-slate-400">Welcome back.</p>

        <div  className="space-y-4">
          <label className="block text-sm font-medium">
            Email
            <input
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
              }}
              className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2"
              type="email"
            />
          </label>
          <label className="block text-sm font-medium">
            Password
            <input
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
              }}
              className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2"
              type="password"
            />
          </label>

          <button
            onClick={handleSubmit}
            disabled={isLoading}
            className="w-full rounded-lg bg-cyan-500 px-4 py-2.5 font-semibold text-slate-950 hover:bg-cyan-400"
          >
            {isLoading ? "Logging in..." : "Login"}
          </button>
        </div>

        <p className="mt-6 text-sm text-slate-400">
          New here?{" "}
          <Link
            to={ROUTES.signIn}
            className="text-cyan-400 hover:text-cyan-300"
          >
            Sign In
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

export default LoginPage;
