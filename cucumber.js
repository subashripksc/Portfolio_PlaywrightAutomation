module.exports = {
  default: {
    require: ["tests/portfolioAdministrators.spec.js", "features/support/world.js", "features/support/setup.js",], 
    format: ["progress", "html:cucumber-report.html"],
    paths: ["features/portfolioAdmin.feature"]
  }
};






