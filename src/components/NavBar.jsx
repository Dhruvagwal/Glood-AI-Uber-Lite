import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import { Button } from "./ui/button.jsx";

export default function NavBar(){
  const { user, signout } = useAuth();
  const nav = useNavigate();
  return (
    <header className="sticky top-0 z-10 border-b bg-white/70 backdrop-blur">
      <div className="mx-auto flex max-w-3xl items-center justify-between p-3">
        <Link to="/" className="font-semibold">Uber-Lite</Link>
        <div className="flex items-center gap-2">
          {user ? (
            <>
              <span className="text-sm text-gray-600">{user.role} • {user.email} • ₹{user.wallet ?? 0}</span>
              <Button variant="outline" onClick={()=>{ signout(); nav("/"); }}>Sign out</Button>
            </>
          ) : (
            <>
              <Link to="/customer/auth"><Button variant="outline">Customer</Button></Link>
              <Link to="/driver/auth"><Button>Driver</Button></Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
