"use server";

import { z } from "zod";
import db from "@/lib/data";
import { Applicant } from "@/lib/types";
import { redirect } from "next/navigation";
import { cookies } from "next/headers";

const phoneRegex = new RegExp(
  /^([+]?[\s0-9]+)?(\d{3}|[(]\d{3}[)])?[\s-]?(\d{3})[\s-]?(\d{4})$/
);

const MAX_FILE_SIZE = 5000000;
const ACCEPTED_IMAGE_TYPES = ["application/pdf", "application/msword", "application/vnd.openxmlformats-officedocument.wordprocessingml.document"];


const formSchema = z.object({
  fullName: z.string().min(2, { message: "Full name must be at least 2 characters." }),
  email: z.string().email({ message: "Please enter a valid email address." }),
  phone: z.string().regex(phoneRegex, 'Invalid phone number format.'),
  age: z.coerce.number().int().positive({ message: "Age must be a positive number." }),
  availability: z.string().min(1, { message: "Please select your availability." }),
  areaOfInterest: z.string().min(1, { message: "Please select an area of interest." }),
  resume: z.any()
    .refine((file) => file?.size <= MAX_FILE_SIZE, `Max file size is 5MB.`)
    .refine(
      (file) => ACCEPTED_IMAGE_TYPES.includes(file?.type),
      ".pdf, .doc, and .docx files are accepted."
    ),
});

export type State = {
  errors?: {
    fullName?: string[];
    email?: string[];
    phone?: string[];
    age?: string[];
    availability?: string[];
    areaOfInterest?: string[];
    resume?: string[];
  };
  message?: string | null;
  success: boolean;
};

export async function registerVolunteer(prevState: State, formData: FormData): Promise<State> {
  const validatedFields = formSchema.safeParse({
    fullName: formData.get("fullName"),
    email: formData.get("email"),
    phone: formData.get("phone"),
    age: formData.get("age"),
    availability: formData.get("availability"),
    areaOfInterest: formData.get("areaOfInterest"),
    resume: formData.get("resume"),
  });
  
  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
      message: "Validation failed. Please check the form fields.",
      success: false,
    };
  }

  const { fullName, email, phone, age, availability, areaOfInterest, resume } = validatedFields.data;

  const newApplicant: Applicant = {
    id: (db.applicants.length + 1).toString(),
    fullName,
    email,
    phone,
    age,
    availability,
    areaOfInterest,
    resumeFilename: resume.name,
    submissionDate: new Date().toISOString(),
  };

  // In a real app, you would save the file to a storage service.
  // For this example, we just add the applicant data to our mock DB.
  db.applicants.unshift(newApplicant);

  return { message: "Registration successful! Thank you for your interest.", success: true };
}

export async function getApplicants(): Promise<Applicant[]> {
    // In a real app, this would fetch from a database.
    return Promise.resolve(db.applicants);
}

export async function adminLogin(formData: FormData) {
    const username = formData.get("username");
    const password = formData.get("password");

    const adminUsername = process.env.ADMIN_USERNAME || "admin";
    const adminPassword = process.env.ADMIN_PASSWORD || "password";

    if (username === adminUsername && password === adminPassword) {
        const cookieStore = cookies();
        cookieStore.set("auth-token", "super-secret-admin-token", {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            maxAge: 60 * 60 * 24, // 1 day
            path: '/',
        });
        redirect("/admin/dashboard");
    } else {
        return {
            error: "Invalid username or password.",
        };
    }
}
