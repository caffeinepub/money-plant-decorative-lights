import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import {
  Battery,
  Droplets,
  Home,
  Leaf,
  MessageCircle,
  ShoppingCart,
  Sparkles,
  Star,
  Zap,
} from "lucide-react";
import { motion } from "motion/react";

const features = [
  { icon: Leaf, emoji: "🌿", text: "Realistic money plant vine design" },
  { icon: Zap, emoji: "💡", text: "Warm white aesthetic lighting" },
  { icon: Battery, emoji: "🔋", text: "Battery operated (no wiring needed)" },
  { icon: Droplets, emoji: "💧", text: "Waterproof for indoor & outdoor use" },
  { icon: Home, emoji: "🏠", text: "Perfect for bedroom & wall decor" },
  {
    icon: Sparkles,
    emoji: "🎉",
    text: "Great for festivals, weddings & parties",
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" as const },
  },
};

export default function App() {
  return (
    <div className="min-h-screen bg-background relative overflow-x-hidden">
      {/* Ambient background orbs */}
      <div
        className="fixed top-0 left-1/4 w-96 h-96 rounded-full pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, oklch(0.52 0.18 145 / 0.08) 0%, transparent 70%)",
          filter: "blur(40px)",
        }}
      />
      <div
        className="fixed top-1/3 right-1/4 w-80 h-80 rounded-full pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, oklch(0.78 0.16 75 / 0.07) 0%, transparent 70%)",
          filter: "blur(40px)",
        }}
      />

      {/* Header */}
      <motion.header
        data-ocid="header.section"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative overflow-hidden"
        style={{
          background:
            "linear-gradient(135deg, oklch(0.10 0.01 240) 0%, oklch(0.13 0.03 160) 50%, oklch(0.10 0.01 240) 100%)",
          borderBottom: "1px solid oklch(0.28 0.06 145 / 0.4)",
        }}
      >
        {/* Header grain */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ opacity: 0.03 }}
        />

        {/* Decorative vine motif */}
        <div className="absolute top-0 right-0 w-32 h-full opacity-10 pointer-events-none">
          <svg
            aria-hidden="true"
            viewBox="0 0 128 120"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="h-full"
          >
            <path
              d="M64 10 Q80 30 60 50 Q40 70 65 90 Q80 105 60 120"
              stroke="oklch(0.52 0.18 145)"
              strokeWidth="2"
              fill="none"
            />
            <ellipse
              cx="75"
              cy="25"
              rx="12"
              ry="8"
              fill="oklch(0.52 0.18 145)"
              transform="rotate(-30 75 25)"
            />
            <ellipse
              cx="52"
              cy="55"
              rx="10"
              ry="7"
              fill="oklch(0.52 0.18 145)"
              transform="rotate(20 52 55)"
            />
            <ellipse
              cx="70"
              cy="80"
              rx="11"
              ry="7"
              fill="oklch(0.52 0.18 145)"
              transform="rotate(-15 70 80)"
            />
          </svg>
        </div>
        <div
          className="absolute top-0 left-0 w-32 h-full opacity-10 pointer-events-none"
          style={{ transform: "scaleX(-1)" }}
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 128 120"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="h-full"
          >
            <path
              d="M64 10 Q80 30 60 50 Q40 70 65 90 Q80 105 60 120"
              stroke="oklch(0.52 0.18 145)"
              strokeWidth="2"
              fill="none"
            />
            <ellipse
              cx="75"
              cy="25"
              rx="12"
              ry="8"
              fill="oklch(0.52 0.18 145)"
              transform="rotate(-30 75 25)"
            />
            <ellipse
              cx="52"
              cy="55"
              rx="10"
              ry="7"
              fill="oklch(0.52 0.18 145)"
              transform="rotate(20 52 55)"
            />
            <ellipse
              cx="70"
              cy="80"
              rx="11"
              ry="7"
              fill="oklch(0.52 0.18 145)"
              transform="rotate(-15 70 80)"
            />
          </svg>
        </div>

        <div className="max-w-[900px] mx-auto px-6 py-10 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
          >
            <Badge
              className="mb-4 text-xs tracking-widest uppercase px-4 py-1"
              style={{
                background: "oklch(0.52 0.18 145 / 0.15)",
                color: "oklch(0.72 0.18 145)",
                border: "1px solid oklch(0.52 0.18 145 / 0.35)",
              }}
            >
              ✨ Limited Stock Available
            </Badge>
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-4"
            style={{
              fontFamily: "Fraunces, serif",
              color: "oklch(0.95 0.04 90)",
            }}
          >
            7 Feet Money Plant
            <br />
            <span
              className="text-glow-gold"
              style={{ color: "oklch(0.84 0.18 75)" }}
            >
              String Lights
            </span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.45, duration: 0.5 }}
            className="text-base md:text-lg max-w-lg mx-auto"
            style={{ color: "oklch(0.72 0.04 240)" }}
          >
            Transform Your Room Into A Beautiful Aesthetic Space
          </motion.p>

          {/* Star rating */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.4 }}
            className="flex items-center justify-center gap-1 mt-4"
          >
            {[1, 2, 3, 4, 5].map((s) => (
              <Star
                key={s}
                className="w-4 h-4 fill-current"
                style={{ color: "oklch(0.78 0.16 75)" }}
              />
            ))}
            <span
              className="ml-2 text-sm"
              style={{ color: "oklch(0.62 0.04 240)" }}
            >
              4.9 · 2,400+ happy customers
            </span>
          </motion.div>
        </div>
      </motion.header>

      {/* Main content */}
      <main>
        <motion.div
          data-ocid="product.card"
          className="max-w-[900px] mx-auto px-4 md:px-6 py-10"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {/* Product image */}
          <motion.div
            variants={itemVariants}
            className="relative rounded-2xl overflow-hidden mb-10"
            style={{
              boxShadow:
                "0 0 60px oklch(0.52 0.18 145 / 0.2), 0 20px 60px oklch(0 0 0 / 0.5)",
            }}
          >
            <img
              src="/assets/generated/moneyplantlights.dim_900x600.jpg"
              alt="7 Feet Money Plant String Lights draped on a wall with warm glowing LEDs"
              className="w-full object-cover"
              style={{ aspectRatio: "900 / 600" }}
            />
            {/* Image overlay gradient */}
            <div
              className="absolute bottom-0 left-0 right-0 h-24 pointer-events-none"
              style={{
                background:
                  "linear-gradient(to top, oklch(0.14 0.01 240) 0%, transparent 100%)",
              }}
            />
            {/* Price badge on image */}
            <div
              className="absolute top-4 right-4 px-4 py-2 rounded-full text-lg font-bold"
              style={{
                fontFamily: "Fraunces, serif",
                background: "oklch(0.14 0.01 240 / 0.85)",
                backdropFilter: "blur(12px)",
                color: "oklch(0.52 0.18 145)",
                border: "1px solid oklch(0.52 0.18 145 / 0.4)",
              }}
            >
              Only ₹599
            </div>
          </motion.div>

          {/* Description section */}
          <motion.div variants={itemVariants} className="mb-8 text-center">
            <h2
              className="text-3xl md:text-4xl font-bold mb-4"
              style={{
                fontFamily: "Fraunces, serif",
                color: "oklch(0.93 0.03 90)",
              }}
            >
              Decorate Your Room Instantly 🌿
            </h2>
            <p
              className="text-base md:text-lg leading-relaxed max-w-2xl mx-auto"
              style={{ color: "oklch(0.72 0.03 240)" }}
            >
              Bring a natural and cozy vibe to your home with these beautiful
              money plant vine string lights. The warm white LED lights combined
              with realistic plant leaves create a stunning decoration for
              bedrooms, walls, balconies, weddings, and festivals. No
              complicated wiring — just hang and glow.
            </p>
          </motion.div>

          <Separator
            className="my-8"
            style={{ background: "oklch(0.28 0.04 145 / 0.3)" }}
          />

          {/* Price section */}
          <motion.div variants={itemVariants} className="text-center mb-8">
            <p
              className="text-sm uppercase tracking-widest mb-2"
              style={{ color: "oklch(0.58 0.04 240)" }}
            >
              Today's Price
            </p>
            <div
              className="text-5xl md:text-6xl font-bold price-glow"
              style={{
                fontFamily: "Fraunces, serif",
                color: "oklch(0.62 0.2 145)",
              }}
            >
              ₹599
            </div>
            <p
              className="text-sm mt-2"
              style={{ color: "oklch(0.55 0.04 240)" }}
            >
              <span
                style={{
                  textDecoration: "line-through",
                  color: "oklch(0.50 0.04 240)",
                }}
              >
                ₹1,299
              </span>{" "}
              <span style={{ color: "oklch(0.62 0.2 145)" }}>54% OFF</span> ·
              Free Delivery
            </p>
          </motion.div>

          {/* CTA Buttons */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col gap-3 mb-10"
          >
            <a
              href="upi://pay?pa=7017713696@fam&pn=ArtiStore&cu=INR&am=599"
              data-ocid="pay.primary_button"
              className="block w-full"
            >
              <button
                type="button"
                className="w-full flex items-center justify-center gap-3 py-4 px-6 rounded-xl text-lg font-bold transition-all duration-200 active:scale-[0.98] hover:scale-[1.01]"
                style={{
                  background:
                    "linear-gradient(135deg, oklch(0.50 0.20 255) 0%, oklch(0.44 0.22 265) 100%)",
                  color: "oklch(0.97 0.01 90)",
                  boxShadow:
                    "0 4px 24px oklch(0.50 0.20 255 / 0.4), inset 0 1px 0 oklch(1 0 0 / 0.1)",
                }}
              >
                <ShoppingCart className="w-5 h-5" />
                Pay Online ₹599
              </button>
            </a>
            <a
              href="https://wa.me/917017713696"
              target="_blank"
              rel="noopener noreferrer"
              data-ocid="whatsapp.primary_button"
              className="block w-full"
            >
              <button
                type="button"
                className="w-full flex items-center justify-center gap-3 py-4 px-6 rounded-xl text-lg font-bold transition-all duration-200 active:scale-[0.98] hover:scale-[1.01]"
                style={{
                  background:
                    "linear-gradient(135deg, oklch(0.58 0.19 145) 0%, oklch(0.50 0.18 155) 100%)",
                  color: "oklch(0.97 0.01 90)",
                  boxShadow:
                    "0 4px 24px oklch(0.58 0.19 145 / 0.4), inset 0 1px 0 oklch(1 0 0 / 0.1)",
                }}
              >
                <MessageCircle className="w-5 h-5" />
                Order on WhatsApp
              </button>
            </a>
          </motion.div>

          {/* Features */}
          <motion.section variants={itemVariants} className="mb-10">
            <h3
              className="text-2xl md:text-3xl font-bold text-center mb-6"
              style={{
                fontFamily: "Fraunces, serif",
                color: "oklch(0.93 0.03 90)",
              }}
            >
              Why Customers Love It
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {features.map((feature, i) => (
                <motion.div
                  key={feature.text}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.07, duration: 0.4 }}
                  className="flex items-center gap-4 px-5 py-4 rounded-xl"
                  style={{
                    background: "oklch(0.18 0.02 240)",
                    border: "1px solid oklch(0.28 0.04 145 / 0.25)",
                  }}
                >
                  <span className="text-2xl flex-shrink-0">
                    {feature.emoji}
                  </span>
                  <span
                    className="text-base"
                    style={{ color: "oklch(0.82 0.03 90)" }}
                  >
                    {feature.text}
                  </span>
                </motion.div>
              ))}
            </div>
          </motion.section>

          {/* Second CTA block */}
          <motion.div
            variants={itemVariants}
            className="rounded-2xl p-6 md:p-8 text-center relative overflow-hidden"
            style={{
              background:
                "linear-gradient(135deg, oklch(0.17 0.04 155) 0%, oklch(0.14 0.02 240) 50%, oklch(0.17 0.04 155) 100%)",
              border: "1px solid oklch(0.52 0.18 145 / 0.3)",
              boxShadow: "0 0 40px oklch(0.52 0.18 145 / 0.1)",
            }}
          >
            <div
              className="absolute inset-0 rounded-2xl pointer-events-none"
              style={{
                background:
                  "radial-gradient(ellipse at 50% 0%, oklch(0.52 0.18 145 / 0.12) 0%, transparent 60%)",
              }}
            />
            <p
              className="text-sm uppercase tracking-widest mb-2 relative z-10"
              style={{ color: "oklch(0.62 0.12 145)" }}
            >
              Limited Time Offer
            </p>
            <h4
              className="text-2xl md:text-3xl font-bold mb-2 relative z-10"
              style={{
                fontFamily: "Fraunces, serif",
                color: "oklch(0.93 0.03 90)",
              }}
            >
              Get Yours Today for Only ₹599
            </h4>
            <p
              className="text-sm mb-6 relative z-10"
              style={{ color: "oklch(0.62 0.04 240)" }}
            >
              Ships within 1–2 business days · Cash on delivery available
            </p>
            <div className="flex flex-col sm:flex-row gap-3 relative z-10">
              <a
                href="upi://pay?pa=7017713696@fam&pn=ArtiStore&cu=INR&am=599"
                className="flex-1"
              >
                <button
                  type="button"
                  className="w-full py-3 px-6 rounded-xl font-bold transition-all duration-200 hover:opacity-90 active:scale-[0.98]"
                  style={{
                    background:
                      "linear-gradient(135deg, oklch(0.50 0.20 255) 0%, oklch(0.44 0.22 265) 100%)",
                    color: "oklch(0.97 0.01 90)",
                    boxShadow: "0 4px 20px oklch(0.50 0.20 255 / 0.35)",
                  }}
                >
                  💳 Pay Online ₹599
                </button>
              </a>
              <a
                href="https://wa.me/917017713696"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1"
              >
                <button
                  type="button"
                  className="w-full py-3 px-6 rounded-xl font-bold transition-all duration-200 hover:opacity-90 active:scale-[0.98]"
                  style={{
                    background: "oklch(0.22 0.04 155)",
                    color: "oklch(0.62 0.18 145)",
                    border: "1px solid oklch(0.52 0.18 145 / 0.5)",
                  }}
                >
                  💬 WhatsApp Order
                </button>
              </a>
            </div>
          </motion.div>
        </motion.div>
      </main>

      {/* Footer */}
      <footer
        className="text-center py-6 px-4 mt-4"
        style={{
          borderTop: "1px solid oklch(0.22 0.02 240)",
          color: "oklch(0.48 0.03 240)",
          fontSize: "0.8rem",
        }}
      >
        <p>
          © {new Date().getFullYear()} ArtiStore. Built with ♥ using{" "}
          <a
            href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              color: "oklch(0.62 0.12 145)",
              textDecoration: "underline",
            }}
          >
            caffeine.ai
          </a>
        </p>
      </footer>
    </div>
  );
}
