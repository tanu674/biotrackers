
import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="bg-blue-600 text-white p-4 flex justify-between">
      <div className="font-bold text-xl">BioTrack</div>
      <div className="space-x-4">
        <Link to="/dashboard">Dashboard</Link>
        <Link to="/waste-log">Log Waste</Link>
        <Link to="/reports">Reports</Link>
        <Link to="/profile">Profile</Link>
      </div>
    </nav>
  );
}
