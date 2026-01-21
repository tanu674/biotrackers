
import Navbar from "../components/Navbar";

export default function Profile() {
  return (
    <div>
      <Navbar />
      <div className="p-6">
        <h1 className="text-3xl font-bold mb-4">Profile</h1>
        <p className="bg-white p-4 rounded shadow">User profile details go here.</p>
      </div>
    </div>
  );
}
