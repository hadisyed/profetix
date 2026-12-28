
import { createServer } from 'node:http';
import { pathToFileURL } from 'node:url';
import { getDashboardData } from './dashboard.mjs';

// Profetix Local Dashboard Server v0.2

const HOST = '127.0.0.1';
const PORT = 8787;

const page = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Profetix Intelligence Control Centre</title>

<style>
* { box-sizing: border-box; }

body {
  margin: 0;
  background: #0c1728;
  color: #ffffff;
  font-family: Arial, Helvetica, sans-serif;
}

main {
  max-width: 1100px;
  margin: auto;
  padding: 40px 24px;
}

.brand {
  font-size: 42px;
  font-weight: bold;
  letter-spacing: -2px;
}

.accent { color: #55dfbf; }

.tagline {
  color: #55dfbf;
  font-size: 11px;
  letter-spacing: 4px;
  margin-top: 5px;
}

header {
  padding-bottom: 25px;
  border-bottom: 1px solid #304057;
}

h1 {
  font-size: 24px;
  margin-top: 30px;
}

h2 { font-size: 18px; }

.muted {
  color: #a6b5c9;
  font-size: 13px;
}

.panel {
  background: #17263b;
  border: 1px solid #304057;
  border-radius: 12px;
  padding: 20px;
  margin-top: 18px;
}

.grid {
  display: grid;
  grid-template-columns: repeat(
    auto-fit, minmax(180px, 1fr)
  );
  gap: 15px;
}

.metric {
  background: #17263b;
  border: 1px solid #304057;
  border-radius: 12px;
  padding: 20px;
}

.value {
  font-size: 32px;
  font-weight: bold;
  margin-top: 10px;
}

button {
  background: #55dfbf;
  color: #0c1728;
  border: none;
  border-radius: 7px;
  padding: 10px 18px;
  cursor: pointer;
  font-weight: bold;
}

button:disabled {
  opacity: 0.5;
  cursor: wait;
}

.entry {
  padding: 12px 0;
  border-bottom: 1px solid #304057;
  overflow-wrap: anywhere;
}

.warning { color: #ffb86b; }

footer {
  margin-top: 30px;
  color: #a6b5c9;
  font-size: 12px;
}
</style>
</head>

<body>
<main>
  <header>
    <div class="brand">
      profetix<span class="accent">.</span>
    </div>
    <div class="tagline">BUILT FOR TOMORROW</div>
  </header>

  <h1>Intelligence Control Centre</h1>

  <button id="refresh">Refresh dashboard</button>
  <p class="muted" id="updated">Loading...</p>

  <section class="panel">
    <div class="muted">ENGINE STATUS</div>
    <h2 id="status">Loading...</h2>
    <p id="intervention"></p>
  </section>

  <h2>Operational metrics</h2>
  <section class="grid" id="metrics"></section>

  <h2>Commercial intelligence</h2>
<section class="grid" id="commercial-metrics"></section>

<section class="panel">
  <h2>Product recommendations</h2>
  <div id="recommendations"></div>
  <p class="muted">
    Recommendations are hypotheses, not confirmed sales.
  </p>
</section>
  <section class="panel">
    <h2>Issues requiring attention</h2>
    <div id="issues"></div>
  </section>

  <section class="panel">
    <h2>Recent execution events</h2>
    <div id="executions"></div>
  </section>

  <section class="panel">
    <h2>Top opportunities</h2>
    <div id="opportunities"></div>
  </section>

  <footer>
    Profetix Intelligence Control Centre v0.1.0
    | Local read-only interface
  </footer>
</main>

<script>
const byId = id => document.getElementById(id);

function addEntry(container, text) {
  const entry = document.createElement('div');
  entry.className = 'entry';
  entry.textContent = text;
  container.appendChild(entry);
}

function addMetric(label, value, containerId = 'metrics') {
  const card = document.createElement('div');
  card.className = 'metric';

  const heading = document.createElement('div');
  heading.className = 'muted';
  heading.textContent = label;

  const number = document.createElement('div');
  number.className = 'value';
  number.textContent = value ?? 'Unavailable';

  card.append(heading, number);
  byId(containerId).appendChild(card);
}

let loading = false;

async function refresh() {
  if (loading) return;

  loading = true;
  byId('refresh').disabled = true;

  try {
    const response = await fetch('/api/dashboard', {
      cache: 'no-store'
    });

    if (!response.ok) {
      throw new Error('Dashboard unavailable');
    }

    const data = await response.json();

    const labels = {
      healthy: 'Healthy',
      busy: 'Execution in progress',
      'attention-required': 'Attention required',
      'not-yet-verified': 'Awaiting first verified execution'
    };

    byId('status').textContent =
      labels[data.status] ?? 'Unknown';

    byId('status').className =
      data.actionRequired ? 'warning' : 'accent';

    byId('intervention').textContent =
      data.actionRequired
        ? 'Manual intervention required'
        : 'No immediate intervention reported';

    byId('updated').textContent =
      'Last refreshed: ' +
      new Date(data.generatedAt).toLocaleString();

    byId('metrics').replaceChildren();

    addMetric(
      'Total executions',
      data.metrics.totalExecutions
    );

    addMetric(
      'Successful executions',
      data.metrics.successfulExecutions
    );

    addMetric(
      'Failed executions',
      data.metrics.failedExecutions
    );

    addMetric(
      'Unfinished executions',
      data.metrics.unfinishedExecutions
    );

    addMetric(
      'Stored opportunities',
      data.metrics.totalOpportunities
    );

    addMetric(
      'Storage lock',
      data.metrics.lockStatus
    );
    addMetric(
  'Scheduler lock',
  data.metrics.schedulerLockStatus
);

addMetric(
  'Recovery status',
  data.recovery.status
);

addMetric(
  'Recovery candidate',
  data.recovery.candidate ? 'Yes' : 'No'
);
byId('commercial-metrics').replaceChildren();
byId('recommendations').replaceChildren();

const commercial = data.commercialMetrics;

addMetric(
  'Commercial assessments',
  commercial?.totalAssessments,
  'commercial-metrics'
);

addMetric(
  'Awaiting manual review',
  commercial?.awaitingManualReview,
  'commercial-metrics'
);

addMetric(
  'Financial assumptions required',
  commercial?.financialAssumptionsRequired,
  'commercial-metrics'
);

addMetric(
  'Verified purchasing intent',
  commercial?.verifiedPurchasingIntent,
  'commercial-metrics'
);

if (commercial) {
  addEntry(
    byId('recommendations'),
    'AI Business Starter Kit (CA$49): ' +
    commercial.starterKitRecommendations
  );

  addEntry(
    byId('recommendations'),
    'AI Automation Toolkit (CA$199): ' +
    commercial.automationToolkitRecommendations
  );

  addEntry(
    byId('recommendations'),
    'Custom Intelligent Solutions: ' +
    commercial.customSolutionRecommendations
  );
} else {
  addEntry(
    byId('recommendations'),
    'Commercial intelligence unavailable.'
  );
}
    byId('issues').replaceChildren();

    if (!data.issues.length) {
      addEntry(byId('issues'), 'No detected issues.');
    }

    for (const issue of data.issues) {
      addEntry(byId('issues'), issue);
    }

    byId('executions').replaceChildren();

    if (!data.availability.history) {
      addEntry(
        byId('executions'),
        'Execution history unavailable.'
      );
    } else if (!data.recentExecutions.length) {
      addEntry(
        byId('executions'),
        'No recorded execution events.'
      );
    }

    for (const event of data.recentExecutions) {
      addEntry(
        byId('executions'),
        event.status + ' | ' +
        new Date(event.timestamp).toLocaleString()
      );
    }

    byId('opportunities').replaceChildren();

    if (!data.availability.opportunities) {
      addEntry(
        byId('opportunities'),
        'Opportunity storage unavailable.'
      );
    } else if (!data.topOpportunities.length) {
      addEntry(
        byId('opportunities'),
        'No stored opportunities.'
      );
    }

    for (const item of data.topOpportunities) {
  const container = document.createElement('div');
  container.className = 'entry';

  addEntry(
    container,
    item.company + ' | ' +
    (item.title ?? 'Untitled') +
    ' | Score: ' + item.score
  );

  const assessment = item.commercial;

  if (assessment) {
    addEntry(
      container,
      'Opportunity: ' + assessment.opportunity
    );

    addEntry(
      container,
      'Recommended offering: ' +
      assessment.recommendedOffering.name
    );

    addEntry(
      container,
      'Potential pain points: ' +
      assessment.potentialPainPoints.join('; ')
    );

    addEntry(
      container,
      'Proposed solutions: ' +
      assessment.proposedSolutions.join('; ')
    );

    addEntry(
      container,
      'Potential benefits: ' +
      assessment.potentialBenefits.join('; ')
    );

    addEntry(
      container,
      'Validation questions: ' +
      assessment.validationQuestions.join('; ')
    );

    addEntry(
      container,
      'Financial assessment: Assumptions required'
    );

    addEntry(
      container,
      'Purchasing intent: Unknown'
    );
  } else {
    addEntry(
      container,
      'Commercial assessment unavailable.'
    );
  }

  addEntry(container, 'Manual review required');
  addEntry(container, 'Outreach authorized: No');

  byId('opportunities').appendChild(container);
}

  } catch {
    byId('status').textContent =
      'Dashboard unavailable';

    byId('status').className = 'warning';

    byId('intervention').textContent =
      'Check the local dashboard server.';

    byId('updated').textContent =
      'Refresh failed.';

    for (const id of [
  'metrics',
  'commercial-metrics',
  'recommendations',
  'issues',
  'executions',
  'opportunities'
]){
      byId(id).replaceChildren();
    }

  } finally {
    loading = false;
    byId('refresh').disabled = false;
  }
}

byId('refresh').addEventListener('click', refresh);
refresh();
setInterval(refresh, 30000);
</script>
</body>
</html>`;

export function createDashboardServer({
  loadDashboard = getDashboardData
} = {}) {
  const server = createServer(async (req, res) => {
    res.setHeader('Cache-Control', 'no-store');
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('X-Frame-Options', 'DENY');
    res.setHeader('Referrer-Policy', 'no-referrer');

    res.setHeader(
      'Content-Security-Policy',
      "default-src 'none'; " +
      "script-src 'unsafe-inline'; " +
      "style-src 'unsafe-inline'; " +
      "connect-src 'self'; " +
      "frame-ancestors 'none'; " +
      "base-uri 'none'; form-action 'none'"
    );

    const address = server.address();

    const expectedHost =
      HOST + ':' + address.port;

    if (
      req.socket.localAddress !== HOST ||
      req.socket.remoteAddress !== HOST ||
      req.headers.host !== expectedHost
    ) {
      res.writeHead(403);
      res.end('Forbidden');
      return;
    }

    if (req.method !== 'GET') {
      res.writeHead(405, { Allow: 'GET' });
      res.end('Method not allowed');
      return;
    }

    if (req.url === '/') {
      res.writeHead(200, {
        'Content-Type': 'text/html; charset=utf-8'
      });

      res.end(page);
      return;
    }

    if (req.url === '/api/dashboard') {
      try {
        const data = await loadDashboard();
        const body = JSON.stringify(data);

        res.writeHead(200, {
          'Content-Type': 'application/json; charset=utf-8'
        });

        res.end(body);

      } catch {
        res.writeHead(500, {
          'Content-Type': 'application/json; charset=utf-8'
        });

        res.end(JSON.stringify({
          error: 'Dashboard unavailable'
        }));
      }

      return;
    }

    res.writeHead(404);
    res.end('Not found');
  });

  return server;
}

if (
  process.argv[1] &&
  import.meta.url ===
    pathToFileURL(process.argv[1]).href
) {
  const server = createDashboardServer();

  server.on('error', error => {
    console.error('Dashboard server:', error.code);
    process.exitCode = 1;
  });

  server.listen(PORT, HOST, () => {
    console.log('Profetix Intelligence Control Centre');
    console.log('http://' + HOST + ':' + PORT);
    console.log('Press Ctrl+C to stop the server.');
  });
}
