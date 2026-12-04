"use client";

import { useState } from "react";
import Link from "next/link";
import { toast } from "react-toastify";
import {
  FaArrowRight,
  FaEnvelope,
  FaFacebookF,
  FaGithub,
  FaGraduationCap,
  FaLinkedinIn,
  FaTwitter,
} from "react-icons/fa";

const quickLinks = [
  { label: "Home", href: "/" },
  { label: "All Courses", href: "/course" },
  { label: "My Profile", href: "/myProfile" },
  { label: "Login", href: "/login" },
  { label: "Register", href: "/register" },
];

const popularCategories = [
  "Web Development",
  "UI/UX Design",
  "Python Programming",
  "Digital Marketing",
  "Data & Analytics",
];

const socialLinks = [
  { label: "Facebook", href: "https://facebook.com", icon: FaFacebookF },
  { label: "Twitter", href: "https://twitter.com", icon: FaTwitter },
  { label: "LinkedIn", href: "https://linkedin.com", icon: FaLinkedinIn },
  { label: "GitHub", href: "https://github.com", icon: FaGithub },
];

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    const trimmedEmail = email.trim();
    const isValidEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail);

    if (!isValidEmail) {
      toast.error("Please enter a valid email address.");
      return;
    }

    setSubscribed(true);
    setEmail("");
    toast.success("Subscribed! We'll keep you posted.");
  };

  return (
    <footer className="mt-16 border-t border-slate-800 bg-gradient-to-b from-slate-900 to-slate-950 text-slate-300">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-14">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="space-y-4">
            <Link href="/" className="inline-flex items-center gap-2.5 text-white">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-500/15 text-blue-400 ring-1 ring-blue-500/30">
                <FaGraduationCap size={22} />
              </span>
              <span className="text-2xl font-bold tracking-tight">Skillsphere</span>
            </Link>
            <p className="text-sm leading-relaxed text-slate-400">
              Master practical, industry-ready skills with structured courses taught
              by experienced instructors. Learn at your own pace and build real
              projects.
            </p>
            <div className="flex items-center gap-3 pt-1">
              {socialLinks.map(({ label, href, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-800 bg-slate-900 text-slate-400 transition hover:border-blue-500/50 hover:bg-blue-500/10 hover:text-blue-400"
                >
                  <Icon size={15} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
              Explore
            </h3>
            <ul className="space-y-2.5 text-sm">
              {quickLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="inline-flex items-center gap-2 text-slate-400 transition hover:text-white"
                  >
                    <span className="h-1 w-1 rounded-full bg-blue-500" />
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Categories */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
              Top Tracks
            </h3>
            <ul className="space-y-2.5 text-sm">
              {popularCategories.map((category) => (
                <li key={category}>
                  <Link
                    href="/course"
                    className="text-slate-400 transition hover:text-white"
                  >
                    {category}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
              Stay Updated
            </h3>
            <p className="text-sm text-slate-400">
              Get weekly course releases, study tips, and new cohort announcements.
            </p>
            <form onSubmit={handleSubscribe} noValidate className="space-y-2.5">
              <div className="flex items-center rounded-xl border border-slate-800 bg-slate-900/90 p-1 focus-within:border-blue-500">
                <FaEnvelope className="ml-3 shrink-0 text-slate-500" size={14} />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (subscribed) setSubscribed(false);
                  }}
                  placeholder="Enter your email"
                  aria-label="Email address"
                  className="w-full bg-transparent px-3 py-2 text-sm text-white placeholder-slate-500 outline-none"
                />
                <button
                  type="submit"
                  aria-label="Subscribe"
                  className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-600 text-white transition hover:bg-blue-500"
                >
                  <FaArrowRight size={13} />
                </button>
              </div>
              {subscribed && (
                <p className="text-xs font-medium text-emerald-400">
                  Thanks for subscribing! We&apos;ll keep you posted.
                </p>
              )}
            </form>
            <p className="text-xs text-slate-500">
              Support:{" "}
              <a
                href="mailto:support@skillsphere.edu"
                className="text-slate-300 underline decoration-slate-700 underline-offset-4 hover:text-white"
              >
                support@skillsphere.edu
              </a>
            </p>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-slate-800/80 pt-6 text-xs text-slate-500 sm:flex-row">
          <p>&copy; {new Date().getFullYear()} Skillsphere. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <Link href="/course" className="transition hover:text-slate-300">
              Courses
            </Link>
            <Link href="/myProfile" className="transition hover:text-slate-300">
              Profile
            </Link>
            <Link href="/login" className="transition hover:text-slate-300">
              Account
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
