<<<<<<< HEAD
'use client';

import React from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';

// Schéma de validation
const schema = yup.object({
  nom: yup
    .string()
    .required('Le nom est requis')
    .min(5, 'Le nom doit contenir au moins 5 caractères'),
  cin: yup
    .string()
    .required('Le CIN est requis')
    .matches(/^\d{8}$/, 'Le CIN doit contenir exactement 8 chiffres'),
  email: yup
    .string()
    .email('Email invalide')
    .required('L\'email est requis'),
  password: yup
    .string()
    .required('Le mot de passe est requis')
    .min(6, 'Le mot de passe doit contenir au moins 6 caractères'),
  confirmPassword: yup
    .string()
    .oneOf([yup.ref('password'), null], 'Les mots de passe doivent correspondre')
    .required('La confirmation du mot de passe est requise'),
  conditions: yup
    .boolean()
    .oneOf([true], 'Vous devez accepter les conditions générales'),
}).required();

export default function InscriptionForm() {
  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: yupResolver(schema)
  });

  const onSubmit = (data) => {
    console.log(data);
    alert('Formulaire soumis !'); // Pour test
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      {/* Nom */}
      <div>
        <label className="block text-sm font-medium mb-2">Nom</label>
        <input
          {...register('nom')}
          placeholder="Votre nom"
          className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary"
        />
        {errors.nom && <p className="text-red-500 text-sm mt-2">{errors.nom.message}</p>}
      </div>

      {/* CIN */}
      <div>
        <label className="block text-sm font-medium mb-2">CIN</label>
        <input
          {...register('cin')}
          placeholder="Ex: 12345678"
          className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary"
        />
        {errors.cin && <p className="text-red-500 text-sm mt-2">{errors.cin.message}</p>}
      </div>

      {/* Email */}
      <div>
        <label className="block text-sm font-medium mb-2">Email</label>
        <input
          {...register('email')}
          type="email"
          placeholder="votre@email.com"
          className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary"
        />
        {errors.email && <p className="text-red-500 text-sm mt-2">{errors.email.message}</p>}
      </div>

      {/* Mot de passe */}
      <div>
        <label className="block text-sm font-medium mb-2">Mot de passe</label>
        <input
          {...register('password')}
          type="password"
          placeholder="Mot de passe"
          className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary"
        />
        {errors.password && <p className="text-red-500 text-sm mt-2">{errors.password.message}</p>}
      </div>

      {/* Confirmation mot de passe */}
      <div>
        <label className="block text-sm font-medium mb-2">Confirmation mot de passe</label>
        <input
          {...register('confirmPassword')}
          type="password"
          placeholder="Confirmez le mot de passe"
          className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary"
        />
        {errors.confirmPassword && <p className="text-red-500 text-sm mt-2">{errors.confirmPassword.message}</p>}
      </div>

      {/* Conditions */}
      <div className="flex items-center">
        <input
          {...register('conditions')}
          type="checkbox"
          className="h-5 w-5 text-primary rounded focus:ring-primary"
        />
        <label className="ml-3 text-sm text-gray-700 dark:text-gray-300">
          J'accepte les conditions générales
        </label>
      </div>
      {errors.conditions && <p className="text-red-500 text-sm">{errors.conditions.message}</p>}

      {/* Bouton */}
      <button
        type="submit"
        className="w-full btn-primary py-3 text-lg font-semibold"
      >
        S'inscrire
      </button>
    </form>
  );
}
=======
'use client';

import React from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';

// Schéma de validation
const schema = yup.object({
  nom: yup
    .string()
    .required('Le nom est requis')
    .min(5, 'Le nom doit contenir au moins 5 caractères'),
  cin: yup
    .string()
    .required('Le CIN est requis')
    .matches(/^\d{8}$/, 'Le CIN doit contenir exactement 8 chiffres'),
  email: yup
    .string()
    .email('Email invalide')
    .required('L\'email est requis'),
  password: yup
    .string()
    .required('Le mot de passe est requis')
    .min(6, 'Le mot de passe doit contenir au moins 6 caractères'),
  confirmPassword: yup
    .string()
    .oneOf([yup.ref('password'), null], 'Les mots de passe doivent correspondre')
    .required('La confirmation du mot de passe est requise'),
  conditions: yup
    .boolean()
    .oneOf([true], 'Vous devez accepter les conditions générales'),
}).required();

export default function InscriptionForm() {
  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: yupResolver(schema)
  });

  const onSubmit = (data) => {
    console.log(data);
    alert('Formulaire soumis !'); // Pour test
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      {/* Nom */}
      <div>
        <label className="block text-sm font-medium mb-2">Nom</label>
        <input
          {...register('nom')}
          placeholder="Votre nom"
          className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary"
        />
        {errors.nom && <p className="text-red-500 text-sm mt-2">{errors.nom.message}</p>}
      </div>

      {/* CIN */}
      <div>
        <label className="block text-sm font-medium mb-2">CIN</label>
        <input
          {...register('cin')}
          placeholder="Ex: 12345678"
          className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary"
        />
        {errors.cin && <p className="text-red-500 text-sm mt-2">{errors.cin.message}</p>}
      </div>

      {/* Email */}
      <div>
        <label className="block text-sm font-medium mb-2">Email</label>
        <input
          {...register('email')}
          type="email"
          placeholder="votre@email.com"
          className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary"
        />
        {errors.email && <p className="text-red-500 text-sm mt-2">{errors.email.message}</p>}
      </div>

      {/* Mot de passe */}
      <div>
        <label className="block text-sm font-medium mb-2">Mot de passe</label>
        <input
          {...register('password')}
          type="password"
          placeholder="Mot de passe"
          className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary"
        />
        {errors.password && <p className="text-red-500 text-sm mt-2">{errors.password.message}</p>}
      </div>

      {/* Confirmation mot de passe */}
      <div>
        <label className="block text-sm font-medium mb-2">Confirmation mot de passe</label>
        <input
          {...register('confirmPassword')}
          type="password"
          placeholder="Confirmez le mot de passe"
          className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary"
        />
        {errors.confirmPassword && <p className="text-red-500 text-sm mt-2">{errors.confirmPassword.message}</p>}
      </div>

      {/* Conditions */}
      <div className="flex items-center">
        <input
          {...register('conditions')}
          type="checkbox"
          className="h-5 w-5 text-primary rounded focus:ring-primary"
        />
        <label className="ml-3 text-sm text-gray-700 dark:text-gray-300">
          J'accepte les conditions générales
        </label>
      </div>
      {errors.conditions && <p className="text-red-500 text-sm">{errors.conditions.message}</p>}

      {/* Bouton */}
      <button
        type="submit"
        className="w-full btn-primary py-3 text-lg font-semibold"
      >
        S'inscrire
      </button>
    </form>
  );
}
>>>>>>> dea8870 (second update)
