// Turns the Playwright report into the short summary shown in the site footer.
import { execSync } from 'node:child_process';
import { readFileSync, writeFileSync } from 'node:fs';

const report = JSON.parse(readFileSync('test-results/report.json', 'utf8'));
const { GITHUB_SERVER_URL, GITHUB_REPOSITORY, GITHUB_RUN_ID, GITHUB_SHA } = process.env;

const groups = report.suites
  .flatMap((file) => file.suites ?? [])
  .reduce((byName, suite) => {
    const group = byName.get(suite.title) ?? { name: suite.title, passed: 0, failed: 0 };
    for (const spec of suite.specs) {
      for (const { status } of spec.tests) {
        if (status === 'expected') group.passed++;
        else if (status !== 'skipped') group.failed++;
      }
    }
    return byName.set(suite.title, group);
  }, new Map());

if (groups.size === 0) throw new Error('The Playwright report contains no tests.');

const results = {
  finishedAt: new Date(Date.parse(report.stats.startTime) + report.stats.duration).toISOString(),
  commit: GITHUB_SHA ?? execSync('git rev-parse HEAD', { encoding: 'utf8' }).trim(),
  runUrl: GITHUB_RUN_ID ? `${GITHUB_SERVER_URL}/${GITHUB_REPOSITORY}/actions/runs/${GITHUB_RUN_ID}` : null,
  groups: [...groups.values()],
};

writeFileSync('src/data/test-results.json', `${JSON.stringify(results, null, 2)}\n`);
console.log(results);
