const test = require('ava')

const { version } = require('../package.json')
// eslint-disable-next-line n/no-missing-require
const openApiDef = require('..')

const isObject = (value) =>
  typeof value === 'object' && value !== null && !Array.isArray(value)

test('OpenAPI definition normalization', async (t) => {
  // Ensure the OpenAPI definition general shape looks normal
  t.true(isObject(openApiDef))
  t.true(isObject(openApiDef.definitions))
  t.true(isObject(openApiDef.paths))

  // Ensure the endpoints are present by checking for one of them
  t.true(isObject(openApiDef.paths['/accounts']))
  t.true(isObject(openApiDef.paths['/accounts'].get))
  t.is(openApiDef.paths['/accounts'].get.operationId, 'listAccountsForUser')

  // Ensure the host URL is present
  t.is(typeof openApiDef.host, 'string')

  // Ensure the API version is correct
  t.is(openApiDef.info.version, version)

  // Ensure JSON references are normalized
  t.true(isObject(openApiDef.paths['/accounts'].get.responses.default.schema))
})
