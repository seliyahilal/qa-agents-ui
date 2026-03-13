import React from "react";

const FileUploader = ({ onUpload }) => {

  const handleFile = (e) => {

    const file = e.target.files[0];

    if(file){
      onUpload(file);
    }

  };

  return (

    <div className="file-upload">

      <input
        type="file"
        onChange={handleFile}
      />

    </div>

  );

};

export default FileUploader;