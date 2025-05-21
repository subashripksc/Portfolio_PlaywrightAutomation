module.exports = {
  default: {
    require: ["tests/licensing.spec.js", "features/support/world.js", "features/support/setup.js",], 
    format: ["progress", "html:cucumber-report.html"],
    paths: ["features/licensing.feature"]
  }
};






