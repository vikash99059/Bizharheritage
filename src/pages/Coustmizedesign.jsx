import React, { useState, useRef } from "react";
import "./CustomizeDesign.css";

// Your ImageKit configuration
const IMAGEKIT_CONFIG = {
  publicKey: "public_/50jJLcvtdUfzHllfC21I+Pz70Y=",
  urlEndpoint: "https://ik.imagekit.io/Vikash1234",
  // DO NOT use private key in frontend - use public key only
};

const CustomizeDesign = () => {
  const [formData, setFormData] = useState({
    name: "",
    mobile: "",
    address: "",
    quantity: "",
    daysRequired: "",
    urgent: "no",
    customMessage: ""
  });

  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [isUploading, setIsUploading] = useState(false);
  const [snackbar, setSnackbar] = useState({
    open: false,
    message: "",
    severity: "success"
  });
  const [errors, setErrors] = useState({});

  const fileInputRef = useRef();

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: ""
      }));
    }
  };

  const showSnackbar = (message, severity = "success") => {
    setSnackbar({ open: true, message, severity });
    setTimeout(() => {
      setSnackbar({ open: false, message: "", severity: "success" });
    }, 5000);
  };

  // Compress image before upload
  const compressImage = (file, maxWidth = 1200, maxHeight = 1200, quality = 0.8) => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = (e) => {
        const img = new Image();
        img.onload = () => {
          let width = img.width;
          let height = img.height;
          
          if (width > maxWidth || height > maxHeight) {
            const ratio = Math.min(maxWidth / width, maxHeight / height);
            width = Math.round(width * ratio);
            height = Math.round(height * ratio);
          }
          
          const canvas = document.createElement('canvas');
          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext('2d');
          ctx.drawImage(img, 0, 0, width, height);
          
          canvas.toBlob((blob) => {
            const compressedFile = new File([blob], file.name, {
              type: 'image/jpeg',
              lastModified: Date.now()
            });
            resolve(compressedFile);
          }, 'image/jpeg', quality);
        };
        img.onerror = reject;
        img.src = e.target.result;
      };
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  };

  // Upload to ImageKit - CORRECT ENDPOINT
  const uploadToImageKit = async (file) => {
    try {
      const formData = new FormData();
      formData.append('file', file);
      formData.append('fileName', file.name || 'design.jpg');
      formData.append('useUniqueFileName', 'true');
      formData.append('folder', '/custom-designs'); // Optional folder

      // Use the correct ImageKit upload endpoint
      const response = await fetch('https://upload.imagekit.io/api/v1/files/upload', {
        method: 'POST',
        headers: {
          // Use public key for authentication
          'Authorization': `Basic ${btoa(IMAGEKIT_CONFIG.publicKey + ':')}`
        },
        body: formData
      });

      if (!response.ok) {
        const errorData = await response.json();
        console.error('ImageKit error:', errorData);
        throw new Error(errorData.message || 'Upload failed');
      }

      const data = await response.json();
      return {
        url: data.url,
        fileId: data.fileId,
        name: data.name,
        size: data.size,
        thumbnailUrl: data.thumbnailUrl || data.url
      };
    } catch (error) {
      console.error('ImageKit upload error:', error);
      throw error;
    }
  };

  // Handle image selection and upload
  const handleImageUpload = async (e) => {
    const files = Array.from(e.target.files);
    const validImages = files.filter(file => file.type.startsWith('image/'));
    
    if (validImages.length === 0) {
      showSnackbar("Please upload valid image files only", "error");
      return;
    }

    const totalImages = images.length + validImages.length;
    if (totalImages > 8) {
      showSnackbar("You can upload maximum 8 images", "error");
      return;
    }

    setIsUploading(true);
    setLoading(true);
    setUploadProgress(0);

    const newImages = [];
    let uploadErrors = [];

    for (let i = 0; i < validImages.length; i++) {
      const file = validImages[i];
      try {
        // Compress image
        const compressedFile = await compressImage(file);
        
        // Upload to ImageKit
        const uploaded = await uploadToImageKit(compressedFile);
        
        newImages.push({
          file: compressedFile,
          preview: URL.createObjectURL(compressedFile),
          name: file.name,
          size: file.size,
          uploaded: true,
          url: uploaded.url,
          fileId: uploaded.fileId,
          thumbnail: uploaded.thumbnailUrl
        });

        // Update progress
        setUploadProgress(((i + 1) / validImages.length) * 100);
        
      } catch (error) {
        uploadErrors.push(file.name);
        newImages.push({
          file: file,
          preview: URL.createObjectURL(file),
          name: file.name,
          size: file.size,
          uploaded: false,
          error: error.message
        });
      }
    }

    setImages(prev => [...prev, ...newImages]);
    setIsUploading(false);
    setLoading(false);

    if (uploadErrors.length > 0) {
      showSnackbar(`Failed to upload: ${uploadErrors.join(', ')}`, "error");
    } else {
      showSnackbar(`✅ ${newImages.length} image(s) uploaded successfully to ImageKit!`, "success");
    }

    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const removeImage = (index) => {
    setImages(prev => {
      const newImages = [...prev];
      URL.revokeObjectURL(newImages[index].preview);
      newImages.splice(index, 1);
      return newImages;
    });
    if (images.length - 1 === 0) {
      setUploadProgress(0);
    }
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.name.trim()) {
      newErrors.name = "Name is required";
    } else if (formData.name.trim().length < 2) {
      newErrors.name = "Name must be at least 2 characters";
    }

    if (!formData.mobile.trim()) {
      newErrors.mobile = "Mobile number is required";
    } else if (!/^[6-9]\d{9}$/.test(formData.mobile.trim())) {
      newErrors.mobile = "Enter a valid 10-digit mobile number";
    }

    if (!formData.address.trim()) {
      newErrors.address = "Address is required";
    }

    if (!formData.quantity || formData.quantity < 1) {
      newErrors.quantity = "Please enter a valid quantity";
    }

    if (!formData.daysRequired || formData.daysRequired < 1) {
      newErrors.daysRequired = "Please enter valid days";
    }

    if (images.length === 0) {
      newErrors.images = "Please upload at least 1 image";
    }

    const hasUploadErrors = images.some(img => !img.uploaded);
    if (hasUploadErrors) {
      newErrors.images = "Some images failed to upload. Please remove and re-upload them.";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const buildWhatsAppMessage = () => {
    const urgentText = formData.urgent === "yes" ? "🚨 URGENT REQUIREMENT 🚨" : "";
    const urgentNote = formData.urgent === "yes" ? "This order is urgent and needs to be prioritized." : "";

    let message = `
🖌️ *NEW CUSTOM DESIGN REQUEST*
${urgentText}
${urgentNote ? `\n${urgentNote}\n` : ""}

━━━━━━━━━━━━━━━━━━━━

👤 *Customer Details:*
• Name: ${formData.name}
• Mobile: ${formData.mobile}
• Address: ${formData.address}

━━━━━━━━━━━━━━━━━━━━

📋 *Design Requirements:*
• Quantity: ${formData.quantity} item(s)
• Days Required: ${formData.daysRequired} days
• Urgent: ${formData.urgent === "yes" ? "✅ Yes" : "❌ No"}

━━━━━━━━━━━━━━━━━━━━

📝 *Additional Instructions:*
${formData.customMessage || "No additional instructions"}

━━━━━━━━━━━━━━━━━━━━

📸 *Uploaded Images (${images.length}):*\n`;

    images.forEach((img, index) => {
      const status = img.uploaded ? "✅" : "❌";
      message += `\n${status} Image ${index + 1}: ${img.name}`;
      if (img.uploaded && img.url) {
        message += `\n   📎 View: ${img.url}`;
      }
      message += `\n   📦 Size: ${Math.round(img.size / 1024)}KB`;
    });

    message += `\n\n━━━━━━━━━━━━━━━━━━━━
📅 *Submitted:* ${new Date().toLocaleString()}
    `;

    return message.trim();
  };

  const handleSubmit = async () => {
    if (!validateForm()) {
      showSnackbar("Please fill all required fields correctly", "error");
      return;
    }

    setLoading(true);

    try {
      const hasUploadErrors = images.some(img => !img.uploaded);
      if (hasUploadErrors) {
        showSnackbar("Some images failed to upload. Please remove and re-upload them.", "error");
        setLoading(false);
        return;
      }

      const message = buildWhatsAppMessage();
      const phoneNumber = "9572540788";
      const encodedMessage = encodeURIComponent(message);
      
      const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;
      window.open(whatsappUrl, "_blank");

      showSnackbar("✅ Design submitted successfully! Redirecting to WhatsApp...", "success");

      setTimeout(() => {
        resetForm();
        setUploadProgress(0);
        setLoading(false);
      }, 3000);

    } catch (error) {
      console.error('Submit error:', error);
      showSnackbar("Error submitting. Please try again.", "error");
      setLoading(false);
    }
  };

  const resetForm = () => {
    setFormData({
      name: "",
      mobile: "",
      address: "",
      quantity: "",
      daysRequired: "",
      urgent: "no",
      customMessage: ""
    });
    images.forEach(img => URL.revokeObjectURL(img.preview));
    setImages([]);
    setErrors({});
  };

  const closeSnackbar = () => {
    setSnackbar({ open: false, message: "", severity: "success" });
  };

  const retryUpload = async (index) => {
    const image = images[index];
    if (!image || image.uploaded) return;

    setLoading(true);
    try {
      const compressedFile = await compressImage(image.file);
      const uploaded = await uploadToImageKit(compressedFile);
      
      setImages(prev => {
        const newImages = [...prev];
        newImages[index] = {
          ...newImages[index],
          uploaded: true,
          url: uploaded.url,
          fileId: uploaded.fileId,
          error: null
        };
        return newImages;
      });
      
      showSnackbar(`Image ${index + 1} re-uploaded successfully!`, "success");
    } catch (error) {
      showSnackbar(`Failed to re-upload image ${index + 1}`, "error");
    }
    setLoading(false);
  };

  return (
    <div className="customize-container">
      <div className="customize-wrapper">
        {/* Header Section */}
        <div className="header-section">
          <div className="header-content">
            <h1 className="header-title">🎨 Customize Your Design</h1>
            <p className="header-subtitle">
              Tell us your requirements and upload your reference images. 
              We'll create a custom design just for you!
            </p>
            <div className="header-badges">
              <span className="badge">✓ 100% Handmade</span>
              <span className="badge">✓ Custom Design</span>
              <span className="badge">✓ Free Consultation</span>
              <span className="badge">📸 ImageKit Upload</span>
            </div>
          </div>
        </div>

        <div className="main-grid">
          {/* Form Section */}
          <div className="form-section">
            <div className="form-card">
              <div className="form-body">
                {/* Personal Details */}
                <h3 className="section-title">
                  <span className="section-icon">👤</span> Personal Details
                </h3>

                <div className="form-row">
                  <div className="form-group">
                    <label className="form-label">Full Name <span className="required">*</span></label>
                    <input
                      type="text"
                      name="name"
                      className={`form-input ${errors.name ? "error" : ""}`}
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="Enter your full name"
                    />
                    {errors.name && <span className="error-text">{errors.name}</span>}
                  </div>

                  <div className="form-group">
                    <label className="form-label">Mobile Number <span className="required">*</span></label>
                    <input
                      type="tel"
                      name="mobile"
                      className={`form-input ${errors.mobile ? "error" : ""}`}
                      value={formData.mobile}
                      onChange={handleInputChange}
                      placeholder="Enter 10-digit mobile number"
                      maxLength="10"
                    />
                    {errors.mobile && <span className="error-text">{errors.mobile}</span>}
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label">Delivery Address <span className="required">*</span></label>
                  <textarea
                    name="address"
                    className={`form-textarea ${errors.address ? "error" : ""}`}
                    value={formData.address}
                    onChange={handleInputChange}
                    placeholder="Enter your complete delivery address"
                    rows="3"
                  />
                  {errors.address && <span className="error-text">{errors.address}</span>}
                </div>

                <hr className="divider" />

                {/* Design Requirements */}
                <h3 className="section-title">
                  <span className="section-icon">🖼️</span> Design Requirements
                </h3>

                <div className="form-row">
                  <div className="form-group">
                    <label className="form-label">Quantity <span className="required">*</span></label>
                    <input
                      type="number"
                      name="quantity"
                      className={`form-input ${errors.quantity ? "error" : ""}`}
                      value={formData.quantity}
                      onChange={handleInputChange}
                      placeholder="Enter quantity"
                      min="1"
                    />
                    {errors.quantity && <span className="error-text">{errors.quantity}</span>}
                  </div>

                  <div className="form-group">
                    <label className="form-label">Days Required <span className="required">*</span></label>
                    <input
                      type="number"
                      name="daysRequired"
                      className={`form-input ${errors.daysRequired ? "error" : ""}`}
                      value={formData.daysRequired}
                      onChange={handleInputChange}
                      placeholder="Enter days needed"
                      min="1"
                    />
                    {errors.daysRequired && <span className="error-text">{errors.daysRequired}</span>}
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label">Urgent Requirement</label>
                  <select
                    name="urgent"
                    className="form-select"
                    value={formData.urgent}
                    onChange={handleInputChange}
                  >
                    <option value="no">No, Regular Order</option>
                    <option value="yes">🚨 Yes, Urgent (Priority)</option>
                  </select>
                  {formData.urgent === "yes" && (
                    <div className="urgent-alert">
                      <strong>🚨 Urgent Order!</strong> We'll prioritize your design and complete it as quickly as possible.
                    </div>
                  )}
                </div>

                <div className="form-group">
                  <label className="form-label">Additional Instructions</label>
                  <textarea
                    name="customMessage"
                    className="form-textarea"
                    value={formData.customMessage}
                    onChange={handleInputChange}
                    placeholder="Describe your design idea, colors, materials, or any special requirements..."
                    rows="4"
                  />
                </div>

                <hr className="divider" />

                {/* Image Upload */}
                <h3 className="section-title">
                  <span className="section-icon">📤</span> Upload Reference Images
                  <span className="image-count">{images.length}/8</span>
                </h3>

                <p className="upload-hint">
                  Upload front design, back design, and other reference images (Max 8 images)
                </p>

                {errors.images && (
                  <div className="error-alert">{errors.images}</div>
                )}

                {/* Upload Progress */}
                {isUploading && (
                  <div className="progress-container">
                    <div className="progress-bar">
                      <div 
                        className="progress-fill" 
                        style={{ width: `${uploadProgress}%` }}
                      ></div>
                    </div>
                    <span className="progress-text">
                      {uploadProgress < 100 ? `Uploading... ${Math.round(uploadProgress)}%` : 'Upload complete!'}
                    </span>
                  </div>
                )}

                {/* Image Preview */}
                {images.length > 0 && (
                  <div className="image-grid">
                    {images.map((image, index) => (
                      <div className={`image-item ${!image.uploaded ? 'failed' : ''}`} key={index}>
                        <img src={image.preview} alt={`Design ${index + 1}`} />
                        <span className="image-number">#{index + 1}</span>
                        
                        <span className={`status-badge ${image.uploaded ? 'success' : 'error'}`}>
                          {image.uploaded ? '✓' : '✗'}
                        </span>
                        
                        <button
                          className="delete-btn"
                          onClick={() => removeImage(index)}
                          disabled={loading}
                        >
                          ✕
                        </button>
                        <span className="image-size">
                          {Math.round(image.size / 1024)}KB
                        </span>
                        
                        {!image.uploaded && (
                          <button
                            className="retry-btn"
                            onClick={() => retryUpload(index)}
                            disabled={loading}
                          >
                            🔄 Retry
                          </button>
                        )}
                      </div>
                    ))}
                  </div>
                )}

                {images.length < 8 && (
                  <div className="upload-box" onClick={() => fileInputRef.current?.click()}>
                    <div className="upload-icon">📤</div>
                    <h4 className="upload-title">Click to Upload Images</h4>
                    <p className="upload-subtitle">Upload JPG, PNG or WebP (Max 8 images)</p>
                    <p className="upload-hint-text">Recommended: Front, Back, Side, and Reference Design</p>
                    <input
                      type="file"
                      accept="image/*"
                      multiple
                      onChange={handleImageUpload}
                      ref={fileInputRef}
                      className="hidden-input"
                      disabled={isUploading || loading}
                    />
                  </div>
                )}

                {/* Upload Stats */}
                {images.length > 0 && (
                  <div className="upload-stats">
                    <span>
                      ✅ {images.filter(img => img.uploaded).length} uploaded
                    </span>
                    <span>
                      ❌ {images.filter(img => !img.uploaded).length} failed
                    </span>
                    <span>
                      📦 Total: {images.length} images
                    </span>
                    <span>
                      🔗 ImageKit: {IMAGEKIT_CONFIG.urlEndpoint}
                    </span>
                  </div>
                )}

                {/* Submit Button */}
                <div className="submit-section">
                  <button
                    className="submit-btn"
                    onClick={handleSubmit}
                    disabled={loading || isUploading || images.some(img => !img.uploaded)}
                  >
                    {loading ? (
                      <span className="loader"></span>
                    ) : (
                      <>
                        <span className="whatsapp-icon">💬</span>
                        Submit via WhatsApp
                      </>
                    )}
                  </button>
                  <p className="submit-note">
                    All images will be uploaded to ImageKit and shared via WhatsApp
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="sidebar-section">
            <div className="sidebar-card">
              <h3 className="sidebar-title">📋 What Happens Next?</h3>

              <div className="step-item">
                <div className="step-number">1</div>
                <div className="step-content">
                  <h4 className="step-title">Submit Your Request</h4>
                  <p className="step-desc">Fill in your details and upload design references</p>
                </div>
              </div>

              <div className="step-item">
                <div className="step-number">2</div>
                <div className="step-content">
                  <h4 className="step-title">Images Upload to ImageKit</h4>
                  <p className="step-desc">Your images are securely uploaded to cloud storage</p>
                </div>
              </div>

              <div className="step-item">
                <div className="step-number">3</div>
                <div className="step-content">
                  <h4 className="step-title">Connect on WhatsApp</h4>
                  <p className="step-desc">You'll be redirected to WhatsApp with all details and image links</p>
                </div>
              </div>

              <div className="step-item">
                <div className="step-number">4</div>
                <div className="step-content">
                  <h4 className="step-title">Get Custom Quote & Start Production</h4>
                  <p className="step-desc">Our team will review and get back to you within 2 hours</p>
                </div>
              </div>

              <hr className="sidebar-divider" />

              <div className="pro-tip">
                <h4 className="pro-tip-title">💡 Pro Tip</h4>
                <p className="pro-tip-text">
                  Upload clear reference images with good lighting. Include front, back, 
                  and any specific details you want in your design.
                </p>
              </div>

              <div className="contact-info">
                <p>📞 Support: +91 957254078</p>
                <p>⏰ Response Time: Within 2 hours</p>
                <p>📸 Images stored on ImageKit</p>
              </div>
            </div>
          </div>
        </div>

        {/* Snackbar */}
        {snackbar.open && (
          <div className={`snackbar ${snackbar.severity}`}>
            <span>{snackbar.message}</span>
            <button className="snackbar-close" onClick={closeSnackbar}>✕</button>
          </div>
        )}
      </div>
    </div>
  );
};

export default CustomizeDesign;