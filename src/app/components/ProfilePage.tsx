import { motion } from 'motion/react';
import { User, Mail, Phone, MapPin, Calendar, Shield } from 'lucide-react';
import { Link } from 'react-router';
import { ArrowLeft } from 'lucide-react';

export default function ProfilePage() {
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
          <div className="p-4 rounded-2xl bg-white/10 backdrop-blur-xl border border-white/20">
            <User className="w-8 h-8 text-white" />
          </div>
          <div>
            <h1 className="text-3xl font-semibold text-white">Profile Information</h1>
            <p className="text-white/60 text-sm">Your Verizon account details</p>
          </div>
        </div>

        {/* Personal Information */}
        <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-6 space-y-4">
          <h2 className="text-xl font-semibold text-white mb-4">Personal Details</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex items-start gap-3">
              <User className="w-5 h-5 text-white/70 mt-1" />
              <div>
                <div className="text-xs text-white/60 mb-1">Full Name</div>
                <div className="text-white font-medium">Sam Anderson</div>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Phone className="w-5 h-5 text-white/70 mt-1" />
              <div>
                <div className="text-xs text-white/60 mb-1">Phone Number</div>
                <div className="text-white font-medium">(555) 123-4567</div>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Mail className="w-5 h-5 text-white/70 mt-1" />
              <div>
                <div className="text-xs text-white/60 mb-1">Email Address</div>
                <div className="text-white font-medium">sam.anderson@email.com</div>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Calendar className="w-5 h-5 text-white/70 mt-1" />
              <div>
                <div className="text-xs text-white/60 mb-1">Customer Since</div>
                <div className="text-white font-medium">January 2020</div>
              </div>
            </div>
          </div>
        </div>

        {/* Account Information */}
        <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-6 space-y-4">
          <h2 className="text-xl font-semibold text-white mb-4">Account Information</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex items-start gap-3">
              <Shield className="w-5 h-5 text-white/70 mt-1" />
              <div>
                <div className="text-xs text-white/60 mb-1">Account Number</div>
                <div className="text-white font-medium">VZ-8847291038</div>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-white/70 mt-1" />
              <div>
                <div className="text-xs text-white/60 mb-1">Billing Address</div>
                <div className="text-white font-medium">123 Main St, New York, NY 10001</div>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Phone className="w-5 h-5 text-white/70 mt-1" />
              <div>
                <div className="text-xs text-white/60 mb-1">Plan Type</div>
                <div className="text-white font-medium">Unlimited Plus</div>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Calendar className="w-5 h-5 text-white/70 mt-1" />
              <div>
                <div className="text-xs text-white/60 mb-1">Billing Cycle</div>
                <div className="text-white font-medium">1st of each month</div>
              </div>
            </div>
          </div>
        </div>

        {/* Connected Devices */}
        <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-6">
          <h2 className="text-xl font-semibold text-white mb-4">Connected Devices</h2>

          <div className="space-y-3">
            <div className="flex items-center justify-between p-3 bg-white/5 rounded-xl">
              <div>
                <div className="text-white font-medium">iPhone 15 Pro</div>
                <div className="text-xs text-white/60">(555) 123-4567</div>
              </div>
              <div className="text-xs text-white/70 bg-green-500/20 border border-green-500/30 px-3 py-1 rounded-full">
                Active
              </div>
            </div>

            <div className="flex items-center justify-between p-3 bg-white/5 rounded-xl">
              <div>
                <div className="text-white font-medium">iPad Air</div>
                <div className="text-xs text-white/60">Tablet Line</div>
              </div>
              <div className="text-xs text-white/70 bg-green-500/20 border border-green-500/30 px-3 py-1 rounded-full">
                Active
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
