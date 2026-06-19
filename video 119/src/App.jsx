import { useState } from 'react'
import './App.css'
import { useForm } from 'react-hook-form'

function App() {
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm();

  const onSubmit = (data) => console.log(data);

  return (
    <>
      <div className="container">
        <form onSubmit={handleSubmit(onSubmit)}>
          <input
            placeholder='username'
            {...register("username", { required: true, minLength: { value: 3, massage: "min length is 3" }, maxLength: { value: 8, massage: "min length is 8" } })}
            type="text" />
          {errors.username && <div className ='red'>{errors.username.massage}</div>}
          <br />

          <input
            placeholder='password'
            {...register("password")}
            type="password"
          />
          <br />

          <input type="submit" value="submit" />
        </form>
      </div>
    </>
  )
}

export default App;