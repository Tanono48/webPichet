import { ListAllProblemsData, GetProblemDetailsData, GetProblemDetailsVariables, CreateProblemData, CreateProblemVariables, AddProblemUpdateData, AddProblemUpdateVariables } from '../';
import { UseDataConnectQueryResult, useDataConnectQueryOptions, UseDataConnectMutationResult, useDataConnectMutationOptions} from '@tanstack-query-firebase/react/data-connect';
import { UseQueryResult, UseMutationResult} from '@tanstack/react-query';
import { DataConnect } from 'firebase/data-connect';
import { FirebaseError } from 'firebase/app';


export function useListAllProblems(options?: useDataConnectQueryOptions<ListAllProblemsData>): UseDataConnectQueryResult<ListAllProblemsData, undefined>;
export function useListAllProblems(dc: DataConnect, options?: useDataConnectQueryOptions<ListAllProblemsData>): UseDataConnectQueryResult<ListAllProblemsData, undefined>;

export function useGetProblemDetails(vars: GetProblemDetailsVariables, options?: useDataConnectQueryOptions<GetProblemDetailsData>): UseDataConnectQueryResult<GetProblemDetailsData, GetProblemDetailsVariables>;
export function useGetProblemDetails(dc: DataConnect, vars: GetProblemDetailsVariables, options?: useDataConnectQueryOptions<GetProblemDetailsData>): UseDataConnectQueryResult<GetProblemDetailsData, GetProblemDetailsVariables>;

export function useCreateProblem(options?: useDataConnectMutationOptions<CreateProblemData, FirebaseError, CreateProblemVariables>): UseDataConnectMutationResult<CreateProblemData, CreateProblemVariables>;
export function useCreateProblem(dc: DataConnect, options?: useDataConnectMutationOptions<CreateProblemData, FirebaseError, CreateProblemVariables>): UseDataConnectMutationResult<CreateProblemData, CreateProblemVariables>;

export function useAddProblemUpdate(options?: useDataConnectMutationOptions<AddProblemUpdateData, FirebaseError, AddProblemUpdateVariables>): UseDataConnectMutationResult<AddProblemUpdateData, AddProblemUpdateVariables>;
export function useAddProblemUpdate(dc: DataConnect, options?: useDataConnectMutationOptions<AddProblemUpdateData, FirebaseError, AddProblemUpdateVariables>): UseDataConnectMutationResult<AddProblemUpdateData, AddProblemUpdateVariables>;
