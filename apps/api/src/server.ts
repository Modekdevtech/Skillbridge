import express from "express";
import { ApolloServer } from "apollo-server-express";
import cors from "cors";
import helmet from "helmet";
import dotenv from "dotenv";
import { typeDefs } from "./schema";
import { resolvers } from "./resolvers";
import passport from "passport";

dotenv.config();

const app: any = express(); // bypass Apollo TS typing issue

app.use(cors());
app.use(helmet());
app.use(express.json());
app.use(passport.initialize());

async function startServer() {
  const server = new ApolloServer({ typeDefs, resolvers });
  await server.start();
  server.applyMiddleware({ app, path: "/graphql" });

  app.listen(process.env.PORT || 4000, () => {
    console.log(`🚀 API running at http://localhost:${process.env.PORT || 4000}/graphql`);
  });
}

startServer();
