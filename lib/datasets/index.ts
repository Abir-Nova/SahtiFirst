// This file exports mock dataset hooks and interfaces.

import patientsMock from '../../data/mock/patients.json';
import doctorsMock from '../../data/mock/doctors.json';
import conditionsMock from '../../data/mock/conditions.json';
import reportsMock from '../../data/mock/reports.json';
import analysesMock from '../../data/mock/analyses.json';

export async function getMockPatients() {
  return patientsMock;
}

export async function getMockDoctors() {
  return doctorsMock;
}

export async function getMockConditions() {
  return conditionsMock;
}

export async function getMockReports() {
  return reportsMock;
}

export async function getMockAnalyses() {
  return analysesMock;
}
