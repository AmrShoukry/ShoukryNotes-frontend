import { Controller, useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import Cookies from 'js-cookie';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import type { AxiosError } from 'axios';

import { loginSchema } from '../schemas/login.schema';
import { useLogin } from '../hooks/useLogin';
import { setToken } from '../slices/authSlice';
import toast from 'react-hot-toast';
import type { LoginUserType } from '../types/user';

export default function Login() {
  const loginMutation = useLogin();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(loginSchema),
    defaultValues: {
      email: '',
      password: '',
    },
  });

  const onSubmit = (data: LoginUserType) => {
    loginMutation.mutate(data, {
      onSuccess: (data) => {
        dispatch(setToken(data.token));
        Cookies.set('accessToken', data.token, {
          expires: 7,
          secure: true,
          sameSite: 'Strict',
        });
        toast.success(data.message || 'Login successful');
        navigate('/dashboard');
      },
      onError: (error: Error) => {
        const axiosError = error as AxiosError<{ message: string }>;
        toast.error(
          axiosError.response?.data?.message || error.message || 'Login failed',
        );
      },
    });
  };

  return (
    <div className="w-full max-w-sm rounded-lg border border-[var(--border)] bg-[var(--surface)] p-6">
      <div className="mb-6 text-center">
        <h2 className="mb-2 text-2xl font-semibold text-[var(--text)]">
          Login
        </h2>
        <p className="text-sm text-[var(--text-muted)]">
          Sign in to continue to your account
        </p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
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
                disabled={loginMutation.isPending}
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
                disabled={loginMutation.isPending}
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
          disabled={loginMutation.isPending}
          className="w-full rounded bg-[var(--primary)] py-2 text-white hover:bg-[var(--primary-hover)] disabled:opacity-50">
          {loginMutation.isPending ? 'Loading...' : 'Login'}
        </button>
      </form>

      <p className="mt-6 text-center text-sm text-[var(--text-muted)]">
        Don't have an account?{' '}
        <Link to="/register" className="text-[var(--primary)] hover:underline">
          Register
        </Link>
      </p>
    </div>
  );
}
