"use client";

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import Link from 'next/link';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { JaemiTymLogo } from '../icons/JaemiTymLogo';
import { mockUser } from '@/lib/data';

const formSchema = z.object({
  email: z.string().email({ message: 'Invalid email address.' }),
  password: z.string().min(6, { message: 'Password must be at least 6 characters.' }),
});

export function LoginForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const router = useRouter();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: '',
      password: '',
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    setIsSubmitting(true);
    
    // Simulate login and store mock user data if no user is found
    if (typeof window !== 'undefined') {
        let user = localStorage.getItem('jaemiTymUser');
        if (!user) {
            localStorage.setItem('jaemiTymUser', JSON.stringify(mockUser));
        }
    }

    setTimeout(() => {
        router.push('/city-select');
    }, 1000); 
  }

  return (
    <Card className="w-full max-w-sm border-0 bg-transparent shadow-none sm:border-solid sm:bg-card sm:shadow-lg">
        <CardHeader className="items-center text-center">
            <JaemiTymLogo className="mb-4 h-12 w-12" />
            <CardTitle className="text-2xl font-bold">Welcome back 👋</CardTitle>
            <CardDescription>Login to your JaemiTym account to continue</CardDescription>
        </CardHeader>
        <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)}>
            <CardContent className="grid gap-4">
                <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                    <FormItem>
                    <FormLabel>Email</FormLabel>
                    <FormControl>
                        <Input placeholder="m@example.com" {...field} />
                    </FormControl>
                    <FormMessage />
                    </FormItem>
                )}
                />
                <FormField
                control={form.control}
                name="password"
                render={({ field }) => (
                    <FormItem>
                    <FormLabel>Password</FormLabel>
                    <FormControl>
                        <Input type="password" {...field} />
                    </FormControl>
                    <FormMessage />
                    </FormItem>
                )}
                />
            </CardContent>
            <CardFooter className="flex-col gap-4">
                <Button type="submit" className="w-full" disabled={isSubmitting}>
                    {isSubmitting ? 'Logging in...' : 'Login'}
                </Button>
                <div className="text-center text-sm text-muted-foreground">
                New here?{' '}
                <Link href="/signup" className="underline font-semibold hover:text-primary">
                    Create your JaemiTym
                </Link>
                </div>
            </CardFooter>
            </form>
        </Form>
    </Card>
  );
}
