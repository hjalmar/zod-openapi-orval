import * as api from "./api/generated/api";

const createSurvey = api.createSurvey("asd", {
  organizationId: 10,
  name: "",
  orgContactPersonName: "",
  orgContactPersonNumber: "",
  orgContactPersonEmail: "",
  personInCharge: "",
  startDate: "",
  endDate: "",
  normalize: true,
  surveyVisibility: true,
});
// console.log(api.putJobsJobId("test-id", { title: "test title" }));
