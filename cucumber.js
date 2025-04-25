

module.exports = {
  default: {
    require: ["tests/storageTiermapping.spec.js", "features/support/world.js", "features/support/setup.js",], 
    format: ["progress", "html:cucumber-report.html"],
    paths: ["features/storageTierMapping.feature"]
  }
};






