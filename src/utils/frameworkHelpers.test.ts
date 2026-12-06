import test from 'node:test';
import assert from 'node:assert/strict';
import { ALL_PROJECT_FILES } from '../data/projectFiles';
import { ALL_INTERVIEW_QUESTIONS } from '../data/interviewQuestions';
import { DEFAULT_RESUME_PROFILE, SAMPLE_EXTENT_RECORDS } from '../data/frameworkDocs';
import { buildZipArchive, computeCrc32 } from './zipBuilder';
import {
  buildAtsResumeSections,
  computeExtentSummary,
  countQuestionsByCategory,
  filterInterviewQuestions,
  filterProjectFiles,
} from './frameworkHelpers';

test('interview question bank contains exact requested category counts (30/30/20/20 = 100)', () => {
  const counts = countQuestionsByCategory(ALL_INTERVIEW_QUESTIONS);
  assert.equal(counts.Selenium, 30);
  assert.equal(counts.TestNG, 30);
  assert.equal(counts.Framework, 20);
  assert.equal(counts.Scenario, 20);
  assert.equal(ALL_INTERVIEW_QUESTIONS.length, 100);

  for (const q of ALL_INTERVIEW_QUESTIONS) {
    assert.ok(q.question.trim().length > 10, `Question ${q.id} should be non-empty`);
    assert.ok(q.answer.trim().length > 20, `Answer ${q.id} should be detailed`);
  }
});

test('filterInterviewQuestions filters accurately by category, difficulty, and query', () => {
  const testngProviders = filterInterviewQuestions(ALL_INTERVIEW_QUESTIONS, 'TestNG', 'All', 'DataProvider');
  assert.ok(testngProviders.length >= 3);
  assert.ok(testngProviders.every((q) => q.category === 'TestNG'));

  const seniorScenarios = filterInterviewQuestions(ALL_INTERVIEW_QUESTIONS, 'Scenario', 'Senior', '');
  assert.ok(seniorScenarios.length >= 3);
  assert.ok(seniorScenarios.every((q) => q.category === 'Scenario' && q.difficulty === 'Senior'));
});

test('filterProjectFiles filters by layer and search query', () => {
  const pageObjects = filterProjectFiles(ALL_PROJECT_FILES, 'Page Objects', 'Checkout');
  assert.equal(pageObjects.length, 1);
  assert.equal(pageObjects[0].name, 'CheckoutPage.java');

  const allPom = filterProjectFiles(ALL_PROJECT_FILES, 'All', 'pom.xml');
  assert.equal(allPom.length, 1);
  assert.equal(allPom[0].path, 'pom.xml');
});

test('computeCrc32 matches standard IEEE 802.3 test vector for "123456789"', () => {
  const bytes = new TextEncoder().encode('123456789');
  assert.equal(computeCrc32(bytes), 0xcbf43926);
});

test('buildZipArchive produces valid PKZIP binary containing all project files', () => {
  const entries = ALL_PROJECT_FILES.map((file) => ({
    path: `shoppulse-ecommerce-automation/${file.path}`,
    content: file.content,
  }));
  const zip = buildZipArchive(entries);

  // Local file header magic PK\x03\x04
  assert.equal(zip[0], 0x50);
  assert.equal(zip[1], 0x4b);
  assert.equal(zip[2], 0x03);
  assert.equal(zip[3], 0x04);

  // End of central directory signature PK\x05\x06 at tail (22 bytes from end)
  const eocdOffset = zip.length - 22;
  assert.equal(zip[eocdOffset], 0x50);
  assert.equal(zip[eocdOffset + 1], 0x4b);
  assert.equal(zip[eocdOffset + 2], 0x05);
  assert.equal(zip[eocdOffset + 3], 0x06);

  // Entry count stored in EOCD matches ALL_PROJECT_FILES.length
  const view = new DataView(zip.buffer, zip.byteOffset, zip.byteLength);
  assert.equal(view.getUint16(eocdOffset + 8, true), ALL_PROJECT_FILES.length);
  assert.equal(view.getUint16(eocdOffset + 10, true), ALL_PROJECT_FILES.length);
});

test('computeExtentSummary calculates pass rate and failure counts accurately', () => {
  const summary = computeExtentSummary(SAMPLE_EXTENT_RECORDS);
  assert.equal(summary.total, 4);
  assert.equal(summary.passed, 3);
  assert.equal(summary.failed, 1);
  assert.equal(summary.retried, 2);
  assert.equal(summary.passRate, 75);
});

test('buildAtsResumeSections reflects custom profile metrics dynamically', () => {
  const sections = buildAtsResumeSections({
    ...DEFAULT_RESUME_PROFILE,
    candidateName: 'Priya Nair',
    targetAppName: 'CartNova Storefront',
    testCaseCount: '60+',
    regressionReduction: '70%',
  });
  assert.ok(sections.internshipBullets[0].includes('CartNova Storefront'));
  assert.ok(sections.internshipBullets[0].includes('60+'));
  assert.ok(sections.internshipBullets[2].includes('70%'));
});
