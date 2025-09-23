import * as Yup from 'yup'

export const SignUpschema=Yup.object({
    name:Yup.string().min(2).max(25).required('Please Enter Name '),
    email:Yup.string().email().required('Please Enter the Email'),
    password: Yup.string().min(8).required("Enter the Password")
})

export const SignInSchema=Yup.object({
   email:Yup.string().email().required('Please Enter the Email'),
    password:Yup.string().min(8).required("Enter the Password")
})