import { generateGrowthPlan } from "@/lib/gemini";
import { growthInputSchema } from "@/lib/schemas/growth";

export async function POST(request: Request) {
  try {
    const payload = await request.json();
    const input = growthInputSchema.parse(payload);
    const result = await generateGrowthPlan(input);

    return Response.json(result);
  } catch {
    return Response.json(
      {
        error:
          "GrowthOS could not generate the playbook right now. Please refine your inputs and retry.",
      },
      { status: 400 },
    );
  }
}
