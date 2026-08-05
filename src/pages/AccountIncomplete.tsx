import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { AlertCircle, ArrowLeft } from 'lucide-react';
import AppShell from '../components/AppShell';
import Seo from '../components/Seo';

export default function AccountIncomplete() {
  return (
    <AppShell>
      <Seo
        title="Account Setup Incomplete | StoYangu"
        description="Your account is authenticated, but your profile is missing."
        path="/account-incomplete"
        noindex
      />
      <div className="min-h-[60vh] flex items-center justify-center px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-card p-8 max-w-md w-full text-center"
        >
          <div className="mx-auto w-16 h-16 rounded-full bg-rose-500/10 text-rose-500 flex items-center justify-center mb-6">
            <AlertCircle className="w-8 h-8" />
          </div>
          <h1 className="text-2xl font-semibold text-white mb-3">Profile Missing</h1>
          <p className="text-slate-400 mb-8">
            Your account has been authenticated, but we couldn't find a profile linked to your email. This usually means your store owner account hasn't been fully set up yet.
          </p>
          <div className="space-y-3">
            <Link to="/login" className="btn-primary w-full inline-flex justify-center items-center gap-2">
              <ArrowLeft className="w-4 h-4" /> Try logging in again
            </Link>
            <p className="text-xs text-slate-500">
              If you believe this is an error, please contact the StoYangu team.
            </p>
          </div>
        </motion.div>
      </div>
    </AppShell>
  );
}
