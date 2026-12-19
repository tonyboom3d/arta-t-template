import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { runArtaChat } from "@/lib/artaAgent.server";

// Public on purpose: the storefront assistant is open to every visitor, so the
// input is bounded here instead of requiring a signed-in caller.

export const chatWithArta = createServerFn({ method: "POST" })
  .validator(
    z.object({
      threadId: z.string().min(1).max(100),
      messages: z
        .array(
          z.object({
            role: z.enum(["user", "assistant"]),
            content: z.string().max(3000),
            image_url: z.string().max(2000).optional(),
          }),
        )
        .min(1)
        .max(20),
    }),
  )
  .handler(({ data, context }) => runArtaChat(context.getBase44(), data));