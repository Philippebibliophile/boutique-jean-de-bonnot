// app/admin/page.tsx
'use client';

import { useState, useRef } from 'react';
import { supabase } from '../../lib/supabase';

const MOT_DE_PASSE = 'bonnot2026';

export default function Admin() {
  const [connecte, setConnecte] = useState(false);
  const [mdp, setMdp] = useState('');
  const [titre, setTitre] = useState('');
  const [auteur, setAuteur] = useState('');
  const [prix, setPrix] = useState('');
  const [etat, setEtat] = useState('Très bon état');
  const [description, setDescription] = useState('');
  const [image, setImage] = useState<File | null>(null);
  const [message, setMessage] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const televerserImage = async (file: File) => {
    const formData = new FormData();
    formData.append('file', file);
    formData.append('upload_preset', 'bibliophile_uploads');

    const response = await fetch(
      `https://api.cloudinary.com/v1_1/${process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME}/image/upload`,
      {
        method: 'POST',
        body: formData,
      }
    );
    const data = await response.json();
    return data.secure_url;
  };

  const ajouterLivre = async () => {
    let imageUrl = '';
    if (image) {
      imageUrl = await televerserImage(image);
    }

    const { error } = await supabase.from('livres').insert([{
      titre,
      auteur,
      prix: parseFloat(prix),
      etat,
      description,
      image_url: imageUrl,
    }]);

    if (error) {
      setMessage(`Erreur : ${error.message}`);
    } else {
      setMessage('✅ Livre ajouté avec succès !');
      setTitre('');
      setAuteur('');
      setPrix('');
      setDescription('');
      setImage(null);
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    }
  };

  if (!connecte) {
    return (
      <div className="min-h-screen bg-stone-900 flex items-center justify-center">
        <div className="bg-white p-8 rounded-lg shadow-lg w-96">
          <h1 className="text-2xl font-bold text-stone-800 mb-6">Admin</h1>
          <input
            type="password"
            placeholder="Mot de passe"
            className="w-full border rounded p-2 mb-4"
            value={mdp}
            onChange={(e) => setMdp(e.target.value)}
          />
          <button
            onClick={() => (mdp === MOT_DE_PASSE ? setConnecte(true) : setMessage('Mot de passe incorrect'))}
            className="w-full bg-stone-800 text-white py-2 rounded hover:bg-stone-700"
          >
            Se connecter
          </button>
          {message && <p className="text-red-500 mt-2">{message}</p>}
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-amber-50 p-8">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-3xl font-bold text-stone-800 mb-8">Panel Admin</h1>
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-xl font-bold mb-4">Ajouter un livre</h2>
          <input
            placeholder="Titre *"
            value={titre}
            onChange={(e) => setTitre(e.target.value)}
            className="w-full border rounded p-2 mb-3"
          />
          <input
            placeholder="Auteur"
            value={auteur}
            onChange={(e) => setAuteur(e.target.value)}
            className="w-full border rounded p-2 mb-3"
          />
          <input
            placeholder="Prix (ex: 120)"
            value={prix}
            onChange={(e) => setPrix(e.target.value)}
            className="w-full border rounded p-2 mb-3"
            type="number"
          />
          <select
            value={etat}
            onChange={(e) => setEtat(e.target.value)}
            className="w-full border rounded p-2 mb-3"
          >
            <option>Très bon état</option>
            <option>Bon état</option>
            <option>État correct</option>
          </select>
          <textarea
            placeholder="Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full border rounded p-2 mb-3"
            rows={3}
          />
          <input
            type="file"
            ref={fileInputRef}
            onChange={(e) => setImage(e.target.files ? e.target.files[0] : null)}
            className="w-full border rounded p-2 mb-3"
          />
          <button
            onClick={ajouterLivre}
            className="w-full bg-stone-800 text-white py-2 rounded hover:bg-stone-700"
          >
            Ajouter le livre
          </button>
          {message && <p className="mt-3 text-green-600 font-medium">{message}</p>}
        </div>
      </div>
    </div>
  );
}
