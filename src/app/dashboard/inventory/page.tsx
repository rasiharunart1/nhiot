import { formatCurrency } from "@/lib/utils";

const inventory = [
  { item: "ESP32 DevKit", category: "Microcontroller", stock: 18, minimum: 10, price: 85000, supplier: "Tokopedia Supplier" },
  { item: "DHT22 Sensor", category: "Sensor", stock: 7, minimum: 12, price: 42000, supplier: "Local Lab" },
  { item: "Relay 4 Channel", category: "Relay", stock: 11, minimum: 8, price: 56000, supplier: "ElectroMart" },
  { item: "Custom PCB v2", category: "PCB", stock: 24, minimum: 20, price: 31000, supplier: "PCB House" },
];

export default function InventoryPage() {
  return (
    <div className="glass-card rounded-3xl p-6">
      <p className="text-sm uppercase tracking-[0.25em] text-cyan-300">Inventory</p>
      <h1 className="mt-3 text-3xl font-black text-white">Component Stock</h1>
      <div className="mt-6 overflow-x-auto">
        <table className="w-full min-w-[720px] text-left text-sm">
          <thead className="text-slate-300"><tr><th className="py-3">Item</th><th>Category</th><th>Stock</th><th>Min</th><th>Price</th><th>Supplier</th></tr></thead>
          <tbody className="divide-y divide-white/10">
            {inventory.map((item) => (<tr key={item.item}><td className="py-4 font-bold text-white">{item.item}</td><td>{item.category}</td><td className={item.stock < item.minimum ? "text-amber-200" : "text-cyan-200"}>{item.stock}</td><td>{item.minimum}</td><td>{formatCurrency(item.price)}</td><td>{item.supplier}</td></tr>))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
