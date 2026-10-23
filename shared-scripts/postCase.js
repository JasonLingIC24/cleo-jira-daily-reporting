const fs = require("fs");
// Require source code to set body variables

const { createPatient } = require(`${bru.getEnvVar("COLLECTION-ROOT")}/shared-scripts/sourcePatient.js`);
const sourceSystems = ["nhs-111", "nhs-111-online", "eConsult"];

const postCase = () => {
  if (!sourceSystems.includes(bru.getRequestVar("sourceSystem"))) {
    throw new Error(`Invalid source system: ${bru.getRequestVar("sourceSystem")}`);
  } else {
    console.log(`Processing source system: ${bru.getRequestVar("sourceSystem")}`);
    // Load XML Body File
    const xmlPayloadTemplate = fs.readFileSync(
      `${bru.getEnvVar("COLLECTION-ROOT")}/shared-payloads/${bru.getRequestVar("sourceSystem")}.xml`, "utf8");

    const sourcePatient = createPatient(
      bru.getRequestVar("randomPatient"),
      bru.getRequestVar("destinationOdsCode"),
      bru.getRequestVar("dosId"),
      bru.getRequestVar("dispositionCode")
    );

    const xmlPayload = bru.interpolate(xmlPayloadTemplate);

    req.setBody(xmlPayload);

    console.log("==================== PATIENT SELECTED ====================");
    console.log(`NHS  Number   : ${sourcePatient.NHS_NUMBER}`);
    console.log(`Title         : ${sourcePatient.TITLE}`);
    console.log(`Given  Name   : ${sourcePatient.GIVEN_NAME}`);
    console.log(`Family Name   : ${sourcePatient.FAMILY_NAME}`);
    console.log(`Gender        : ${sourcePatient.GENDER}`);
    console.log(`Date of Birth : ${sourcePatient.DATE_OF_BIRTH}`);
    console.log("==================== REQUEST  PAYLOAD ====================");
    console.log(xmlPayload);
    console.log("==========================================================");
  }
}

module.exports = {
  postCase,
};