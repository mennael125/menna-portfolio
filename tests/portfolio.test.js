import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { projects, credits, filters, projectsByFilter } from '../src/data/projects.js'
import { experience } from '../src/data/experience.js'
import { capabilities } from '../src/data/skills.js'

test('each project has a unique ID, live link and both WebP views', () => {
  assert.equal(new Set(projects.map(p => p.id)).size, projects.length)
  for (const project of projects) {
    for (const url of [project.url, ...(project.pages || []).map(([, href]) => href)]) {
      assert.equal(new URL(url).protocol, 'https:')
      assert.doesNotMatch(url, /[\u200B-\u200D\u2060\uFFFC]/)
    }
    for (const device of ['desktop', 'mobile']) {
      const file = readFileSync('public/images/projects/' + project.id + '-' + device + '.webp')
      assert.equal(file.toString('ascii', 8, 12), 'WEBP')
    }
  }
})

test('the gallery shows only projects on the selected platforms', () => {
  assert.deepEqual(projectsByFilter('All'), projects)
  for (const [label, platforms] of Object.entries(filters)) {
    if (!platforms.length) continue
    const results = projectsByFilter(label)
    assert.ok(results.length)
    assert.ok(results.every(p => platforms.includes(p.platform)))
  }
})

test('one alphabetical directory keeps all 23 brands and stores', () => {
  assert.equal(credits.length, 23)
  assert.equal(new Set(credits).size, 23)
  assert.deepEqual(credits, [...credits].sort((a, b) => a.localeCompare(b, 'en')))
  assert.ok(['Y&G', 'Nectar', 'Mashaleh', 'Aseel Al-Khail', 'Ordered'].every(name => credits.includes(name)))
})

test('every preview has a specific category and description', () => {
  assert.equal(new Set(projects.map(project => project.description)).size, projects.length)
  for (const project of projects) {
    assert.ok(project.category && !['Website project', 'E-commerce project'].includes(project.category))
    assert.ok(project.description?.length > 30)
  }
})

test('dates for the leadership role and the concurrent project work are preserved', () => {
  assert.equal(experience.find(job => job.company.startsWith('Insight')).dates, 'Jan 2024 – Nov 2026')
  assert.equal(experience.find(job => job.company === 'Roar').dates, '2024 – Present')
})

test('the first portfolio item is the featured Salla store with both custom pages', () => {
  const store = projects[0]
  assert.equal(store.name, 'Y&G')
  assert.equal(store.url, 'https://yagandmore.com/ar')
  assert.equal(store.pages.length, 2)
  assert.ok(credits.includes(store.name))
})

test('the featured projects include Sial & Co. on WordPress', () => {
  const sial = projects.slice(0, 6).find(project => project.url === 'https://sialandco.sa/')
  assert.equal(sial?.name, 'Sial & Co.')
  assert.equal(sial?.platform, 'WordPress')
})

test('the first three cards feature Al-Bashawry once with the original website', () => {
  const optical = projects.filter(project => project.url === 'https://albashawri.com.sa/')
  assert.equal(optical.length, 1)
  assert.ok(projects.slice(0, 3).includes(optical[0]))
  assert.match(optical[0].description, /front-end/i)
})

test('skills distinguish university work from current development services', () => {
  const skills = new Map(capabilities.flatMap(group => group.rows))
  assert.match(skills.get('Flutter & Dart'), /university/i)
  assert.match(skills.get('AI coding tools'), /write code/i)
  assert.match(skills.get('Landing pages'), /layout.*style/)
})

test('skills stay in the existing service tabs and retain proficiency details', () => {
  assert.deepEqual(capabilities.map(group => group.name), [
    'Online stores', 'WordPress', 'Landing pages', 'Development',
  ])
  const [, wordpress, landing, development] = capabilities.map(group => new Map(group.rows))
  assert.ok(wordpress.has('Website UI improvements'))
  assert.ok(landing.has('UI/UX implementation'))
  assert.ok(development.has('GitHub'))
  assert.match(development.get('APIs & Postman'), /basic.*Postman/i)
  assert.match(development.get('Front end'), /basic.*React/i)
})
