

module.exports = {
  default: {
    require: ["tests/vcloudEntitySearch.spec.js", "features/support/world.js", "features/support/setup.js",], 
    format: ["progress", "html:cucumber-report.html"],
    paths: ["features/vcloudEntitySearch.feature"]
  }
};






