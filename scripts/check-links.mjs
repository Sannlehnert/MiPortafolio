import { writeFile } from 'node:fs/promises';
import { projects, profiles, cv, origin } from '../src/content/site.js';
import cases from '../src/content/cases.json' with { type: 'json' };

const urls = [...new Set([
  ...projects.flatMap(project => [
    project.live, 'https://github.com/Sannlehnert/' + project.repo,
    ...(project.backend ? ['https://github.com/Sannlehnert/' + project.backend] : []),
    ...(cases[project.id] ? [cases[project.id].technical.source, ...cases[project.id].sources.map(source => source.url)] : []),
  ]),
  ...Object.values(profiles), origin + cv,
])];

const results = [];
for (let index = 0; index < urls.length; index += 5) {
  const group = await Promise.all(urls.slice(index, index + 5).map(async url => {
    try {
      const response = await fetch(url, { redirect: 'follow', signal: AbortSignal.timeout(12000) });
      await response.body?.cancel();
      return { url, status: response.status, finalUrl: response.url, ok: response.ok };
    } catch (error) {
      return { url, ok: false, error: error.cause?.code ?? error.name };
    }
  }));
  results.push(...group);
}
const reportPath = process.argv[2];
if (reportPath) await writeFile(reportPath, JSON.stringify(results, null, 2) + '\n');
console.table(results.map(({ url, status, error }) => ({ url, result: status ?? error })));
if (results.some(result => !result.ok)) process.exitCode = 1;
