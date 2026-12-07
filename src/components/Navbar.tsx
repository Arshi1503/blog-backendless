import { useAuth } from "@/stores/useAuth";
import { Button } from "./ui/button";
import { Link } from "react-router";

function Navbar() {
    const { user, logout } = useAuth();
  return (
    <div className="container mx-auto p-4 flex justify-between items-center border border-black mt-4 rounded-xl">
      <p className="font-bold text-2xl">BlogHub</p>

      {user ? (
        <div className="flex items-center gap-4">
          <p>{user?.name}</p>
          <Button variant="destructive" onClick={logout}>
            Log Out
          </Button>
        </div>
      ) : (
        <Link to="/login">
          <Button variant="outline">Login</Button>
        </Link>
      )}
    </div>
  );
}

export default Navbar;
