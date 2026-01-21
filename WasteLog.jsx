
import Navbar from "../components/Navbar";
import { useState } from "react";
import WasteTable from "../components/WasteTable";

export default function WasteLog() {
  const [wasteList, setWasteList] = useState([]);
  const [formData, setFormData] = useState({ type: "", quantity: "", source: "", risk: "" });

  const handleSubmit = (e) => {
    e.preventDefault();
    const newItem = { ...formData, id: wasteList.length + 1 };
    setWasteList([...wasteList, newItem]);
    setFormData({ type: "", quantity: "", source: "", risk: "" });
  };

  return (
    <div>
      <Navbar />
      <div className="p-6">
        <h1 className="text-3xl font-bold mb-4">Log Waste</h1>
        <form onSubmit={handleSubmit} className="bg-white p-4 rounded shadow mb-6 grid grid-cols-2 gap-4">
          <input type="text" placeholder="Type" value={formData.type} onChange={(e) => setFormData({ ...formData, type: e.target.value })} className="p-2 border rounded" required />
          <input type="number" placeholder="Quantity" value={formData.quantity} onChange={(e) => setFormData({ ...formData, quantity: e.target.value })} className="p-2 border rounded" required />
          <input type="text" placeholder="Source" value={formData.source} onChange={(e) => setFormData({ ...formData, source: e.target.value })} className="p-2 border rounded" required />
          <input type="text" placeholder="Risk Level" value={formData.risk} onChange={(e) => setFormData({ ...formData, risk: e.target.value })} className="p-2 border rounded" required />
          <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded col-span-2">Add Waste</button>
        </form>
        <WasteTable wasteList={wasteList} />
      </div>
    </div>
  );
}
