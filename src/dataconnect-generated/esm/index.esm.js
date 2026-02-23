import { queryRef, executeQuery, mutationRef, executeMutation, validateArgs } from 'firebase/data-connect';

export const connectorConfig = {
  connector: 'example',
  service: 'qr-computer-web',
  location: 'us-east4'
};

export const listAllProblemsRef = (dc) => {
  const { dc: dcInstance} = validateArgs(connectorConfig, dc, undefined);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'ListAllProblems');
}
listAllProblemsRef.operationName = 'ListAllProblems';

export function listAllProblems(dc) {
  return executeQuery(listAllProblemsRef(dc));
}

export const getProblemDetailsRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'GetProblemDetails', inputVars);
}
getProblemDetailsRef.operationName = 'GetProblemDetails';

export function getProblemDetails(dcOrVars, vars) {
  return executeQuery(getProblemDetailsRef(dcOrVars, vars));
}

export const createProblemRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'CreateProblem', inputVars);
}
createProblemRef.operationName = 'CreateProblem';

export function createProblem(dcOrVars, vars) {
  return executeMutation(createProblemRef(dcOrVars, vars));
}

export const addProblemUpdateRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'AddProblemUpdate', inputVars);
}
addProblemUpdateRef.operationName = 'AddProblemUpdate';

export function addProblemUpdate(dcOrVars, vars) {
  return executeMutation(addProblemUpdateRef(dcOrVars, vars));
}

