const { v4: uuidv4 } = require("uuid");
const fs = require("fs");
const utilities = require("../shared-scripts/utilities.js");
const patientSource = JSON.parse(fs.readFileSync(`${bru.getEnvVar("COLLECTION-ROOT")}/shared-data/patients.json`, "utf8"));
let sourcePatient;

utilities.cleanMessageVariables(); // Call the function to clean up variables
utilities.clearPatientVariables(); // Call the function to clear patient variables

const createPatient = (
  nhsNumber,
  destinationOdsCode,
  dosId,
  dispositionCode
) => {

  if(nhsNumber){
   
    // NHS_NUMBER: "9449310378", SENSITIVE_FLAG: "I",
    // NHS_NUMBER: "9449310718", SENSITIVE_FLAG: "I",
    // NHS_NUMBER: "9449310408", SENSITIVE_FLAG: "I", not on PDS
    // NHS_NUMBER: "9449310599", SENSITIVE_FLAG: "I", not on PDS
    // NHS_NUMBER: "9449310475", SENSITIVE_FLAG: "S",
    // NHS_NUMBER: "9449310610", SENSITIVE_FLAG: "S",

    // Superseded Patient NHS numbers
    // 9449310424 superseded by 9449310416

    sourcePatient = patientSource.find((patient)=> patient.NHS_NUMBER === nhsNumber);

    if(sourcePatient == null)
    {
      sourcePatient = {
        NHS_NUMBER: "9",
        DATE_OF_BIRTH: "19970307",
        DATE_OF_DEATH: "",
        GIVEN_NAME: "Sherlock",
        OTHER_GIVEN_NAME: "",
        FAMILY_NAME: "Holmes",
        TITLE: "MR",
        GENDER: "Male",
        ADDRESS_LINE_1: "",
        ADDRESS_LINE_2: "",
        ADDRESS_LINE_3: "",
        ADDRESS_LINE_4: "",
        ADDRESS_LINE_5: "",
        POST_CODE: "",
        PAF_KEY: 0,
        SENSITIVE_FLAG: "",
        PRIMARY_CARE_CODE: "H81109"
      }
    }
  } else {
    do {
      sourcePatient = patientSource[Math.floor(Math.random() * patientSource.length)];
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
