import { useState } from "react";
import {
  UserRound,
  Palette,
  Bell,
  X,
  Save,
  CheckCircle,
} from "lucide-react";

export default function Settings() {
  const [profile, setProfile] = useState(() => {
    const saved = localStorage.getItem("studenthub-profile");

    return saved
      ? JSON.parse(saved)
      : {
          name: "Admin User",
          email: "admin@studenthub.com",
          role: "Administrator",
        };
  });

  const [notifications, setNotifications] = useState(
    () => localStorage.getItem("studenthub-notifications") !== "false"
  );

  const [activeModal, setActiveModal] = useState("");
  const [formData, setFormData] = useState(profile);
  const [savedMessage, setSavedMessage] = useState("");

  const openProfile = () => {
    setFormData(profile);
    setActiveModal("profile");
  };

  const saveProfile = (e) => {
    e.preventDefault();

    setProfile(formData);
    localStorage.setItem(
      "studenthub-profile",
      JSON.stringify(formData)
    );

    setActiveModal("");
    setSavedMessage("Profile updated successfully!");

    setTimeout(() => setSavedMessage(""), 2500);
  };

  const toggleNotifications = () => {
    const updated = !notifications;

    setNotifications(updated);
    localStorage.setItem(
      "studenthub-notifications",
      String(updated)
    );
  };

  return (
    <div className="w-full max-w-[850px]">

      {/* Page Heading */}
      <div className="mb-7">
        <h2 className="text-2xl font-bold text-[#3B2923]">
          Settings
        </h2>
        <p className="mt-1 text-sm text-[#9B8B80]">
          Manage your StudentHub preferences.
        </p>
      </div>

      {/* Success Message */}
      {savedMessage && (
        <div className="mb-5 flex items-center gap-2 rounded-xl bg-green-50 p-3 text-sm text-green-700">
          <CheckCircle size={18} />
          {savedMessage}
        </div>
      )}

      {/* Profile Section */}
      <div
        onClick={openProfile}
        className="group flex cursor-pointer items-center justify-between border-b border-[#EEE5DC] px-5 py-5 transition hover:bg-white"
      >
        <div className="flex items-center gap-4">
          <div className="rounded-xl bg-[#F2E8DF] p-3 text-[#795548]">
            <UserRound size={23} />
          </div>

          <div>
            <h3 className="font-semibold text-[#3B2923]">
              Administrator Profile
            </h3>
            <p className="text-sm text-[#9B8B80]">
              {profile.name} · {profile.email}
            </p>
          </div>
        </div>

        <button className="text-sm font-medium text-[#795548] opacity-0 transition group-hover:opacity-100">
          Edit →
        </button>
      </div>

      {/* Appearance Section */}
      <div
        onClick={() => setActiveModal("appearance")}
        className="group flex cursor-pointer items-center justify-between border-b border-[#EEE5DC] px-5 py-5 transition hover:bg-white"
      >
        <div className="flex items-center gap-4">
          <div className="rounded-xl bg-[#F2E8DF] p-3 text-[#795548]">
            <Palette size={23} />
          </div>

          <div>
            <h3 className="font-semibold text-[#3B2923]">
              Appearance
            </h3>
            <p className="text-sm text-[#9B8B80]">
              Brown and white dashboard theme.
            </p>
          </div>
        </div>

        <span className="rounded-full bg-[#EEE2D8] px-4 py-1 text-xs font-semibold text-[#795548]">
          Brown / White
        </span>
      </div>

      {/* Notification Section */}
      <div className="flex items-center justify-between border-b border-[#EEE5DC] px-5 py-5">
        <div className="flex items-center gap-4">
          <div className="rounded-xl bg-[#F2E8DF] p-3 text-[#795548]">
            <Bell size={23} />
          </div>

          <div>
            <h3 className="font-semibold text-[#3B2923]">
              Notifications
            </h3>
            <p className="text-sm text-[#9B8B80]">
              Enable or disable notification preference.
            </p>
          </div>
        </div>

        <button
          onClick={toggleNotifications}
          className={`relative h-6 w-11 rounded-full transition ${
            notifications ? "bg-[#795548]" : "bg-gray-300"
          }`}
        >
          <span
            className={`absolute top-1 h-4 w-4 rounded-full bg-white transition ${
              notifications ? "left-6" : "left-1"
            }`}
          />
        </button>
      </div>

      <p className="mt-7 text-xs text-[#AD9D91]">
        Some settings are demonstration UI only.
      </p>

      {/* Modal */}
      {activeModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/40 p-4">

          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl">

            {/* Modal Header */}
            <div className="mb-6 flex items-center justify-between">
              <h2 className="text-xl font-bold text-[#3B2923]">
                {activeModal === "profile"
                  ? "Edit Profile"
                  : "Appearance Settings"}
              </h2>

              <button
                onClick={() => setActiveModal("")}
                className="rounded-lg p-2 text-[#795548] hover:bg-[#F8F5F0]"
              >
                <X size={21} />
              </button>
            </div>

            {/* Profile Edit Form */}
            {activeModal === "profile" && (
              <form onSubmit={saveProfile} className="space-y-4">

                <div>
                  <label className="mb-2 block text-sm font-medium text-[#3B2923]">
                    Full Name
                  </label>

                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        name: e.target.value,
                      })
                    }
                    required
                    className="w-full rounded-xl border border-[#E9DDD2] px-4 py-3 outline-none focus:border-[#795548]"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-[#3B2923]">
                    Email Address
                  </label>

                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        email: e.target.value,
                      })
                    }
                    required
                    className="w-full rounded-xl border border-[#E9DDD2] px-4 py-3 outline-none focus:border-[#795548]"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-[#3B2923]">
                    Role
                  </label>

                  <input
                    type="text"
                    value={formData.role}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        role: e.target.value,
                      })
                    }
                    className="w-full rounded-xl border border-[#E9DDD2] px-4 py-3 outline-none focus:border-[#795548]"
                  />
                </div>

                <button
                  type="submit"
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#795548] py-3 font-semibold text-white transition hover:bg-[#5D4037]"
                >
                  <Save size={18} />
                  Save Changes
                </button>

              </form>
            )}

            {/* Appearance Details */}
            {activeModal === "appearance" && (
              <div>
                <div className="mb-5 rounded-xl border border-[#E9DDD2] p-4">
                  <div className="mb-3 flex gap-2">
                    <div className="h-10 w-10 rounded-lg bg-[#3B2923]" />
                    <div className="h-10 w-10 rounded-lg bg-[#F8F5F0] border" />
                    <div className="h-10 w-10 rounded-lg bg-[#795548]" />
                    <div className="h-10 w-10 rounded-lg bg-white border" />
                  </div>

                  <h3 className="font-semibold text-[#3B2923]">
                    Brown & White Theme
                  </h3>

                  <p className="mt-1 text-sm text-[#9B8B80]">
                    Your current StudentHub dashboard appearance.
                  </p>
                </div>

                <button
                  onClick={() => setActiveModal("")}
                  className="w-full rounded-xl bg-[#795548] py-3 font-semibold text-white hover:bg-[#5D4037]"
                >
                  Done
                </button>
              </div>
            )}

          </div>
        </div>
      )}

    </div>
  );
}