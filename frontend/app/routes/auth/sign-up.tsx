import React from 'react'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { useForm } from 'react-hook-form';
import z from 'zod';
import { signUpSchema } from '@/lib/schema';
import { zodResolver } from '@hookform/resolvers/zod'
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Link, useNavigate } from 'react-router';
import { useSignUpMutation } from '@/hooks/use-auth';
import { toast } from 'sonner';


export type signUpFormData = z.infer<typeof signUpSchema>;
const SignIn = () => {
    const navigate = useNavigate();
    const form = useForm<signUpFormData>({
        resolver: zodResolver(signUpSchema),
        defaultValues: {
            name: '',
            email: '',
            password: '',
            confirmPassword: '',
        }
    });

    const { mutate, isPending } = useSignUpMutation()

    const handleOnSubmit = (values: signUpFormData) => {
        mutate(values, {
            onSuccess: () => {
                toast.success("Email Verification Required", {
                    description: "please check your email for a verification link. If you don't see it, please check your spam folder.",
                });
                form.reset();
                navigate("/sign-in");
            },
            onError: (error: any) => {
                const errorMessage = error.response?.data?.message || "An error occurred";
                console.log(error);
                toast.error(errorMessage);
            },
        });
    };
    return (
        <div className='min-h-screen w-full flex flex-col items-center justify-center bg-muted/40 p-4'>

            <Card className='max-w-md w-full shadow-xl'>
                <CardHeader>
                    <CardTitle className='text-2xl font-bold text-center'>
                        Create an Account
                    </CardTitle >
                    <CardDescription className='text-sm text-muted-foreground text-center'>
                        create an accont to continue
                    </CardDescription>

                </CardHeader>
                <CardContent>
                    <Form {...form}>
                        <form onSubmit={form.handleSubmit(handleOnSubmit)}
                            className='space-y-6'>
                            <FormField control={form.control}
                                name="name"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Full Name</FormLabel>
                                        <FormControl>
                                            <Input type="text" placeholder="Jhon deo"{...field} />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}>

                            </FormField>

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
                                        <FormLabel>Password </FormLabel>
                                        <FormControl>
                                            <Input type="password" placeholder="********"{...field} />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}>

                            </FormField>
                            <FormField control={form.control}
                                name="confirmPassword"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Confirm Password </FormLabel>
                                        <FormControl>
                                            <Input type="password" placeholder="********"{...field} />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}>

                            </FormField>
                            <Button type='submit' className='w-full'
                                disabled={isPending}>{isPending ? "Signing up..." : "Sign up"}</Button>
                        </form>
                    </Form>
                    <CardFooter className='flex items-center justify-center mt-6'>
                        <div className='flex items-center justify-center'>
                            <p className='text-sm text-muted-foreground'>
                                Already have an account? <Link className=' text-blue-600' to="/sign-in">Sign In</Link>
                            </p>
                        </div>
                    </CardFooter>
                </CardContent>

            </Card >
        </div >

    )
}

export default SignIn;