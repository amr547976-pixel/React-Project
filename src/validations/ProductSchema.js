import * as yup from "yup"

export const productSchema = yup.object({
  number: yup.number().required().positive(),
  name: yup.string().required(),
  age: yup.number().required().positive(),
  nationality: yup.string().required(),
  position: yup.string().required(),
  image: yup.string().url().required()
})