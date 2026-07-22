import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useEvents } from "../hooks/useEvents";
import { CATEGORIES } from "../data/events";

// Quick-select preset images from Unsplash to give organizers beautiful defaults
const IMAGE_PRESETS = [
  {
    name: "Festival / Concert (Vibrant)",
    url: "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?q=80&w=1200&auto=format&fit=crop",
  },
  {
    name: "Club Night (Intense / Neon)",
    url: "https://images.unsplash.com/photo-1493676304819-0d7a8d026dcf?q=80&w=1200&auto=format&fit=crop",
  },
  {
    name: "Acoustic / Intimate (Moody)",
    url: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?q=80&w=1200&auto=format&fit=crop",
  },
  {
    name: "Outdoor / Beach (Sunset)",
    url: "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?q=80&w=1200&auto=format&fit=crop",
  },
];

export default function AddEvent() {
  const { addEvent } = useEvents();
  const navigate = useNavigate();

  const [showPasscode, setShowPasscode] = useState(false);
  const [passcode, setPasscode] = useState("");
const [authError, setAuthError] = useState("");
  const [isAuthorized, setIsAuthorized] = useState(() => {
    return sessionStorage.getItem("habbispulse.organizer_auth") === "true";
  });
  const [showRecovery, setShowRecovery] = useState(false);
  const [newPasscode, setNewPasscode] = useState("");
  const [recoveryError, setRecoveryError] = useState("");
  const [showChangePasscode, setShowChangePasscode] = useState(false);
  const [newPasscodeConfirm, setNewPasscodeConfirm] = useState("");
  const [changeError, setChangeError] = useState("");
  // New state for initial passcode creation
  const [showCreatePasscode, setShowCreatePasscode] = useState(false);
  const [createPasscode, setCreatePasscode] = useState("");
  const [createPasscodeConfirm, setCreatePasscodeConfirm] = useState("");
  const [createError, setCreateError] = useState("");


  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("Festival");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [venue, setVenue] = useState("");
  const [city, setCity] = useState("Lagos");
  const [imageUrl, setImageUrl] = useState(IMAGE_PRESETS[0].url);
  const [blurb, setBlurb] = useState("");
  const [lineupInput, setLineupInput] = useState("");

  // Default starting tiers
  const [tiers, setTiers] = useState([
    { id: "ga", name: "General Admission", price: 30, perksInput: "Entry to show, access to main venue" },
    { id: "vip", name: "VIP Access", price: 90, perksInput: "Express entry lane, dedicated VIP bar, premium view" },
  ]);

  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  function handleAuthSubmit(e) {
    e.preventDefault();
    setAuthError("");
    const storedPasscode = localStorage.getItem("habbispulse.organizer_passcode") || "habbis2026";
    if (passcode === storedPasscode) {
      sessionStorage.setItem("habbispulse.organizer_auth", "true");
      setIsAuthorized(true);
    } else {
      setAuthError("Access Denied: Invalid passcode.");
    }
  }

  function handleRecoverySubmit(e) {
    e.preventDefault();
    if (!newPasscode.trim()) {
      setRecoveryError("Passcode cannot be empty.");
      return;
    }
    localStorage.setItem("habbispulse.organizer_passcode", newPasscode);
    setRecoveryError("");
    setShowRecovery(false);
    setPasscode("");
  }

  function handleLogout() {
    sessionStorage.removeItem("habbispulse.organizer_auth");
    setIsAuthorized(false);
    setPasscode("");
  }

  function handleChangePasscodeSubmit(e) {
    e.preventDefault();
    if (newPasscode !== newPasscodeConfirm) {
      setChangeError("Passcodes do not match.");
      return;
    }
    localStorage.setItem("habbispulse.organizer_passcode", newPasscode);
    setChangeError("");
    setShowChangePasscode(false);
    setPasscode("");
    setNewPasscode("");
    setNewPasscodeConfirm("");
  }

  // Handler for creating initial passcode when none exists
  function handleCreatePasscodeSubmit(e) {
    e.preventDefault();
    if (!createPasscode.trim()) {
      setCreateError("Passcode cannot be empty.");
      return;
    }
    if (createPasscode !== createPasscodeConfirm) {
      setCreateError("Passcodes do not match.");
      return;
    }
    localStorage.setItem("habbispulse.organizer_passcode", createPasscode);
    // Auto-login the newly created organizer
    sessionStorage.setItem("habbispulse.organizer_auth", "true");
    setIsAuthorized(true);
    setCreateError("");
    setShowCreatePasscode(false);
    setPasscode("");
    setCreatePasscode("");
    setCreatePasscodeConfirm("");
  }

  function handleAddTier() {
    const newId = `tier-${Date.now()}`;
    setTiers([...tiers, { id: newId, name: "New Tier", price: 50, perksInput: "Perk 1, Perk 2" }]);
  }

  function handleRemoveTier(index) {
    if (tiers.length <= 1) {
      setError("An event must have at least one ticket tier.");
      return;
    }
    setTiers(tiers.filter((_, i) => i !== index));
  }

  function handleTierChange(index, field, value) {
    const updated = [...tiers];
    if (field === "price") {
      updated[index][field] = Math.max(0, parseInt(value, 10) || 0);
    } else {
      updated[index][field] = value;
    }
    setTiers(updated);
  }

  function handleSubmit(e) {
    e.preventDefault();
    setError("");

    // Validate fields
    if (!title.trim() || !date || !time || !venue.trim() || !city.trim() || !blurb.trim()) {
      setError("Please fill out all required fields.");
      return;
    }

    if (tiers.some((t) => !t.name.trim())) {
      setError("All ticket tiers must have a name.");
      return;
    }

    // Generate unique slug id
    const baseSlug = title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "");
    const eventId = `${baseSlug}-${Math.floor(100 + Math.random() * 900)}`;

    // Parse lineup and perks
    const lineup = lineupInput
      .split(",")
      .map((item) => item.trim())
      .filter((item) => item.length > 0);

    const formattedTiers = tiers.map((t) => ({
      id: t.id,
      name: t.name,
      price: t.price,
      perks: t.perksInput
        .split(",")
        .map((p) => p.trim())
        .filter((p) => p.length > 0),
    }));

    const newEvent = {
      id: eventId,
      title,
      category,
      date,
      time,
      venue,
      city,
      image: imageUrl,
      blurb,
      lineup: lineup.length > 0 ? lineup : [title],
      tiers: formattedTiers,
    };

    try {
      addEvent(newEvent);
      setSuccess(true);
      setTimeout(() => {
        navigate(`/events/${eventId}`);
      }, 1500);
    } catch (err) {
      setError("Failed to save event. Please check inputs.");
    }
  }

  if (!isAuthorized) {
    const storedPasscode = localStorage.getItem("habbispulse.organizer_passcode");
    if (!storedPasscode) {
      return (
        <section className="relative mx-auto flex max-w-md flex-col items-center px-6 py-24 text-center">
          <div className="w-full rounded-2xl border border-night-line bg-night-surface/60 p-8 shadow-2xl backdrop-blur-md">
            <h1 className="mt-6 font-display text-2xl text-mist">SET ORGANIZER PASSCODE</h1>
            <p className="mt-2 text-sm text-mist-muted">Create a passcode to secure the organizer portal.</p>
            <form onSubmit={handleCreatePasscodeSubmit} className="mt-6 space-y-4">
              <div className="flex flex-col gap-2 text-left">
                <label className="font-mono text-xs uppercase tracking-wider text-mist-muted">New Passcode</label>
                <input
                  type="text"
                  required
                  placeholder="Enter new passcode..."
                  value={createPasscode}
                  onChange={(e) => setCreatePasscode(e.target.value)}
                  className="rounded-stub border border-night-line bg-night px-4 py-3 text-sm text-mist focus:border-spotlight focus:outline-none w-full"
                />
              </div>
              <div className="flex flex-col gap-2 text-left">
                <label className="font-mono text-xs uppercase tracking-wider text-mist-muted">Confirm Passcode</label>
                <input
                  type="text"
                  required
                  placeholder="Confirm passcode..."
                  value={createPasscodeConfirm}
                  onChange={(e) => setCreatePasscodeConfirm(e.target.value)}
                  className="rounded-stub border border-night-line bg-night px-4 py-3 text-sm text-mist focus:border-spotlight focus:outline-none w-full"
                />
              </div>
              {createError && (
                <p className="text-xs font-semibold text-red-400 mt-1">{createError}</p>
              )}
              <button type="submit" className="btn-primary w-full mt-2">Save Passcode</button>
            </form>
          </div>
          <p className="mt-6 text-xs text-mist-muted">Demo Passcode: <code className="text-spotlight">habbis2026</code></p>
        </section>
      );
    }
    return (
      <section className="relative mx-auto flex max-w-md flex-col items-center px-6 py-24 text-center">
        <div className="absolute inset-x-0 top-0 -z-10 h-80 bg-stage-glow opacity-80" />
        <div className="w-full rounded-2xl border border-night-line bg-night-surface/60 p-8 shadow-2xl backdrop-blur-md">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-spotlight/10 text-spotlight">
            <svg
              className="h-8 w-8"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
              />
            </svg>
          </div>
          <h1 className="mt-6 font-display text-2xl text-mist">ORGANIZER PORTAL</h1>
          <p className="mt-2 text-sm text-mist-muted">
            This area is restricted to authorized event organizers.
          </p>
          {showRecovery ? (
            <form onSubmit={handleRecoverySubmit} className="mt-6 space-y-4">
              <div className="flex flex-col gap-2 text-left">
                <label className="font-mono text-xs uppercase tracking-wider text-mist-muted">New Passcode</label>
                <input
                  type="text"
                  required
                  placeholder="Enter new passcode..."
                  value={newPasscode}
                  onChange={(e) => setNewPasscode(e.target.value)}
                  className="rounded-stub border border-night-line bg-night px-4 py-3 text-sm text-mist focus:border-spotlight focus:outline-none w-full"
                />
              </div>
              {recoveryError && (
                <p className="text-xs font-semibold text-red-400 mt-1">{recoveryError}</p>
              )}
              <div className="flex items-center justify-between mt-2">
                <button type="submit" className="btn-primary w-full mr-2">Save Passcode</button>
                <button
                  type="button"
                  className="text-xs text-spotlight underline"
                  onClick={() => setShowRecovery(false)}
                >
                  Cancel
                </button>
              </div>
            </form>
          ) : (
            <form onSubmit={handleAuthSubmit} className="mt-6 space-y-4">
              <div className="flex flex-col gap-2 text-left">
                <label className="font-mono text-xs uppercase tracking-wider text-mist-muted">Organizer Passcode</label>
                <div className="relative">
                  <input
                    type={showPasscode ? "text" : "password"}
                    required
                    placeholder="Enter passcode..."
                    value={passcode}
                    onChange={(e) => setPasscode(e.target.value)}
                    className="rounded-stub border border-night-line bg-night px-4 py-3 text-sm text-mist focus:border-spotlight focus:outline-none w-full pr-10"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPasscode(!showPasscode)}
                    className="absolute inset-y-0 right-0 flex items-center px-2 text-mist"
                  >
                    {showPasscode ? (
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path d="M10 3a7 7 0 00-7 7c0 1.657.672 3.157 1.762 4.236l-1.415 1.415A8.96 8.96 0 010 10a9 9 0 0118 0 8.96 8.96 0 01-3.347 5.652l-1.415-1.415A6.978 6.978 0 0017 10a7 7 0 00-7-7z"/></svg>
                    ) : (
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path d="M13.875 12.973a3 3 0 01-4.848-3.183L9 9.5l-.027-.027A3 3 0 0112.975 13.87l.9.103zM6.707 5.293a1 1 0 011.414 0L10 7.172l1.879-1.879a1 1 0 111.414 1.414L11.414 8.586l1.879 1.879a1 1 0 01-1.414 1.414L10 10l-1.879 1.879a1 1 0 01-1.414-1.414L8.586 8.586 6.707 6.707a1 1 0 010-1.414z"/></svg>
                    )}
                  </button>
                </div>
              </div>
              {authError && (
                <p className="text-xs font-semibold text-red-400 mt-1">{authError}</p>
              )}
              <div className="flex items-center justify-between mt-2">
                <button type="submit" className="btn-primary w-full mr-2">Unlock Portal</button>
                <button
                  type="button"
                  className="text-xs text-spotlight underline"
                  onClick={() => setShowRecovery(true)}
                >
                  Forgot Passcode?
                </button>
              </div>
            </form>
          )}
        </div>
        <p className="mt-6 text-xs text-mist-muted">
          Demo Passcode: <code className="text-spotlight">habbis2026</code>
        </p>
      </section>
    );
  }

  return (
    <section className="relative mx-auto max-w-3xl px-6 py-16">
      {/* Background Stage Glow Effect */}
      <div className="absolute inset-x-0 top-0 -z-10 h-80 bg-stage-glow opacity-80" />

      <div className="flex flex-col items-center justify-center gap-2">
        <p className="label-eyebrow text-center">Organizer Portal</p>
        <h1 className="mt-2 text-center font-display text-4xl text-mist sm:text-5xl">
          CREATE NEW EVENT
        </h1>
        <div className="flex flex-col items-center gap-2 mt-4">
          <button
            type="button"
            onClick={() => setShowChangePasscode(!showChangePasscode)}
            className="text-xs text-spotlight underline"
          >
            {showChangePasscode ? "Cancel" : "Change Passcode"}
          </button>
          {showChangePasscode && (
            <form onSubmit={handleChangePasscodeSubmit} className="mt-4 space-y-2 w-full max-w-sm">
              <div className="flex flex-col gap-1">
                <label className="font-mono text-xs uppercase text-mist-muted">New Passcode</label>
                <input
                  type="text"
                  required
                  placeholder="Enter new passcode"
                  value={newPasscode}
                  onChange={(e) => setNewPasscode(e.target.value)}
                  className="rounded-stub border border-night-line bg-night px-4 py-2 text-sm text-mist focus:border-spotlight focus:outline-none w-full"
                />
              </div>
              <div className="flex flex-col gap-1">
                <label className="font-mono text-xs uppercase text-mist-muted">Confirm Passcode</label>
                <input
                  type="text"
                  required
                  placeholder="Confirm new passcode"
                  value={newPasscodeConfirm}
                  onChange={(e) => setNewPasscodeConfirm(e.target.value)}
                  className="rounded-stub border border-night-line bg-night px-4 py-2 text-sm text-mist focus:border-spotlight focus:outline-none w-full"
                />
              </div>
              {changeError && (
                <p className="text-xs text-red-400 mt-1">{changeError}</p>
              )}
              <button type="submit" className="btn-primary w-full mt-2">
                Save New Passcode
              </button>
            </form>
          )}
        </div>

      </div>
      <p className="mt-2 text-center text-sm text-mist-muted">
        Fill in the details to publish your event live on Habbis Pulse.
      </p>

      {success && (
        <div className="mt-8 rounded-lg border border-emerald-500/20 bg-emerald-500/10 p-4 text-center text-emerald-400">
          <p className="font-semibold text-lg">Event Created Successfully!</p>
          <p className="text-xs text-emerald-400/80 mt-1">Redirecting to event details...</p>
        </div>
      )}

      {error && (
        <div className="mt-8 rounded-lg border border-red-500/20 bg-red-500/10 p-4 text-center text-red-400 font-semibold">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="mt-10 space-y-8 rounded-2xl border border-night-line bg-night-surface/60 p-8 backdrop-blur-md">
        {/* Core Event Info */}
        <div className="space-y-6">
          <h2 className="border-b border-night-line pb-3 font-display text-2xl text-mist">
            1. General Information
          </h2>

          <div className="grid gap-6 md:grid-cols-2">
            <div className="flex flex-col gap-2">
              <label className="font-mono text-xs text-mist-muted uppercase tracking-wider">
                Event Title *
              </label>
              <input
                type="text"
                required
                placeholder="e.g. Rhythm & Blues Session"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="rounded-stub border border-night-line bg-night px-4 py-3 text-sm text-mist focus:border-spotlight focus:outline-none"
              />
            </div>

            <div className="flex flex-col gap-2">
              <label className="font-mono text-xs text-mist-muted uppercase tracking-wider">
                Category *
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="rounded-stub border border-night-line bg-night px-4 py-3 text-sm text-mist focus:border-spotlight focus:outline-none"
              >
                {CATEGORIES.filter((c) => c !== "All").map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            <div className="flex flex-col gap-2">
              <label className="font-mono text-xs text-mist-muted uppercase tracking-wider">
                Event Date *
              </label>
              <input
                type="date"
                required
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="rounded-stub border border-night-line bg-night px-4 py-3 text-sm text-mist focus:border-spotlight focus:outline-none"
              />
            </div>

            <div className="flex flex-col gap-2">
              <label className="font-mono text-xs text-mist-muted uppercase tracking-wider">
                Start Time *
              </label>
              <input
                type="time"
                required
                value={time}
                onChange={(e) => setTime(e.target.value)}
                className="rounded-stub border border-night-line bg-night px-4 py-3 text-sm text-mist focus:border-spotlight focus:outline-none"
              />
            </div>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            <div className="flex flex-col gap-2">
              <label className="font-mono text-xs text-mist-muted uppercase tracking-wider">
                Venue Name *
              </label>
              <input
                type="text"
                required
                placeholder="e.g. Landmark Centre"
                value={venue}
                onChange={(e) => setVenue(e.target.value)}
                className="rounded-stub border border-night-line bg-night px-4 py-3 text-sm text-mist focus:border-spotlight focus:outline-none"
              />
            </div>

            <div className="flex flex-col gap-2">
              <label className="font-mono text-xs text-mist-muted uppercase tracking-wider">
                City *
              </label>
              <input
                type="text"
                required
                placeholder="Lagos"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                className="rounded-stub border border-night-line bg-night px-4 py-3 text-sm text-mist focus:border-spotlight focus:outline-none"
              />
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <label className="font-mono text-xs text-mist-muted uppercase tracking-wider">
              Event Description / Blurb *
            </label>
            <textarea
              required
              rows={3}
              placeholder="Give a short, exciting summary of the event details..."
              value={blurb}
              onChange={(e) => setBlurb(e.value || e.target.value)}
              className="rounded-stub border border-night-line bg-night px-4 py-3 text-sm text-mist focus:border-spotlight focus:outline-none"
            />
          </div>

          <div className="flex flex-col gap-2">
            <label className="font-mono text-xs text-mist-muted uppercase tracking-wider">
              Lineup / Artists (Comma separated)
            </label>
            <input
              type="text"
              placeholder="e.g. Wizkid, Tems, Burna Boy"
              value={lineupInput}
              onChange={(e) => setLineupInput(e.target.value)}
              className="rounded-stub border border-night-line bg-night px-4 py-3 text-sm text-mist focus:border-spotlight focus:outline-none"
            />
          </div>
        </div>

        {/* Media Select */}
        <div className="space-y-4">
          <h2 className="border-b border-night-line pb-3 font-display text-2xl text-mist">
            2. Event Visual Banner
          </h2>
          <div className="flex flex-col gap-2">
            <label className="font-mono text-xs text-mist-muted uppercase tracking-wider">
              Preset Themes (Quick Select)
            </label>
            <div className="grid gap-4 grid-cols-2 md:grid-cols-4">
              {IMAGE_PRESETS.map((preset) => (
                <button
                  key={preset.name}
                  type="button"
                  onClick={() => setImageUrl(preset.url)}
                  className={`relative h-20 rounded border-2 overflow-hidden transition-all text-left text-xs ${
                    imageUrl === preset.url ? "border-spotlight ring-2 ring-spotlight/50" : "border-night-line opacity-75 hover:opacity-100"
                  }`}
                >
                  <img src={preset.url} alt={preset.name} className="h-full w-full object-cover" />
                  <div className="absolute inset-0 bg-black/60 p-2 flex items-end">
                    <span className="font-semibold text-[9px] leading-tight text-white">{preset.name}</span>
                  </div>
                </button>
              ))}
            </div>
          </div>
          <div className="flex flex-col gap-2 mt-4">
            <label className="font-mono text-xs text-mist-muted uppercase tracking-wider">
              Custom Image URL
            </label>
            <input
              type="text"
              placeholder="Paste an Unsplash or static image link here"
              value={imageUrl}
              onChange={(e) => setImageUrl(e.target.value)}
              className="rounded-stub border border-night-line bg-night px-4 py-3 text-sm text-mist focus:border-spotlight focus:outline-none"
            />
          </div>
        </div>

        {/* Ticket Tiers */}
        <div className="space-y-6">
          <div className="flex items-center justify-between border-b border-night-line pb-3">
            <h2 className="font-display text-2xl text-mist">3. Ticket Tiers</h2>
            <button
              type="button"
              onClick={handleAddTier}
              className="rounded border border-spotlight/40 px-3 py-1 font-mono text-xs font-semibold text-spotlight hover:bg-spotlight/10 transition"
            >
              + Add Tier
            </button>
          </div>

          <div className="space-y-6">
            {tiers.map((tier, idx) => (
              <div
                key={tier.id}
                className="relative rounded-lg border border-night-line bg-night/30 p-5 space-y-4"
              >
                <button
                  type="button"
                  onClick={() => handleRemoveTier(idx)}
                  className="absolute right-4 top-4 text-xs font-semibold text-red-400 hover:text-red-300 transition"
                  title="Remove Tier"
                >
                  Remove
                </button>

                <p className="font-mono text-[10px] uppercase text-spotlight font-semibold">Tier #{idx + 1}</p>

                <div className="grid gap-4 md:grid-cols-3">
                  <div className="flex flex-col gap-2">
                    <label className="font-mono text-[10px] text-mist-muted uppercase">
                      Tier Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. VIP Access"
                      value={tier.name}
                      onChange={(e) => handleTierChange(idx, "name", e.target.value)}
                      className="rounded border border-night-line bg-night px-3 py-2 text-xs text-mist focus:border-spotlight focus:outline-none"
                    />
                  </div>

                  <div className="flex flex-col gap-2">
                    <label className="font-mono text-[10px] text-mist-muted uppercase">
                      Price ($) *
                    </label>
                    <input
                      type="number"
                      required
                      min="0"
                      value={tier.price}
                      onChange={(e) => handleTierChange(idx, "price", e.target.value)}
                      className="rounded border border-night-line bg-night px-3 py-2 text-xs text-mist focus:border-spotlight focus:outline-none"
                    />
                  </div>

                  <div className="flex flex-col gap-2">
                    <label className="font-mono text-[10px] text-mist-muted uppercase">
                      Perks (Comma separated)
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Free drink, VIP Lounge"
                      value={tier.perksInput}
                      onChange={(e) => handleTierChange(idx, "perksInput", e.target.value)}
                      className="rounded border border-night-line bg-night px-3 py-2 text-xs text-mist focus:border-spotlight focus:outline-none"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Publish Action */}
        <div className="pt-4">
          <button type="submit" className="btn-primary w-full text-base py-3.5">
            Publish Event Live
          </button>
        </div>
      </form>
    </section>
  );
}
