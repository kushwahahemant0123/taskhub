import React from 'react'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { useForm } from 'react-hook-form';
import z from 'zod';
import { signInSchema } from '@/lib/schema';
import { zodResolver } from '@hookform/resolvers/zod'
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Link, useNavigate } from 'react-router';

import { useSignInMutation } from '@/hooks/use-auth';
import { toast } from 'sonner';
import { Loader, Loader2 } from 'lucide-react';
import { useAuth } from '@/provider/auth-context';


export type signInFormData = z.infer<typeof signInSchema>;
const SignIn = () => {
    const navigate = useNavigate();
    const { login } = useAuth();
    const form = useForm<signInFormData>({
        resolver: zodResolver(signInSchema),
        defaultValues: {
            email: '',
            password: ''
        }
    });

    const { mutate, isPending } = useSignInMutation();
    const handleOnSubmit = (values: signInFormData) => {
        mutate(values, {
            onSuccess: (data) => {
                login(data);
                console.log(data)
                toast.success("Login successful");
                navigate('/dashboard');
            },
            onError: (error: any) => {
                const errorMessage = error.response?.data?.message || "An error occurred";
                console.log(error);
                toast.error(errorMessage);
            }
        })

    }
    return (
        <div className='min-h-screen w-full flex flex-col items-center justify-center bg-muted/40 p-4'>

            <Card className='max-w-md w-full shadow-xl'>
                <CardHeader>
                    <CardTitle className='text-2xl font-bold'>
                        Welcome back
                    </CardTitle >
                    <CardDescription className='text-sm text-muted-foreground'>
                        Sign in to your account to continue
                    </CardDescription>

                </CardHeader>
                <CardContent>
                    <Form {...form} >
                        <form method='post' onSubmit={form.handleSubmit(handleOnSubmit)}
                            className='space-y-6'>
                            <FormField control={form.control}
                                name="email"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Email Address</FormLabel>
                                        <FormControl>
                                            <Input type="email" placeholder="email@example.com"{...field} />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}>

                            </FormField>
                            <FormField control={form.control}
                                name="password"
                                render={({ field }) => (
                                    <FormItem>

                                        <div className='flex justify-between'>
                                            <FormLabel>Password </FormLabel>
                                            <Link to='/forgot-password' className='text-sm text-blue-600'>forgot password</Link>
                                        </div>
                                        <FormControl>
                                            <Input type="password" placeholder="********"{...field} />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}>

                            </FormField>
                            <Button type='submit' className='w-full' disabled={isPending}>{isPending ? <Loader2 className='w-4 h-4 mr-2' /> : "Sign in"}</Button>
                        </form>
                    </Form>
                    <CardFooter className='flex items-center justify-center mt-6'>
                        <div className='flex items-center justify-center'>
                            <p className='text-sm text-muted-foreground '>
                                Don&apos;t have an account? <Link className=' text-blue-600' to="/sign-up">Sign Up</Link>
                            </p>
                        </div>
                    </CardFooter>
                </CardContent>

            </Card >
        </div >

    )
}

export default SignIn;