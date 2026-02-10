
import React, { useState, useRef } from 'react';
import { Player } from '../types';

const CoachSpace: React.FC = () => {
  const [isCameraActive, setIsCameraActive] = useState(false);
  const [capturedPhoto, setCapturedPhoto] = useState<string | null>(null);
  const [formData, setFormData] = useState({ name: '', age: '', position: 'Meneur' });
  const [notification, setNotification] = useState<string | null>(null);
  
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        setIsCameraActive(true);
      }
    } catch (err) {
      console.error("Erreur caméra:", err);
      alert("Impossible d'accéder à la caméra.");
    }
  };

  const stopCamera = () => {
    if (videoRef.current && videoRef.current.srcObject) {
      const tracks = (videoRef.current.srcObject as MediaStream).getTracks();
      tracks.forEach(track => track.stop());
      setIsCameraActive(false);
    }
  };

  const capturePhoto = () => {
    if (videoRef.current && canvasRef.current) {
      const ctx = canvasRef.current.getContext('2d');
      if (ctx) {
        canvasRef.current.width = videoRef.current.videoWidth;
        canvasRef.current.height = videoRef.current.videoHeight;
        ctx.drawImage(videoRef.current, 0, 0);
        const dataUrl = canvasRef.current.toDataURL('image/jpeg');
        setCapturedPhoto(dataUrl);
        stopCamera();
      }
    }
  };

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    if (!capturedPhoto || !formData.name) return;

    setNotification(`Fiche de performance créée pour ${formData.name} ! Les parents ont été notifiés.`);
    setTimeout(() => setNotification(null), 5000);

    // Reset fields
    setCapturedPhoto(null);
    setFormData({ name: '', age: '', position: 'Meneur' });
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-16">
        <h2 className="text-orange-500 font-black text-sm uppercase tracking-widest mb-2">Suivi & Performance</h2>
        <h3 className="text-4xl font-black text-gray-900">OUTILS DU COACH</h3>
        <p className="mt-4 text-gray-500 font-medium">Capturez l'évolution de vos joueurs et synchronisez les données avec les familles en temps réel.</p>
      </div>

      <div className="bg-white p-8 md:p-12 rounded-[3rem] shadow-2xl border border-gray-100">
        <h4 className="text-2xl font-black mb-8 flex items-center gap-3 justify-center">
          <span className="w-10 h-10 bg-orange-500 rounded-2xl flex items-center justify-center text-white text-xl">📸</span>
          Identification du Joueur
        </h4>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
          {/* Camera Section */}
          <div>
            {!capturedPhoto && !isCameraActive ? (
              <div 
                onClick={startCamera}
                className="aspect-square bg-gray-50 rounded-[2rem] flex flex-col items-center justify-center cursor-pointer border-4 border-dashed border-gray-200 hover:border-orange-500 hover:bg-orange-50 transition-all group"
              >
                <div className="text-6xl mb-4 group-hover:scale-110 transition-transform">📷</div>
                <span className="text-sm font-black text-gray-400 uppercase tracking-widest">Prendre une photo</span>
              </div>
            ) : isCameraActive ? (
              <div className="relative aspect-square rounded-[2rem] overflow-hidden bg-black shadow-inner">
                <video ref={videoRef} autoPlay playsInline className="w-full h-full object-cover" />
                <button 
                  onClick={capturePhoto}
                  className="absolute bottom-8 left-1/2 -translate-x-1/2 bg-white w-16 h-16 rounded-full border-8 border-orange-500 shadow-2xl hover:scale-105 transition-transform"
                ></button>
              </div>
            ) : (
              <div className="relative aspect-square rounded-[2rem] overflow-hidden shadow-2xl border-4 border-white">
                <img src={capturedPhoto!} alt="Captured" className="w-full h-full object-cover" />
                <button 
                  onClick={() => setCapturedPhoto(null)}
                  className="absolute top-6 right-6 bg-red-500 text-white w-10 h-10 rounded-full flex items-center justify-center font-bold shadow-lg hover:bg-red-600 transition-colors"
                >✕</button>
              </div>
            )}
          </div>

          {/* Form Section */}
          <form onSubmit={handleRegister} className="space-y-6">
            <div>
              <label className="block text-xs font-black uppercase text-gray-400 mb-2 tracking-widest">Nom du Joueur</label>
              <input 
                type="text" 
                value={formData.name}
                onChange={e => setFormData({...formData, name: e.target.value})}
                className="w-full p-4 rounded-2xl bg-gray-50 border border-gray-200 focus:border-orange-500 outline-none font-bold text-lg"
                placeholder="Ex: Abdou Khadre"
                required
              />
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-black uppercase text-gray-400 mb-2 tracking-widest">Âge</label>
                <input 
                  type="number" 
                  value={formData.age}
                  onChange={e => setFormData({...formData, age: e.target.value})}
                  className="w-full p-4 rounded-2xl bg-gray-50 border border-gray-200 focus:border-orange-500 outline-none font-bold"
                  placeholder="Ex: 14"
                  required
                />
              </div>
              <div>
                <label className="block text-xs font-black uppercase text-gray-400 mb-2 tracking-widest">Position</label>
                <select 
                  value={formData.position}
                  onChange={e => setFormData({...formData, position: e.target.value})}
                  className="w-full p-4 rounded-2xl bg-gray-50 border border-gray-200 focus:border-orange-500 outline-none font-bold appearance-none"
                >
                  <option>Meneur</option>
                  <option>Arrière</option>
                  <option>Ailier</option>
                  <option>Pivot</option>
                </select>
              </div>
            </div>

            <button 
              type="submit"
              disabled={!capturedPhoto}
              className={`w-full py-5 rounded-2xl font-black uppercase tracking-widest transition-all text-sm ${
                capturedPhoto ? 'bg-orange-500 text-white hover:bg-orange-600 shadow-xl scale-100 hover:scale-[1.02]' : 'bg-gray-100 text-gray-300 cursor-not-allowed'
              }`}
            >
              Enregistrer le profil
            </button>

            {notification && (
              <div className="p-4 bg-green-50 text-green-700 rounded-2xl font-bold text-xs flex items-center gap-3 animate-pulse border border-green-100">
                <span className="text-lg">✅</span> {notification}
              </div>
            )}
          </form>
        </div>
      </div>
    </div>
  );
};

export default CoachSpace;
