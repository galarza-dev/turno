'use server';
/**
 * @fileOverview An AI assistant for bank customers, answering common banking service questions.
 *
 * - customerServiceAIAssistant - A function that handles customer banking queries.
 * - CustomerServiceAIAssistantInput - The input type for the customerServiceAIAssistant function.
 * - CustomerServiceAIAssistantOutput - The return type for the customerServiceAIAssistant function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const CustomerServiceAIAssistantInputSchema = z.object({
  customerQuestion: z.string().describe('The question asked by the bank customer.'),
});
export type CustomerServiceAIAssistantInput = z.infer<typeof CustomerServiceAIAssistantInputSchema>;

const CustomerServiceAIAssistantOutputSchema = z.object({
  answer: z.string().describe('The AI assistant\'s answer to the customer question.'),
});
export type CustomerServiceAIAssistantOutput = z.infer<typeof CustomerServiceAIAssistantOutputSchema>;

export async function customerServiceAIAssistant(input: CustomerServiceAIAssistantInput): Promise<CustomerServiceAIAssistantOutput> {
  return customerServiceAIAssistantFlow(input);
}

const prompt = ai.definePrompt({
  name: 'customerServiceAIAssistantPrompt',
  input: {schema: CustomerServiceAIAssistantInputSchema},
  output: {schema: CustomerServiceAIAssistantOutputSchema},
  prompt: `You are a helpful AI assistant for a bank, specializing in answering common questions about banking services. Provide concise and accurate answers to customer inquiries while they wait for their turn. If you don't know the answer, politely state that you cannot assist with that specific query and suggest they ask a teller.

Customer Question: {{{customerQuestion}}}`,
});

const customerServiceAIAssistantFlow = ai.defineFlow(
  {
    name: 'customerServiceAIAssistantFlow',
    inputSchema: CustomerServiceAIAssistantInputSchema,
    outputSchema: CustomerServiceAIAssistantOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
