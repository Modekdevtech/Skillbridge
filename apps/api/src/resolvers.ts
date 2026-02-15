import { skillScoring } from "././services/skillScoring";


export const resolvers = {
  Query: {
    hello: () => "Hello, SkillBridge!",
    user: async (_: any, { id }: { id: string }) => {
      // placeholder user
      return { id, name: "Demo User", skillScore: 0, skills: [] };
    }
  },
  Mutation: {
    analyzeSkills: async (_: any, { userId }: { userId: string }) => {
      // Example: analyze user across multiple analyzers
      const userSkills = await skillScoring(userId);
      return { id: userId, name: "Demo User", skillScore: userSkills.total, skills: userSkills.details };
    }
  }
};
