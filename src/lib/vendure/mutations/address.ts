import { graphql } from "@/gql/graphql";
import { activeCustomerFragment } from "../queries/active-customer";

export const createCustomerAddressMutation = graphql(
  `
  mutation createCustomerAddress($input: CreateAddressInput!) {
    createCustomerAddress(input: $input) {
      ...active_customer
      ... on ErrorResult {
        errorCode
        message
      }
    }
  }
`,
  [activeCustomerFragment],
);

export const updateCustomerAddressMutation = graphql(
  `
  mutation updateCustomerAddress($input: UpdateAddressInput!) {
    updateCustomerAddress(input: $input) {
      ...active_customer
      ... on ErrorResult {
        errorCode
        message
      }
    }
  }
`,
  [activeCustomerFragment],
);

export const deleteCustomerAddressMutation = graphql(
  `
  mutation deleteCustomerAddress($id: ID!) {
    deleteCustomerAddress(id: $id) {
      ...active_customer
      ... on ErrorResult {
        errorCode
        message
      }
    }
  }
`,
  [activeCustomerFragment],
);
