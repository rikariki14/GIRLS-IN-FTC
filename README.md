# GIRLS-IN-FTC — Discover. Create. Inspire.

**GIRLS-IN-FTC** is a bilingual digital platform that helps girls discover opportunities in Science, Technology, Engineering and Mathematics (STEM), while supporting FTC teams and event organizers in managing and reporting their outreach activities.

🌐 **Live website:** https://rikariki14.github.io/GIRLS-IN-FTC/

## About the Project

GIRLS-IN-FTC aims to make FTC and STEM opportunities more accessible to girls aged 12–18 by bringing events, educational activities and community initiatives together in one platform.

The platform also provides tools for organizers to manage events, track participation and generate outreach reports.

## Key Features

### For Participants
- Browse FTC events and activities.
- Search and filter events.
- View event details.
- Switch between Russian and English.

### For Organizers
- Access the organizer dashboard in demo mode.
- Add, edit and delete events.
- View event participation statistics.
- Compare planned and actual attendance.
- Generate AI-assisted outreach impact reports.
- Print or save reports as PDF.

### AI-Powered Reporting
The platform integrates an AI report generation feature.
ACCESS-CODE password: VEePQAhB7

It can:
- Analyze event participation data.
- Compare planned and actual attendance.
- Calculate participation percentages.
- Identify whether participation targets were achieved.
- Generate structured report drafts with an overall summary.

AI-generated reports are drafts and should be reviewed by the organizer before use.

## Technologies

| Technology | Purpose |
|---|---|
| HTML5 | Page structure |
| CSS3 | Interface and styling |
| JavaScript | Application logic |
| GitHub Pages | Website hosting |
| Cloudflare Workers | AI request processing |
| Cloudflare Workers AI | AI-generated reports |

The project uses native JavaScript ES modules and does not require a frontend framework.

## Project Structure

```text
GIRLS-IN-FTC/
├── index.html
├── events.html
├── event-details.html
├── login.html
├── dashboard.html
├── manage-events.html
├── reports.html
├── css/
│   └── styles.css
├── js/
│   ├── main.js
│   ├── events.js
│   ├── reports.js
│   ├── ai.js
│   ├── dashboard.js
│   ├── manage-events.js
│   ├── data.js
│   └── translations/
│       ├── ru.js
│       └── en.js
└── assets/
    └── icons/
```

## How to Try the Platform

1. Open the [GIRLS-IN-FTC website](https://rikariki14.github.io/GIRLS-IN-FTC/).
2. Switch between Russian and English.
3. Explore the events catalogue and try the search and filters.
4. Open the organizer section and enter demo mode using the demo password: `ftc-demo`.
5. Try adding, editing and deleting events.
6. Open the Reports section and generate a participation report.
7. Use the AI summary feature to create an analytical report draft.
8. Print or save the report as PDF.

## Current Limitations

- Organizer access currently uses demo mode, not a full production authentication system.
- Event changes are stored locally in the browser and are not synchronized between devices.
- Event listings and sample statistics may contain demonstration data.
- AI-generated reports require human review.
- The platform does not currently provide a centralized production database.

## Running Locally

1. Clone or download this repository.
2. Open the project in Visual Studio Code.
3. Start the project using Live Server or another local development server.
4. Open `index.html` through the local server.

## Project Goal

GIRLS-IN-FTC supports greater access to STEM opportunities and helps FTC teams organize, document and evaluate their outreach activities.

**Discover. Create. Inspire.**