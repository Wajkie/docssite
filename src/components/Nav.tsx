interface NavItem {
  key: string;
  title: string;
}

interface AudienceTab {
  id: string;
  label: string;
}

interface Props {
  brand: string;
  items: NavItem[];
  activeId: string | null;
  audienceId: string;
  audiences: AudienceTab[];
  onAudienceChange: (id: string) => void;
}

const Nav: React.FC<Props> = ({ brand, items, activeId, audienceId, audiences, onAudienceChange }) => (
  <nav className="site-nav" aria-label="Sections">
    <div className="nav-brand">{brand}</div>
    {audiences.length > 1 && (
      <div className="audience-tabs">
        {audiences.map((a) => (
          <button
            key={a.id}
            type="button"
            className={`audience-tab${audienceId === a.id ? ' audience-tab--active' : ''}`}
            onClick={() => onAudienceChange(a.id)}
          >
            {a.label}
          </button>
        ))}
      </div>
    )}
    <ul className="nav-list">
      {items.map(({ key, title }) => (
        <li key={key} className="nav-item">
          <a
            href={`#${key}`}
            className={`nav-link${activeId === key ? ' nav-link--active' : ''}`}
          >
            {title}
          </a>
        </li>
      ))}
    </ul>
  </nav>
);

export default Nav;
