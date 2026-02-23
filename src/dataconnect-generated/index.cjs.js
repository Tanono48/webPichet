const { queryRef, executeQuery, mutationRef, executeMutation, validateArgs } = require('firebase/data-connect');

const connectorConfig = {
  connector: 'example',
  service: 'qr-computer-web',
  location: 'us-east4'
};
exports.connectorConfig = connectorConfig;

const listAllProblemsRef = (dc) => {
  const { dc: dcInstance} = validateArgs(connectorConfig, dc, undefined);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'ListAllProblems');
}
listAllProblemsRef.operationName = 'ListAllProblems';
exports.listAllProblemsRef = listAllProblemsRef;

exports.listAllProblems = function listAllProblems(dc) {
  return executeQuery(listAllProblemsRef(dc));
};

const getProblemDetailsRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'GetProblemDetails', inputVars);
}
getProblemDetailsRef.operationName = 'GetProblemDetails';
exports.getProblemDetailsRef = getProblemDetailsRef;

exports.getProblemDetails = function getProblemDetails(dcOrVars, vars) {
  return executeQuery(getProblemDetailsRef(dcOrVars, vars));
};

const createProblemRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'CreateProblem', inputVars);
}
createProblemRef.operationName = 'CreateProblem';
exports.createProblemRef = createProblemRef;

exports.createProblem = function createProblem(dcOrVars, vars) {
  return executeMutation(createProblemRef(dcOrVars, vars));
};

const addProblemUpdateRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'AddProblemUpdate', inputVars);
}
addProblemUpdateRef.operationName = 'AddProblemUpdate';
exports.addProblemUpdateRef = addProblemUpdateRef;

exports.addProblemUpdate = function addProblemUpdate(dcOrVars, vars) {
  return executeMutation(addProblemUpdateRef(dcOrVars, vars));
};
