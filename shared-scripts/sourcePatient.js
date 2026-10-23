const { v4: uuidv4 } = require("uuid");
const fs = require("fs");
const utilities = require("../shared-scripts/utilities.js");
const patientSource = JSON.parse(fs.readFileSync(`${bru.getEnvVar("COLLECTION-ROOT")}/shared-data/patients.json`, "utf8"));

let sourcePatient;

utilities.cleanMessageVariables(); // Call the function to clean up variables
utilities.clearPatientVariables(); // Call the function to clear patient variables

const createPatient = (
  randomPatient,
  destinationOdsCode,
  dosId,
  dispositionCode
) => {
  if (!randomPatient) {
    sourcePatient = {
      NHS_NUMBER: "9449303592",
      DATE_OF_BIRTH: "19970307",
      DATE_OF_DEATH: "",
      GIVEN_NAME: "GILLIAN",
      OTHER_GIVEN_NAME: "JANE",
      FAMILY_NAME: "O'HERN",
      TITLE: "MISS",
      GENDER: "Female",
      ADDRESS_LINE_1: "",
      ADDRESS_LINE_2: "2 WOODLANDS CLOSE",
      ADDRESS_LINE_3: "CLAYGATE",
      ADDRESS_LINE_4: "ESHER",
      ADDRESS_LINE_5: "KENT",
      POST_CODE: "KT10 0JF",
      PAF_KEY: 24338019,
      SENSITIVE_FLAG: "",
      PRIMARY_CARE_CODE: "H81109"
    };
  } else {
    do {
      sourcePatient =
        patientSource[Math.floor(Math.random() * patientSource.length)];
    } 
    while (excludePatient(sourcePatient));
  }

  const messageId = uuidv4().toUpperCase();
  const trackingId = uuidv4().toUpperCase();
  utilities.setMessageVariables(
    messageId,
    trackingId,
    dosId,
    destinationOdsCode,
    dispositionCode
  );
  utilities.setPatientVariables(sourcePatient);

  return sourcePatient;
};

function excludePatient(patient) {
  const excludeNHSNumberList = [];
  console.log("patient ", patient)
  if (patient.GIVEN_NAME.includes("QUICK")) return true;
  if (patient.FAMILY_NAME.includes("QUICK")) return true;

  if (excludeNHSNumberList.includes(patient.NHS_NUMBER)) return true;

  return false;
}

module.exports = {
  createPatient,
};

//* ------------------------------------------------------------ *
