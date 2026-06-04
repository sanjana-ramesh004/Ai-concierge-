import { motion } from 'motion/react';
import { Coins, TrendingUp, Clock, Gift, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router';

export default function PointsPage() {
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
          <div className="p-4 rounded-2xl bg-gradient-to-br from-amber-500 to-orange-500">
            <Coins className="w-8 h-8 text-white" />
          </div>
          <div>
            <h1 className="text-3xl font-semibold text-white">Points Balance</h1>
            <p className="text-white/60 text-sm">Verizon Rewards Points</p>
          </div>
        </div>

        {/* Total Points */}
        <div className="bg-gradient-to-br from-violet-600/20 to-purple-600/20 backdrop-blur-xl border border-white/20 rounded-2xl p-8 text-center">
          <div className="text-white/70 text-sm mb-2">Available Points</div>
          <div className="text-6xl font-bold text-white mb-2">12,450</div>
          <div className="text-white/60 text-sm">Worth approximately $124.50 in rewards</div>
        </div>

        {/* Points Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-4">
            <div className="flex items-center gap-3 mb-2">
              <TrendingUp className="w-5 h-5 text-green-400" />
              <div className="text-xs text-white/60">Next Month</div>
            </div>
            <div className="text-2xl font-semibold text-white">+500</div>
            <div className="text-xs text-white/60 mt-1">Bonus points incoming</div>
          </div>

          <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-4">
            <div className="flex items-center gap-3 mb-2">
              <Clock className="w-5 h-5 text-yellow-400" />
              <div className="text-xs text-white/60">Expiring Soon</div>
            </div>
            <div className="text-2xl font-semibold text-white">2,000</div>
            <div className="text-xs text-white/60 mt-1">Expires in 60 days</div>
          </div>

          <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-4">
            <div className="flex items-center gap-3 mb-2">
              <Gift className="w-5 h-5 text-purple-400" />
              <div className="text-xs text-white/60">Lifetime Earned</div>
            </div>
            <div className="text-2xl font-semibold text-white">45,230</div>
            <div className="text-xs text-white/60 mt-1">Since joining</div>
          </div>
        </div>

        {/* Points Activity */}
        <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-6">
          <h2 className="text-xl font-semibold text-white mb-4">Recent Points Activity</h2>

          <div className="space-y-3">
            <div className="flex items-center justify-between p-4 bg-white/5 rounded-xl border border-white/10">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-green-500/20">
                  <TrendingUp className="w-4 h-4 text-green-400" />
                </div>
                <div>
                  <div className="text-white font-medium">Monthly Billing</div>
                  <div className="text-xs text-white/60">June 1, 2026</div>
                </div>
              </div>
              <div className="text-green-400 font-semibold">+400 pts</div>
            </div>

            <div className="flex items-center justify-between p-4 bg-white/5 rounded-xl border border-white/10">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-green-500/20">
                  <TrendingUp className="w-4 h-4 text-green-400" />
                </div>
                <div>
                  <div className="text-white font-medium">Device Purchase Bonus</div>
                  <div className="text-xs text-white/60">May 20, 2026</div>
                </div>
              </div>
              <div className="text-green-400 font-semibold">+1,000 pts</div>
            </div>

            <div className="flex items-center justify-between p-4 bg-white/5 rounded-xl border border-white/10">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-red-500/20">
                  <Coins className="w-4 h-4 text-red-400" />
                </div>
                <div>
                  <div className="text-white font-medium">Bill Credit Redeemed</div>
                  <div className="text-xs text-white/60">May 28, 2026</div>
                </div>
              </div>
              <div className="text-red-400 font-semibold">-5,000 pts</div>
            </div>

            <div className="flex items-center justify-between p-4 bg-white/5 rounded-xl border border-white/10">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-green-500/20">
                  <TrendingUp className="w-4 h-4 text-green-400" />
                </div>
                <div>
                  <div className="text-white font-medium">Monthly Billing</div>
                  <div className="text-xs text-white/60">May 1, 2026</div>
                </div>
              </div>
              <div className="text-green-400 font-semibold">+400 pts</div>
            </div>
          </div>
        </div>

        {/* Ways to Earn More */}
        <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-6">
          <h2 className="text-xl font-semibold text-white mb-4">Ways to Earn More Points</h2>

          <div className="space-y-3">
            <div className="p-4 bg-white/5 rounded-xl border border-white/10">
              <div className="flex justify-between items-start mb-2">
                <div className="text-white font-medium">Stay on your plan</div>
                <div className="text-amber-400 font-semibold">400 pts/month</div>
              </div>
              <div className="text-xs text-white/60">Automatically earn points every billing cycle</div>
            </div>

            <div className="p-4 bg-white/5 rounded-xl border border-white/10">
              <div className="flex justify-between items-start mb-2">
                <div className="text-white font-medium">Upgrade your device</div>
                <div className="text-amber-400 font-semibold">Up to 2,000 pts</div>
              </div>
              <div className="text-xs text-white/60">Earn bonus points on qualifying device purchases</div>
            </div>

            <div className="p-4 bg-white/5 rounded-xl border border-white/10">
              <div className="flex justify-between items-start mb-2">
                <div className="text-white font-medium">Add a line</div>
                <div className="text-amber-400 font-semibold">1,500 pts</div>
              </div>
              <div className="text-xs text-white/60">One-time bonus for adding a new line to your account</div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
