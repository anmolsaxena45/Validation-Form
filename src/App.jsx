  import { useForm } from "react-hook-form";
  import './App.css'

  function App() {

      const { register, handleSubmit, watch, formState: { errors, isSubmitting } } = useForm();

    return (
      <div>
      <h1>Fill Details</h1>
      <form onSubmit={handleSubmit((data)=> console.log("Submitting the form", data))}>
      <div>
        <label>First Name : </label>
        <input className={errors.firstname? 'err':''}
        {...register('firstname',{
          required:true, 
          minLength: {value:2, message:'Minimum length is 2 characters'},
          maxLength: {value:8, message:'Maximum length is 8 characters'}
        })} /> 
        {errors.firstname && <p className="error-msg">{errors.firstname.message}</p>}
      </div>
      <br />
      <div>
        <label>Middle Name : </label>
        <input {...register('middlename')} />
      </div>
      <br />
      <div>
        <label>Last Name : </label>
        <input className={errors.firstname? 'err':''}
        {...register('lastname',{
          required:true, 
          minLength: {value:2, message:'Minimum length is 2 characters'},
          maxLength: {value:8, message:'Maximum length is 8 characters'}
        })} />
        {errors.lastname && <p className="error-msg">{errors.lastname.message}</p>}
      </div>
      <br />
      <input type="submit" disabled = {isSubmitting} 
      value={isSubmitting? "Submitting": "Submit"}/>
      </form>
      </div>
    )
  }

  export default App
