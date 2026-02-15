import { gql } from "apollo-server-express";

export const typeDefs = gql`
  type User {
    id: ID!
    name: String!
    email: String
    skillScore: Float
    skills: [Skill]
  }

  type Skill {
    name: String!
    score: Float
    source: String
  }

  type Query {
    hello: String
    user(id: ID!): User
  }

  type Mutation {
    analyzeSkills(userId: ID!): User
  }
`;
