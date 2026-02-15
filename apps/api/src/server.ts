import express from "express";
import { ApolloServer } from "apollo-server-express";
import cors from "cors";
import helmet from "helmet";
import dotenv from "dotenv";
import { typeDefs } from "./schema";
import { resolvers } from "./resolvers";

dotenv.config();

// Use 'any' type to bypass Apollo + TS express type mismatch
const app: any = express();

app.use(cors());
app.use(helmet());
app.use(express.json());

async function startServer() {
  const server = new ApolloServer({
    typeDefs,
    resolvers
  });

  await server.start();
  server.applyMiddleware({ app, path: "/graphql" });

  app.listen(4000, () => {
    console.log("🚀 API running at http://localhost:4000/graphql");
  });
}

startServer();
