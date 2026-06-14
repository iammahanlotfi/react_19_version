import React from 'react'
import { useFormStatus } from 'react-dom';

function SubmitButton() {
    // دسترسی به اطلاعات فرم پرنت با استفاده از ری اکت
    const { pending, data, method, action } = useFormStatus();

  return (
    <button type='submit' disabled = {pending}>
        Submit
    </button>
  )
}

export default SubmitButton