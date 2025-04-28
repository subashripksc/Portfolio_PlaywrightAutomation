module.exports = {
  default: {
    require: ["tests/acfSearch.spec.js", "features/support/world.js", "features/support/setup.js",], 
    format: ["progress", "html:cucumber-report.html"],
    paths: ["features/acfSearch.feature"]
  }
};






