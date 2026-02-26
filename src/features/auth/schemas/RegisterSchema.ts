import { z } from 'zod'

export const registerSchema = z
  .object({
    email: z
      .string()
      .min(1, 'El correo es obligatorio')
      .email('El correo electrónico no es válido'),

    password: z
      .string()
      .min(1, 'La contraseña es obligatoria')
      .min(8, 'La contraseña debe tener al menos 8 caracteres')
      .regex(/[A-Z]/, 'La contraseña debe contener al menos una mayúscula')
      .regex(/[a-z]/, 'La contraseña debe contener al menos una minúscula')
      .regex(/\d/, 'La contraseña debe contener al menos un número')
      .regex(/[^A-Za-z0-9]/, 'La contraseña debe contener al menos un carácter especial'),

    passwordConfirmation: z
      .string()
      .min(1, 'La confirmación de la contraseña es obligatoria'),

    firstName: z
      .string()
      .min(1, 'El nombre es obligatorio'),

    lastName: z
      .string()
      .min(1, 'El apellido es obligatorio'),

    birthDate: z
      .string()
      .min(1, 'La fecha de nacimiento es obligatoria'),
  })
  .refine((data) => data.password === data.passwordConfirmation, {
    message: 'Las contraseñas no coinciden',
    path: ['passwordConfirmation'],
  })

export type RegisterFormData = z.infer<typeof registerSchema>