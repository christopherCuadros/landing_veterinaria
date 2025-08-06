import { z } from "zod";

export const FormSchema = z.object({
  name: z.string().superRefine((value, ctx) => {
    if (value.length === 0) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: "Campo requerido",
      });
    } else if (value.length > 100) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: "Máximo 100 caracteres",
      });
    }
  }),
  email: z
    .string({ required_error: "Campo requerido" })
    .email("Correo electrónico inválido"),
  phone: z.string().superRefine((value, ctx) => {
    if (value.length === 0) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: "Campo requerido",
      });
    } else if (value.length > 10) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: "Máximo 10 caracteres",
      });
    }
  }),
  mascota: z.string().superRefine((value, ctx) => {
    if (value.length === 0) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: "Campo requerido",
      });
    } else if (value.length > 50) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: "Máximo 50 caracteres",
      });
    }
  }),
  message: z.string().superRefine((value, ctx) => {
    if (value.length === 0) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: "Campo requerido",
      });
    } else if (value.length > 500) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: "Máximo 500 caracteres",
      });
    }
  }),
});


export type SchemeFormValidate = z.infer<typeof FormSchema>;
