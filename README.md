# BrokerPro – RFP Management Platform

A React app for managing health insurance RFP cases, built with Create React App.

## Getting Started

```bash
npm install
npm start
```

Then open [http://localhost:3000](http://localhost:3000) in your browser.

## Build for Production

```bash
npm run build
```

## Project Structure

```
src/
├── App.jsx                    # Root component & routing logic
├── index.js                   # React entry point
├── styles.js                  # Shared inline style objects
├── data/
│   └── constants.js           # Mock data, status config, lookup lists
├── utils/
│   └── helpers.js             # Formatting helpers & StatusBadge
└── components/
    ├── Icon.jsx               # SVG icon library
    ├── LoginScreen.jsx        # Login / role selector
    ├── Sidebar.jsx            # Nav sidebar
    ├── KpiCards.jsx           # KPI summary cards
    ├── PipelineBar.jsx        # Pipeline status bar chart
    ├── CaseTable.jsx          # Searchable/filterable case table
    ├── CaseDetail.jsx         # Case detail modal (tabs: overview, quotes, docs, activity)
    ├── NewRFPForm.jsx         # New RFP submission form modal
    ├── Analytics.jsx          # Analytics & reporting view
    ├── Notifications.jsx      # Notifications list view
    └── Profile.jsx            # User profile & carrier appointments view
```

## Demo Login Roles

| Role    | Email                    | Notes                         |
|---------|--------------------------|-------------------------------|
| Broker  | s.chen@brokerco.com      | Sees only own cases           |
| Insurer | a.rivera@anthem.com      | Sees all cases, can set status|
| Admin   | j.kim@brokerpro.com      | Full visibility                |

Any password works — this is demo/mock data only.
