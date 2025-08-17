import type { GraphQLResolveInfo } from "graphql";
import type { GqlContext } from "@/types/context";
import { prisma } from "@/libs/prisma/client";

type Resolver<Args, Result> = (
  parent: unknown,
  args: Args,
  ctx: GqlContext,
  info: GraphQLResolveInfo
) => Promise<Result> | Result;

type TestArgs = { text: string };

const test: Resolver<TestArgs, boolean> = async (_, { text }, { req, res, user }) => {
  try {
    console.log("test text:", text);
    return true;
  } catch (e) {
    console.log("test failed. error:", e);
    throw new Error(`test failed. error: ${e}`);
  }
};

export default { Mutation: { test } };
