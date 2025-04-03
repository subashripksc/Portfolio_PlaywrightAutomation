

module.exports = {
  default: {
    require: ["tests/login.spec.js", "features/support/world.js", "features/support/setup.js",], 
    format: ["progress", "html:cucumber-report.html"],
    paths: ["features/login.feature"], 
    publishQuiet: true
  }
};






