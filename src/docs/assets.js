const { cp } = require('fs/promises')
const { basename } = require('path')

const ASSETS = [
  `${__dirname}/netlify-logo.svg`,
  `${__dirname}/instrument-sans-latin-variable.woff2`,
  `${__dirname}/script.js`,
  `${__dirname}/styles.css`,
]

// Copy files for static site to use (logo, font, script, styles)
const copyAssets = async function (outputDir) {
  await Promise.all(ASSETS.map((path) => copyAsset(path, outputDir)))
}

const copyAsset = async function (path, outputDir) {
  await cp(path, `${outputDir}/${basename(path)}`)
}

module.exports = { copyAssets }
