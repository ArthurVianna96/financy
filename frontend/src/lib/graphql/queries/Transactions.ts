import { gql } from "@apollo/client";

export const LIST_TRANSACTIONS = gql`
  query ListTransactions {
    listTransactions {
      id
      type
      description
      amount
      date
      categoryId
      category {
        id
        title
        icon
        color
      }
      createdAt
      updatedAt
    }
  }
`;
