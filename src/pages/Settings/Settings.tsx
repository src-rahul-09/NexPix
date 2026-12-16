import { useEffect, useState } from "react";
import {
  Settings as SettingsIcon,
  Image,
  Download,
  Trash2,
  RotateCcw,
  Save,
  CheckCircle2,
} from "lucide-react";

interface UserSettings {
  defaultFormat: string;
  imageQuality: number;
  autoDownload: boolean;
  saveHistory: boolean;
}

const DEFAULT_SETTINGS: UserSettings = {
  defaultFormat: "webp",
  imageQuality: 80,
  autoDownload: false,
  saveHistory: true,
};

function Settings() {
  const [settings, setSettings] =
    useState<UserSettings>(DEFAULT_SETTINGS);

  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const storedSettings = localStorage.getItem("nexpix_settings");

    if (storedSettings) {
      try {
        setSettings({
          ...DEFAULT_SETTINGS,
          ...JSON.parse(storedSettings),
        });
      } catch {
        localStorage.removeItem("nexpix_settings");
      }
    }
  }, []);

  const updateSetting = <K extends keyof UserSettings>(
    key: K,
    value: UserSettings[K]
  ) => {
    setSettings((prev) => ({
      ...prev,
      [key]: value,
    }));

    setSaved(false);
  };

  const saveSettings = () => {
    localStorage.setItem(
      "nexpix_settings",
      JSON.stringify(settings)
    );

    setSaved(true);

    setTimeout(() => setSaved(false), 2500);
  };

  const resetSettings = () => {
    setSettings(DEFAULT_SETTINGS);
    localStorage.setItem(
      "nexpix_settings",
      JSON.stringify(DEFAULT_SETTINGS)
    );

    setSaved(false);
  };

  return (
    <div className="mx-auto max-w-5xl space-y-8">

      {/* Header */}
      <div>
        <div className="mb-2 flex items-center gap-3">
          <SettingsIcon className="text-[var(--primary)]" size={28} />

          <h1 className="text-3xl font-bold text-[var(--text-primary)]">
            Settings
          </h1>
        </div>

        <p className="text-[var(--text-secondary)]">
          Customize your NexPix experience and manage your preferences.
        </p>
      </div>

      {/* Image Settings */}
      <section className="rounded-2xl border border-[var(--border)] bg-[var(--bg-secondary)] p-6">

        <div className="mb-6 flex items-center gap-3">
          <Image className="text-[var(--primary)]" />

          <div>
            <h2 className="font-semibold text-[var(--text-primary)]">
              Image Preferences
            </h2>

            <p className="text-sm text-[var(--text-muted)]">
              Configure your default image processing options.
            </p>
          </div>
        </div>

        <div className="space-y-6">

          {/* Default Format */}
          <div>
            <label className="mb-2 block text-sm font-medium text-[var(--text-primary)]">
              Default Image Format
            </label>

            <select
              value={settings.defaultFormat}
              onChange={(e) =>
                updateSetting("defaultFormat", e.target.value)
              }
              className="w-full rounded-xl border border-[var(--border)] bg-[var(--bg-primary)] px-4 py-3 text-[var(--text-primary)] outline-none focus:border-[var(--primary)]"
            >
              <option value="webp">WebP</option>
              <option value="jpeg">JPEG</option>
              <option value="png">PNG</option>
            </select>

            <p className="mt-2 text-xs text-[var(--text-muted)]">
              This preference will be used as the default output format.
            </p>
          </div>

          {/* Image Quality */}
          <div>
            <div className="mb-3 flex items-center justify-between">
              <label className="text-sm font-medium text-[var(--text-primary)]">
                Default Image Quality
              </label>

              <span className="font-semibold text-[var(--primary)]">
                {settings.imageQuality}%
              </span>
            </div>

            <input
              type="range"
              min="10"
              max="100"
              value={settings.imageQuality}
              onChange={(e) =>
                updateSetting("imageQuality", Number(e.target.value))
              }
              className="w-full accent-[var(--primary)]"
            />

            <div className="flex justify-between text-xs text-[var(--text-muted)]">
              <span>Smaller file</span>
              <span>Higher quality</span>
            </div>
          </div>

        </div>
      </section>

      {/* Download Settings */}
      <section className="rounded-2xl border border-[var(--border)] bg-[var(--bg-secondary)] p-6">

        <div className="mb-6 flex items-center gap-3">
          <Download className="text-[var(--primary)]" />

          <div>
            <h2 className="font-semibold text-[var(--text-primary)]">
              Download Preferences
            </h2>

            <p className="text-sm text-[var(--text-muted)]">
              Control how processed files are handled.
            </p>
          </div>
        </div>

        <div className="space-y-5">

          <SettingToggle
            title="Automatic Download"
            description="Automatically download files after processing."
            enabled={settings.autoDownload}
            onChange={(value) =>
              updateSetting("autoDownload", value)
            }
          />

          <SettingToggle
            title="Save Processing History"
            description="Keep a record of your processed files in history."
            enabled={settings.saveHistory}
            onChange={(value) =>
              updateSetting("saveHistory", value)
            }
          />

        </div>
      </section>

      {/* Data Management */}
      <section className="rounded-2xl border border-[var(--border)] bg-[var(--bg-secondary)] p-6">

        <div className="mb-4 flex items-center gap-3">
          <Trash2 className="text-[var(--primary)]" />

          <div>
            <h2 className="font-semibold text-[var(--text-primary)]">
              Data Management
            </h2>

            <p className="text-sm text-[var(--text-muted)]">
              Manage your locally stored preferences and records.
            </p>
          </div>
        </div>

        <p className="text-sm text-[var(--text-secondary)]">
          Your current preferences and processing history are stored
          in this browser. Clearing browser storage may remove them.
        </p>

      </section>

      {/* Actions */}
      <div className="flex flex-wrap items-center justify-between gap-4">

        <button
          onClick={resetSettings}
          className="flex items-center gap-2 rounded-xl border border-[var(--border)] px-5 py-3 text-sm text-[var(--text-secondary)] transition hover:border-[var(--primary)] hover:text-[var(--primary)]"
        >
          <RotateCcw size={17} />
          Reset Defaults
        </button>

        <button
          onClick={saveSettings}
          className="flex items-center gap-2 rounded-xl bg-[var(--primary)] px-6 py-3 text-sm font-semibold text-white transition hover:opacity-90"
        >
          {saved ? (
            <>
              <CheckCircle2 size={17} />
              Saved Successfully
            </>
          ) : (
            <>
              <Save size={17} />
              Save Changes
            </>
          )}
        </button>

      </div>

    </div>
  );
}

interface SettingToggleProps {
  title: string;
  description: string;
  enabled: boolean;
  onChange: (value: boolean) => void;
}

function SettingToggle({
  title,
  description,
  enabled,
  onChange,
}: SettingToggleProps) {
  return (
    <div className="flex items-center justify-between gap-4">

      <div>
        <h3 className="text-sm font-medium text-[var(--text-primary)]">
          {title}
        </h3>

        <p className="mt-1 text-xs text-[var(--text-muted)]">
          {description}
        </p>
      </div>

      <button
        type="button"
        role="switch"
        aria-checked={enabled}
        onClick={() => onChange(!enabled)}
        className={`relative h-6 w-11 shrink-0 rounded-full transition ${
          enabled
            ? "bg-[var(--primary)]"
            : "bg-gray-500"
        }`}
      >
        <span
          className={`absolute top-1 h-4 w-4 rounded-full bg-white transition ${
            enabled ? "left-6" : "left-1"
          }`}
        />
      </button>

    </div>
  );
}

export default Settings;