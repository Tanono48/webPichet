# Generated TypeScript README
This README will guide you through the process of using the generated JavaScript SDK package for the connector `example`. It will also provide examples on how to use your generated SDK to call your Data Connect queries and mutations.

**If you're looking for the `React README`, you can find it at [`dataconnect-generated/react/README.md`](./react/README.md)**

***NOTE:** This README is generated alongside the generated SDK. If you make changes to this file, they will be overwritten when the SDK is regenerated.*

# Table of Contents
- [**Overview**](#generated-javascript-readme)
- [**Accessing the connector**](#accessing-the-connector)
  - [*Connecting to the local Emulator*](#connecting-to-the-local-emulator)
- [**Queries**](#queries)
  - [*ListAllProblems*](#listallproblems)
  - [*GetProblemDetails*](#getproblemdetails)
- [**Mutations**](#mutations)
  - [*CreateProblem*](#createproblem)
  - [*AddProblemUpdate*](#addproblemupdate)

# Accessing the connector
A connector is a collection of Queries and Mutations. One SDK is generated for each connector - this SDK is generated for the connector `example`. You can find more information about connectors in the [Data Connect documentation](https://firebase.google.com/docs/data-connect#how-does).

You can use this generated SDK by importing from the package `@dataconnect/generated` as shown below. Both CommonJS and ESM imports are supported.

You can also follow the instructions from the [Data Connect documentation](https://firebase.google.com/docs/data-connect/web-sdk#set-client).

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig } from '@dataconnect/generated';

const dataConnect = getDataConnect(connectorConfig);
```

## Connecting to the local Emulator
By default, the connector will connect to the production service.

To connect to the emulator, you can use the following code.
You can also follow the emulator instructions from the [Data Connect documentation](https://firebase.google.com/docs/data-connect/web-sdk#instrument-clients).

```typescript
import { connectDataConnectEmulator, getDataConnect } from 'firebase/data-connect';
import { connectorConfig } from '@dataconnect/generated';

const dataConnect = getDataConnect(connectorConfig);
connectDataConnectEmulator(dataConnect, 'localhost', 9399);
```

After it's initialized, you can call your Data Connect [queries](#queries) and [mutations](#mutations) from your generated SDK.

# Queries

There are two ways to execute a Data Connect Query using the generated Web SDK:
- Using a Query Reference function, which returns a `QueryRef`
  - The `QueryRef` can be used as an argument to `executeQuery()`, which will execute the Query and return a `QueryPromise`
- Using an action shortcut function, which returns a `QueryPromise`
  - Calling the action shortcut function will execute the Query and return a `QueryPromise`

The following is true for both the action shortcut function and the `QueryRef` function:
- The `QueryPromise` returned will resolve to the result of the Query once it has finished executing
- If the Query accepts arguments, both the action shortcut function and the `QueryRef` function accept a single argument: an object that contains all the required variables (and the optional variables) for the Query
- Both functions can be called with or without passing in a `DataConnect` instance as an argument. If no `DataConnect` argument is passed in, then the generated SDK will call `getDataConnect(connectorConfig)` behind the scenes for you.

Below are examples of how to use the `example` connector's generated functions to execute each query. You can also follow the examples from the [Data Connect documentation](https://firebase.google.com/docs/data-connect/web-sdk#using-queries).

## ListAllProblems
You can execute the `ListAllProblems` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
listAllProblems(): QueryPromise<ListAllProblemsData, undefined>;

interface ListAllProblemsRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<ListAllProblemsData, undefined>;
}
export const listAllProblemsRef: ListAllProblemsRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
listAllProblems(dc: DataConnect): QueryPromise<ListAllProblemsData, undefined>;

interface ListAllProblemsRef {
  ...
  (dc: DataConnect): QueryRef<ListAllProblemsData, undefined>;
}
export const listAllProblemsRef: ListAllProblemsRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the listAllProblemsRef:
```typescript
const name = listAllProblemsRef.operationName;
console.log(name);
```

### Variables
The `ListAllProblems` query has no variables.
### Return Type
Recall that executing the `ListAllProblems` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `ListAllProblemsData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface ListAllProblemsData {
  problems: ({
    id: UUIDString;
    title: string;
    status: string;
    severity: string;
    description: string;
    createdAt: TimestampString;
    reporter?: {
      id: UUIDString;
      displayName?: string | null;
      email: string;
    } & User_Key;
      assignedToUser?: {
        id: UUIDString;
        displayName?: string | null;
        email: string;
      } & User_Key;
  } & Problem_Key)[];
}
```
### Using `ListAllProblems`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, listAllProblems } from '@dataconnect/generated';


// Call the `listAllProblems()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await listAllProblems();

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await listAllProblems(dataConnect);

console.log(data.problems);

// Or, you can use the `Promise` API.
listAllProblems().then((response) => {
  const data = response.data;
  console.log(data.problems);
});
```

### Using `ListAllProblems`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, listAllProblemsRef } from '@dataconnect/generated';


// Call the `listAllProblemsRef()` function to get a reference to the query.
const ref = listAllProblemsRef();

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = listAllProblemsRef(dataConnect);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.problems);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.problems);
});
```

## GetProblemDetails
You can execute the `GetProblemDetails` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
getProblemDetails(vars: GetProblemDetailsVariables): QueryPromise<GetProblemDetailsData, GetProblemDetailsVariables>;

interface GetProblemDetailsRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetProblemDetailsVariables): QueryRef<GetProblemDetailsData, GetProblemDetailsVariables>;
}
export const getProblemDetailsRef: GetProblemDetailsRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
getProblemDetails(dc: DataConnect, vars: GetProblemDetailsVariables): QueryPromise<GetProblemDetailsData, GetProblemDetailsVariables>;

interface GetProblemDetailsRef {
  ...
  (dc: DataConnect, vars: GetProblemDetailsVariables): QueryRef<GetProblemDetailsData, GetProblemDetailsVariables>;
}
export const getProblemDetailsRef: GetProblemDetailsRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the getProblemDetailsRef:
```typescript
const name = getProblemDetailsRef.operationName;
console.log(name);
```

### Variables
The `GetProblemDetails` query requires an argument of type `GetProblemDetailsVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface GetProblemDetailsVariables {
  problemId: UUIDString;
}
```
### Return Type
Recall that executing the `GetProblemDetails` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `GetProblemDetailsData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface GetProblemDetailsData {
  problem?: {
    id: UUIDString;
    title: string;
    description: string;
    problemType?: string | null;
    severity: string;
    status: string;
    createdAt: TimestampString;
    reporter?: {
      id: UUIDString;
      displayName?: string | null;
      email: string;
    } & User_Key;
      assignedToUser?: {
        id: UUIDString;
        displayName?: string | null;
        email: string;
      } & User_Key;
        attachments_on_problem: ({
          id: UUIDString;
          fileName: string;
          fileType?: string | null;
          fileUrl: string;
          createdAt: TimestampString;
        } & Attachment_Key)[];
          problemUpdates_on_problem: ({
            id: UUIDString;
            updateText: string;
            newStatus?: string | null;
            createdAt: TimestampString;
            user?: {
              id: UUIDString;
              displayName?: string | null;
            } & User_Key;
          } & ProblemUpdate_Key)[];
  } & Problem_Key;
}
```
### Using `GetProblemDetails`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, getProblemDetails, GetProblemDetailsVariables } from '@dataconnect/generated';

// The `GetProblemDetails` query requires an argument of type `GetProblemDetailsVariables`:
const getProblemDetailsVars: GetProblemDetailsVariables = {
  problemId: ..., 
};

// Call the `getProblemDetails()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await getProblemDetails(getProblemDetailsVars);
// Variables can be defined inline as well.
const { data } = await getProblemDetails({ problemId: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await getProblemDetails(dataConnect, getProblemDetailsVars);

console.log(data.problem);

// Or, you can use the `Promise` API.
getProblemDetails(getProblemDetailsVars).then((response) => {
  const data = response.data;
  console.log(data.problem);
});
```

### Using `GetProblemDetails`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, getProblemDetailsRef, GetProblemDetailsVariables } from '@dataconnect/generated';

// The `GetProblemDetails` query requires an argument of type `GetProblemDetailsVariables`:
const getProblemDetailsVars: GetProblemDetailsVariables = {
  problemId: ..., 
};

// Call the `getProblemDetailsRef()` function to get a reference to the query.
const ref = getProblemDetailsRef(getProblemDetailsVars);
// Variables can be defined inline as well.
const ref = getProblemDetailsRef({ problemId: ..., });

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = getProblemDetailsRef(dataConnect, getProblemDetailsVars);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.problem);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.problem);
});
```

# Mutations

There are two ways to execute a Data Connect Mutation using the generated Web SDK:
- Using a Mutation Reference function, which returns a `MutationRef`
  - The `MutationRef` can be used as an argument to `executeMutation()`, which will execute the Mutation and return a `MutationPromise`
- Using an action shortcut function, which returns a `MutationPromise`
  - Calling the action shortcut function will execute the Mutation and return a `MutationPromise`

The following is true for both the action shortcut function and the `MutationRef` function:
- The `MutationPromise` returned will resolve to the result of the Mutation once it has finished executing
- If the Mutation accepts arguments, both the action shortcut function and the `MutationRef` function accept a single argument: an object that contains all the required variables (and the optional variables) for the Mutation
- Both functions can be called with or without passing in a `DataConnect` instance as an argument. If no `DataConnect` argument is passed in, then the generated SDK will call `getDataConnect(connectorConfig)` behind the scenes for you.

Below are examples of how to use the `example` connector's generated functions to execute each mutation. You can also follow the examples from the [Data Connect documentation](https://firebase.google.com/docs/data-connect/web-sdk#using-mutations).

## CreateProblem
You can execute the `CreateProblem` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
createProblem(vars: CreateProblemVariables): MutationPromise<CreateProblemData, CreateProblemVariables>;

interface CreateProblemRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateProblemVariables): MutationRef<CreateProblemData, CreateProblemVariables>;
}
export const createProblemRef: CreateProblemRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
createProblem(dc: DataConnect, vars: CreateProblemVariables): MutationPromise<CreateProblemData, CreateProblemVariables>;

interface CreateProblemRef {
  ...
  (dc: DataConnect, vars: CreateProblemVariables): MutationRef<CreateProblemData, CreateProblemVariables>;
}
export const createProblemRef: CreateProblemRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the createProblemRef:
```typescript
const name = createProblemRef.operationName;
console.log(name);
```

### Variables
The `CreateProblem` mutation requires an argument of type `CreateProblemVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface CreateProblemVariables {
  title: string;
  description: string;
  severity: string;
  status: string;
  problemType?: string | null;
  assignedToUserId?: UUIDString | null;
}
```
### Return Type
Recall that executing the `CreateProblem` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `CreateProblemData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface CreateProblemData {
  problem_insert: Problem_Key;
}
```
### Using `CreateProblem`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, createProblem, CreateProblemVariables } from '@dataconnect/generated';

// The `CreateProblem` mutation requires an argument of type `CreateProblemVariables`:
const createProblemVars: CreateProblemVariables = {
  title: ..., 
  description: ..., 
  severity: ..., 
  status: ..., 
  problemType: ..., // optional
  assignedToUserId: ..., // optional
};

// Call the `createProblem()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await createProblem(createProblemVars);
// Variables can be defined inline as well.
const { data } = await createProblem({ title: ..., description: ..., severity: ..., status: ..., problemType: ..., assignedToUserId: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await createProblem(dataConnect, createProblemVars);

console.log(data.problem_insert);

// Or, you can use the `Promise` API.
createProblem(createProblemVars).then((response) => {
  const data = response.data;
  console.log(data.problem_insert);
});
```

### Using `CreateProblem`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, createProblemRef, CreateProblemVariables } from '@dataconnect/generated';

// The `CreateProblem` mutation requires an argument of type `CreateProblemVariables`:
const createProblemVars: CreateProblemVariables = {
  title: ..., 
  description: ..., 
  severity: ..., 
  status: ..., 
  problemType: ..., // optional
  assignedToUserId: ..., // optional
};

// Call the `createProblemRef()` function to get a reference to the mutation.
const ref = createProblemRef(createProblemVars);
// Variables can be defined inline as well.
const ref = createProblemRef({ title: ..., description: ..., severity: ..., status: ..., problemType: ..., assignedToUserId: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = createProblemRef(dataConnect, createProblemVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.problem_insert);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.problem_insert);
});
```

## AddProblemUpdate
You can execute the `AddProblemUpdate` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
addProblemUpdate(vars: AddProblemUpdateVariables): MutationPromise<AddProblemUpdateData, AddProblemUpdateVariables>;

interface AddProblemUpdateRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: AddProblemUpdateVariables): MutationRef<AddProblemUpdateData, AddProblemUpdateVariables>;
}
export const addProblemUpdateRef: AddProblemUpdateRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
addProblemUpdate(dc: DataConnect, vars: AddProblemUpdateVariables): MutationPromise<AddProblemUpdateData, AddProblemUpdateVariables>;

interface AddProblemUpdateRef {
  ...
  (dc: DataConnect, vars: AddProblemUpdateVariables): MutationRef<AddProblemUpdateData, AddProblemUpdateVariables>;
}
export const addProblemUpdateRef: AddProblemUpdateRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the addProblemUpdateRef:
```typescript
const name = addProblemUpdateRef.operationName;
console.log(name);
```

### Variables
The `AddProblemUpdate` mutation requires an argument of type `AddProblemUpdateVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface AddProblemUpdateVariables {
  problemId: UUIDString;
  updateText: string;
  newStatus?: string | null;
}
```
### Return Type
Recall that executing the `AddProblemUpdate` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `AddProblemUpdateData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface AddProblemUpdateData {
  problemUpdate_insert: ProblemUpdate_Key;
}
```
### Using `AddProblemUpdate`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, addProblemUpdate, AddProblemUpdateVariables } from '@dataconnect/generated';

// The `AddProblemUpdate` mutation requires an argument of type `AddProblemUpdateVariables`:
const addProblemUpdateVars: AddProblemUpdateVariables = {
  problemId: ..., 
  updateText: ..., 
  newStatus: ..., // optional
};

// Call the `addProblemUpdate()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await addProblemUpdate(addProblemUpdateVars);
// Variables can be defined inline as well.
const { data } = await addProblemUpdate({ problemId: ..., updateText: ..., newStatus: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await addProblemUpdate(dataConnect, addProblemUpdateVars);

console.log(data.problemUpdate_insert);

// Or, you can use the `Promise` API.
addProblemUpdate(addProblemUpdateVars).then((response) => {
  const data = response.data;
  console.log(data.problemUpdate_insert);
});
```

### Using `AddProblemUpdate`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, addProblemUpdateRef, AddProblemUpdateVariables } from '@dataconnect/generated';

// The `AddProblemUpdate` mutation requires an argument of type `AddProblemUpdateVariables`:
const addProblemUpdateVars: AddProblemUpdateVariables = {
  problemId: ..., 
  updateText: ..., 
  newStatus: ..., // optional
};

// Call the `addProblemUpdateRef()` function to get a reference to the mutation.
const ref = addProblemUpdateRef(addProblemUpdateVars);
// Variables can be defined inline as well.
const ref = addProblemUpdateRef({ problemId: ..., updateText: ..., newStatus: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = addProblemUpdateRef(dataConnect, addProblemUpdateVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.problemUpdate_insert);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.problemUpdate_insert);
});
```

