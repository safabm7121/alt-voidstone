// client/src/pages/ReturnPolicy.jsx
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import Navbar from '../components/layout/Navbar';

const ReturnPolicy = () => {
  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white selection:bg-[#ff6b35] selection:text-black">
      <Navbar />

      {/* Noise texture, same as ProductDetail */}
      <div
        className="fixed inset-0 opacity-[0.02] pointer-events-none z-10"
        style={{
          backgroundImage:
            'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 200 200\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'n\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.7\' numOctaves=\'3\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23n)\' opacity=\'1\'/%3E%3C/svg%3E")',
        }}
      />

      <div className="max-w-3xl mx-auto px-6 lg:px-12 py-16 relative z-20">
        {/* Breadcrumb, same style as ProductDetail */}
        <motion.nav
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="flex items-center gap-2 text-xs text-gray-500 mb-12 font-mono tracking-[0.15em]"
        >
          <Link to="/" className="hover:text-[#ff6b35] transition">HOME</Link>
          <span>/</span>
          <span className="text-gray-300">RETURN POLICY</span>
        </motion.nav>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-5xl lg:text-7xl font-black uppercase tracking-tighter mb-4 leading-[0.9]"
        >
          Return Policy
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="text-xs text-gray-500 font-mono tracking-[0.2em] uppercase mb-12"
        >
          Last updated — 2026
        </motion.p>

        <div className="space-y-10 text-gray-400 leading-relaxed font-light">
          <section>
            <h2 className="text-xs font-mono text-[#ff6b35] tracking-[0.2em] uppercase mb-3">01 — Returns</h2>
            <p>
              You have <span className="text-white font-medium">10 days</span> from the delivery date to request a return.
              Items must be unworn, unwashed, and in their original condition with all tags attached.
            </p>
          </section>

          <section className="pt-8 border-t border-gray-800">
            <h2 className="text-xs font-mono text-[#ff6b35] tracking-[0.2em] uppercase mb-3">02 — Return Shipping</h2>
            <p>
              Customers are responsible for return shipping costs. We recommend using a trackable service,
              as we cannot refund items lost in transit.
            </p>
          </section>

          <section className="pt-8 border-t border-gray-800">
            <h2 className="text-xs font-mono text-[#ff6b35] tracking-[0.2em] uppercase mb-3">03 — Refunds</h2>
            <p>
              Once we receive and inspect your return, we will process your refund to the original payment
              method within <span className="text-white font-medium">5–7 business days</span>. You will receive
              an email confirmation when this is done.
            </p>
          </section>

          <section className="pt-8 border-t border-gray-800">
            <h2 className="text-xs font-mono text-[#ff6b35] tracking-[0.2em] uppercase mb-3">04 — Exchanges</h2>
            <p>
              We accept exchanges for sizing issues within the same 10-day window. Contact us first so we can
              reserve the replacement item before you ship the original back.
            </p>
          </section>

          <section className="pt-8 border-t border-gray-800">
            <h2 className="text-xs font-mono text-[#ff6b35] tracking-[0.2em] uppercase mb-3">05 — Questions</h2>
            <p>
              Reach us at{' '}
              <a href="mailto:voidstonestudio@gmail.com" className="text-[#ff6b35] hover:underline">
                voidstonestudio@gmail.com
              </a>
              .
            </p>
          </section>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="mt-16 pt-8 border-t border-gray-800"
        >
          <Link
            to="/products"
            className="inline-block px-8 py-4 border border-[#ff6b35] text-[#ff6b35] font-mono uppercase tracking-wider hover:bg-[#ff6b35] hover:text-black transition-all duration-300"
          >
            Back to Shop
          </Link>
        </motion.div>
      </div>
    </div>
  );
};

export default ReturnPolicy;