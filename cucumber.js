

module.exports = {
  default: {
    require: ["tests/entitySearch.spec.js", "features/support/world.js", "features/support/setup.js",], 
    format: ["progress", "html:cucumber-report.html"],
    paths: ["features/entitySearch.feature"]
  }
};






