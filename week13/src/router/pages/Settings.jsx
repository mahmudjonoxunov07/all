import { NavLink, Outlet } from 'react-router-dom';

const tabs = [
  { to: '.', label: 'Profile', end: true },
  { to: 'appearance', label: 'Appearance', end: false },
  { to: 'notifications', label: 'Notifications', end: false },
];

function Settings() {
  return (
    <section className="section settings-page" aria-labelledby="settings-title">
      <p className="eyebrow">Exercise · nested routes</p>
      <h1 id="settings-title">Settings</h1>
      <p className="section-note">
        This page owns its own navigation. Each tab is a child route rendered into the{' '}
        <code>&lt;Outlet /&gt;</code> below, so the heading and tab bar never re-render.
      </p>

      <div className="settings-shell">
        <nav className="settings-tabs" aria-label="Settings sections">
          {tabs.map((tab) => (
            <NavLink
              key={tab.label}
              to={tab.to}
              end={tab.end}
              className={({ isActive }) => (isActive ? 'settings-tab is-active' : 'settings-tab')}
            >
              {tab.label}
            </NavLink>
          ))}
        </nav>
        <div className="settings-panel">
          <Outlet />
        </div>
      </div>
    </section>
  );
}

export function SettingsProfile() {
  return (
    <div>
      <h2>Profile</h2>
      <p>Rendered by the index route. It mounts as soon as you open Settings.</p>
      <dl className="settings-list">
        <div><dt>Name</dt><dd>Mahmudjon Okhunov</dd></div>
        <div><dt>Student ID</dt><dd>202537229</dd></div>
        <div><dt>Programme</dt><dd>Computer Engineering</dd></div>
      </dl>
    </div>
  );
}

export function SettingsAppearance() {
  return (
    <div>
      <h2>Appearance</h2>
      <p>Rendered by <code>settings/appearance</code>, one level below the Settings route.</p>
      <p className="settings-note">
        Notice the tab bar stays still: nested routes only swap the panel, never the parent.
      </p>
    </div>
  );
}

export function SettingsNotifications() {
  return (
    <div>
      <h2>Notifications</h2>
      <p>Rendered by <code>settings/notifications</code>.</p>
      <p className="settings-note">
        Refresh the page on this tab — the parent route is still restored from the URL.
      </p>
    </div>
  );
}

export default Settings;
