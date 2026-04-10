import { useState } from "react";
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";
import { collection, addDoc } from "firebase/firestore";
import { storage, db } from "../lib/firebase";

export default function UploadPage(){
  const [file, setFile] = useState(null);

  const handleUpload = async () => {
    if(!file) return;

    const fileRef = ref(storage, `files/${Date.now()}_${file.name}`);
    await uploadBytes(fileRef, file);
    const url = await getDownloadURL(fileRef);

    await addDoc(collection(db, "files"), {
      file_name: file.name,
      file_url: url
    });

    alert("Uploaded!");
  };

  return (
    <div>
      <h2>Upload</h2>
      <input type="file" onChange={(e)=>setFile(e.target.files[0])}/>
      <button onClick={handleUpload}>Upload</button>
    </div>
  );
}