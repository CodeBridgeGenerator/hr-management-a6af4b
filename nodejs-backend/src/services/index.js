const leaveTypes = require("./leaveTypes/leaveTypes.service.js");
const leaveApplications = require("./leaveApplications/leaveApplications.service.js");
const workdays = require("./workdays/workdays.service.js");
const sprints = require("./sprints/sprints.service.js");
const tasks = require("./tasks/tasks.service.js");
// ~cb-add-require-service-name~

// eslint-disable-next-line no-unused-vars
module.exports = function (app) {
  app.configure(leaveTypes);
  app.configure(leaveApplications);
  app.configure(workdays);
  app.configure(sprints);
  app.configure(tasks);
    // ~cb-add-configure-service-name~
};
