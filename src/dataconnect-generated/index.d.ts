import { ConnectorConfig, DataConnect, QueryRef, QueryPromise, MutationRef, MutationPromise } from 'firebase/data-connect';

export const connectorConfig: ConnectorConfig;

export type TimestampString = string;
export type UUIDString = string;
export type Int64String = string;
export type DateString = string;




export interface AddProblemUpdateData {
  problemUpdate_insert: ProblemUpdate_Key;
}

export interface AddProblemUpdateVariables {
  problemId: UUIDString;
  updateText: string;
  newStatus?: string | null;
}

export interface Attachment_Key {
  id: UUIDString;
  __typename?: 'Attachment_Key';
}

export interface CreateProblemData {
  problem_insert: Problem_Key;
}

export interface CreateProblemVariables {
  title: string;
  description: string;
  severity: string;
  status: string;
  problemType?: string | null;
  assignedToUserId?: UUIDString | null;
}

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

export interface GetProblemDetailsVariables {
  problemId: UUIDString;
}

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

export interface ProblemUpdate_Key {
  id: UUIDString;
  __typename?: 'ProblemUpdate_Key';
}

export interface Problem_Key {
  id: UUIDString;
  __typename?: 'Problem_Key';
}

export interface User_Key {
  id: UUIDString;
  __typename?: 'User_Key';
}

interface ListAllProblemsRef {
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<ListAllProblemsData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): QueryRef<ListAllProblemsData, undefined>;
  operationName: string;
}
export const listAllProblemsRef: ListAllProblemsRef;

export function listAllProblems(): QueryPromise<ListAllProblemsData, undefined>;
export function listAllProblems(dc: DataConnect): QueryPromise<ListAllProblemsData, undefined>;

interface GetProblemDetailsRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetProblemDetailsVariables): QueryRef<GetProblemDetailsData, GetProblemDetailsVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: GetProblemDetailsVariables): QueryRef<GetProblemDetailsData, GetProblemDetailsVariables>;
  operationName: string;
}
export const getProblemDetailsRef: GetProblemDetailsRef;

export function getProblemDetails(vars: GetProblemDetailsVariables): QueryPromise<GetProblemDetailsData, GetProblemDetailsVariables>;
export function getProblemDetails(dc: DataConnect, vars: GetProblemDetailsVariables): QueryPromise<GetProblemDetailsData, GetProblemDetailsVariables>;

interface CreateProblemRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateProblemVariables): MutationRef<CreateProblemData, CreateProblemVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: CreateProblemVariables): MutationRef<CreateProblemData, CreateProblemVariables>;
  operationName: string;
}
export const createProblemRef: CreateProblemRef;

export function createProblem(vars: CreateProblemVariables): MutationPromise<CreateProblemData, CreateProblemVariables>;
export function createProblem(dc: DataConnect, vars: CreateProblemVariables): MutationPromise<CreateProblemData, CreateProblemVariables>;

interface AddProblemUpdateRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: AddProblemUpdateVariables): MutationRef<AddProblemUpdateData, AddProblemUpdateVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: AddProblemUpdateVariables): MutationRef<AddProblemUpdateData, AddProblemUpdateVariables>;
  operationName: string;
}
export const addProblemUpdateRef: AddProblemUpdateRef;

export function addProblemUpdate(vars: AddProblemUpdateVariables): MutationPromise<AddProblemUpdateData, AddProblemUpdateVariables>;
export function addProblemUpdate(dc: DataConnect, vars: AddProblemUpdateVariables): MutationPromise<AddProblemUpdateData, AddProblemUpdateVariables>;

