

module.exports = {
  default: {
    require: ["tests/snapshotReconciliation.spec.js", "features/support/world.js", "features/support/setup.js",], 
    format: ["progress", "html:cucumber-report.html"],
    paths: ["features/snapshotReconciliation.feature"]
  }
};






