import { gql } from "graphql-tag";

export const typeDefs = gql`
  type Product {
    id: ID!
    name: String!
    category: String!
    price: Float!
    stock: Int!
  }

  type Query {
    products: [Product]
    product(id: ID!): Product
    searchProducts(name: String, category: String): [Product]
  }

  input ProductInput {
    name: String!
    category: String!
    price: Float!
    stock: Int!
  }

  type Mutation {
    addProduct(input: ProductInput!): Product
    updateProduct(id: ID!, input: ProductInput!): Product
    deleteProduct(id: ID!): String
  }
`;
