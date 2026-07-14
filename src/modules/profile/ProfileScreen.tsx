import { useState, type FormEvent } from "react";
import { Check, Globe2, ShieldCheck, UserRound } from "lucide-react";
import { useLiveQuery } from "dexie-react-hooks";
import { db } from "@/platform/database/database";
import {
  DEFAULT_USER_ID,
  userProfileSchema,
  type UserProfile
} from "@/platform/database/entities";
import { updateProfile } from "@/platform/database/repositories";
import { Badge, Button, Card, CardHeader, Skeleton } from "@/design-system/components";

export function ProfileScreen() {
  const profile = useLiveQuery(() => db.profiles.get(DEFAULT_USER_ID), []);

  if (!profile) {
    return (
      <div className="content-page">
        <Skeleton className="profile-hero-skeleton" />
        <Skeleton className="settings-card-skeleton" />
      </div>
    );
  }

  return <ProfileForm key={profile.revision} profile={profile} />;
}

function ProfileForm({ profile }: { readonly profile: UserProfile }) {
  const [displayName, setDisplayName] = useState(profile.displayName);
  const [email, setEmail] = useState(profile.email);
  const [timezone, setTimezone] = useState(profile.timezone);
  const [unitSystem, setUnitSystem] = useState(profile.unitSystem);
  const [status, setStatus] = useState<"idle" | "saving" | "saved" | "error">(
    "idle"
  );
  const [error, setError] = useState("");

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    const result = userProfileSchema
      .pick({
        displayName: true,
        email: true,
        timezone: true,
        unitSystem: true
      })
      .safeParse({ displayName, email, timezone, unitSystem });

    if (!result.success) {
      setError(result.error.issues[0]?.message ?? "Review your profile details.");
      return;
    }

    setStatus("saving");
    setError("");
    try {
      await updateProfile(result.data);
      setStatus("saved");
      window.setTimeout(() => setStatus("idle"), 1800);
    } catch {
      setStatus("error");
      setError("Your profile could not be saved. Existing data is unchanged.");
    }
  };

  return (
    <div className="content-page">
      <section className="profile-hero">
        <div className="profile-avatar-large">
          {profile.displayName.slice(0, 1).toUpperCase()}
        </div>
        <div>
          <Badge tone="primary">Local primary profile</Badge>
          <h2>{profile.displayName}</h2>
          <p>
            Level {profile.level} · {profile.currentXp} XP · Private by default
          </p>
        </div>
        <span className="profile-security">
          <ShieldCheck />
          Stored on this device
        </span>
      </section>

      <div className="settings-layout">
        <Card className="settings-main-card">
          <CardHeader
            description="These details personalize units, dates, and coaching context."
            eyebrow="Identity"
            title="Profile details"
          />
          <form className="form-grid" onSubmit={(event) => void submit(event)}>
            <label className="field">
              <span>Display name</span>
              <span className="field-input">
                <UserRound />
                <input
                  autoComplete="name"
                  maxLength={60}
                  onChange={(event) => setDisplayName(event.target.value)}
                  value={displayName}
                />
              </span>
            </label>
            <label className="field">
              <span>Email <small>Optional</small></span>
              <span className="field-input">
                <input
                  autoComplete="email"
                  onChange={(event) => setEmail(event.target.value)}
                  placeholder="you@example.com"
                  type="email"
                  value={email}
                />
              </span>
            </label>
            <label className="field">
              <span>Timezone</span>
              <span className="field-input">
                <Globe2 />
                <input
                  onChange={(event) => setTimezone(event.target.value)}
                  value={timezone}
                />
              </span>
            </label>
            <fieldset className="field">
              <legend>Measurement units</legend>
              <div className="segmented-control">
                <button
                  aria-pressed={unitSystem === "metric"}
                  onClick={() => setUnitSystem("metric")}
                  type="button"
                >
                  Metric
                  <small>kg, cm</small>
                </button>
                <button
                  aria-pressed={unitSystem === "imperial"}
                  onClick={() => setUnitSystem("imperial")}
                  type="button"
                >
                  Imperial
                  <small>lb, in</small>
                </button>
              </div>
            </fieldset>
            {error ? <p className="form-error form-grid-full">{error}</p> : null}
            <div className="form-actions form-grid-full">
              {status === "saved" ? (
                <span className="saved-state"><Check /> Profile saved</span>
              ) : null}
              <Button disabled={status === "saving"} type="submit">
                {status === "saving" ? "Saving..." : "Save profile"}
              </Button>
            </div>
          </form>
        </Card>

        <Card className="settings-side-card">
          <CardHeader eyebrow="Progression" title="Foundation status" />
          <div className="foundation-checklist">
            <span className={profile.displayName !== "Ascendant" ? "complete" : ""}>
              <Check /> Personalized identity
            </span>
            <span className={profile.email ? "complete" : ""}>
              <Check /> Recovery contact
            </span>
            <span className="complete"><Check /> Timezone configured</span>
            <span className="complete"><Check /> Unit system selected</span>
          </div>
          <p className="privacy-note">
            Profile information remains in IndexedDB. Remote synchronization is
            not enabled in Version 1.
          </p>
        </Card>
      </div>
    </div>
  );
}

