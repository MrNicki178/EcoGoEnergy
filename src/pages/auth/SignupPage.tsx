import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useNavigate, Link } from "react-router-dom";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/context/AuthContext";

const schema = z
  .object({
    username: z.string().min(3, "Username must be at least 3 characters"),
    password: z.string().min(4, "Password must be at least 4 characters"),
    confirmPassword: z.string().min(4, "Confirm your password"),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

type FormValues = z.infer<typeof schema>;

const SignupPage = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const { signUp, isAuthenticated } = useAuth();

  useEffect(() => {
    document.title = "Create account | EcoGo";
    const meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute("content", "Create your EcoGo account with a username and password to start tracking energy usage.");
  }, []);

  useEffect(() => {
    if (isAuthenticated) navigate("/", { replace: true });
  }, [isAuthenticated, navigate]);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({ resolver: zodResolver(schema) });

  const onSubmit = async (values: FormValues) => {
    try {
      await signUp(values.username.trim(), values.password);
      toast({ title: "Account created", description: "Welcome to EcoGo!" });
      navigate("/", { replace: true });
    } catch (e: any) {
      toast({ title: "Signup failed", description: e.message || "Please try a different username", variant: "destructive" });
    }
  };

  return (
    <main className="min-h-screen flex items-center justify-center px-4">
      <article className="w-full max-w-md rounded-xl border bg-background p-6 shadow-sm">
        <header className="mb-6 text-center">
          <h1 className="text-2xl font-semibold">Create your EcoGo account</h1>
          <p className="mt-2 text-sm text-muted-foreground">Set up your profile to start manual tracking, receive alerts, and get energy-saving tips.</p>
        </header>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="username">Username</Label>
            <Input id="username" placeholder="Choose a username" autoComplete="username" {...register("username")} />
            {errors.username && <p className="text-sm text-destructive">{errors.username.message}</p>}
          </div>
          <div className="space-y-2">
            <Label htmlFor="password">Password</Label>
            <Input id="password" type="password" placeholder="Create a password" autoComplete="new-password" {...register("password")} />
            {errors.password && <p className="text-sm text-destructive">{errors.password.message}</p>}
          </div>
          <div className="space-y-2">
            <Label htmlFor="confirmPassword">Confirm Password</Label>
            <Input id="confirmPassword" type="password" placeholder="Re-enter your password" autoComplete="new-password" {...register("confirmPassword")} />
            {errors.confirmPassword && <p className="text-sm text-destructive">{errors.confirmPassword.message}</p>}
          </div>
          <Button type="submit" className="w-full" disabled={isSubmitting}>
            {isSubmitting ? "Creating account..." : "Create account"}
          </Button>
        </form>
        <aside className="mt-6 text-center text-sm">
          <p>
            Already have an account? <Link to="/auth/login" className="underline underline-offset-4">Sign in</Link>
          </p>
        </aside>
      </article>
    </main>
  );
};

export default SignupPage;
