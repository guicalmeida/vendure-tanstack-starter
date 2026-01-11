import { graphql } from "@/gql/graphql";

export const activeCustomerFragment = graphql(`
  fragment active_customer on Customer {
    id
    firstName
    lastName
    emailAddress
    addresses {
      id
      fullName
      company
      streetLine1
      streetLine2
      city
      province
      postalCode
      country {
        id
        code
        name
      }
      phoneNumber
      defaultShippingAddress
      defaultBillingAddress
    }
  }
`);

export const getActiveCustomerQuery = graphql(
  `
  query getActiveCustomer {
    activeCustomer {
      ...active_customer
    }
  }
`,
  [activeCustomerFragment],
);
