import { useEffect, useState } from 'react';
import { addDoc, collection, getDocs, deleteDoc, doc, updateDoc } from 'firebase/firestore'; // Firebase veritabanı işlemlerini içe aktarma
import { db } from './firebase';
import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css';

const App = () => {
  const [notes, setNotes] = useState([]); // Notları tutacak state dizisi
  const [arama, setArama] = useState(""); // Arama kutusundaki metni tutar
  const [showEkle, setShowEkle] = useState(false); // Ekleme modalının açık/kapalı durumunu yönetir
  const [baslik, setBaslik] = useState(""); // Yeni notun başlığını tutar
  const [icerik, setIcerik] = useState(""); // Yeni notun içeriğini tutar
  const [seciliNot, setSeciliNot] = useState(null); // Detayına bakılan notu tutar
  const [duzenleModu, setDuzenleModu] = useState(false); // Düzenleme ekranının açık/kapalı durumunu yönetir

  useEffect(() => { notlariGetir(); }, []); // Uygulama açıldığında notları bir kez getirir

  const notlariGetir = async () => { // Firebase'den notları çekme fonksiyonu
    const snapshot = await getDocs(collection(db, "notes")); // Veritabanındaki 'notes' koleksiyonuna bağlanma
    setNotes(snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }))); // Çekilen verileri notlar listesine atma
  };

  const notEkle = async () => { // Yeni not kaydetme
    if (!baslik.trim()) return; // Başlık boşsa işlemi iptal et
    await addDoc(collection(db, "notes"), { baslik, icerik }); // Firebase'e yeni not ekle
    setBaslik(""); setIcerik(""); setShowEkle(false); // Formu temizle ve modalı kapat
    notlariGetir(); // Listeyi güncelle
  };

  const notSil = async (id) => { // Not silme
    await deleteDoc(doc(db, "notes", id)); // Firebase'den notu sil
    setSeciliNot(null); // Detay modalını kapat
    notlariGetir(); // Listeyi güncelle
  };

  const notGuncelle = async () => { // Not güncelleme fonksiyonu
    await updateDoc(doc(db, "notes", seciliNot.id), { baslik, icerik }); // Firebase'deki mevcut notu güncelle
    setDuzenleModu(false); // Düzenleme modundan çık
    setSeciliNot(null); // Modal kapat
    notlariGetir(); // Listeyi güncelle
  };

  return (
    <div className="container py-5">
      
      {/* 1. BAŞLIK VE ARAMA BÖLÜMÜ */}
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h1 >Notlarım</h1>
        <input 
          className="form-control w-25 ozel-arama border-0" 
          placeholder="Notlarda ara..." 
          onChange={(e) => setArama(e.target.value)} 
        />
      </div>

      {/* 2. EKLEME BUTONU */}
      <div className="ozel-ekle-butonu shadow mb-5" onClick={() => setShowEkle(true)}>
        + YENİ NOT EKLE
      </div>

      {/* 3. NOT LİSTESİ */}
      <div className="d-flex flex-wrap gap-3">
        {notes.filter(n => n.baslik?.toLowerCase().includes(arama.toLowerCase())).map((not) => (
          <div key={not.id} className="ozel-kart shadow" onClick={() => setSeciliNot(not)}>
            <h6 className="ozel-kart-baslik m-0">{not.baslik}</h6>
          </div>
        ))}
      </div>

      {/* 4. MODALLAR (Ekleme ve Görüntüleme) */}
      {showEkle && (
        <div className="modal d-block" style={{ backgroundColor: 'rgba(0,0,0,0.8)' }}>
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content p-4 border-0 bg-warning text-dark rounded-4">
              <h3 className="mb-3">Yeni Not Ekle</h3>
              <input className="form-control bg-light text-dark border-0 my-2" placeholder="Başlık" onChange={(e) => setBaslik(e.target.value)} />
              <textarea className="form-control bg-light text-dark border-0 my-2" placeholder="İçerik" rows="4" onChange={(e) => setIcerik(e.target.value)} />
              <div className="d-flex gap-2 mt-3">
                <button className="btn btn-danger w-50" onClick={() => setShowEkle(false)}>İptal</button>
                <button className="btn btn-primary w-50" onClick={notEkle}>Kaydet</button>
              </div>
            </div>
          </div>
        </div>
      )}

      {seciliNot && (
  // --- NOT DETAY MODAL KAPSAYICISI ---
  // Modalın arka planı ve kapatma mekanizması
  <div className="modal d-block" style={{ backgroundColor: 'rgba(0,0,0,0.8)' }} onClick={() => setSeciliNot(null)}>
    
    <div className="modal-dialog modal-dialog-centered modal-lg" onClick={(e) => e.stopPropagation()}>
      <div className="modal-content p-4 border-0 bg-warning text-dark rounded-4">
        
        {!duzenleModu ? (
          
          /* 1. GÖRÜNTÜLEME MODU  */
          <>
            <h3 className="modal-baslik-uzun">{seciliNot.baslik}</h3>
            <p className="modal-body">{seciliNot.icerik}</p>
            
            <div className="d-flex gap-2 mt-3">
              <button className="btn btn-primary w-50" onClick={() => {setBaslik(seciliNot.baslik); setIcerik(seciliNot.icerik); setDuzenleModu(true);}}>
                Düzenle
              </button>
              <button className="btn btn-danger w-50" onClick={() => notSil(seciliNot.id)}>
                Sil
              </button> 
            </div>
          </>

        ) : (

          /* 2. DÜZENLEME MODU  */
          <>
            <h4 className="mb-3">Notu Düzenle</h4>
            <input className="form-control bg-light text-dark mb-3" value={baslik} onChange={(e) => setBaslik(e.target.value)} />
            <textarea className="form-control bg-light text-dark mb-3" rows="5" value={icerik} onChange={(e) => setIcerik(e.target.value)} />
            <button className="btn btn-success w-100" onClick={notGuncelle}>Değişiklikleri Kaydet</button>
          </>
        )}

      </div>
    </div>
  </div>
)}
    </div>
  );
};

export default App;