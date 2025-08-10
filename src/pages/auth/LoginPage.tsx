import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useNavigate, Link, useLocation } from "react-router-dom";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/context/AuthContext";

const schema = z.object({
  username: z.string().min(3, "Username must be at least 3 characters"),
  password: z.string().min(4, "Password must be at least 4 characters"),
});

type FormValues = z.infer<typeof schema>;

const LoginPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { toast } = useToast();
  const { signIn, isAuthenticated } = useAuth();

  useEffect(() => {
    document.title = "Login | EcoGo";
    const meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute("content", "Login to EcoGo with your username and password to access your energy dashboard.");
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
      await signIn(values.username.trim(), values.password);
      toast({ title: "Welcome back", description: "Logged in successfully." });
      const from = (location.state as any)?.from?.pathname || "/";
      navigate(from, { replace: true });
    } catch (e: any) {
      toast({ title: "Login failed", description: e.message || "Invalid credentials", variant: "destructive" });
    }
  };

  return (
    <main className="min-h-screen flex items-center justify-center px-4">
      <article className="w-full max-w-md rounded-xl border bg-background p-6 shadow-sm">
        <header className="mb-6 text-center">
          <h1 className="text-2xl font-semibold">Login to EcoGo</h1>
          <p className="mt-2 text-sm text-muted-foreground">Access your personalized energy dashboard and smart suggestions.</p>
        </header>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="username">Username</Label>
            <Input id="username" placeholder="Enter your username" autoComplete="username" {...register("username")} />
            {errors.username && <p className="text-sm text-destructive">{errors.username.message}</p>}
          </div>
          <div className="space-y-2">
            <Label htmlFor="password">Password</Label>
            <Input id="password" type="password" placeholder="Enter your password" autoComplete="current-password" {...register("password")} />
            {errors.password && <p className="text-sm text-destructive">{errors.password.message}</p>}
          </div>
          <Button type="submit" className="w-full" disabled={isSubmitting}>
            {isSubmitting ? "Signing in..." : "Sign in"}
          </Button>
        </form>
        <aside className="mt-6 text-center text-sm">
          <p>
            New to EcoGo? <Link to="/auth/signup" className="underline underline-offset-4">Create an account</Link>
          </p>
        </aside>
      </article>
    </main>
  );
};

export default LoginPage;
