/* Local preview only. Enabled explicitly with PORTFOLIO_QA=1 and ?axe. */
(async () => {
  let lcp = null;
  let cls = 0;
  let session = 0;
  let first = 0;
  let last = 0;
  const sizeShifts = entries => {
    for (const entry of entries) {
      if (entry.hadRecentInput) continue;
      if (entry.startTime - last > 1000 || entry.startTime - first > 5000) {
        session = 0;
        first = entry.startTime;
      }
      session += entry.value;
      last = entry.startTime;
      cls = Math.max(cls, session);
    }
  };
  const lcpObserver = new PerformanceObserver(list => {
    lcp = list.getEntries().at(-1)?.startTime ?? lcp;
  });
  const clsObserver = new PerformanceObserver(list => sizeShifts(list.getEntries()));
  lcpObserver.observe({ type: 'largest-contentful-paint', buffered: true });
  clsObserver.observe({ type: 'layout-shift', buffered: true });
  await document.fonts.ready;
  if (location.search.includes('mode=metrics')) {
    requestAnimationFrame(() => requestAnimationFrame(() => {
      lcp = lcpObserver.takeRecords().at(-1)?.startTime ?? lcp;
      sizeShifts(clsObserver.takeRecords());
      const result = document.createElement('script');
      result.id = 'perf-result';
      result.type = 'application/json';
      const entries = [performance.getEntriesByType('navigation')[0], ...performance.getEntriesByType('resource')]
        .filter(entry => entry && !entry.name.includes('/__qa/'));
      result.textContent = JSON.stringify({
        lcp, cls, resources: entries.map(entry => ({
          path: new URL(entry.name).pathname, bytes: entry.transferSize, body: entry.encodedBodySize,
        })),
      });
      document.body.append(result);
    }));
    return;
  }
  const data = document.createElement('script');
  data.id = 'axe-result';
  data.type = 'application/json';
  async function runAudit() {
    const report = await window.axe.run({ runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa'] } });
    data.textContent = JSON.stringify({
      violations: report.violations.map(({ id, impact, nodes }) => ({ id, impact, targets: nodes.map(node => node.target) })),
      incomplete: report.incomplete.map(({ id, nodes }) => ({ id, targets: nodes.map(node => node.target) })),
      passes: report.passes.length,
    });
    document.body.append(data);
  }
  if (location.search.includes('mode=manual')) {
    const button = document.createElement('button');
    button.id = 'run-local-axe';
    button.textContent = 'Run accessibility audit';
    button.addEventListener('click', runAudit);
    document.body.append(button);
  } else await runAudit();
})();
