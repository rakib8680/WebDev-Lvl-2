


import { z } from 'zod';

const createAcademicDepartmentValidationSchema = z.object({
  body: z.object({
    name: z.string({
      error: (issue) =>
        issue.input === undefined
          ? 'Name is required'
          : 'Academic department must be string',
    }),
    academicFaculty: z.string({
      error: (issue) =>
        issue.input === undefined
          ? 'Faculty is required'
          : 'Academic faculty must be string',
    }),
  }),
});


const updateAcademicDepartmentValidationSchema = z.object({
    body: z.object({
      name: z
        .string({
          error: (issue) =>
            issue.input === undefined
              ? 'Name is required'
              : 'Academic department must be string',
        })
        .optional(),
      academicFaculty: z
        .string({
          error: (issue) =>
            issue.input === undefined
              ? 'Faculty is required'
              : 'Academic faculty must be string',
        })
        .optional(),
    }),
  });
  
  export const AcademicDepartmentValidation = {
    createAcademicDepartmentValidationSchema,
    updateAcademicDepartmentValidationSchema,
  };