import React from "react";
import {
  UtensilsCrossed,
  Heart,
  ArrowUpRight,
  Mail,
} from "lucide-react";

export default function Footer() {
  return (
    <footer className="mt-8 bg-slate-950 text-slate-300">

      {/* Main Footer */}
      <div className="mx-auto max-w-7xl px-6 py-7">

        <div className="grid grid-cols-1 gap-7 md:grid-cols-3">

          {/* ================= BRAND ================= */}
          <div>
            <div className="mb-3 flex items-center gap-3">

              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500 text-white">
                <UtensilsCrossed size={19} />
              </div>

              <div>
                <h2 className="text-lg font-black text-white">
                  AnnaSetu 🍚
                </h2>

                <p className="text-[9px] font-semibold tracking-[0.18em] text-slate-500">
                  SAVE FOOD • SHARE HOPE
                </p>
              </div>

            </div>

            <p className="max-w-sm text-xs leading-5 text-slate-400">
              Connecting surplus food with NGOs, hostels and
              communities to reduce food waste and help people
              in need.
            </p>

            <div className="mt-3 flex items-center gap-2 text-xs text-emerald-400">
              <Heart size={14} />
              <span>Every meal matters.</span>
            </div>
          </div>


          {/* ================= QUICK LINKS ================= */}
          <div>

            <h3 className="mb-3 text-sm font-bold text-white">
              Quick Links
            </h3>

            <div className="grid grid-cols-2 gap-y-2 text-xs">

              <a
                href="/"
                className="transition hover:text-emerald-400"
              >
                Home
              </a>

              <a
                href="/food"
                className="transition hover:text-emerald-400"
              >
                Find Food
              </a>

              <a
                href="/login"
                className="transition hover:text-emerald-400"
              >
                Login
              </a>

              <a
                href="/register"
                className="transition hover:text-emerald-400"
              >
                Join AnnaSetu
              </a>

              <a
                href="/dashboard"
                className="transition hover:text-emerald-400"
              >
                Dashboard
              </a>

              <a
                href="/donate"
                className="transition hover:text-emerald-400"
              >
                Donate Food
              </a>

            </div>

          </div>


          {/* ================= RESOURCES ================= */}
          <div>

            <h3 className="mb-3 text-sm font-bold text-white">
              Food Rescue
            </h3>

            <div className="space-y-2">

              <a
                href="https://www.toogoodtogo.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-xs text-slate-400 transition hover:text-emerald-400"
              >
                College
                <ArrowUpRight size={12} />
              </a>

              <a
                href="https://samarthinstitute.edu.in/computer-science-college/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-xs text-slate-400 transition hover:text-emerald-400"
              >
                OLIO
                <ArrowUpRight size={12} />
              </a>

              <a
                href="mailto:contact@annasetu.com"
                className="flex items-center gap-2 text-xs text-slate-400 transition hover:text-emerald-400"
              >
                <Mail size={13} />
                Contact Us
              </a>

            </div>

          </div>

        </div>
      </div>


      {/* ================= BOTTOM BAR ================= */}
      <div className="border-t border-slate-800">

        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-1 px-6 py-3 text-[11px] text-slate-500 sm:flex-row">

          <p>
            © {new Date().getFullYear()} AnnaSetu. All rights reserved.
          </p>

          <p>
            Save Food • Share Hope • Reduce Waste 🌱
          </p>

        </div>

      </div>

    </footer>
  );
}