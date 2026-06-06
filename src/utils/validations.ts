import { z } from 'zod';

// Weryfikacja wieku (minimum 18 lat)
const getEighteenYearsAgo = () => {
  const date = new Date();
  date.setFullYear(date.getFullYear() - 18);
  return date;
};

export const profile1Schema = z.object({
  first_name: z.string()
    .min(2, 'Imię musi zawierać minimum 2 znaki.')
    .regex(/^[a-zA-ZąćęłńóśźżĄĆĘŁŃÓŚŹŻ\s-]+$/, 'Dozwolone są tylko litery.'),
  last_name: z.string()
    .min(2, 'Nazwisko musi zawierać minimum 2 znaki.')
    .regex(/^[a-zA-ZąćęłńóśźżĄĆĘŁŃÓŚŹŻ\s-]+$/, 'Dozwolone są tylko litery.'),
});

export const profile2Schema = z.object({
  gender: z.enum(['male', 'female'], {
    errorMap: () => ({ message: 'Wybierz płeć z listy.' }),
  }),
  date_of_birth: z.string()
    .regex(/^\d{4}-\d{2}-\d{2}$/, 'Wymagany format to YYYY-MM-DD.')
    .refine((val) => {
      const inputDate = new Date(val);
      if (isNaN(inputDate.getTime())) return false;
      return inputDate <= getEighteenYearsAgo();
    }, { message: 'Musisz mieć ukończone 18 lat.' }),
});
