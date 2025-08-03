"use client";

import { useFormState, useFormStatus } from "react-dom";
import { registerVolunteer } from "@/app/actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { useEffect, useRef } from "react";
import { useToast } from "@/hooks/use-toast";
import { CheckCircle, AlertTriangle } from "lucide-react";

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full">
      {pending ? "Submitting..." : "Submit Application"}
    </Button>
  );
}

export default function RegistrationForm() {
  const initialState = { message: null, errors: {}, success: false };
  const [state, dispatch] = useFormState(registerVolunteer, initialState);
  const formRef = useRef<HTMLFormElement>(null);
  const { toast } = useToast();

  useEffect(() => {
    if (state.success) {
      toast({
        title: "Success!",
        description: state.message,
        variant: "default",
      });
      formRef.current?.reset();
    } else if (state.message && state.errors) {
       const errorMessages = Object.values(state.errors).flat().join("\n");
       toast({
        title: "Submission Failed",
        description: errorMessages || state.message,
        variant: "destructive",
      });
    }
  }, [state, toast]);

  if (state.success) {
    return (
        <div className="text-center p-8 border-2 border-dashed rounded-lg bg-secondary/50">
            <CheckCircle className="mx-auto h-12 w-12 text-accent" />
            <h3 className="mt-4 text-2xl font-semibold">Thank You!</h3>
            <p className="mt-2 text-muted-foreground">{state.message}</p>
            <Button onClick={() => window.location.reload()} className="mt-6">Register Another Person</Button>
        </div>
    )
  }

  return (
    <form ref={formRef} action={dispatch} className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <Label htmlFor="fullName">Full Name</Label>
          <Input id="fullName" name="fullName" required />
          {state.errors?.fullName && <p className="text-sm text-destructive">{state.errors.fullName[0]}</p>}
        </div>
        <div className="space-y-2">
          <Label htmlFor="email">Email Address</Label>
          <Input id="email" name="email" type="email" required />
          {state.errors?.email && <p className="text-sm text-destructive">{state.errors.email[0]}</p>}
        </div>
        <div className="space-y-2">
          <Label htmlFor="phone">Phone Number</Label>
          <Input id="phone" name="phone" type="tel" required />
          {state.errors?.phone && <p className="text-sm text-destructive">{state.errors.phone[0]}</p>}
        </div>
        <div className="space-y-2">
          <Label htmlFor="age">Age</Label>
          <Input id="age" name="age" type="number" required />
          {state.errors?.age && <p className="text-sm text-destructive">{state.errors.age[0]}</p>}
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="availability">Availability</Label>
        <Select name="availability" required>
          <SelectTrigger>
            <SelectValue placeholder="Select your availability" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="Full-time">Full-time</SelectItem>
            <SelectItem value="Part-time">Part-time</SelectItem>
            <SelectItem value="Weekends">Weekends</SelectItem>
          </SelectContent>
        </Select>
        {state.errors?.availability && <p className="text-sm text-destructive">{state.errors.availability[0]}</p>}
      </div>
      
      <div className="space-y-2">
        <Label htmlFor="areaOfInterest">Area of Interest</Label>
        <Select name="areaOfInterest" required>
          <SelectTrigger>
            <SelectValue placeholder="Select an area of interest" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="Marketing">Marketing</SelectItem>
            <SelectItem value="Development">Development</SelectItem>
            <SelectItem value="Design">Design</SelectItem>
            <SelectItem value="Content Writing">Content Writing</SelectItem>
            <SelectItem value="Project Management">Project Management</SelectItem>
          </SelectContent>
        </Select>
         {state.errors?.areaOfInterest && <p className="text-sm text-destructive">{state.errors.areaOfInterest[0]}</p>}
      </div>

      <div className="space-y-2">
        <Label htmlFor="resume">Resume/CV (PDF, DOC, DOCX)</Label>
        <Input id="resume" name="resume" type="file" required accept=".pdf,.doc,.docx" />
        {state.errors?.resume && <p className="text-sm text-destructive">{state.errors.resume[0]}</p>}
      </div>

      <SubmitButton />
    </form>
  );
}
