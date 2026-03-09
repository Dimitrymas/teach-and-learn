import { gql } from '@apollo/client';
import * as Apollo from '@apollo/client';
import * as ApolloReactHooks from '@apollo/client';
export type Maybe<T> = T | null;
export type InputMaybe<T> = Maybe<T>;
export type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
export type MakeOptional<T, K extends keyof T> = Omit<T, K> & { [SubKey in K]?: Maybe<T[SubKey]> };
export type MakeMaybe<T, K extends keyof T> = Omit<T, K> & { [SubKey in K]: Maybe<T[SubKey]> };
export type MakeEmpty<T extends { [key: string]: unknown }, K extends keyof T> = { [_ in K]?: never };
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
const defaultOptions = {} as const;
/** All built-in and custom scalars, mapped to their actual values */
export type Scalars = {
  ID: { input: string; output: string; }
  String: { input: string; output: string; }
  Boolean: { input: boolean; output: boolean; }
  Int: { input: number; output: number; }
  Float: { input: number; output: number; }
  Void: { input: any; output: any; }
};

export type LRequestCreateInput = {
  description: Scalars['String']['input'];
  learnTagIds: Array<Scalars['String']['input']>;
  location?: InputMaybe<Array<Scalars['Float']['input']>>;
  online: Scalars['Boolean']['input'];
};

/** LRequest full info type */
export type LRequestFullType = {
  __typename?: 'LRequestFullType';
  creator: UserType;
  description: Scalars['String']['output'];
  id: Scalars['String']['output'];
  learnTags: Array<TagType>;
  location?: Maybe<Array<Scalars['Float']['output']>>;
  online: Scalars['Boolean']['output'];
  responder?: Maybe<UserType>;
  responseTime?: Maybe<Scalars['Int']['output']>;
};

/** Result type */
export type LRequestFullTypeListResultType = {
  __typename?: 'LRequestFullTypeListResultType';
  data?: Maybe<Array<LRequestFullType>>;
  error?: Maybe<Scalars['String']['output']>;
  message?: Maybe<Scalars['String']['output']>;
  result: Scalars['Boolean']['output'];
};

/** Result type */
export type LRequestFullTypeResultType = {
  __typename?: 'LRequestFullTypeResultType';
  data?: Maybe<LRequestFullType>;
  error?: Maybe<Scalars['String']['output']>;
  message?: Maybe<Scalars['String']['output']>;
  result: Scalars['Boolean']['output'];
};

/** LRequest type */
export type LRequestType = {
  __typename?: 'LRequestType';
  creatorId: Scalars['String']['output'];
  description: Scalars['String']['output'];
  id: Scalars['String']['output'];
  learnTagIds: Array<Scalars['String']['output']>;
  location?: Maybe<Array<Scalars['Float']['output']>>;
  online: Scalars['Boolean']['output'];
  responderId?: Maybe<Scalars['String']['output']>;
  responseTime?: Maybe<Scalars['Int']['output']>;
};

/** Result type */
export type LRequestTypeResultType = {
  __typename?: 'LRequestTypeResultType';
  data?: Maybe<LRequestType>;
  error?: Maybe<Scalars['String']['output']>;
  message?: Maybe<Scalars['String']['output']>;
  result: Scalars['Boolean']['output'];
};

export type LRequestUpdateInput = {
  description: Scalars['String']['input'];
  id: Scalars['String']['input'];
  learnTagIds: Array<Scalars['String']['input']>;
  location?: InputMaybe<Array<Scalars['Float']['input']>>;
  online: Scalars['Boolean']['input'];
};

export type Mutation = {
  __typename?: 'Mutation';
  /** Create lrequest mutation */
  createLrequest: NoneTypeResultType;
  /** Delete lrequest mutation */
  deleteLrequest: NoneTypeResultType;
  /** Register user mutation */
  registerUser: StrResultType;
  /** Renew lrequest mutation */
  renewLrequest: NoneTypeResultType;
  /** Respond lrequest mutation */
  respondLrequest: NoneTypeResultType;
  /** Like user mutation */
  toggleUserLike: NoneTypeResultType;
  /** Update lrequest mutation */
  updateLrequest: NoneTypeResultType;
  /** Update account info */
  updateUser: NoneTypeResultType;
};


export type MutationCreateLrequestArgs = {
  lrequest: LRequestCreateInput;
};


export type MutationDeleteLrequestArgs = {
  lrequestId: Scalars['String']['input'];
};


export type MutationRegisterUserArgs = {
  user: UserRegisterInput;
};


export type MutationRenewLrequestArgs = {
  lrequestId: Scalars['String']['input'];
};


export type MutationRespondLrequestArgs = {
  lrequestId: Scalars['String']['input'];
};


export type MutationToggleUserLikeArgs = {
  userId: Scalars['String']['input'];
};


export type MutationUpdateLrequestArgs = {
  lrequest: LRequestUpdateInput;
};


export type MutationUpdateUserArgs = {
  userNew: UserUpdateInput;
};

/** Result type */
export type NoneTypeResultType = {
  __typename?: 'NoneTypeResultType';
  data?: Maybe<Scalars['Void']['output']>;
  error?: Maybe<Scalars['String']['output']>;
  message?: Maybe<Scalars['String']['output']>;
  result: Scalars['Boolean']['output'];
};

export type Query = {
  __typename?: 'Query';
  /** Get all tags */
  getAllTags: TagTypeListResultType;
  /** Get lrequest full info by their id */
  getFullLrequestById: LRequestFullTypeResultType;
  /** Get lrequest info by their id */
  getLrequestById: LRequestTypeResultType;
  getMe: UserTypeResultType;
  /** Get tag by query */
  getTagByQuery: TagTypeListResultType;
  /** Get user by their id */
  getUserById: UserTypeResultType;
  /** Login user query */
  loginUser: StrResultType;
  /** Get my lrequests */
  myLrequests: LRequestFullTypeListResultType;
  /** Get my lresponses */
  myLresponses: LRequestFullTypeListResultType;
  /** Search lrequests */
  searchLrequests: LRequestFullTypeListResultType;
};


export type QueryGetFullLrequestByIdArgs = {
  lrequestId: Scalars['String']['input'];
};


export type QueryGetLrequestByIdArgs = {
  lrequestId: Scalars['String']['input'];
};


export type QueryGetTagByQueryArgs = {
  query: Scalars['String']['input'];
};


export type QueryGetUserByIdArgs = {
  userId: Scalars['String']['input'];
};


export type QueryLoginUserArgs = {
  email: Scalars['String']['input'];
  password: Scalars['String']['input'];
};


export type QuerySearchLrequestsArgs = {
  limit: Scalars['Int']['input'];
  offset: Scalars['Int']['input'];
  online: Scalars['Boolean']['input'];
  tags: Array<Scalars['String']['input']>;
};

/** Result type */
export type StrResultType = {
  __typename?: 'StrResultType';
  data?: Maybe<Scalars['String']['output']>;
  error?: Maybe<Scalars['String']['output']>;
  message?: Maybe<Scalars['String']['output']>;
  result: Scalars['Boolean']['output'];
};

/** Tag type */
export type TagType = {
  __typename?: 'TagType';
  id: Scalars['String']['output'];
  name: Scalars['String']['output'];
};

/** Result type */
export type TagTypeListResultType = {
  __typename?: 'TagTypeListResultType';
  data?: Maybe<Array<TagType>>;
  error?: Maybe<Scalars['String']['output']>;
  message?: Maybe<Scalars['String']['output']>;
  result: Scalars['Boolean']['output'];
};

export type UserRegisterInput = {
  age: Scalars['Int']['input'];
  contactInfo: Scalars['String']['input'];
  description: Scalars['String']['input'];
  email: Scalars['String']['input'];
  firstName: Scalars['String']['input'];
  lastName: Scalars['String']['input'];
  location?: InputMaybe<Array<Scalars['Float']['input']>>;
  password: Scalars['String']['input'];
  tagIds: Array<Scalars['String']['input']>;
};

/** User type */
export type UserType = {
  __typename?: 'UserType';
  age: Scalars['Int']['output'];
  contactInfo: Scalars['String']['output'];
  description: Scalars['String']['output'];
  email?: Maybe<Scalars['String']['output']>;
  firstName: Scalars['String']['output'];
  id: Scalars['String']['output'];
  lastName: Scalars['String']['output'];
  likes: Array<Scalars['String']['output']>;
  location?: Maybe<Array<Scalars['Float']['output']>>;
  tags: Array<TagType>;
};

/** Result type */
export type UserTypeResultType = {
  __typename?: 'UserTypeResultType';
  data?: Maybe<UserType>;
  error?: Maybe<Scalars['String']['output']>;
  message?: Maybe<Scalars['String']['output']>;
  result: Scalars['Boolean']['output'];
};

export type UserUpdateInput = {
  contactInfo: Scalars['String']['input'];
  description: Scalars['String']['input'];
  firstName: Scalars['String']['input'];
  id: Scalars['String']['input'];
  lastName: Scalars['String']['input'];
  location?: InputMaybe<Array<Scalars['Float']['input']>>;
  tagIds: Array<Scalars['String']['input']>;
};

export type LRequestFullFragmentFragment = { __typename?: 'LRequestFullType', id: string, description: string, location?: Array<number> | null, online: boolean, responseTime?: number | null, learnTags: Array<{ __typename?: 'TagType', id: string, name: string }>, creator: { __typename?: 'UserType', id: string, email?: string | null, firstName: string, lastName: string, age: number, description: string, location?: Array<number> | null, contactInfo: string, likes: Array<string>, tags: Array<{ __typename?: 'TagType', id: string, name: string }> }, responder?: { __typename?: 'UserType', id: string, email?: string | null, firstName: string, lastName: string, age: number, description: string, location?: Array<number> | null, contactInfo: string, likes: Array<string>, tags: Array<{ __typename?: 'TagType', id: string, name: string }> } | null };

export type LRequestFragmentFragment = { __typename?: 'LRequestType', id: string, description: string, creatorId: string, responderId?: string | null, online: boolean, location?: Array<number> | null, learnTagIds: Array<string>, responseTime?: number | null };

export type CreateLRequestMutationVariables = Exact<{
  lrequest: LRequestCreateInput;
}>;


export type CreateLRequestMutation = { __typename?: 'Mutation', createLrequest: { __typename?: 'NoneTypeResultType', result: boolean, message?: string | null, error?: string | null } };

export type UpdateLrequestMutationVariables = Exact<{
  lrequest: LRequestUpdateInput;
}>;


export type UpdateLrequestMutation = { __typename?: 'Mutation', updateLrequest: { __typename?: 'NoneTypeResultType', result: boolean, message?: string | null, error?: string | null } };

export type DeleteLrequestMutationVariables = Exact<{
  lrequestId: Scalars['String']['input'];
}>;


export type DeleteLrequestMutation = { __typename?: 'Mutation', deleteLrequest: { __typename?: 'NoneTypeResultType', result: boolean, message?: string | null, error?: string | null, data?: any | null } };

export type RespondLrequestMutationVariables = Exact<{
  lrequestId: Scalars['String']['input'];
}>;


export type RespondLrequestMutation = { __typename?: 'Mutation', respondLrequest: { __typename?: 'NoneTypeResultType', result: boolean, message?: string | null, error?: string | null, data?: any | null } };

export type RenewLrequestMutationVariables = Exact<{
  lrequestId: Scalars['String']['input'];
}>;


export type RenewLrequestMutation = { __typename?: 'Mutation', renewLrequest: { __typename?: 'NoneTypeResultType', result: boolean, message?: string | null, error?: string | null, data?: any | null } };

export type GetFullLrequestByIdQueryVariables = Exact<{
  lrequestId: Scalars['String']['input'];
}>;


export type GetFullLrequestByIdQuery = { __typename?: 'Query', getFullLrequestById: { __typename?: 'LRequestFullTypeResultType', result: boolean, message?: string | null, error?: string | null, data?: { __typename?: 'LRequestFullType', id: string, description: string, location?: Array<number> | null, online: boolean, responseTime?: number | null, learnTags: Array<{ __typename?: 'TagType', id: string, name: string }>, creator: { __typename?: 'UserType', id: string, email?: string | null, firstName: string, lastName: string, age: number, description: string, location?: Array<number> | null, contactInfo: string, likes: Array<string>, tags: Array<{ __typename?: 'TagType', id: string, name: string }> }, responder?: { __typename?: 'UserType', id: string, email?: string | null, firstName: string, lastName: string, age: number, description: string, location?: Array<number> | null, contactInfo: string, likes: Array<string>, tags: Array<{ __typename?: 'TagType', id: string, name: string }> } | null } | null } };

export type GetLrequestByIdQueryVariables = Exact<{
  lrequestId: Scalars['String']['input'];
}>;


export type GetLrequestByIdQuery = { __typename?: 'Query', getLrequestById: { __typename?: 'LRequestTypeResultType', result: boolean, message?: string | null, error?: string | null, data?: { __typename?: 'LRequestType', id: string, description: string, creatorId: string, responderId?: string | null, online: boolean, location?: Array<number> | null, learnTagIds: Array<string>, responseTime?: number | null } | null } };

export type SearchLrequestsQueryVariables = Exact<{
  tags: Array<Scalars['String']['input']> | Scalars['String']['input'];
  online: Scalars['Boolean']['input'];
  offset: Scalars['Int']['input'];
  limit: Scalars['Int']['input'];
}>;


export type SearchLrequestsQuery = { __typename?: 'Query', searchLrequests: { __typename?: 'LRequestFullTypeListResultType', result: boolean, message?: string | null, error?: string | null, data?: Array<{ __typename?: 'LRequestFullType', id: string, description: string, location?: Array<number> | null, online: boolean, responseTime?: number | null, learnTags: Array<{ __typename?: 'TagType', id: string, name: string }>, creator: { __typename?: 'UserType', id: string, email?: string | null, firstName: string, lastName: string, age: number, description: string, location?: Array<number> | null, contactInfo: string, likes: Array<string>, tags: Array<{ __typename?: 'TagType', id: string, name: string }> }, responder?: { __typename?: 'UserType', id: string, email?: string | null, firstName: string, lastName: string, age: number, description: string, location?: Array<number> | null, contactInfo: string, likes: Array<string>, tags: Array<{ __typename?: 'TagType', id: string, name: string }> } | null }> | null } };

export type MyLrequestsQueryVariables = Exact<{ [key: string]: never; }>;


export type MyLrequestsQuery = { __typename?: 'Query', myLrequests: { __typename?: 'LRequestFullTypeListResultType', result: boolean, message?: string | null, error?: string | null, data?: Array<{ __typename?: 'LRequestFullType', id: string, description: string, location?: Array<number> | null, online: boolean, responseTime?: number | null, learnTags: Array<{ __typename?: 'TagType', id: string, name: string }>, creator: { __typename?: 'UserType', id: string, email?: string | null, firstName: string, lastName: string, age: number, description: string, location?: Array<number> | null, contactInfo: string, likes: Array<string>, tags: Array<{ __typename?: 'TagType', id: string, name: string }> }, responder?: { __typename?: 'UserType', id: string, email?: string | null, firstName: string, lastName: string, age: number, description: string, location?: Array<number> | null, contactInfo: string, likes: Array<string>, tags: Array<{ __typename?: 'TagType', id: string, name: string }> } | null }> | null } };

export type MyLresponsesQueryVariables = Exact<{ [key: string]: never; }>;


export type MyLresponsesQuery = { __typename?: 'Query', myLresponses: { __typename?: 'LRequestFullTypeListResultType', result: boolean, message?: string | null, error?: string | null, data?: Array<{ __typename?: 'LRequestFullType', id: string, description: string, location?: Array<number> | null, online: boolean, responseTime?: number | null, learnTags: Array<{ __typename?: 'TagType', id: string, name: string }>, creator: { __typename?: 'UserType', id: string, email?: string | null, firstName: string, lastName: string, age: number, description: string, location?: Array<number> | null, contactInfo: string, likes: Array<string>, tags: Array<{ __typename?: 'TagType', id: string, name: string }> }, responder?: { __typename?: 'UserType', id: string, email?: string | null, firstName: string, lastName: string, age: number, description: string, location?: Array<number> | null, contactInfo: string, likes: Array<string>, tags: Array<{ __typename?: 'TagType', id: string, name: string }> } | null }> | null } };

export type TagFragmentFragment = { __typename?: 'TagType', id: string, name: string };

export type GetAllTagsQueryVariables = Exact<{ [key: string]: never; }>;


export type GetAllTagsQuery = { __typename?: 'Query', getAllTags: { __typename?: 'TagTypeListResultType', result: boolean, message?: string | null, error?: string | null, data?: Array<{ __typename?: 'TagType', id: string, name: string }> | null } };

export type UserFragmentFragment = { __typename?: 'UserType', id: string, email?: string | null, firstName: string, lastName: string, age: number, description: string, location?: Array<number> | null, contactInfo: string, likes: Array<string>, tags: Array<{ __typename?: 'TagType', id: string, name: string }> };

export type RegisterUserMutationVariables = Exact<{
  user: UserRegisterInput;
}>;


export type RegisterUserMutation = { __typename?: 'Mutation', registerUser: { __typename?: 'StrResultType', result: boolean, message?: string | null, error?: string | null, data?: string | null } };

export type ToggleUserLikeMutationVariables = Exact<{
  userId: Scalars['String']['input'];
}>;


export type ToggleUserLikeMutation = { __typename?: 'Mutation', toggleUserLike: { __typename?: 'NoneTypeResultType', result: boolean, message?: string | null, error?: string | null, data?: any | null } };

export type UpdateUserMutationVariables = Exact<{
  usernew: UserUpdateInput;
}>;


export type UpdateUserMutation = { __typename?: 'Mutation', updateUser: { __typename?: 'NoneTypeResultType', result: boolean, message?: string | null, error?: string | null, data?: any | null } };

export type LoginUserQueryVariables = Exact<{
  email: Scalars['String']['input'];
  password: Scalars['String']['input'];
}>;


export type LoginUserQuery = { __typename?: 'Query', loginUser: { __typename?: 'StrResultType', data?: string | null, error?: string | null, message?: string | null, result: boolean } };

export type GetMeQueryVariables = Exact<{ [key: string]: never; }>;


export type GetMeQuery = { __typename?: 'Query', getMe: { __typename?: 'UserTypeResultType', error?: string | null, message?: string | null, result: boolean, data?: { __typename?: 'UserType', id: string, email?: string | null, firstName: string, lastName: string, age: number, description: string, location?: Array<number> | null, contactInfo: string, likes: Array<string>, tags: Array<{ __typename?: 'TagType', id: string, name: string }> } | null } };

export type GetUserByIdQueryVariables = Exact<{
  userId: Scalars['String']['input'];
}>;


export type GetUserByIdQuery = { __typename?: 'Query', getUserById: { __typename?: 'UserTypeResultType', error?: string | null, message?: string | null, result: boolean, data?: { __typename?: 'UserType', id: string, email?: string | null, firstName: string, lastName: string, age: number, description: string, location?: Array<number> | null, contactInfo: string, likes: Array<string>, tags: Array<{ __typename?: 'TagType', id: string, name: string }> } | null } };

export const TagFragmentFragmentDoc = gql`
    fragment TagFragment on TagType {
  id
  name
}
    `;
export const UserFragmentFragmentDoc = gql`
    fragment UserFragment on UserType {
  id
  email
  firstName
  lastName
  age
  description
  tags {
    ...TagFragment
  }
  location
  contactInfo
  likes
}
    ${TagFragmentFragmentDoc}`;
export const LRequestFullFragmentFragmentDoc = gql`
    fragment LRequestFullFragment on LRequestFullType {
  id
  description
  location
  online
  learnTags {
    ...TagFragment
  }
  creator {
    ...UserFragment
  }
  responder {
    ...UserFragment
  }
  responseTime
}
    ${TagFragmentFragmentDoc}
${UserFragmentFragmentDoc}`;
export const LRequestFragmentFragmentDoc = gql`
    fragment LRequestFragment on LRequestType {
  id
  description
  creatorId
  responderId
  online
  location
  learnTagIds
  responseTime
}
    `;
export const CreateLRequestDocument = gql`
    mutation createLRequest($lrequest: LRequestCreateInput!) {
  createLrequest(lrequest: $lrequest) {
    result
    message
    error
  }
}
    `;
export type CreateLRequestMutationFn = Apollo.MutationFunction<CreateLRequestMutation, CreateLRequestMutationVariables>;

/**
 * __useCreateLRequestMutation__
 *
 * To run a mutation, you first call `useCreateLRequestMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useCreateLRequestMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [createLRequestMutation, { data, loading, error }] = useCreateLRequestMutation({
 *   variables: {
 *      lrequest: // value for 'lrequest'
 *   },
 * });
 */
export function useCreateLRequestMutation(baseOptions?: ApolloReactHooks.MutationHookOptions<CreateLRequestMutation, CreateLRequestMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useMutation<CreateLRequestMutation, CreateLRequestMutationVariables>(CreateLRequestDocument, options);
      }
export type CreateLRequestMutationHookResult = ReturnType<typeof useCreateLRequestMutation>;
export type CreateLRequestMutationResult = Apollo.MutationResult<CreateLRequestMutation>;
export type CreateLRequestMutationOptions = Apollo.BaseMutationOptions<CreateLRequestMutation, CreateLRequestMutationVariables>;
export const UpdateLrequestDocument = gql`
    mutation updateLrequest($lrequest: LRequestUpdateInput!) {
  updateLrequest(lrequest: $lrequest) {
    result
    message
    error
  }
}
    `;
export type UpdateLrequestMutationFn = Apollo.MutationFunction<UpdateLrequestMutation, UpdateLrequestMutationVariables>;

/**
 * __useUpdateLrequestMutation__
 *
 * To run a mutation, you first call `useUpdateLrequestMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useUpdateLrequestMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [updateLrequestMutation, { data, loading, error }] = useUpdateLrequestMutation({
 *   variables: {
 *      lrequest: // value for 'lrequest'
 *   },
 * });
 */
export function useUpdateLrequestMutation(baseOptions?: ApolloReactHooks.MutationHookOptions<UpdateLrequestMutation, UpdateLrequestMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useMutation<UpdateLrequestMutation, UpdateLrequestMutationVariables>(UpdateLrequestDocument, options);
      }
export type UpdateLrequestMutationHookResult = ReturnType<typeof useUpdateLrequestMutation>;
export type UpdateLrequestMutationResult = Apollo.MutationResult<UpdateLrequestMutation>;
export type UpdateLrequestMutationOptions = Apollo.BaseMutationOptions<UpdateLrequestMutation, UpdateLrequestMutationVariables>;
export const DeleteLrequestDocument = gql`
    mutation deleteLrequest($lrequestId: String!) {
  deleteLrequest(lrequestId: $lrequestId) {
    result
    message
    error
    data
  }
}
    `;
export type DeleteLrequestMutationFn = Apollo.MutationFunction<DeleteLrequestMutation, DeleteLrequestMutationVariables>;

/**
 * __useDeleteLrequestMutation__
 *
 * To run a mutation, you first call `useDeleteLrequestMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useDeleteLrequestMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [deleteLrequestMutation, { data, loading, error }] = useDeleteLrequestMutation({
 *   variables: {
 *      lrequestId: // value for 'lrequestId'
 *   },
 * });
 */
export function useDeleteLrequestMutation(baseOptions?: ApolloReactHooks.MutationHookOptions<DeleteLrequestMutation, DeleteLrequestMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useMutation<DeleteLrequestMutation, DeleteLrequestMutationVariables>(DeleteLrequestDocument, options);
      }
export type DeleteLrequestMutationHookResult = ReturnType<typeof useDeleteLrequestMutation>;
export type DeleteLrequestMutationResult = Apollo.MutationResult<DeleteLrequestMutation>;
export type DeleteLrequestMutationOptions = Apollo.BaseMutationOptions<DeleteLrequestMutation, DeleteLrequestMutationVariables>;
export const RespondLrequestDocument = gql`
    mutation respondLrequest($lrequestId: String!) {
  respondLrequest(lrequestId: $lrequestId) {
    result
    message
    error
    data
  }
}
    `;
export type RespondLrequestMutationFn = Apollo.MutationFunction<RespondLrequestMutation, RespondLrequestMutationVariables>;

/**
 * __useRespondLrequestMutation__
 *
 * To run a mutation, you first call `useRespondLrequestMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useRespondLrequestMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [respondLrequestMutation, { data, loading, error }] = useRespondLrequestMutation({
 *   variables: {
 *      lrequestId: // value for 'lrequestId'
 *   },
 * });
 */
export function useRespondLrequestMutation(baseOptions?: ApolloReactHooks.MutationHookOptions<RespondLrequestMutation, RespondLrequestMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useMutation<RespondLrequestMutation, RespondLrequestMutationVariables>(RespondLrequestDocument, options);
      }
export type RespondLrequestMutationHookResult = ReturnType<typeof useRespondLrequestMutation>;
export type RespondLrequestMutationResult = Apollo.MutationResult<RespondLrequestMutation>;
export type RespondLrequestMutationOptions = Apollo.BaseMutationOptions<RespondLrequestMutation, RespondLrequestMutationVariables>;
export const RenewLrequestDocument = gql`
    mutation renewLrequest($lrequestId: String!) {
  renewLrequest(lrequestId: $lrequestId) {
    result
    message
    error
    data
  }
}
    `;
export type RenewLrequestMutationFn = Apollo.MutationFunction<RenewLrequestMutation, RenewLrequestMutationVariables>;

/**
 * __useRenewLrequestMutation__
 *
 * To run a mutation, you first call `useRenewLrequestMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useRenewLrequestMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [renewLrequestMutation, { data, loading, error }] = useRenewLrequestMutation({
 *   variables: {
 *      lrequestId: // value for 'lrequestId'
 *   },
 * });
 */
export function useRenewLrequestMutation(baseOptions?: ApolloReactHooks.MutationHookOptions<RenewLrequestMutation, RenewLrequestMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useMutation<RenewLrequestMutation, RenewLrequestMutationVariables>(RenewLrequestDocument, options);
      }
export type RenewLrequestMutationHookResult = ReturnType<typeof useRenewLrequestMutation>;
export type RenewLrequestMutationResult = Apollo.MutationResult<RenewLrequestMutation>;
export type RenewLrequestMutationOptions = Apollo.BaseMutationOptions<RenewLrequestMutation, RenewLrequestMutationVariables>;
export const GetFullLrequestByIdDocument = gql`
    query getFullLrequestById($lrequestId: String!) {
  getFullLrequestById(lrequestId: $lrequestId) {
    result
    message
    error
    data {
      ...LRequestFullFragment
    }
  }
}
    ${LRequestFullFragmentFragmentDoc}`;

/**
 * __useGetFullLrequestByIdQuery__
 *
 * To run a query within a React component, call `useGetFullLrequestByIdQuery` and pass it any options that fit your needs.
 * When your component renders, `useGetFullLrequestByIdQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useGetFullLrequestByIdQuery({
 *   variables: {
 *      lrequestId: // value for 'lrequestId'
 *   },
 * });
 */
export function useGetFullLrequestByIdQuery(baseOptions: ApolloReactHooks.QueryHookOptions<GetFullLrequestByIdQuery, GetFullLrequestByIdQueryVariables> & ({ variables: GetFullLrequestByIdQueryVariables; skip?: boolean; } | { skip: boolean; }) ) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useQuery<GetFullLrequestByIdQuery, GetFullLrequestByIdQueryVariables>(GetFullLrequestByIdDocument, options);
      }
export function useGetFullLrequestByIdLazyQuery(baseOptions?: ApolloReactHooks.LazyQueryHookOptions<GetFullLrequestByIdQuery, GetFullLrequestByIdQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useLazyQuery<GetFullLrequestByIdQuery, GetFullLrequestByIdQueryVariables>(GetFullLrequestByIdDocument, options);
        }
export function useGetFullLrequestByIdSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<GetFullLrequestByIdQuery, GetFullLrequestByIdQueryVariables>) {
          const options = baseOptions === ApolloReactHooks.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useSuspenseQuery<GetFullLrequestByIdQuery, GetFullLrequestByIdQueryVariables>(GetFullLrequestByIdDocument, options);
        }
export type GetFullLrequestByIdQueryHookResult = ReturnType<typeof useGetFullLrequestByIdQuery>;
export type GetFullLrequestByIdLazyQueryHookResult = ReturnType<typeof useGetFullLrequestByIdLazyQuery>;
export type GetFullLrequestByIdSuspenseQueryHookResult = ReturnType<typeof useGetFullLrequestByIdSuspenseQuery>;
export type GetFullLrequestByIdQueryResult = Apollo.QueryResult<GetFullLrequestByIdQuery, GetFullLrequestByIdQueryVariables>;
export const GetLrequestByIdDocument = gql`
    query getLrequestById($lrequestId: String!) {
  getLrequestById(lrequestId: $lrequestId) {
    result
    message
    error
    data {
      ...LRequestFragment
    }
  }
}
    ${LRequestFragmentFragmentDoc}`;

/**
 * __useGetLrequestByIdQuery__
 *
 * To run a query within a React component, call `useGetLrequestByIdQuery` and pass it any options that fit your needs.
 * When your component renders, `useGetLrequestByIdQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useGetLrequestByIdQuery({
 *   variables: {
 *      lrequestId: // value for 'lrequestId'
 *   },
 * });
 */
export function useGetLrequestByIdQuery(baseOptions: ApolloReactHooks.QueryHookOptions<GetLrequestByIdQuery, GetLrequestByIdQueryVariables> & ({ variables: GetLrequestByIdQueryVariables; skip?: boolean; } | { skip: boolean; }) ) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useQuery<GetLrequestByIdQuery, GetLrequestByIdQueryVariables>(GetLrequestByIdDocument, options);
      }
export function useGetLrequestByIdLazyQuery(baseOptions?: ApolloReactHooks.LazyQueryHookOptions<GetLrequestByIdQuery, GetLrequestByIdQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useLazyQuery<GetLrequestByIdQuery, GetLrequestByIdQueryVariables>(GetLrequestByIdDocument, options);
        }
export function useGetLrequestByIdSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<GetLrequestByIdQuery, GetLrequestByIdQueryVariables>) {
          const options = baseOptions === ApolloReactHooks.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useSuspenseQuery<GetLrequestByIdQuery, GetLrequestByIdQueryVariables>(GetLrequestByIdDocument, options);
        }
export type GetLrequestByIdQueryHookResult = ReturnType<typeof useGetLrequestByIdQuery>;
export type GetLrequestByIdLazyQueryHookResult = ReturnType<typeof useGetLrequestByIdLazyQuery>;
export type GetLrequestByIdSuspenseQueryHookResult = ReturnType<typeof useGetLrequestByIdSuspenseQuery>;
export type GetLrequestByIdQueryResult = Apollo.QueryResult<GetLrequestByIdQuery, GetLrequestByIdQueryVariables>;
export const SearchLrequestsDocument = gql`
    query searchLrequests($tags: [String!]!, $online: Boolean!, $offset: Int!, $limit: Int!) {
  searchLrequests(tags: $tags, online: $online, offset: $offset, limit: $limit) {
    result
    message
    error
    data {
      ...LRequestFullFragment
    }
  }
}
    ${LRequestFullFragmentFragmentDoc}`;

/**
 * __useSearchLrequestsQuery__
 *
 * To run a query within a React component, call `useSearchLrequestsQuery` and pass it any options that fit your needs.
 * When your component renders, `useSearchLrequestsQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useSearchLrequestsQuery({
 *   variables: {
 *      tags: // value for 'tags'
 *      online: // value for 'online'
 *      offset: // value for 'offset'
 *      limit: // value for 'limit'
 *   },
 * });
 */
export function useSearchLrequestsQuery(baseOptions: ApolloReactHooks.QueryHookOptions<SearchLrequestsQuery, SearchLrequestsQueryVariables> & ({ variables: SearchLrequestsQueryVariables; skip?: boolean; } | { skip: boolean; }) ) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useQuery<SearchLrequestsQuery, SearchLrequestsQueryVariables>(SearchLrequestsDocument, options);
      }
export function useSearchLrequestsLazyQuery(baseOptions?: ApolloReactHooks.LazyQueryHookOptions<SearchLrequestsQuery, SearchLrequestsQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useLazyQuery<SearchLrequestsQuery, SearchLrequestsQueryVariables>(SearchLrequestsDocument, options);
        }
export function useSearchLrequestsSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<SearchLrequestsQuery, SearchLrequestsQueryVariables>) {
          const options = baseOptions === ApolloReactHooks.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useSuspenseQuery<SearchLrequestsQuery, SearchLrequestsQueryVariables>(SearchLrequestsDocument, options);
        }
export type SearchLrequestsQueryHookResult = ReturnType<typeof useSearchLrequestsQuery>;
export type SearchLrequestsLazyQueryHookResult = ReturnType<typeof useSearchLrequestsLazyQuery>;
export type SearchLrequestsSuspenseQueryHookResult = ReturnType<typeof useSearchLrequestsSuspenseQuery>;
export type SearchLrequestsQueryResult = Apollo.QueryResult<SearchLrequestsQuery, SearchLrequestsQueryVariables>;
export const MyLrequestsDocument = gql`
    query myLrequests {
  myLrequests {
    result
    message
    error
    data {
      ...LRequestFullFragment
    }
  }
}
    ${LRequestFullFragmentFragmentDoc}`;

/**
 * __useMyLrequestsQuery__
 *
 * To run a query within a React component, call `useMyLrequestsQuery` and pass it any options that fit your needs.
 * When your component renders, `useMyLrequestsQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useMyLrequestsQuery({
 *   variables: {
 *   },
 * });
 */
export function useMyLrequestsQuery(baseOptions?: ApolloReactHooks.QueryHookOptions<MyLrequestsQuery, MyLrequestsQueryVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useQuery<MyLrequestsQuery, MyLrequestsQueryVariables>(MyLrequestsDocument, options);
      }
export function useMyLrequestsLazyQuery(baseOptions?: ApolloReactHooks.LazyQueryHookOptions<MyLrequestsQuery, MyLrequestsQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useLazyQuery<MyLrequestsQuery, MyLrequestsQueryVariables>(MyLrequestsDocument, options);
        }
export function useMyLrequestsSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<MyLrequestsQuery, MyLrequestsQueryVariables>) {
          const options = baseOptions === ApolloReactHooks.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useSuspenseQuery<MyLrequestsQuery, MyLrequestsQueryVariables>(MyLrequestsDocument, options);
        }
export type MyLrequestsQueryHookResult = ReturnType<typeof useMyLrequestsQuery>;
export type MyLrequestsLazyQueryHookResult = ReturnType<typeof useMyLrequestsLazyQuery>;
export type MyLrequestsSuspenseQueryHookResult = ReturnType<typeof useMyLrequestsSuspenseQuery>;
export type MyLrequestsQueryResult = Apollo.QueryResult<MyLrequestsQuery, MyLrequestsQueryVariables>;
export const MyLresponsesDocument = gql`
    query myLresponses {
  myLresponses {
    result
    message
    error
    data {
      ...LRequestFullFragment
    }
  }
}
    ${LRequestFullFragmentFragmentDoc}`;

/**
 * __useMyLresponsesQuery__
 *
 * To run a query within a React component, call `useMyLresponsesQuery` and pass it any options that fit your needs.
 * When your component renders, `useMyLresponsesQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useMyLresponsesQuery({
 *   variables: {
 *   },
 * });
 */
export function useMyLresponsesQuery(baseOptions?: ApolloReactHooks.QueryHookOptions<MyLresponsesQuery, MyLresponsesQueryVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useQuery<MyLresponsesQuery, MyLresponsesQueryVariables>(MyLresponsesDocument, options);
      }
export function useMyLresponsesLazyQuery(baseOptions?: ApolloReactHooks.LazyQueryHookOptions<MyLresponsesQuery, MyLresponsesQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useLazyQuery<MyLresponsesQuery, MyLresponsesQueryVariables>(MyLresponsesDocument, options);
        }
export function useMyLresponsesSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<MyLresponsesQuery, MyLresponsesQueryVariables>) {
          const options = baseOptions === ApolloReactHooks.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useSuspenseQuery<MyLresponsesQuery, MyLresponsesQueryVariables>(MyLresponsesDocument, options);
        }
export type MyLresponsesQueryHookResult = ReturnType<typeof useMyLresponsesQuery>;
export type MyLresponsesLazyQueryHookResult = ReturnType<typeof useMyLresponsesLazyQuery>;
export type MyLresponsesSuspenseQueryHookResult = ReturnType<typeof useMyLresponsesSuspenseQuery>;
export type MyLresponsesQueryResult = Apollo.QueryResult<MyLresponsesQuery, MyLresponsesQueryVariables>;
export const GetAllTagsDocument = gql`
    query getAllTags {
  getAllTags {
    result
    message
    error
    data {
      ...TagFragment
    }
  }
}
    ${TagFragmentFragmentDoc}`;

/**
 * __useGetAllTagsQuery__
 *
 * To run a query within a React component, call `useGetAllTagsQuery` and pass it any options that fit your needs.
 * When your component renders, `useGetAllTagsQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useGetAllTagsQuery({
 *   variables: {
 *   },
 * });
 */
export function useGetAllTagsQuery(baseOptions?: ApolloReactHooks.QueryHookOptions<GetAllTagsQuery, GetAllTagsQueryVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useQuery<GetAllTagsQuery, GetAllTagsQueryVariables>(GetAllTagsDocument, options);
      }
export function useGetAllTagsLazyQuery(baseOptions?: ApolloReactHooks.LazyQueryHookOptions<GetAllTagsQuery, GetAllTagsQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useLazyQuery<GetAllTagsQuery, GetAllTagsQueryVariables>(GetAllTagsDocument, options);
        }
export function useGetAllTagsSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<GetAllTagsQuery, GetAllTagsQueryVariables>) {
          const options = baseOptions === ApolloReactHooks.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useSuspenseQuery<GetAllTagsQuery, GetAllTagsQueryVariables>(GetAllTagsDocument, options);
        }
export type GetAllTagsQueryHookResult = ReturnType<typeof useGetAllTagsQuery>;
export type GetAllTagsLazyQueryHookResult = ReturnType<typeof useGetAllTagsLazyQuery>;
export type GetAllTagsSuspenseQueryHookResult = ReturnType<typeof useGetAllTagsSuspenseQuery>;
export type GetAllTagsQueryResult = Apollo.QueryResult<GetAllTagsQuery, GetAllTagsQueryVariables>;
export const RegisterUserDocument = gql`
    mutation registerUser($user: UserRegisterInput!) {
  registerUser(user: $user) {
    result
    message
    error
    data
  }
}
    `;
export type RegisterUserMutationFn = Apollo.MutationFunction<RegisterUserMutation, RegisterUserMutationVariables>;

/**
 * __useRegisterUserMutation__
 *
 * To run a mutation, you first call `useRegisterUserMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useRegisterUserMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [registerUserMutation, { data, loading, error }] = useRegisterUserMutation({
 *   variables: {
 *      user: // value for 'user'
 *   },
 * });
 */
export function useRegisterUserMutation(baseOptions?: ApolloReactHooks.MutationHookOptions<RegisterUserMutation, RegisterUserMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useMutation<RegisterUserMutation, RegisterUserMutationVariables>(RegisterUserDocument, options);
      }
export type RegisterUserMutationHookResult = ReturnType<typeof useRegisterUserMutation>;
export type RegisterUserMutationResult = Apollo.MutationResult<RegisterUserMutation>;
export type RegisterUserMutationOptions = Apollo.BaseMutationOptions<RegisterUserMutation, RegisterUserMutationVariables>;
export const ToggleUserLikeDocument = gql`
    mutation toggleUserLike($userId: String!) {
  toggleUserLike(userId: $userId) {
    result
    message
    error
    data
  }
}
    `;
export type ToggleUserLikeMutationFn = Apollo.MutationFunction<ToggleUserLikeMutation, ToggleUserLikeMutationVariables>;

/**
 * __useToggleUserLikeMutation__
 *
 * To run a mutation, you first call `useToggleUserLikeMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useToggleUserLikeMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [toggleUserLikeMutation, { data, loading, error }] = useToggleUserLikeMutation({
 *   variables: {
 *      userId: // value for 'userId'
 *   },
 * });
 */
export function useToggleUserLikeMutation(baseOptions?: ApolloReactHooks.MutationHookOptions<ToggleUserLikeMutation, ToggleUserLikeMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useMutation<ToggleUserLikeMutation, ToggleUserLikeMutationVariables>(ToggleUserLikeDocument, options);
      }
export type ToggleUserLikeMutationHookResult = ReturnType<typeof useToggleUserLikeMutation>;
export type ToggleUserLikeMutationResult = Apollo.MutationResult<ToggleUserLikeMutation>;
export type ToggleUserLikeMutationOptions = Apollo.BaseMutationOptions<ToggleUserLikeMutation, ToggleUserLikeMutationVariables>;
export const UpdateUserDocument = gql`
    mutation updateUser($usernew: UserUpdateInput!) {
  updateUser(userNew: $usernew) {
    result
    message
    error
    data
  }
}
    `;
export type UpdateUserMutationFn = Apollo.MutationFunction<UpdateUserMutation, UpdateUserMutationVariables>;

/**
 * __useUpdateUserMutation__
 *
 * To run a mutation, you first call `useUpdateUserMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useUpdateUserMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [updateUserMutation, { data, loading, error }] = useUpdateUserMutation({
 *   variables: {
 *      usernew: // value for 'usernew'
 *   },
 * });
 */
export function useUpdateUserMutation(baseOptions?: ApolloReactHooks.MutationHookOptions<UpdateUserMutation, UpdateUserMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useMutation<UpdateUserMutation, UpdateUserMutationVariables>(UpdateUserDocument, options);
      }
export type UpdateUserMutationHookResult = ReturnType<typeof useUpdateUserMutation>;
export type UpdateUserMutationResult = Apollo.MutationResult<UpdateUserMutation>;
export type UpdateUserMutationOptions = Apollo.BaseMutationOptions<UpdateUserMutation, UpdateUserMutationVariables>;
export const LoginUserDocument = gql`
    query loginUser($email: String!, $password: String!) {
  loginUser(email: $email, password: $password) {
    data
    error
    message
    result
  }
}
    `;

/**
 * __useLoginUserQuery__
 *
 * To run a query within a React component, call `useLoginUserQuery` and pass it any options that fit your needs.
 * When your component renders, `useLoginUserQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useLoginUserQuery({
 *   variables: {
 *      email: // value for 'email'
 *      password: // value for 'password'
 *   },
 * });
 */
export function useLoginUserQuery(baseOptions: ApolloReactHooks.QueryHookOptions<LoginUserQuery, LoginUserQueryVariables> & ({ variables: LoginUserQueryVariables; skip?: boolean; } | { skip: boolean; }) ) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useQuery<LoginUserQuery, LoginUserQueryVariables>(LoginUserDocument, options);
      }
export function useLoginUserLazyQuery(baseOptions?: ApolloReactHooks.LazyQueryHookOptions<LoginUserQuery, LoginUserQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useLazyQuery<LoginUserQuery, LoginUserQueryVariables>(LoginUserDocument, options);
        }
export function useLoginUserSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<LoginUserQuery, LoginUserQueryVariables>) {
          const options = baseOptions === ApolloReactHooks.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useSuspenseQuery<LoginUserQuery, LoginUserQueryVariables>(LoginUserDocument, options);
        }
export type LoginUserQueryHookResult = ReturnType<typeof useLoginUserQuery>;
export type LoginUserLazyQueryHookResult = ReturnType<typeof useLoginUserLazyQuery>;
export type LoginUserSuspenseQueryHookResult = ReturnType<typeof useLoginUserSuspenseQuery>;
export type LoginUserQueryResult = Apollo.QueryResult<LoginUserQuery, LoginUserQueryVariables>;
export const GetMeDocument = gql`
    query getMe {
  getMe {
    data {
      ...UserFragment
    }
    error
    message
    result
  }
}
    ${UserFragmentFragmentDoc}`;

/**
 * __useGetMeQuery__
 *
 * To run a query within a React component, call `useGetMeQuery` and pass it any options that fit your needs.
 * When your component renders, `useGetMeQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useGetMeQuery({
 *   variables: {
 *   },
 * });
 */
export function useGetMeQuery(baseOptions?: ApolloReactHooks.QueryHookOptions<GetMeQuery, GetMeQueryVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useQuery<GetMeQuery, GetMeQueryVariables>(GetMeDocument, options);
      }
export function useGetMeLazyQuery(baseOptions?: ApolloReactHooks.LazyQueryHookOptions<GetMeQuery, GetMeQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useLazyQuery<GetMeQuery, GetMeQueryVariables>(GetMeDocument, options);
        }
export function useGetMeSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<GetMeQuery, GetMeQueryVariables>) {
          const options = baseOptions === ApolloReactHooks.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useSuspenseQuery<GetMeQuery, GetMeQueryVariables>(GetMeDocument, options);
        }
export type GetMeQueryHookResult = ReturnType<typeof useGetMeQuery>;
export type GetMeLazyQueryHookResult = ReturnType<typeof useGetMeLazyQuery>;
export type GetMeSuspenseQueryHookResult = ReturnType<typeof useGetMeSuspenseQuery>;
export type GetMeQueryResult = Apollo.QueryResult<GetMeQuery, GetMeQueryVariables>;
export const GetUserByIdDocument = gql`
    query getUserById($userId: String!) {
  getUserById(userId: $userId) {
    data {
      ...UserFragment
    }
    error
    message
    result
  }
}
    ${UserFragmentFragmentDoc}`;

/**
 * __useGetUserByIdQuery__
 *
 * To run a query within a React component, call `useGetUserByIdQuery` and pass it any options that fit your needs.
 * When your component renders, `useGetUserByIdQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useGetUserByIdQuery({
 *   variables: {
 *      userId: // value for 'userId'
 *   },
 * });
 */
export function useGetUserByIdQuery(baseOptions: ApolloReactHooks.QueryHookOptions<GetUserByIdQuery, GetUserByIdQueryVariables> & ({ variables: GetUserByIdQueryVariables; skip?: boolean; } | { skip: boolean; }) ) {
        const options = {...defaultOptions, ...baseOptions}
        return ApolloReactHooks.useQuery<GetUserByIdQuery, GetUserByIdQueryVariables>(GetUserByIdDocument, options);
      }
export function useGetUserByIdLazyQuery(baseOptions?: ApolloReactHooks.LazyQueryHookOptions<GetUserByIdQuery, GetUserByIdQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useLazyQuery<GetUserByIdQuery, GetUserByIdQueryVariables>(GetUserByIdDocument, options);
        }
export function useGetUserByIdSuspenseQuery(baseOptions?: ApolloReactHooks.SkipToken | ApolloReactHooks.SuspenseQueryHookOptions<GetUserByIdQuery, GetUserByIdQueryVariables>) {
          const options = baseOptions === ApolloReactHooks.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return ApolloReactHooks.useSuspenseQuery<GetUserByIdQuery, GetUserByIdQueryVariables>(GetUserByIdDocument, options);
        }
export type GetUserByIdQueryHookResult = ReturnType<typeof useGetUserByIdQuery>;
export type GetUserByIdLazyQueryHookResult = ReturnType<typeof useGetUserByIdLazyQuery>;
export type GetUserByIdSuspenseQueryHookResult = ReturnType<typeof useGetUserByIdSuspenseQuery>;
export type GetUserByIdQueryResult = Apollo.QueryResult<GetUserByIdQuery, GetUserByIdQueryVariables>;