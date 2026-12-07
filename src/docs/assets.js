const { cp } = require('fs/promises')
const { basename } = require('path')

const ASSETS = [
  `${__dirname}/netlify-logo.svg`,
  `${__dirname}/instrument-sans-latin-variable.woff2`,
  `${__dirname}/script.js`,
  `${__dirname}/styles.css`,
  `${__dirname}/../../node_modules/analytics/dist/analytics.min.js`,
  `${__dirname}/../../node_modules/analytics-plugin-ga/dist/analytics-plugin-ga.min.js`,
]

// Copy files for static site to use (logo, JavaScript libraries)
const copyAssets = async function (outputDir) {
  await Promise.all(ASSETS.map((path) => copyAsset(path, outputDir)))
}

const copyAsset = async function (path, outputDir) {
  await cp(path, `${outputDir}/${basename(path)}`)
}

module.exports = { copyAssets }
