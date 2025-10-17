import { z } from "zod";
import { MOVING_SERVICES, PACKING_SERVICES } from "./constants";
import { zPhoneNumber } from "@/lib/utils";


export const stepOneSchema = z
  .object({
    movingDate: z
      .date()
      .nullable()
      .refine((val) => val instanceof Date, {
        message: 'Select moving date',
      }),
    deliveryDate: z.date().nullable(),
    startTime: z.string().min(1, { message: 'Please select start time' }),
    fromZip: z
      .string()
      .regex(/^\d{5}$/, { message: 'Enter a valid zip code' }),
    toZip: z
      .string()
      .regex(/^\d{5}$/, { message: 'Enter a valid zip code' }),
    movingService: z
      .enum(MOVING_SERVICES.map((service) => service.id.toString()), { message: 'Please select moving service' }),
    packingService: z
      .enum(PACKING_SERVICES.map((service) => service.id.toString()), { message: 'Please select packing service' }),
  })
  .refine(
    (data) => {
      if (data.movingService === 'Moving and Storage') {
        return data.deliveryDate instanceof Date;
      }
      return true;
    },
    {
      message: 'Select delivery date',
      path: ['deliveryDate'],
    }
  );

export const stepTwoSchema = z.object({
  size: z.string().min(1, { message: 'Please select move size' }),
  floorOrigin: z.string().min(1, { message: 'Please select your floor' }),
  floorDestination: z.string().min(1, { message: 'Please select your floor' }),
});

export const stepThreeSchema = z.object({
  firstName: z.string().min(1, { message: 'Enter first name' }),
  lastName: z.string().min(1, { message: 'Enter last name' }),
  email: z.email({ message: 'Enter valid email address' }),
  phone: zPhoneNumber,
  acceptTerms: z.boolean().refine((val) => val, { message: 'Please check this box if you want to proceed' }),

});

export type StepOneFormData = z.infer<typeof stepOneSchema>;
export type StepTwoFormData = z.infer<typeof stepTwoSchema>;
export type StepThreeFormData = z.infer<typeof stepThreeSchema>;

export type QuoteFormData = StepOneFormData & StepTwoFormData & StepThreeFormData;
