import { useMutation } from "@tanstack/react-query";
import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().min(2, "Name is required"),
  email: z.string().email("Please enter a valid email address"),
  message: z.string().min(10, "Message must be at least 10 characters long"),
});

export type ContactInput = z.infer<typeof contactSchema>;

export function useContact() {
  return useMutation({
    mutationFn: async (data: ContactInput) => {
      // Validate input
      contactSchema.parse(data);
      
      // Simulate network request to a backend/form handler
      await new Promise((resolve) => setTimeout(resolve, 1500));
      
      // We would normally post to /api/contact here
      console.log("[Mock API] Contact form submitted successfully:", data);
      
      return { success: true, message: "Message sent successfully!" };
    },
  });
}
