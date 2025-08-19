import React from 'react';

const FormInput = ({ label, name, type = 'text', register, errors, placeholder, className = '' }) => {
  return (
    <div className="mb-4">
      <label htmlFor={name} className="block text-text text-sm font-bold mb-2">
        {label}
      </label>
      {type === 'textarea' ? (
        <textarea
          id={name}
          {...register(name)}
          placeholder={placeholder}
          rows="4"
          className={`shadow appearance-none border rounded w-full py-2 px-3 text-text leading-tight focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent ${className}`}
        ></textarea>
      ) : (
        <input
          type={type}
          id={name}
          {...register(name)}
          placeholder={placeholder}
          className={`shadow appearance-none border rounded w-full py-2 px-3 text-text leading-tight focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent ${className}`}
        />
      )}
      {errors[name] && (
        <p className="text-red-500 text-xs italic mt-1">{errors[name].message}</p>
      )}
    </div>
  );
};

export default FormInput;