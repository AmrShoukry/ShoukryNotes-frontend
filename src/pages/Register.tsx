import { Controller, useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { Link, useNavigate } from 'react-router-dom';
import type { AxiosError } from 'axios';

import { registerSchema } from '../schemas/register.schema';
import { useRegister } from '../hooks/useRegister';
import toast from 'react-hot-toast';
import type { CreateUserType } from '../types/user';

export default function Register() {
  const registerMutation = useRegister();
  const navigate = useNavigate();
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(registerSchema),
    defaultValues: {
      name: '',
      email: '',
      password: '',
    },
  });

  const onSubmit = (data: CreateUserType) => {
    registerMutation.mutate(data, {
      onSuccess: (data) => {
        toast.success(data.message || 'Account created successfully');
        navigate('/login');
      },
      onError: (error: Error) => {
        const axiosError = error as AxiosError<{ message: string }>;
        toast.error(
          axiosError.response?.data?.message ||
            error.message ||
            'Failed to create account',
        );
      },
    });
  };

  return (
    <div className="w-full max-w-sm rounded-lg border border-[var(--border)] bg-[var(--surface)] p-6">
      <div className="mb-6 text-center">
        <h2 className="mb-2 text-2xl font-semibold text-[var(--text)]">
          Register
        </h2>
        <p className="text-sm text-[var(--text-muted)]">
          Create your account to get started
        </p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
        <div>
          <label className="mb-1 block text-sm text-[var(--text)]">Name</label>
          <Controller
            name="name"
            control={control}
            render={({ field }) => (
              <input
                {...field}
                placeholder="Enter your name"
                disabled={registerMutation.isPending}
                className="w-full rounded border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-[var(--text)] focus:outline-none focus:ring-2 focus:ring-[var(--primary)] disabled:opacity-50"
              />
            )}
          />
          {errors.name && (
            <p className="mt-1 text-sm text-[var(--danger)]">
              {errors.name.message}
            </p>
          )}
        </div>

        <div>
          <label className="mb-1 block text-sm text-[var(--text)]">Email</label>
          <Controller
            name="email"
            control={control}
            render={({ field }) => (
              <input
                {...field}
                type="email"
                placeholder="Enter your email"
                disabled={registerMutation.isPending}
                className="w-full rounded border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-[var(--text)] focus:outline-none focus:ring-2 focus:ring-[var(--primary)] disabled:opacity-50"
              />
            )}
          />
          {errors.email && (
            <p className="mt-1 text-sm text-[var(--danger)]">
              {errors.email.message}
            </p>
          )}
        </div>

        <div>
          <label className="mb-1 block text-sm text-[var(--text)]">
            Password
          </label>
          <Controller
            name="password"
            control={control}
            render={({ field }) => (
              <input
                {...field}
                type="password"
                placeholder="Enter your password"
                disabled={registerMutation.isPending}
                className="w-full rounded border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-[var(--text)] focus:outline-none focus:ring-2 focus:ring-[var(--primary)] disabled:opacity-50"
              />
            )}
          />
          {errors.password && (
            <p className="mt-1 text-sm text-[var(--danger)]">
              {errors.password.message}
            </p>
          )}
        </div>

        <button
          type="submit"
          disabled={registerMutation.isPending}
          className="w-full rounded bg-[var(--primary)] py-2 text-white hover:bg-[var(--primary-hover)] disabled:opacity-50">
          {registerMutation.isPending ? 'Loading...' : 'Register'}
        </button>
      </form>

      <p className="mt-6 text-center text-sm text-[var(--text-muted)]">
        Already have an account?{' '}
        <Link to="/login" className="text-[var(--primary)] hover:underline">
          Login
        </Link>
      </p>
    </div>
  );
}
