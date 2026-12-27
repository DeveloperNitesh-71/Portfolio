export default function ProjectPreview({ theme }) {
  switch (theme) {
    case 'ecommerce':
      return (
        <div className="pv pv-ecom" aria-hidden="true">
          <div className="pv-window-bar">
            <span />
            <span />
            <span />
            <div className="pv-url">blossom-basket.vercel.app</div>
          </div>
          <div className="pv-ecom-body">
            <div className="pv-ecom-hero">
              <div className="pv-pill">NEW SEASON</div>
              <div className="pv-bar lg" />
              <div className="pv-bar sm" />
              <div className="pv-chip-row">
                <span className="pv-chip active">All</span>
                <span className="pv-chip">Bouquets</span>
                <span className="pv-chip">Plants</span>
              </div>
            </div>
            <div className="pv-ecom-grid">
              <div className="pv-prod">
                <div className="pv-thumb g1" />
                <div className="pv-bar xs" />
              </div>
              <div className="pv-prod">
                <div className="pv-thumb g2" />
                <div className="pv-bar xs" />
              </div>
              <div className="pv-prod">
                <div className="pv-thumb g3" />
                <div className="pv-bar xs" />
              </div>
            </div>
            <div className="pv-cart-badge">
              <span className="pv-dot-live" /> Cart • 3 Items
            </div>
          </div>
        </div>
      );

    case 'dashboard':
      return (
        <div className="pv pv-dash" aria-hidden="true">
          <div className="pv-window-bar">
            <span />
            <span />
            <span />
            <div className="pv-url">productivity-dashboard</div>
          </div>
          <div className="pv-dash-body">
            <div className="pv-dash-stats">
              <div className="pv-kpi">
                <span className="k">TASKS</span>
                <span className="v">12/14</span>
              </div>
              <div className="pv-kpi">
                <span className="k">FOCUS</span>
                <span className="v">4.5h</span>
              </div>
            </div>
            <div className="pv-chart">
              <span style={{ height: '38%' }} />
              <span style={{ height: '64%' }} />
              <span style={{ height: '52%' }} />
              <span style={{ height: '88%' }} className="hi" />
              <span style={{ height: '71%' }} />
              <span style={{ height: '95%' }} className="hi" />
            </div>
            <div className="pv-todo-row">
              <i className="ok" />
              <span>Ship API workflow</span>
            </div>
            <div className="pv-todo-row">
              <i />
              <span>Sync localStorage notes</span>
            </div>
          </div>
        </div>
      );

    case 'ems':
      return (
        <div className="pv pv-ems" aria-hidden="true">
          <div className="pv-window-bar">
            <span />
            <span />
            <span />
            <div className="pv-url">ems-management-system</div>
          </div>
          <div className="pv-ems-body">
            <div className="pv-role-tabs">
              <span className="active">Admin View</span>
              <span>Employee</span>
            </div>
            <div className="pv-ems-cols">
              <div className="pv-lane">
                <div className="pv-lane-h">Assigned</div>
                <div className="pv-card-mini" />
                <div className="pv-card-mini short" />
              </div>
              <div className="pv-lane">
                <div className="pv-lane-h">Active</div>
                <div className="pv-card-mini accent" />
              </div>
              <div className="pv-lane">
                <div className="pv-lane-h">Done</div>
                <div className="pv-card-mini done" />
                <div className="pv-card-mini short done" />
              </div>
            </div>
          </div>
        </div>
      );

    case 'business':
      return (
        <div className="pv pv-biz" aria-hidden="true">
          <div className="pv-window-bar">
            <span />
            <span />
            <span />
            <div className="pv-url">profile-for-business</div>
          </div>
          <div className="pv-biz-body">
            <div className="pv-biz-avatar" />
            <div className="pv-biz-lines">
              <div className="pv-bar md" />
              <div className="pv-bar sm" />
              <div className="pv-badge-row">
                <span>Gallery</span>
                <span>Resume PDF</span>
              </div>
            </div>
          </div>
        </div>
      );

    case 'hotel':
      return (
        <div className="pv pv-hotel" aria-hidden="true">
          <div className="pv-window-bar">
            <span />
            <span />
            <span />
            <div className="pv-url">auruma-grand.netlify.app</div>
          </div>
          <div className="pv-hotel-body">
            <div className="pv-hotel-arch">
              <div className="pv-hotel-brand">AURUMA GRAND</div>
              <div className="pv-hotel-sub">LIVE AVAILABILITY</div>
            </div>
            <div className="pv-booking-bar">
              <span>Check-in</span>
              <span>Suites</span>
              <span className="book-btn">Reserve</span>
            </div>
          </div>
        </div>
      );

    default:
      return null;
  }
}
