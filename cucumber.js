module.exports = {
  default: {
    require: ["tests/distributionList.spec.js", "features/support/world.js", "features/support/setup.js",], 
    format: ["progress", "html:cucumber-report.html"],
    paths: ["features/distributionList.feature"]
  }
};






