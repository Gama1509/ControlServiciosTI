
'use client';
import React from 'react';
import { useForm } from 'react-hook-form';
import { useAuth } from '@/hooks/useAuth';
import Card from '@/components/ui/Card';
import Input from '@/components/ui/Input';
import Button from '@/components/ui/Button';

const LoginPage = () => {
  const { register, handleSubmit, formState: { errors } } = useForm();
  const { login, isLoggingIn } = useAuth();

  const onSubmit = (data) => {
    login(data);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-neutral-bg">
      <Card className="max-w-md w-full">
        <h1 className="text-2xl font-bold text-center mb-6 text-text-primary">
          Iniciar Sesión
        </h1>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <Input
            label="Correo Electrónico"
            type="email"
            {...register('correo', { required: 'El correo es obligatorio' })}
            error={errors.correo?.message}
            placeholder="admin@example.com"
          />
          <Input
            label="Contraseña"
            type="password"
            {...register('contrasena', { required: 'La contraseña es obligatoria' })}
            error={errors.contrasena?.message}
            placeholder="••••••••"
          />
          <Button type="submit" disabled={isLoggingIn} className="w-full">
            {isLoggingIn ? 'Iniciando sesión...' : 'Iniciar Sesión'}
          </Button>
        </form>
      </Card>
    </div>
  );
};

export default LoginPage;
