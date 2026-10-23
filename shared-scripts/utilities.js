const fs = require("fs");

function setMessageVariables(
  messageId,
  trackingId,
  dosId,
  destinationOdsCode,
  dispositionCode
) {
  bru.setVar("message_id", messageId);
  bru.setVar("tracking_id", trackingId);
  bru.setVar("dos_id", dosId);
  bru.setVar("destination_ods_code", destinationOdsCode);
  bru.setVar("disposition_code", dispositionCode);

  // Local id
  bru.setVar("patient_local_id", "NORA-DM826D-635");

  // Tester
  bru.setVar("tester_name", "Jason Ling");

  // Informant
  bru.setVar("informant_phone", "07980753642");
  bru.setVar("informant_name", "Charles Finley");

  // Referral / Encounter
  bru.setVar("encounter_guid", "9B605C37-F21C-47C8-B5C7-73EB2157778A");
  bru.setVar("encounter_reference", "252246861");
  bru.setVar("cleo_reference", "CLEO-REF-123456789");

  // Clinical text
  bru.setVar("presenting_problem", "has a small cut on his chin");

  // Appointment
  bru.setVar(
    "appointment_url",
    "https://careconnectfhir-nve03.ic24.thirdparty.nhs.uk/stu3/Appointment/1188643"
  );
}

function setPatientVariables(patient) {
  // Set Patient Demographics
  bru.setVar("patient_nhs_number", patient.NHS_NUMBER);
  bru.setVar("patient_dob", patient.DATE_OF_BIRTH);
  bru.setVar("patient_date_of_death", patient.DATE_OF_DEATH);
  bru.setVar("patient_given_name", patient.GIVEN_NAME);
  bru.setVar("patient_middle_name", patient.OTHER_GIVEN_NAME);
  bru.setVar("patient_family_name", patient.FAMILY_NAME);
  bru.setVar("patient_title", patient.TITLE);

  bru.setVar("patient_gender", patient.GENDER);
  if (patient.GENDER.toLowerCase() === "male") {
    bru.setVar("patient_gender_code", "1");
  } else if (patient.GENDER.toLowerCase() === "female") {
    bru.setVar("patient_gender_code", "2");
  } else {
    bru.setVar("patient_gender_code", "9");
  }

  bru.setVar("patient_address_line_1", patient.ADDRESS_LINE_1);
  bru.setVar("patient_address_line_2", patient.ADDRESS_LINE_2);
  bru.setVar("patient_address_line_3", patient.ADDRESS_LINE_3);
  bru.setVar("patient_address_line_4", patient.ADDRESS_LINE_4);
  bru.setVar("patient_address_line_5", patient.ADDRESS_LINE_5);
  bru.setVar("patient_postcode", patient.POST_CODE);
  bru.setVar("patient_paf_key", patient.PAF_KEY);
  bru.setVar("patient_sensitive_flag", patient.SENSITIVE_FLAG);
  bru.setVar("gp_ods_code", patient.PRIMARY_CARE_CODE);

  bru.setVar("gp_name", "A TEST PRACTICE");
  //bru.setVar("patient_age", getPatientAge(patient));
  bru.setVar("patient_phone", "07800000000"); // Placeholder phone number
  
  //bru.setVar("base64_encoded", base64Encoded);

}

function cleanMessageVariables() {
  bru.deleteVar("destination_ods_code");

  // Set it as an environment/collection variable
  bru.deleteVar("message_id");
  bru.deleteVar("tracking_id");
  bru.deleteVar("patient_local_id");

  bru.deleteVar("dos_id");
  bru.deleteVar("patient_phone");

  // GP
  bru.deleteVar("gp_ods_code");
  bru.deleteVar("gp_name");

  // Tester
  bru.deleteVar("tester_name");

  // Informant
  bru.deleteVar("informant_phone");
  bru.deleteVar("informant_name");

  // Referral / Encounter
  bru.deleteVar("encounter_guid");
  bru.deleteVar("encounter_reference");
  bru.deleteVar("cleo_reference");
  bru.deleteVar("disposition_code");

  // Clinical text
  bru.deleteVar("presenting_problem");

  // Appointment
  bru.deleteVar("appointment_url");
}

function clearPatientVariables() {
  // Clear Patient Demographics
  bru.deleteVar("patient_nhs_number");
  bru.deleteVar("patient_dob");
  bru.deleteVar("patient_date_of_death");
  bru.deleteVar("patient_given_name");
  bru.deleteVar("patient_middle_name");
  bru.deleteVar("patient_family_name");  
  bru.deleteVar("patient_title");
  bru.deleteVar("patient_gender");
  bru.deleteVar("patient_gender_code");
  bru.deleteVar("patient_address_line_1");
  bru.deleteVar("patient_address_line_2");
  bru.deleteVar("patient_address_line_3");
  bru.deleteVar("patient_address_line_4");
  bru.deleteVar("patient_address_line_5");
  bru.deleteVar("patient_postcode");
  bru.deleteVar("patient_paf_key");
  bru.deleteVar("patient_sensitive_flag");
  bru.deleteVar("patient_primary_care_code");
  
  bru.deleteVar("patient_phone");
  bru.deleteVar("base64_encoded");
}

function getPatientAge(patient) {
  const today = new Date();
  const birthDate = new Date(
    patient.DATE_OF_BIRTH.substring(0, 4),
    patient.DATE_OF_BIRTH.substring(4, 6) - 1,
    patient.DATE_OF_BIRTH.substring(6, 8)
  );
  const patient_age = today.getFullYear() - birthDate.getFullYear();
  const monthDiff = today.getMonth() - birthDate.getMonth();
  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
    patient_age--;
  }
  return patient_age;
}

function getBase64Encoded() {
  const base64Encoded = Buffer.from(
    fs.readFileSync(`${bru.getEnvVar("COLLECTION-ROOT")}/shared-data/patients.json`, "utf8")
  ).toString("base64");
  return base64Encoded;
}


module.exports = {
  cleanMessageVariables,
  clearPatientVariables,
  setMessageVariables,
  setPatientVariables,
};
