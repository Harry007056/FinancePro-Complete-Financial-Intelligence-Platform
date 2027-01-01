import { useState } from "react";
import type { FormEvent } from "react";
import { Bell, Check, Eye, LockKeyhole, Moon, Palette, Save, ShieldCheck, Sun, UserRound } from "lucide-react";
import { PageHeading, Panel } from "../components/common/UI";

interface SettingsProps {
  light: boolean;
  onToggleTheme: () => void;
}
interface ToggleRowProps {
  title: string;
  description: string;
  checked: boolean;
  onChange: () => void;
}
function ToggleRow({ title, description, checked, onChange }: ToggleRowProps) {
  return <div className="preference-row"><span><strong>{title}</strong><small>{description}</small></span><button className={`switch${checked ? " on" : ""}`} role="switch" aria-checked={checked} aria-label={title} onClick={onChange}><i /></button></div>;
}

function Settings({ light, onToggleTheme }: SettingsProps) {
  const [name, setName] = useState(() => localStorage.getItem("financepro-name") || "Alex Morgan");
  const [email, setEmail] = useState(() => localStorage.getItem("financepro-email") || "alex.morgan@example.com");
  const [currency, setCurrency] = useState(() => localStorage.getItem("financepro-currency") || "INR");
  const [emailUpdates, setEmailUpdates] = useState(() => localStorage.getItem("financepro-email-updates") !== "false");
  const [budgetAlerts, setBudgetAlerts] = useState(() => localStorage.getItem("financepro-budget-alerts") !== "false");
  const [privacyMode, setPrivacyMode] = useState(() => localStorage.getItem("financepro-privacy-mode") === "true");
  const [saved, setSaved] = useState(false);

  function saveProfile(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    localStorage.setItem("financepro-name", name.trim());
    localStorage.setItem("financepro-email", email.trim());
    setSaved(true);
    window.setTimeout(() => setSaved(false), 2400);
  }
  function saveCurrency(value: string) {
    setCurrency(value);
    localStorage.setItem("financepro-currency", value);
  }

  return (
    <div className="page-stack">
      <PageHeading eyebrow="MAKE IT YOURS" title="Settings" description="Manage your profile and tailor your FinancePro experience." />
      <div className="settings-layout">
        <div className="settings-main">
          <Panel title="Profile information" subtitle="Your personal details for this demo account">
            <form className="settings-form" onSubmit={saveProfile}>
              <div className="profile-edit-avatar"><span className="avatar">A</span><div><strong>Personal profile</strong><small>Demo account · stored in this browser</small></div></div>
              <div className="form-columns"><label className="field-group"><span>Full name</span><input className="text-input" value={name} onChange={(event) => setName(event.target.value)} minLength={2} required /></label><label className="field-group"><span>Email address</span><input className="text-input" type="email" value={email} onChange={(event) => setEmail(event.target.value)} required /></label></div>
              <div className="settings-form-footer"><small>Profile changes are stored locally on this device.</small><button className="button button-primary" type="submit"><Save size={15} />{saved ? "Saved" : "Save profile"}</button></div>
            </form>
          </Panel>
          <Panel title="Appearance" subtitle="Choose how FinancePro looks on this device">
            <div className="appearance-setting"><span className="setting-icon"><Palette size={17} /></span><span className="setting-copy"><strong>Color theme</strong><small>Switch between light and dark appearance.</small></span><button className="button button-secondary theme-choice" onClick={onToggleTheme}>{light ? <><Sun size={15} />Light</> : <><Moon size={15} />Dark</>}</button></div>
            <div className="appearance-setting"><span className="setting-icon cyan"><span>₹</span></span><span className="setting-copy"><strong>Display currency</strong><small>Used for financial values throughout the app.</small></span><select aria-label="Display currency" className="text-input currency-select" value={currency} onChange={(event) => saveCurrency(event.target.value)}><option value="INR">INR · Indian Rupee (₹)</option><option value="USD">USD · US Dollar ($)</option><option value="EUR">EUR · Euro (€)</option><option value="GBP">GBP · British Pound (£)</option></select></div>
          </Panel>
          <Panel title="Notifications" subtitle="Choose which demo reminders are enabled">
            <ToggleRow title="Product updates" description="Occasional updates about features and improvements." checked={emailUpdates} onChange={() => { const next = !emailUpdates; setEmailUpdates(next); localStorage.setItem("financepro-email-updates", String(next)); }} />
            <ToggleRow title="Budget reminders" description="A reminder when you're approaching a sample monthly budget." checked={budgetAlerts} onChange={() => { const next = !budgetAlerts; setBudgetAlerts(next); localStorage.setItem("financepro-budget-alerts", String(next)); }} />
          </Panel>
        </div>
        <aside className="settings-side">
          <Panel title="Account" subtitle="Local demo environment">
            <div className="account-status"><span><Check size={15} /></span><div><strong>Demo account active</strong><small>No backend account is connected.</small></div></div>
            <div className="account-detail"><UserRound size={15} /><span>Account type</span><strong>Personal</strong></div>
            <div className="account-detail"><LockKeyhole size={15} /><span>Data storage</span><strong>This device</strong></div>
          </Panel>
          <Panel title="Privacy" subtitle="Your demo choices">
            <div className="privacy-intro"><ShieldCheck size={18} /><p>Your sample data stays in your browser's local storage and is not sent to a server by this demo.</p></div>
            <ToggleRow title="Privacy mode" description="Hide balances on dashboard cards." checked={privacyMode} onChange={() => { const next = !privacyMode; setPrivacyMode(next); localStorage.setItem("financepro-privacy-mode", String(next)); }} />
            <div className="privacy-setting"><Eye size={15} /><span>Assistant data</span><strong>Demo only</strong></div>
          </Panel>
          <div className="settings-help"><Bell size={16} /><p>Have a question? Visit the <a href="/assistant">financial assistant</a> for general educational information.</p></div>
        </aside>
      </div>
      <p className="settings-disclaimer">FinancePro is an educational frontend demo. This is not a connected financial account.</p>
    </div>
  );
}

export default Settings;
