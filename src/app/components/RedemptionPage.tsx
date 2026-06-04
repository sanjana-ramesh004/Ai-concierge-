import { motion } from 'motion/react';
import { History, CheckCircle, ArrowLeft, DollarSign, Wifi, Shield } from 'lucide-react';
import { Link } from 'react-router';

export default function RedemptionPage() {
  const redemptions = [
    {
      id: 1,
      icon: DollarSign,
      title: "$25 Bill Credit",
      points: 5000,
      date: "May 28, 2026",
      status: "Applied",
      description: "Credit applied to June billing cycle"
    },
    {
      id: 2,
      icon: Wifi,
      title: "5GB Bonus Data",
      points: 3000,
      date: "May 15, 2026",
      status: "Active",
      description: "Added to your data allowance for this month"
    },
    {
      id: 3,
      icon: Shield,
      title: "Device Protection Discount",
      points: 2500,
      date: "April 30, 2026",
      status: "Applied",
      description: "50% off device protection for 3 months"
    },
    {
      id: 4,
      icon: DollarSign,
      title: "$10 Bill Credit",
      points: 2000,
      date: "April 12, 2026",
      status: "Applied",
      description: "Credit applied to May billing cycle"
    },
    {
      id: 5,
      icon: Wifi,
      title: "2GB Bonus Data",
      points: 1500,
      date: "March 28, 2026",
      status: "Expired",
      description: "Data bonus has been used"
    },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Applied':
        return 'bg-green-500/20 border-green-500/30 text-green-400';
      case 'Active':
        return 'bg-blue-500/20 border-blue-500/30 text-blue-400';
      case 'Expired':
        return 'bg-gray-500/20 border-gray-500/30 text-gray-400';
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
          <div className="p-4 rounded-2xl bg-gradient-to-br from-blue-500 to-cyan-500">
            <History className="w-8 h-8 text-white" />
          </div>
          <div>
            <h1 className="text-3xl font-semibold text-white">Redemption History</h1>
            <p className="text-white/60 text-sm">Your rewards and redemptions</p>
          </div>
        </div>

        {/* Summary Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-4">
            <div className="text-xs text-white/60 mb-1">Total Redeemed</div>
            <div className="text-2xl font-semibold text-white">14,000</div>
            <div className="text-xs text-white/60 mt-1">Points used lifetime</div>
          </div>

          <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-4">
            <div className="text-xs text-white/60 mb-1">Active Rewards</div>
            <div className="text-2xl font-semibold text-white">2</div>
            <div className="text-xs text-white/60 mt-1">Currently active</div>
          </div>

          <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-4">
            <div className="text-xs text-white/60 mb-1">This Month</div>
            <div className="text-2xl font-semibold text-white">$25</div>
            <div className="text-xs text-white/60 mt-1">Value redeemed</div>
          </div>
        </div>

        {/* Redemption List */}
        <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-6">
          <h2 className="text-xl font-semibold text-white mb-4">All Redemptions</h2>

          <div className="space-y-3">
            {redemptions.map((redemption) => {
              const Icon = redemption.icon;
              return (
                <div
                  key={redemption.id}
                  className="flex items-start justify-between p-4 bg-white/5 rounded-xl border border-white/10 hover:bg-white/10 transition-colors"
                >
                  <div className="flex items-start gap-4 flex-1">
                    <div className="p-3 rounded-xl bg-white/10">
                      <Icon className="w-5 h-5 text-white" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-start justify-between mb-1">
                        <div className="text-white font-semibold">{redemption.title}</div>
                        <div className={`text-xs px-3 py-1 rounded-full border ${getStatusColor(redemption.status)}`}>
                          {redemption.status}
                        </div>
                      </div>
                      <div className="text-sm text-white/60 mb-2">{redemption.description}</div>
                      <div className="flex items-center gap-4 text-xs text-white/50">
                        <span className="flex items-center gap-1">
                          <CheckCircle className="w-3 h-3" />
                          {redemption.points.toLocaleString()} points
                        </span>
                        <span>{redemption.date}</span>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Available Rewards */}
        <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-6">
          <h2 className="text-xl font-semibold text-white mb-4">Available Rewards</h2>
          <p className="text-white/60 text-sm mb-4">Redeem your points for these rewards</p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 bg-gradient-to-br from-green-500/10 to-emerald-500/10 border border-green-500/20 rounded-xl">
              <div className="text-white font-semibold mb-1">$50 Bill Credit</div>
              <div className="text-sm text-white/60 mb-3">Apply credit to your bill</div>
              <div className="flex items-center justify-between">
                <div className="text-amber-400 font-semibold">10,000 pts</div>
                <button className="text-xs bg-white/20 hover:bg-white/30 text-white px-3 py-1 rounded-lg transition-colors">
                  Redeem
                </button>
              </div>
            </div>

            <div className="p-4 bg-gradient-to-br from-blue-500/10 to-cyan-500/10 border border-blue-500/20 rounded-xl">
              <div className="text-white font-semibold mb-1">10GB Bonus Data</div>
              <div className="text-sm text-white/60 mb-3">Extra data for this month</div>
              <div className="flex items-center justify-between">
                <div className="text-amber-400 font-semibold">6,000 pts</div>
                <button className="text-xs bg-white/20 hover:bg-white/30 text-white px-3 py-1 rounded-lg transition-colors">
                  Redeem
                </button>
              </div>
            </div>

            <div className="p-4 bg-gradient-to-br from-purple-500/10 to-pink-500/10 border border-purple-500/20 rounded-xl">
              <div className="text-white font-semibold mb-1">Device Upgrade Discount</div>
              <div className="text-sm text-white/60 mb-3">$100 off next device</div>
              <div className="flex items-center justify-between">
                <div className="text-amber-400 font-semibold">8,000 pts</div>
                <button className="text-xs bg-white/20 hover:bg-white/30 text-white px-3 py-1 rounded-lg transition-colors">
                  Redeem
                </button>
              </div>
            </div>

            <div className="p-4 bg-gradient-to-br from-orange-500/10 to-red-500/10 border border-orange-500/20 rounded-xl">
              <div className="text-white font-semibold mb-1">Premium Support Access</div>
              <div className="text-sm text-white/60 mb-3">Priority customer service</div>
              <div className="flex items-center justify-between">
                <div className="text-amber-400 font-semibold">4,000 pts</div>
                <button className="text-xs bg-white/20 hover:bg-white/30 text-white px-3 py-1 rounded-lg transition-colors">
                  Redeem
                </button>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
