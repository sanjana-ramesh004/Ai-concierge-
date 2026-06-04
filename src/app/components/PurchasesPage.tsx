import { motion } from 'motion/react';
import { ShoppingBag, Package, CreditCard, ArrowLeft, Smartphone, Wifi, Headphones } from 'lucide-react';
import { Link } from 'react-router';

export default function PurchasesPage() {
  const purchases = [
    {
      id: 1,
      icon: Smartphone,
      name: "iPhone 15 Pro",
      type: "Device",
      price: "$999.00",
      date: "May 20, 2026",
      orderId: "VZ-458392",
      status: "Delivered",
      description: "256GB, Titanium Blue"
    },
    {
      id: 2,
      icon: Wifi,
      name: "Unlimited Plus Plan Upgrade",
      type: "Service Plan",
      price: "$80.00/mo",
      date: "April 12, 2026",
      orderId: "Service Plan",
      status: "Active",
      description: "Unlimited data, talk & text"
    },
    {
      id: 3,
      icon: Headphones,
      name: "Wireless Charger",
      type: "Accessory",
      price: "$49.99",
      date: "March 28, 2026",
      orderId: "VZ-447281",
      status: "Delivered",
      description: "Fast charging pad"
    },
    {
      id: 4,
      icon: Package,
      name: "Phone Case & Screen Protector",
      type: "Accessory",
      price: "$39.99",
      date: "March 28, 2026",
      orderId: "VZ-447282",
      status: "Delivered",
      description: "Premium protection bundle"
    },
    {
      id: 5,
      icon: Smartphone,
      name: "iPad Air",
      type: "Device",
      price: "$599.00",
      date: "February 14, 2026",
      orderId: "VZ-438291",
      status: "Delivered",
      description: "64GB, Space Gray"
    },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Delivered':
        return 'bg-green-500/20 border-green-500/30 text-green-400';
      case 'Active':
        return 'bg-blue-500/20 border-blue-500/30 text-blue-400';
      case 'Shipped':
        return 'bg-yellow-500/20 border-yellow-500/30 text-yellow-400';
      default:
        return 'bg-white/20 border-white/30 text-white';
    }
  };

  return (
    <div className="w-full max-w-4xl h-full flex flex-col px-6 py-8 overflow-y-auto">
      <Link
        to="/"
        className="flex items-center gap-2 text-white/70 hover:text-white mb-6 transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        <span className="text-sm">Back to Chat</span>
      </Link>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="space-y-6"
      >
        <div className="flex items-center gap-4 mb-8">
          <div className="p-4 rounded-2xl bg-gradient-to-br from-pink-500 to-rose-500">
            <ShoppingBag className="w-8 h-8 text-white" />
          </div>
          <div>
            <h1 className="text-3xl font-semibold text-white">Previous Purchases</h1>
            <p className="text-white/60 text-sm">Your order and purchase history</p>
          </div>
        </div>

        {/* Summary Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-4">
            <div className="flex items-center gap-2 mb-2">
              <Package className="w-4 h-4 text-white/70" />
              <div className="text-xs text-white/60">Total Orders</div>
            </div>
            <div className="text-2xl font-semibold text-white">12</div>
            <div className="text-xs text-white/60 mt-1">Lifetime purchases</div>
          </div>

          <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-4">
            <div className="flex items-center gap-2 mb-2">
              <CreditCard className="w-4 h-4 text-white/70" />
              <div className="text-xs text-white/60">Total Spent</div>
            </div>
            <div className="text-2xl font-semibold text-white">$3,247</div>
            <div className="text-xs text-white/60 mt-1">Since 2020</div>
          </div>

          <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-4">
            <div className="flex items-center gap-2 mb-2">
              <Smartphone className="w-4 h-4 text-white/70" />
              <div className="text-xs text-white/60">Devices Owned</div>
            </div>
            <div className="text-2xl font-semibold text-white">4</div>
            <div className="text-xs text-white/60 mt-1">Active devices</div>
          </div>
        </div>

        {/* Purchase List */}
        <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-6">
          <h2 className="text-xl font-semibold text-white mb-4">Order History</h2>

          <div className="space-y-3">
            {purchases.map((purchase) => {
              const Icon = purchase.icon;
              return (
                <div
                  key={purchase.id}
                  className="flex items-start justify-between p-4 bg-white/5 rounded-xl border border-white/10 hover:bg-white/10 transition-colors"
                >
                  <div className="flex items-start gap-4 flex-1">
                    <div className="p-3 rounded-xl bg-white/10">
                      <Icon className="w-5 h-5 text-white" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-start justify-between mb-1">
                        <div>
                          <div className="text-white font-semibold">{purchase.name}</div>
                          <div className="text-xs text-white/50">{purchase.type}</div>
                        </div>
                        <div className={`text-xs px-3 py-1 rounded-full border ${getStatusColor(purchase.status)}`}>
                          {purchase.status}
                        </div>
                      </div>
                      <div className="text-sm text-white/60 mb-2">{purchase.description}</div>
                      <div className="flex items-center gap-4 text-xs text-white/50">
                        <span className="font-semibold text-white/70">{purchase.price}</span>
                        <span>{purchase.date}</span>
                        <span>Order: {purchase.orderId}</span>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-6">
          <h2 className="text-xl font-semibold text-white mb-4">Quick Actions</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <button className="p-4 bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 rounded-xl transition-all text-left">
              <div className="text-white font-medium mb-1">Reorder Accessories</div>
              <div className="text-xs text-white/60">Quickly reorder your favorite items</div>
            </button>

            <button className="p-4 bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 rounded-xl transition-all text-left">
              <div className="text-white font-medium mb-1">Upgrade Device</div>
              <div className="text-xs text-white/60">Check upgrade eligibility</div>
            </button>

            <button className="p-4 bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 rounded-xl transition-all text-left">
              <div className="text-white font-medium mb-1">View Invoices</div>
              <div className="text-xs text-white/60">Download past receipts and invoices</div>
            </button>

            <button className="p-4 bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 rounded-xl transition-all text-left">
              <div className="text-white font-medium mb-1">Return Item</div>
              <div className="text-xs text-white/60">Start a return or exchange</div>
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
