import { graphql } from "@/gql/graphql";

export const authenticate = graphql(`
    mutation authenticate($input: AuthenticationInput!) {
        authenticate(input: $input) {
            ... on CurrentUser {
                __typename
                id
                identifier
            }
            ... on InvalidCredentialsError {
                __typename
                message
            }
            ... on NotVerifiedError {
                __typename
                message
            }
        }
    }
`);

export const requestPasswordResetMutation = graphql(`
  mutation requestPasswordReset($emailAddress: String!) {
    requestPasswordReset(emailAddress: $emailAddress) {
      ... on Success {
        success
      }
      ... on ErrorResult {
        errorCode
        message
      }
    }
  }
`);

export const resetPasswordMutation = graphql(`
  mutation resetPassword($token: String!, $password: String!) {
    resetPassword(token: $token, password: $password) {
      ... on CurrentUser {
        id
        identifier
      }
      ... on ErrorResult {
        errorCode
        message
      }
    }
  }
`);
