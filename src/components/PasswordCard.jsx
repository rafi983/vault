import React, { useState } from "react";
import { getInitials, extractDomain } from "../utils/helpers";

function PasswordCard({ name, url, category, username, password, color }) {
  const [showPassword, setShowPassword] = useState(false);

  const initials = getInitials(name);
  const domain = extractDomain(url);

  // Convert hex color to RGB for opacity
  const hexToRgb = (hex) => {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    return result
      ? {
          r: parseInt(result[1], 16),
          g: parseInt(result[2], 16),
          b: parseInt(result[3], 16),
        }
      : null;
  };

  const rgb = hexToRgb(color);
  const bgColor = rgb ? `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, 0.1)` : "rgba(59, 130, 246, 0.1)";

  return (
    <article className="rounded-3xl border border-neutral-800 bg-neutral-900/70 p-6 shadow-2xl shadow-black/30 transition hover:-translate-y-1 hover:border-blue-500/60 hover:shadow-blue-500/20">
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-4">
          <div
            className="flex h-12 w-12 items-center justify-center rounded-2xl border border-neutral-800 text-sm font-semibold uppercase"
            style={{ backgroundColor: bgColor, color: color }}
          >
            {initials}
          </div>
          <div>
            <h3 className="text-lg font-semibold">{name}</h3>
            <p className="text-xs uppercase tracking-wide text-neutral-500">
              {category}
            </p>
          </div>
        </div>
      </div>
      <p className="mt-4 text-sm text-neutral-400">{domain}</p>
      <dl className="mt-5 space-y-3 text-sm">
        <div className="flex items-center justify-between rounded-2xl border border-neutral-800 bg-neutral-900/60 px-4 py-3">
          <dt className="text-xs uppercase tracking-wide text-neutral-500">
            Username
          </dt>
          <dd className="text-neutral-50 truncate max-w-[150px]">{username}</dd>
        </div>
        <div className="flex items-center justify-between rounded-2xl border border-neutral-800 bg-neutral-900/60 px-4 py-3">
          <dt className="text-xs uppercase tracking-wide text-neutral-500">
            Password
          </dt>
          <dd className="flex items-center gap-2 text-neutral-50">
            <span className="font-mono">{showPassword ? password : "••••••••"}</span>
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="text-xs font-semibold text-blue-400 hover:text-blue-300"
            >
              {showPassword ? "Hide" : "Reveal"}
            </button>
          </dd>
        </div>
      </dl>
    </article>
  );
}

export default PasswordCard;

