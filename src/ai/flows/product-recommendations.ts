// This is a server-side file, mark it as such.
'use server';

/**
 * @fileOverview A personalized product recommendation AI agent.
 * 
 * - getProductRecommendations - A function that generates product recommendations.
 * - ProductRecommendationsInput - The input type for the getProductRecommendations function.
 * - ProductRecommendationsOutput - The return type for the ProductRecommendationsOutput function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ProductRecommendationsInputSchema = z.object({
  userHistory: z.string().describe('The browsing and purchase history of the user.'),
  currentProduct: z.string().optional().describe('The product the user is currently viewing, if any.'),
});
export type ProductRecommendationsInput = z.infer<typeof ProductRecommendationsInputSchema>;

const ProductRecommendationsOutputSchema = z.object({
  recommendations: z.array(
    z.object({
      productId: z.string().describe('The ID of the recommended product.'),
      productName: z.string().describe('The name of the recommended product.'),
      productDescription: z.string().describe('A short description of the recommended product.'),
      vendorId: z.string().describe('The ID of the vendor selling the recommended product.'),
      vendorName: z.string().describe('The name of the vendor.'),
    })
  ).describe('An array of product recommendations.'),
});
export type ProductRecommendationsOutput = z.infer<typeof ProductRecommendationsOutputSchema>;

export async function getProductRecommendations(input: ProductRecommendationsInput): Promise<ProductRecommendationsOutput> {
  return productRecommendationsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'productRecommendationsPrompt',
  input: {schema: ProductRecommendationsInputSchema},
  output: {schema: ProductRecommendationsOutputSchema},
  prompt: `You are a product recommendation engine. Given a user's browsing and purchase history, and optionally the product they are currently viewing, you will recommend other products that the user might be interested in.  Base recommendations on products or vendors that are similar to the user's past activity.

User History: {{{userHistory}}}
Current Product: {{#if currentProduct}}{{{currentProduct}}}{{else}}None{{/if}}

Format your response as a JSON array of product recommendations.
`,
});

const productRecommendationsFlow = ai.defineFlow(
  {
    name: 'productRecommendationsFlow',
    inputSchema: ProductRecommendationsInputSchema,
    outputSchema: ProductRecommendationsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
